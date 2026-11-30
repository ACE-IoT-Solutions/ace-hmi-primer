import { test, expect } from "@playwright/test";
const ids = ["overview", "ahu", "coil", "point", "actions"];
test("lab is one scrollable page with five graphic examples and a single shared presentation", async ({
  page,
}) => {
  await page.goto("/#lab");
  await expect(
    page.getByRole("combobox", { name: "Lab exercise", exact: true }),
  ).toHaveCount(0);
  await expect(page.getByRole("radio")).toHaveCount(3);
  await expect(page.getByRole("radio", { name: /^Default/ })).toBeChecked();
  for (const id of ids)
    await expect(page.locator(`#lab-${id}`)).toHaveAttribute(
      "data-presentation",
      "default",
    );
  await expect(page.locator("#lab-overview .shiny-campus-art")).toBeVisible();
  await expect(page.locator("#lab-ahu .animated-ahu")).toBeVisible();
  await expect(page.locator("#lab-coil .shiny-coil")).toBeVisible();
  await page.getByRole("radio", { name: /^Good/ }).check();
  for (const id of ids)
    await expect(page.locator(`#lab-${id}`)).toHaveAttribute(
      "data-presentation",
      "good",
    );
  await expect(
    page.locator("#lab-overview .campus-service-graphic"),
  ).toBeVisible();
  await expect(page.locator("#lab-ahu .air-system-schematic")).toBeVisible();
  await expect(page.locator("#lab-coil .coil-piping-schematic")).toBeVisible();
  await expect(page.locator(".ws-nav")).toHaveCount(0);
});
test("compromise keeps 3D art and embeds measurements, feedback and written context", async ({
  page,
}) => {
  await page.goto("/#lab");
  await page.getByRole("radio", { name: /^Compromise/ }).check();
  await expect(page.locator("#lab-overview .shiny-campus-art")).toBeVisible();
  await expect(page.locator("#lab-overview .campus-context")).toContainText(
    "Valve command / position mismatch",
  );
  await expect(
    page.locator("#lab-ahu .ahu-canvas .equipment-callout"),
  ).toHaveCount(5);
  await expect(page.locator("#lab-ahu .operating-context")).toHaveCount(0);
  await expect(page.locator("#lab-coil .shiny-coil-context")).toContainText(
    "Valve command / position mismatch",
  );
  await expect(page.locator("#lab-coil")).toContainText(
    "EFFECTIVE COMMAND 92% / POSITION 5%",
  );
  await expect(page.locator("#lab-coil")).toContainText(
    "ENTERING 6.0 °C / LEAVING 18.0 °C",
  );
  await expect(page.locator("#lab-point .point-metadata")).toContainText(
    "GOOD",
  );
  await expect(page.locator("#lab-point .point-metadata")).toContainText("5 s");
});
test("a mode change preserves pending writes, accepted target and process readings", async ({
  page,
}) => {
  await page.goto("/#lab");
  await page.getByRole("radio", { name: /^Good/ }).check();
  const actions = page.locator("#lab-actions");
  await actions
    .getByRole("button", {
      name: "Open supply temperature controller",
      exact: true,
    })
    .click();
  await actions.getByLabel("Requested supply temperature").fill("18");
  await actions
    .getByRole("button", { name: "Review change", exact: true })
    .click();
  await actions
    .getByRole("button", { name: "Confirm target", exact: true })
    .click();
  await page.getByRole("radio", { name: /^Compromise/ }).check();
  await expect(actions.locator(".action-write-state")).toContainText(
    "Write accepted",
  );
  await expect(actions.locator(".action-readings")).toContainText("18.0 °C");
  await expect(actions.locator(".action-readings")).toContainText("24.4 °C");
  await expect(page.locator("#lab-overview .shiny-campus-art")).toContainText(
    "TARGET 18.0 °C",
  );
  await page.getByRole("radio", { name: /^Default/ }).check();
  await expect(actions.locator(".action-readings")).toContainText("18.0 °C");
});
test("readable controls reject invalid and disconnected writes and acknowledgement leaves alarms active", async ({
  page,
}) => {
  await page.goto("/#lab");
  await page.getByRole("radio", { name: /^Good/ }).check();
  await page.getByLabel("Process condition").selectOption("disconnected");
  const actions = page.locator("#lab-actions");
  await actions
    .getByRole("button", {
      name: "Open supply temperature controller",
      exact: true,
    })
    .click();
  await actions.getByLabel("Requested supply temperature").fill("30");
  await actions
    .getByRole("button", { name: "Review change", exact: true })
    .click();
  await expect(actions.getByRole("alert")).toContainText(
    "Enter 12.0 °C–20.0 °C",
  );
  await actions.getByLabel("Requested supply temperature").fill("18");
  await actions
    .getByRole("button", { name: "Review change", exact: true })
    .click();
  await actions
    .getByRole("button", { name: "Confirm target", exact: true })
    .click();
  const review = actions.getByRole("button", {
    name: "Review change",
    exact: true,
  });
  await expect(review).toBeDisabled();
  const contrast = await review.evaluate((el) => {
    const s = getComputedStyle(el);
    const lum = (c: string) => {
      const v = c
        .match(/[\d.]+/g)!
        .slice(0, 3)
        .map(Number)
        .map((n) => {
          const x = n / 255;
          return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
        });
      return v[0]! * 0.2126 + v[1]! * 0.7152 + v[2]! * 0.0722;
    };
    const a = lum(s.color),
      b = lum(s.backgroundColor);
    return {
      ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
      opacity: s.opacity,
    };
  });
  expect(contrast.ratio).toBeGreaterThanOrEqual(4.5);
  expect(contrast.opacity).toBe("1");
  await expect(actions.locator(".action-write-state")).toContainText(
    "Write rejected",
  );
  await expect(actions.locator(".action-readings")).toContainText("16.0 °C");
  await page.getByLabel("Process condition").selectOption("cascade");
  const chiller = actions.getByRole("row").filter({ hasText: "Chiller trip" });
  await chiller
    .getByRole("button", { name: "Acknowledge", exact: true })
    .click();
  await expect(
    chiller.getByRole("button", { name: "Acknowledged", exact: true }),
  ).toBeDisabled();
  await expect(chiller).toContainText("ACTIVE");
});
test("reduced motion, grayscale and all three modes work on a phone without document overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#lab");
  await expect(
    page.getByRole("button", {
      name: "Play decorative animation",
      exact: true,
    }),
  ).toBeDisabled();
  await expect(page.locator("#lab-ahu .fan-rotor")).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.getByLabel("Grayscale", { exact: true }).check();
  for (const name of [/^Default/, /^Good/, /^Compromise/]) {
    await page.getByRole("radio", { name }).check();
    for (const id of ids) {
      await page.locator(`#lab-${id}`).scrollIntoViewIfNeeded();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
  }
});

test("pausing motion and switching presentations preserve values while history distinguishes recovery", async ({
  page,
}) => {
  await page.goto("/#lab");
  await page.getByLabel("Process condition").selectOption("high");
  await page
    .getByRole("button", { name: "Pause decorative animation", exact: true })
    .click();
  await expect(page.locator("#lab-ahu .fan-rotor")).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await expect(page.locator("#lab-ahu .animated-ahu")).toContainText("24.4 °C");
  await page.getByRole("radio", { name: /^Good/ }).check();
  const chart = page
    .locator("#lab-ahu")
    .getByRole("img", { name: /Supply temperature trend/ });
  const rising = await chart.getAttribute("aria-label");
  await page.getByLabel("Process condition").selectOption("recovering");
  const recovering = await chart.getAttribute("aria-label");
  expect(recovering).not.toBe(rising);
  await expect(page.locator("#lab-ahu .service-values")).toContainText(
    "24.4 °C",
  );
  await page.getByRole("radio", { name: /^Compromise/ }).check();
  await expect(
    page
      .locator("#lab-ahu")
      .getByRole("img", { name: /Supply temperature trend/ }),
  ).toHaveAttribute("aria-label", recovering!);
  await expect(page.locator("#lab-ahu .fan-rotor")).toHaveCSS(
    "animation-play-state",
    "paused",
  );
});
