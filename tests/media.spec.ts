import { test, expect, type Page } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";

const FILM = "/media/hero.mp4";
const industrySlugs = readdirSync("out/industries", { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

/** The picture behind a page's header, as written in the exported HTML. */
function heroImage(route: string) {
  const html = readFileSync(`out${route}index.html`, "utf8");
  return html.match(/<img[^>]*data-hero-photo[^>]*>/)?.[0].match(/ src="([^"]+)"/)?.[1];
}

function watchFilm(page: Page) {
  const hits: string[] = [];
  page.on("request", (r) => r.url().includes(FILM) && hits.push(r.url()));
  return hits;
}

test.describe("photography", () => {
  test("every industry page has its own picture", () => {
    expect(industrySlugs).toHaveLength(12);
    const images = industrySlugs.map((s) => heroImage(`/industries/${s}/`));
    expect(images.every(Boolean)).toBe(true);
    expect(new Set(images).size).toBe(12);
  });

  test("every service and solution page has a picture that exists", async ({ request }) => {
    const images = new Set<string>();
    for (const section of ["services", "solutions"]) {
      for (const d of readdirSync(`out/${section}`, { withFileTypes: true }).filter((d) => d.isDirectory())) {
        const img = heroImage(`/${section}/${d.name}/`);
        expect(img, `/${section}/${d.name}/`).toBeTruthy();
        images.add(img!);
      }
    }
    for (const src of images) expect((await request.get(src)).status(), src).toBe(200);
  });

  test("the bar is see-through over a header picture and solid once scrolled", async ({ page }) => {
    const bg = () => page.locator("header[data-site-header]").evaluate((e) => getComputedStyle(e).backgroundColor);
    await page.goto("/industries/oil-gas/");
    await expect.poll(bg).toBe("rgba(0, 0, 0, 0)");
    await page.evaluate(() => window.scrollTo(0, 400));
    await expect.poll(bg).not.toBe("rgba(0, 0, 0, 0)");
    await page.goto("/compliance/lca/"); // no picture: solid from the start
    await expect.poll(bg).not.toBe("rgba(0, 0, 0, 0)");
  });

  test("header pictures are decorative and never lazy", async ({ page }) => {
    await page.goto("/industries/oil-gas/");
    const img = page.locator("img[data-hero-photo]");
    await expect(img).toHaveAttribute("alt", "");
    await expect(img).not.toHaveAttribute("loading", "lazy");
    expect(await img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  });
});

test.describe("home film", () => {
  test.describe("motion allowed", () => {
    test.beforeEach(({ page }) => page.emulateMedia({ reducedMotion: "no-preference" }));

    test("plays on desktop and can be paused and resumed", async ({ page }) => {
      const hits = watchFilm(page);
      await page.goto("/");
      const video = page.locator("video");
      await expect(video).toHaveCount(1);
      await expect.poll(() => hits.length).toBeGreaterThan(0);
      const pause = page.getByRole("button", { name: "Pause background video" });
      await expect(pause).toBeVisible();
      await pause.click();
      const play = page.getByRole("button", { name: "Play background video" });
      await expect(play).toBeVisible();
      expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
      await play.click();
      await expect(pause).toBeVisible();
    });

    test("is never downloaded on a phone", async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      const hits = watchFilm(page);
      await page.goto("/");
      await page.waitForTimeout(800);
      expect(hits).toEqual([]);
      await expect(page.locator("video")).toHaveCount(0);
      await expect(page.locator("img[data-hero-photo]")).toBeVisible();
    });

    test("leaves the still in place when the film cannot load", async ({ page }) => {
      const hits = watchFilm(page);
      await page.route(`**${FILM}`, (r) => r.abort());
      await page.goto("/");
      await expect.poll(() => hits.length).toBeGreaterThan(0); // it was tried, and refused
      await expect(page.locator("video")).toHaveCount(0);
      await expect(page.getByRole("button", { name: /background video/ })).toHaveCount(0);
      expect(await page.locator("img[data-hero-photo]").evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    });
  });

  test("is not downloaded when the visitor prefers reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const hits = watchFilm(page);
    await page.goto("/");
    await page.waitForTimeout(800);
    expect(hits).toEqual([]);
    await expect(page.locator("video")).toHaveCount(0);
  });
});
