import { expect, test } from "@playwright/test";

test("content reflows across phones, grid breakpoints, tablets, and desktops", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  for (const width of [320, 360, 390, 540, 541, 768, 850, 851, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect.soft(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(1);
    const headingFits = await page.locator("#contact h2").evaluate(
      element => element.scrollWidth <= element.clientWidth + 1
    );
    expect.soft(headingFits, `contact heading at ${width}px`).toBe(true);
  }
});

test("short landscape viewports keep the entire mobile menu reachable", async ({ page }) => {
  await page.setViewportSize({ width: 740, height: 300 });
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle navigation" }).click();
  const navigation = page.getByRole("navigation");
  const bounds = await navigation.boundingBox();
  expect(bounds.y + bounds.height).toBeLessThanOrEqual(300);
  const contact = navigation.getByRole("link", { name: "Contact" });
  await contact.scrollIntoViewIfNeeded();
  await expect(contact).toBeInViewport({ ratio: 1 });
});

test("mobile work surfaces project details early and keeps the Engineering Lab optional", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Try the Engineering Lab" });
  const lab = page.getByRole("complementary", { name: "Engineering lab" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(lab).toBeHidden();
  await toggle.click();
  await expect(lab.getByText("AI & Automation projects")).toBeVisible();
  await page.getByRole("button", { name: "Hide Engineering Lab" }).click();
  await expect(lab).toBeHidden();

  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(page.getByRole("heading", { name: "Cafe Management System" })).toBeInViewport();
  await expect(page.getByRole("button", { name: "View case study for Cafe Management System" })).toBeInViewport();
  for (const name of [/PACEFORM’s lime-green/, /BrewOS’s exploded/]) {
    const screenshot = page.getByRole("img", { name });
    await screenshot.scrollIntoViewIfNeeded();
    await expect(screenshot).toHaveJSProperty("naturalWidth", 1440);
  }
});

test("case studies fit narrow screens and keep long content scrollable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await page.goto("/");
  await page.getByRole("button", { name: "View case study for PACEFORM Sports Drink" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const fits = await dialog.evaluate(element => {
    const box = element.getBoundingClientRect();
    return box.left >= 0 && box.right <= innerWidth && box.top >= 0 &&
      box.bottom <= innerHeight && element.scrollWidth <= element.clientWidth + 1;
  });
  expect(fits).toBe(true);
  const lastParagraph = dialog.locator("p").last();
  await lastParagraph.scrollIntoViewIfNeeded();
  await expect(lastParagraph).toBeInViewport({ ratio: 1 });
  await expect(dialog.getByRole("link", { name: "View private GitHub repository" }))
    .toHaveAttribute("href", "https://github.com/alimuhammad-dev/sports-drink");
});
