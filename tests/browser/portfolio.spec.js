import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

test("single-page portfolio loads all sections and serves 404 for unknown routes", async ({
  page,
}) => {
  const res = await page.goto("/", { waitUntil: "networkidle" });
  expect(res.status()).toBe(200);
  await expect(page.locator("h1")).toContainText("Full-stack");

  for (const id of ["hero", "projects", "research", "about", "education", "resume", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  await expect(page.locator("#top")).toHaveCount(1);

  const missing = await page.goto("/absent", { waitUntil: "networkidle" });
  expect(missing.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("Page not found");
  await expect(
    page.getByRole("link", { name: "Return to Portfolio" }),
  ).toBeVisible();
});

test("single-page navigation, stack filtering, inline architecture diagram, and theme persistence", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });

  await page.getByLabel("Toggle navigation menu").click();
  await page
    .locator('#mobile-nav-drawer a[href="#projects"]')
    .click();
  await expect(page.locator("#projects-heading")).toBeVisible();

  await page.getByRole("button", { name: "React", exact: true }).click();
  await expect(page.locator("#project-connect-karo")).toBeVisible();
  await expect(page.locator("#project-shelfwise")).toHaveCount(0);

  await page.getByRole("button", { name: "MySQL", exact: true }).click();
  await expect(page.locator("#project-shelfwise")).toBeVisible();
  await expect(page.locator("#project-connect-karo")).toHaveCount(0);

  await page.getByRole("button", { name: "MongoDB", exact: true }).click();
  await expect(page.locator("#project-stayly")).toBeVisible();

  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator("#project-connect-karo")).toBeVisible();

  await page
    .getByText("Inspect Connect-Karo architecture & engineering notes")
    .click();
  const firestoreNode = page
    .locator("#project-connect-karo")
    .getByRole("button", { name: /Cloud Firestore/i });
  await firestoreNode.click();
  await expect(firestoreNode).toHaveAttribute("aria-pressed", "true");

  await page.getByLabel("Color theme").selectOption("dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("research pipeline interaction, command palette project jump, and copy email", async ({
  browser,
}) => {
  const context = await browser.newContext({
    permissions: ["clipboard-read", "clipboard-write"],
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  await page.goto("/", { waitUntil: "networkidle" });

  const tab2 = page.getByRole("tab", { name: /Controlled Missingness/i });
  await tab2.focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("tab", { name: /Sequence Imputation/i }),
  ).toHaveAttribute("aria-selected", "true");

  await page.getByLabel("Open command palette").click();
  const filterInput = page.getByLabel("Filter commands");
  await filterInput.fill("Shelfwise");
  await page.keyboard.press("Enter");
  await expect(
    page.locator('#project-shelfwise details'),
  ).toHaveAttribute("open", "");

  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByRole("button", { name: "Copied email" })).toBeVisible();
  expect(
    await page.evaluate(() => navigator.clipboard.readText()),
  ).toBe("mmhrittik@gmail.com");

  await context.close();
});

test("responsive viewports have zero horizontal overflow and pass Axe WCAG 2.2 AA in both themes", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  for (const theme of ["light", "dark"]) {
    await page.getByLabel("Color theme").selectOption(theme);
    for (const viewport of VIEWPORTS) {
      await page.setViewportSize(viewport);
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow, `${theme} ${viewport.width}px`).toBe(0);
    }

    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(axe.violations, `${theme} accessibility`).toEqual([]);
  }
});

test("works cleanly without JavaScript and serves archived PDF", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.locator("h1")).toContainText("Full-stack");
  await expect(
    page.locator('noscript nav a[href="#projects"]'),
  ).toHaveCount(1);
  await expect(page.locator("#resume")).toContainText("Engineering résumé");

  const pdfResponse = await page.request.get(
    "/Assets/Hrittik_Maurya_Resume.pdf",
  );
  expect(pdfResponse.status()).toBe(200);
  expect((await pdfResponse.body()).subarray(0, 4).toString()).toBe("%PDF");

  await context.close();
});
