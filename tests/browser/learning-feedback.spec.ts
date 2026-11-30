import { test, expect, devices, type Page } from "@playwright/test";
import { lessons } from "../../src/data/lessons";
async function atLessonTop(page: Page, title: string) {
  await expect(page.locator("#lesson-content h2")).toHaveText(title);
  await expect
    .poll(() =>
      page
        .locator("#lesson-content")
        .evaluate((el) => Math.round(el.getBoundingClientRect().top)),
    )
    .toBeGreaterThanOrEqual(0);
  await expect
    .poll(() =>
      page
        .locator("#lesson-content")
        .evaluate((el) => Math.round(el.getBoundingClientRect().top)),
    )
    .toBeLessThanOrEqual(40);
  await expect(page.locator("#lesson-content")).toBeFocused();
}
test.use({ ...devices["Pixel 7"] });
test.describe("mobile Chrome learner navigation", () => {
  test("Next lesson, tiles 2 and 6, same-lesson selection and history reveal the lesson header", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .getByRole("link", { name: "Start learning", exact: true })
      .click();
    await atLessonTop(page, lessons[0]!.title);
    await page
      .getByRole("button", { name: "Next lesson", exact: true })
      .click();
    await atLessonTop(page, lessons[1]!.title);
    const menu = page.getByRole("navigation", { name: "Lessons", exact: true });
    for (const index of [5, 1, 1]) {
      await page.locator("#lesson-content .actions").scrollIntoViewIfNeeded();
      await menu.getByRole("link").nth(index).click();
      await atLessonTop(page, lessons[index]!.title);
    }
    await menu.getByRole("link").nth(5).click();
    await atLessonTop(page, lessons[5]!.title);
    await page.goBack();
    await atLessonTop(page, lessons[1]!.title);
    await page.goForward();
    await atLessonTop(page, lessons[5]!.title);
  });
  test("expanded MOC links to its definition and browser Back returns to the lesson heading", async ({
    page,
  }) => {
    await page.goto("/#learn/lifecycle");
    const moc = page.locator(
      '#lesson-content a[href="#glossary/management-of-change"]',
    );
    await expect(moc).toHaveText("Management of Change (MOC)");
    await moc.click();
    await expect(page.locator("dt")).toHaveText("Management of Change");
    await expect(page.locator("dd")).toContainText(
      "Management of Change (MOC)",
    );
    await page.goBack();
    await atLessonTop(page, lessons[1]!.title);
    await page
      .getByText("Reading the standard references", { exact: true })
      .click();
    await expect(page.locator(".reference-guide")).toContainText(
      "The symbol § means “section”",
    );
    await expect(page.locator(".reference-guide")).toContainText(
      "not a different document",
    );
    await page
      .getByRole("link", {
        name: "Standard and clause references in the glossary",
        exact: true,
      })
      .click();
    await expect(page.locator("dt")).toHaveText(
      "Standard and clause references",
    );
    await expect(page.locator("dd")).toContainText(
      "complete standard and its 2015 edition",
    );
    await page
      .getByRole("link", { name: "All glossary terms", exact: true })
      .click();
    await expect(page.locator("dt")).toHaveCount(55);
  });
});
