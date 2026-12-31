import { test, expect } from "@playwright/test";
import { lcaRecords } from "./helpers";

test("LCA directory lists every record, newest first, then the legacy records in original order", async ({ page }) => {
  await page.goto("/compliance/lca/");
  const rows = page.locator("table tbody tr");
  await expect(rows).toHaveCount(lcaRecords.length);
  // the 75 records from the legacy site stay complete at the end of the list
  const legacy = lcaRecords.slice(-75);
  expect([legacy[0].serial, legacy[74].serial]).toEqual(["GIT-LCA-82", "GIT-LCA-9"]);
  const serials = await page.locator("table tbody tr th").allTextContents();
  expect(serials).toEqual(lcaRecords.map((r) => r.serial));
  // duplicates in the source are preserved, not merged
  expect(serials.filter((s) => s === "GIT-LCA-54")).toHaveLength(2);
});

test("LCA search by number and by title", async ({ page }) => {
  await page.goto("/compliance/lca/");
  const search = page.getByLabel("Search by LCA number, serial number or job title");
  await search.fill("I-200-25199-184003");
  await expect(page.locator("table tbody tr")).toHaveCount(1);
  await search.fill("ETL DEVELOPER");
  const n = lcaRecords.filter((r) => r.title.toLowerCase().includes("etl developer")).length;
  await expect(page.locator("table tbody tr")).toHaveCount(n);
  await search.fill("zzzz-no-match");
  await expect(page.getByText("No records match")).toBeVisible();
});

test("every available LCA PDF downloads as a PDF", async ({ request }) => {
  test.setTimeout(180_000);
  const withDocs = lcaRecords.filter((r) => r.document?.available);
  expect(withDocs.length).toBeGreaterThanOrEqual(73);
  for (const r of withDocs) {
    const res = await request.get(encodeURI(r.document!.path));
    expect(res.status(), r.document!.path).toBe(200);
    const body = await res.body();
    expect(body.subarray(0, 5).toString(), r.document!.path).toBe("%PDF-");
  }
});

test("records whose PDF is missing at source are clearly marked", async ({ page }) => {
  await page.goto("/compliance/lca/");
  await expect(page.locator("table").getByText("Document pending")).toHaveCount(lcaRecords.filter((r) => r.document && !r.document.available).length);
});

test("a certified record always has a document entry, and only certified records do", async () => {
  for (const r of lcaRecords) {
    expect(["Certified", "In process"], r.serial).toContain(r.status);
    expect(Boolean(r.document), r.serial).toBe(r.status === "Certified");
  }
});

test("in-process records are labelled, offer no PDF, and can be filtered", async ({ page }) => {
  const inProcess = lcaRecords.filter((r) => r.status === "In process");
  test.skip(inProcess.length === 0, "no in-process records at the moment");
  await page.goto("/compliance/lca/");
  await page.getByLabel("Status", { exact: true }).selectOption("In process");
  const rows = page.locator("table tbody tr");
  await expect(rows).toHaveCount(inProcess.length);
  for (const [i, r] of inProcess.entries()) {
    await expect(rows.nth(i)).toContainText(r.lcaNumber);
    await expect(rows.nth(i)).toContainText("Available once certified");
    await expect(rows.nth(i).getByRole("link")).toHaveCount(0);
  }
});
