import { test, expect } from "@playwright/test";
test("the four display levels are visible sections, and graphic links scroll to related evidence", async ({
  page,
}) => {
  await page.goto("/#lab");
  await page.getByRole("radio", { name: /^Good/ }).check();
  for (const [id, level] of [
    ["overview", 1],
    ["ahu", 2],
    ["coil", 3],
    ["point", 4],
  ] as const)
    await expect(page.locator(`#lab-${id} .lab-example-heading`)).toContainText(
      `LEVEL ${level}`,
    );
  await page
    .getByRole("button", { name: "Investigate West air service", exact: true })
    .click();
  await expect(page.locator("#lab-title-ahu")).toBeFocused();
  await page
    .getByRole("button", {
      name: "Investigate AHU-01 cooling subsystem",
      exact: true,
    })
    .click();
  await expect(page.locator("#lab-title-coil")).toBeFocused();
  await page
    .getByRole("button", { name: "Inspect valve position point", exact: true })
    .click();
  await expect(page.locator("#lab-title-point")).toBeFocused();
  await expect(page.locator("#lab-point .point-metadata")).toContainText(
    "AHU01.CLV.POS",
  );
  await expect(page.getByRole("radio", { name: /^Good/ })).toBeChecked();
  await expect(page.locator(".lab-example")).toHaveCount(5);
});
test("point selection and independent quality remain consistent through mode and unit changes", async ({
  page,
}) => {
  await page.goto("/#lab");
  await page.getByRole("radio", { name: /^Good/ }).check();
  await page.getByLabel("Process condition").selectOption("feedback-lost");
  await expect(page.locator("#lab-point .point-metadata")).toContainText(
    "STALE",
  );
  await expect(page.locator("#lab-point .point-metadata")).toContainText(
    "720 s",
  );
  await page.getByLabel("Diagnostic point").selectOption("enteringWater");
  await page.getByRole("radio", { name: /^Compromise/ }).check();
  await page
    .getByRole("combobox", { name: "Temperature units", exact: true })
    .selectOption("F");
  await expect(page.locator("#lab-point .point-value")).toHaveText("42.8 °F");
  await expect(page.locator("#lab-point .point-metadata")).toContainText(
    "GOOD",
  );
  await page.getByRole("radio", { name: /^Default/ }).check();
  await expect(page.locator("#lab-point .point-gauge")).toContainText(
    "42.8 °F",
  );
});
