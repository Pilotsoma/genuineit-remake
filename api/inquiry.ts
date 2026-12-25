/**
 * GenuineIT inquiry form handler for Vercel, served at /api/inquiry/.
 *
 * Same rules and JSON responses as public/api/inquiry.php (the Apache version): keep the two in step.
 * Settings come only from the Vercel project's environment variables:
 *   RESEND_API_KEY, MAIL_FROM   required; without them visitors are told to email or call instead
 *   MAIL_TO_GENERAL             recipient, defaults to info@genuineitllc.com
 *   ALLOWED_ORIGINS             optional extra origins, comma separated
 *
 * Privacy: message contents are never logged or stored.
 */
import { createHash } from "node:crypto";

const MAX_BYTES = 16384;
const WINDOW_SECONDS = 600;
const MAX_HITS = 5;

// Kept in memory, so the limit applies per running instance rather than globally.
const hits = new Map<string, number[]>();

const env = (key: string) => (process.env[key] ?? "").trim();

function respond(status: number, body: object, headers: Record<string, string> = {}): Response {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}
const invalid = (fields: Record<string, string>) => respond(422, { ok: false, error: "validation", fields });

const clip = (s: string, max: number) => Array.from(s.trim()).slice(0, max).join("");
const line = (v: unknown, max: number) => clip(typeof v === "string" ? v.replace(/[\x00-\x1F\x7F]+/g, " ") : "", max);
const text = (v: unknown, max: number) => clip(typeof v === "string" ? v.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]+/g, "") : "", max);

function originAllowed(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("host") ?? new URL(request.url).host;
  const allowed = env("ALLOWED_ORIGINS").split(",").map((o) => o.trim()).filter(Boolean);
  return [...allowed, `https://${host}`].includes(origin.replace(/\/$/, ""));
}

function rateLimited(request: Request): boolean {
  // Vercel sets x-real-ip itself, so a visitor cannot choose it.
  const ip = request.headers.get("x-real-ip") ?? "unknown";
  const key = createHash("sha256").update(ip).digest("hex");
  const since = Date.now() - WINDOW_SECONDS * 1000;
  for (const [k, times] of hits) if (times[times.length - 1] <= since) hits.delete(k);
  const recent = (hits.get(key) ?? []).filter((t) => t > since);
  if (recent.length >= MAX_HITS) return true;
  hits.set(key, [...recent, Date.now()]);
  return false;
}

const LABELS: Record<string, string> = {
  business: "Business inquiry",
  staffing: "Staffing request",
  partnership: "Partnership inquiry",
  general: "General inquiry",
};

async function handle(request: Request): Promise<Response> {
  if (request.method !== "POST") return respond(405, { ok: false, error: "method_not_allowed" }, { Allow: "POST" });
  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) {
    return respond(415, { ok: false, error: "unsupported_media_type" });
  }
  if (!originAllowed(request)) return respond(403, { ok: false, error: "forbidden_origin" });

  const raw = await request.text();
  if (Buffer.byteLength(raw) > MAX_BYTES) return respond(413, { ok: false, error: "payload_too_large" });
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
  } catch {
    return invalid({ form: "Invalid submission." });
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) return invalid({ form: "Invalid submission." });

  // Honeypot: real visitors never see this field. Accept silently so bots learn nothing.
  if (data.website) return respond(200, { ok: true });
  // Submitted faster than a person could type.
  if (!(Number(data.elapsed) >= 3000)) return invalid({ form: "Please take a moment to complete the form and try again." });

  if (rateLimited(request)) return respond(429, { ok: false, error: "rate_limited" }, { "Retry-After": String(WINDOW_SECONDS) });

  const type = typeof data.type === "string" && Object.hasOwn(LABELS, data.type) ? data.type : "general";
  const name = line(data.name, 100);
  const email = line(data.email, 254);
  const company = line(data.company, 150);
  const phone = line(data.phone, 25);
  const area = line(data.area, 80);
  const engagement = line(data.engagement, 40);
  const roles = line(data.roles, 300);
  const subject = line(data.subject, 150);
  const message = text(data.message, 4000);

  const errors: Record<string, string> = {};
  if (Array.from(name).length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@<>,;:"()[\]\\]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(email)) errors.email = "Please enter a valid email address.";
  if ((type === "business" || type === "staffing") && !company) errors.company = "Please enter your company name.";
  if (phone && !/^[+()\d\s.-]{7,25}$/.test(phone)) errors.phone = "Please enter a valid phone number.";
  if (Array.from(message).length < 20) errors.message = "Please tell us a little more (at least 20 characters).";
  if (data.consent !== true) errors.consent = "Please confirm so we can respond to your inquiry.";
  if ((message.match(/https?:\/\//gi) ?? []).length > 3) errors.message = "Please limit the number of links in your message.";
  if (Object.keys(errors).length) return invalid(errors);

  const apiKey = env("RESEND_API_KEY");
  const from = env("MAIL_FROM");
  if (!apiKey || !from) return respond(503, { ok: false, error: "not_configured" });

  const lines = [`Type: ${LABELS[type]}`, `Name: ${name}`, `Email: ${email}`, `Company: ${company || "—"}`, `Phone: ${phone || "—"}`];
  if (area) lines.push(`Area of interest: ${area}`);
  if (engagement) lines.push(`Engagement type: ${engagement}`);
  if (roles) lines.push(`Roles/skills: ${roles}`);
  lines.push("", message, "");
  lines.push("— Sent from the GenuineIT website inquiry form. The sender agreed that GenuineIT may use this information to respond.");

  let status = 0;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [env("MAIL_TO_GENERAL") || "info@genuineitllc.com"],
        reply_to: email,
        subject: `[Website] ${LABELS[type]}: ${subject || company || name}`,
        text: lines.join("\n"),
      }),
      signal: AbortSignal.timeout(15000),
    });
    status = res.status;
  } catch {
    // network error or timeout: reported below as a failed delivery
  }
  if (status < 200 || status >= 300) {
    console.error(`genuineit inquiry: delivery failed (mail service status ${status || "unreachable"})`); // no personal data logged
    return respond(502, { ok: false, error: "delivery_failed" });
  }
  return respond(200, { ok: true });
}

export default { fetch: handle };
