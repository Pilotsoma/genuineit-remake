import { test, expect } from "@playwright/test";
import inquiry from "../api/inquiry";

// Unit tests for the Vercel version of the form handler. They mirror the rules in public/api/inquiry.php.
// fetch is stubbed, so no email is ever sent. Serial because they share env variables and the fetch stub.
test.describe.configure({ mode: "serial" });

const good = {
  type: "business",
  name: "Test Person",
  email: "test@example.com",
  company: "Example Co",
  message: "We would like to discuss staff augmentation for an SAP project.",
  consent: true,
  website: "",
  elapsed: 9000,
};
let ip = 0;
const send = (body: unknown, init: { method?: string; headers?: Record<string, string>; ip?: string } = {}) => {
  const method = init.method ?? "POST";
  return inquiry.fetch(
    new Request("https://site.example/api/inquiry", {
      method,
      headers: { "content-type": "application/json", host: "site.example", "x-real-ip": init.ip ?? `10.0.0.${++ip}`, ...init.headers },
      body: method === "GET" ? undefined : typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
};

const realFetch = globalThis.fetch;
const realLog = console.error;
let sent: { url: string; auth: string | null; body: Record<string, unknown> }[] = [];
let logged: string[] = [];
let mailStatus: number | "throw" = 200;

test.beforeEach(() => {
  sent = [];
  logged = [];
  mailStatus = 200;
  process.env.RESEND_API_KEY = "test-key";
  process.env.MAIL_FROM = "Website <web@site.example>";
  process.env.MAIL_TO_GENERAL = "inbox@site.example";
  delete process.env.ALLOWED_ORIGINS;
  console.error = (...a: unknown[]) => void logged.push(a.join(" "));
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    sent.push({ url: String(url), auth: new Headers(init.headers).get("authorization"), body: JSON.parse(String(init.body)) });
    if (mailStatus === "throw") throw new Error("network down");
    return new Response("{}", { status: mailStatus });
  }) as typeof fetch;
});
test.afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realLog;
});

test("delivers a valid inquiry", async () => {
  const res = await send(good);
  expect(res.status).toBe(200);
  expect(await res.json()).toEqual({ ok: true });
  expect(res.headers.get("cache-control")).toBe("no-store");
  expect(sent).toHaveLength(1);
  expect(sent[0].url).toBe("https://api.resend.com/emails");
  expect(sent[0].auth).toBe("Bearer test-key");
  expect(sent[0].body).toMatchObject({
    from: "Website <web@site.example>",
    to: ["inbox@site.example"],
    reply_to: "test@example.com",
    subject: "[Website] Business inquiry: Example Co",
  });
  expect(String(sent[0].body.text)).toContain(good.message);
});

for (const key of ["RESEND_API_KEY", "MAIL_FROM"]) {
  test(`reports not configured without ${key}`, async () => {
    delete process.env[key];
    const res = await send(good);
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ ok: false, error: "not_configured" });
    expect(sent).toHaveLength(0);
  });
}

test("never reports success when the mail service fails, and logs no personal data", async () => {
  for (const s of [500, "throw"] as const) {
    mailStatus = s;
    const res = await send(good);
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ ok: false, error: "delivery_failed" });
  }
  expect(logged.join(" ")).not.toMatch(/Test Person|test@example\.com|SAP project/);
});

test("rejects wrong method, content type, size, JSON and origin", async () => {
  expect((await send(null, { method: "GET" })).status).toBe(405);
  expect((await send(good, { headers: { "content-type": "text/plain" } })).status).toBe(415);
  expect((await send({ ...good, message: "x".repeat(17000) })).status).toBe(413);
  for (const bad of ["{nope", "null", "[]", '"text"']) expect((await send(bad)).status).toBe(422);
  expect((await send(good, { headers: { origin: "https://evil.example" } })).status).toBe(403);
  expect((await send(good, { headers: { origin: "null" } })).status).toBe(403);
  expect(sent).toHaveLength(0);
});

test("accepts its own origin and configured origins", async () => {
  expect((await send(good, { headers: { origin: "https://site.example" } })).status).toBe(200);
  process.env.ALLOWED_ORIGINS = "https://a.example, https://b.example";
  expect((await send(good, { headers: { origin: "https://b.example" } })).status).toBe(200);
});

test("drops honeypot spam silently and rejects instant submissions", async () => {
  expect(await (await send({ ...good, website: "http://spam" })).json()).toEqual({ ok: true });
  expect((await send({ ...good, elapsed: 500 })).status).toBe(422);
  expect((await send({ ...good, elapsed: undefined })).status).toBe(422);
  expect(sent).toHaveLength(0);
});

test("validates fields", async () => {
  const fields = async (over: object) => Object.keys((await (await send({ ...good, ...over })).json()).fields ?? {});
  expect(await fields({ name: "A" })).toEqual(["name"]);
  expect(await fields({ email: "not-an-email" })).toEqual(["email"]);
  expect(await fields({ email: ["a@b.co"] })).toEqual(["email"]);
  expect(await fields({ company: "" })).toEqual(["company"]);
  expect(await fields({ type: "general", company: "" })).toEqual([]);
  expect(await fields({ phone: "call me" })).toEqual(["phone"]);
  expect(await fields({ message: "Too short" })).toEqual(["message"]);
  expect(await fields({ message: "Look at these: " + "http://x.example ".repeat(4) })).toEqual(["message"]);
  expect(await fields({ consent: "true" })).toEqual(["consent"]);
});

test("line breaks cannot be injected into the subject or sender fields", async () => {
  await send({ ...good, subject: "Hello\r\nBcc: x@evil.example", name: "Eve\nX" });
  expect(sent[0].body.subject).toBe("[Website] Business inquiry: Hello Bcc: x@evil.example");
  expect(String(sent[0].body.text)).toContain("Name: Eve X");
  expect((await send({ ...good, email: "a@b.co\nBcc: x@evil.example" })).status).toBe(422);
});

test("limits each visitor to five submissions per window", async () => {
  for (let i = 0; i < 5; i++) expect((await send(good, { ip: "192.0.2.1" })).status).toBe(200);
  const res = await send(good, { ip: "192.0.2.1" });
  expect(res.status).toBe(429);
  expect(res.headers.get("retry-after")).toBe("600");
  expect((await send(good, { ip: "192.0.2.2" })).status).toBe(200);
});
