import { expect, test } from "@playwright/test";

const PAGES = ["es", "en"].flatMap((l) =>
    ["", "/clients", "/pricing", "/projects", "/gino-giorgi", "/juan-manuel-garcia"].map((p) => `/${l}${p}`),
);

for (const path of PAGES) {
    test(`${path} opens without errors`, async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (e) => errors.push(e.message));
        page.on("console", (m) => {
            // Vercel's visit counter only exists on the deployed site.
            if (m.type() === "error" && !m.location().url.includes("/_vercel/"))
                errors.push(m.text());
        });
        const res = await page.goto(path);
        expect(res?.status()).toBe(200);
        await expect(page.locator("h1").first()).toBeVisible();
        // Scroll to the end so everything that waits to be seen gets drawn.
        await page.evaluate(async () => {
            for (let y = 0; y < document.body.scrollHeight; y += 500) {
                window.scrollTo(0, y);
                await new Promise((r) => setTimeout(r, 60));
            }
        });
        const wide = await page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(wide, "wider than the screen").toBeLessThanOrEqual(1);
        expect(errors).toEqual([]);
    });
}

// These links are printed in CVs and in old posts.
test("old links still arrive", async ({ request }) => {
    test.skip(!process.env.SITE, "redirects live in vercel.json: only on a deployed site");
    for (const l of ["es", "en"]) {
        const res = await request.get(`/${l}/creator/gino-ruben-giorgi`);
        expect(res.status()).toBe(200);
        expect(res.url()).toContain(`/${l}/gino-giorgi`);
    }
});
