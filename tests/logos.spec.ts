import { test, expect, type Page } from "@playwright/test";

const band = (page: Page) => page.locator("[data-logo-carousel]");
const x = (page: Page, row: number) =>
  band(page).locator("[data-logo-track]").nth(row).evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).m41);

test.describe("home logo carousel, motion allowed", () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await band(page).scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0);
  });

  test("shows every client from the Clients page exactly once to assistive tech", async ({ page }) => {
    const names = (sel: string) => page.locator(sel).evaluateAll((els) => els.map((e) => (e as HTMLImageElement).alt).filter(Boolean).sort());
    const home = await names("[data-logo-carousel] li:not([aria-hidden]) img");
    expect(new Set(home).size).toBe(home.length);
    await page.goto("/company/clients-partners/");
    expect(home).toEqual(await names('main img[src*="/git-clients/"]'));
  });

  test("moves the two rows in opposite directions and loops without a jump", async ({ page }) => {
    const [a, b] = [await x(page, 0), await x(page, 1)];
    await expect.poll(() => x(page, 0)).toBeLessThan(a);
    await expect.poll(() => x(page, 1)).toBeGreaterThan(b);
    // the repeat starts exactly half a track along, which is where the animation restarts
    for (const track of await band(page).locator("[data-logo-track]").all()) {
      const off = await track.evaluate((t) => {
        const items = Array.from(t.children) as HTMLElement[];
        return Math.abs(items[items.length / 2].offsetLeft - items[0].offsetLeft - t.scrollWidth / 2);
      });
      expect(off).toBeLessThanOrEqual(1);
    }
  });

  test("can be paused and resumed", async ({ page }) => {
    await page.getByRole("button", { name: "Pause moving logos" }).click();
    await page.mouse.move(0, 0);
    const stopped = await x(page, 0);
    await page.waitForTimeout(400);
    expect(await x(page, 0)).toBe(stopped);
    await page.getByRole("button", { name: "Play moving logos" }).click();
    await page.mouse.move(0, 0);
    await expect.poll(() => x(page, 0)).not.toBe(stopped);
  });

  test("logos load and keep their proportions", async ({ page }) => {
    const imgs = band(page).locator("img");
    await expect.poll(() => imgs.evaluateAll((els) => (els as HTMLImageElement[]).filter((e) => e.getBoundingClientRect().left < innerWidth && e.getBoundingClientRect().right > 0 && !e.naturalWidth).length)).toBe(0);
    const bent = await imgs.evaluateAll((els) =>
      (els as HTMLImageElement[]).filter((e) => e.naturalWidth && Math.abs(e.offsetWidth / e.offsetHeight / (e.naturalWidth / e.naturalHeight) - 1) > 0.04).map((e) => e.src),
    );
    expect(bent).toEqual([]);
  });
});

test("logos stand still, all visible, when the visitor prefers reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await x(page, 0)).toBe(0);
  await expect(page.getByRole("button", { name: /moving logos/ })).toBeHidden();
  const cut = await band(page).locator("li:not([aria-hidden])").evaluateAll((els) => els.filter((e) => e.getBoundingClientRect().left < 0 || e.getBoundingClientRect().right > innerWidth).length);
  expect(cut).toBe(0);
  await expect(band(page).locator("li[aria-hidden]").first()).toBeHidden();
});
