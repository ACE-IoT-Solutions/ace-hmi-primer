import { test, expect } from "@playwright/test";
test("plain and compromise graphics distinguish valve travel, warm supply and untrusted feedback", async ({
  page,
}) => {
  await page.goto("/#lab");
  for (const mode of [/^Good/, /^Compromise/]) {
    await page.getByRole("radio", { name: mode }).check();
    await page.getByLabel("Process condition").selectOption("valve-stuck");
    await expect(page.locator("#lab-coil")).toContainText(
      "Valve command / position mismatch",
    );
    await expect(page.locator("#lab-coil")).toContainText("18.0 °C");
    await page.getByLabel("Process condition").selectOption("warm-water");
    await expect(page.locator("#lab-coil")).toContainText(
      "Valve position tracks command",
    );
    await expect(page.locator("#lab-coil")).toContainText(
      "Entering water above",
    );
    await page.getByLabel("Process condition").selectOption("feedback-lost");
    await expect(page.locator("#lab-coil")).toContainText(
      "Current valve tracking unknown",
    );
    await expect(page.locator("#lab-coil")).toContainText("STALE");
    await page.getByLabel("Process condition").selectOption("disconnected");
    await expect(page.locator("#lab-point")).toContainText(
      "current value unknown",
    );
  }
});
test("water values and differences convert consistently in both useful presentations", async ({
  page,
}) => {
  await page.goto("/#lab");
  await page
    .getByRole("combobox", { name: "Temperature units", exact: true })
    .selectOption("F");
  for (const mode of [/^Good/, /^Compromise/]) {
    await page.getByRole("radio", { name: mode }).check();
    await expect(page.locator("#lab-coil")).toContainText("42.8 °F");
    await expect(page.locator("#lab-coil")).toContainText("64.4 °F");
    await expect(page.locator("#lab-coil")).toContainText("21.6 °F");
  }
});
