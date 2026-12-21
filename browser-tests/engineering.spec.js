import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("checkout combines duplicate items before validating stock", async ({ page }) => {
  await page.goto("/");
  const lab = page.locator("#engineering-lab");
  const validate = lab.getByRole("button", { name: "Validate checkout" });
  await validate.click();
  await expect(lab.getByRole("status")).toHaveText("Rejected · 4 requested, 3 available.");
  await lab.getByLabel("Cart entry 2").selectOption("1");
  await validate.click();
  await expect(lab.getByRole("status")).toHaveText("Accepted · 3 requested, 3 available.");
});

test("sample experiments isolate vendor stock and expose chart and retrieval controls", async ({ page }) => {
  await page.goto("/");
  const lab = page.locator("#engineering-lab");
  const demo = lab.getByRole("combobox", { name: "Experiment", exact: true });
  await demo.selectOption("Vendor isolation");
  await lab.getByRole("button", { name: "Receive one" }).click();
  await lab.getByLabel("Sample vendor").selectOption("South");
  await expect(lab.getByText("7 bags in stock")).toBeVisible();
  await lab.getByLabel("Sample vendor").selectOption("North");
  await expect(lab.getByText("13 bags in stock")).toBeVisible();
  await demo.selectOption("Order analytics");
  await lab.getByLabel("Chart metric").selectOption("Revenue (USD)");
  await expect(lab.getByRole("list", { name: "Revenue (USD)" })).toContainText("150");
  await demo.selectOption("RAG pipeline");
  await lab.getByLabel("Pipeline stage").selectOption("3");
  await expect(lab.getByRole("status")).toContainText("14 days");
});

test("résumé links download the bundled PDF and local assets load cleanly", async ({ page }) => {
  const errors = [];
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", response => { if (response.status() >= 400) errors.push(response.url()); });
  await page.goto("/");
  const links = page.locator("a[download]");
  await expect(links).toHaveCount(3);
  const expected = await readFile(new URL("../assets/resume.pdf", import.meta.url));
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute("href", /\/Ali_Muhammad_Saeed_Resume\.pdf$/);
    const pending = page.waitForEvent("download");
    await link.click();
    const download = await pending;
    expect(download.suggestedFilename()).toBe("Ali_Muhammad_Saeed_Resume.pdf");
    expect(await readFile(await download.path())).toEqual(expected);
  }
  for (const img of await page.locator("img").all()) {
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(element => element.decode());
  }
  expect(errors).toEqual([]);
});
