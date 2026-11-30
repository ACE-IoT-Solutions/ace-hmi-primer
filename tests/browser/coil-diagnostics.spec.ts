import { test, expect } from "@playwright/test";
test("plain and compromise graphics show the fixed valve-travel fault with water evidence", async ({
  page,
}) => {
  await page.goto("/#lab");
  for (const mode of [/^Good/, /^Compromise/]) {
    await page.getByRole("radio", { name: mode }).check();
    await expect(page.locator("#lab-coil")).toContainText(
      "Valve command / position mismatch",
    );
    await expect(page.locator("#lab-coil")).toContainText("18.0 °C");
    await expect(page.locator("#lab-coil")).toContainText("6.0 °C");
    await expect(page.locator("#lab-coil")).toContainText("12.0 °C");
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
