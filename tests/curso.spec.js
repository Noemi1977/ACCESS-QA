const { test, expect } = require("@playwright/test");
test.beforeEach(async ({ page }) => {
  await page.goto("/");
});
test("22 lecciones, aciertos únicos y persistencia", async ({ page }) => {
  const select = page.locator("#index");
  await expect(select.locator("option")).toHaveCount(22);
  await page.locator("#second").click();
  await expect(page.locator("#score")).toContainText("0 de 22");
  await page.locator("#note").fill("Revisar el foco");
  for (let j = 0; j < 22; j++) {
    await select.selectOption(String(j));
    const respuesta = page.locator('#quiz button[data-correct="true"]').first();
    await respuesta.click();
    if (j < 12)
      await expect(page.locator("#feedback")).toContainText("¡Correcto!");
    else
      await expect(page.locator("#quiz .quiz-feedback").first()).toContainText(
        "Correcto.",
      );
    await respuesta.click();
    await expect(page.locator("#score")).toHaveText(
      j + 1 + " de 22 superadas",
    );
  }
  await page.reload();
  await expect(select).toHaveValue("21");
  await select.selectOption("0");
  await expect(page.locator("#note")).toHaveValue("Revisar el foco");
  await page.locator("#noteslink").click();
  const download = page.waitForEvent("download");
  await page.locator("#export").click();
  expect(
    require("node:fs").readFileSync(await (await download).path(), "utf8"),
  ).toContain("Revisar el foco");
});
test("Buscar por criterio y abrir la lección", async ({ page }) => {
  await page.locator("#guide").click();
  await page.locator("#filter").fill("2.1.1");
  await page.locator("#matches button").first().click();
  await expect(page.locator("h1")).toHaveText("Navegar sin ratón");
});
for (const width of [320, 390, 1280])
  test("Sin desbordamiento a " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 820 });
    for (let j = 0; j < 22; j++) {
      await page.locator("#index").selectOption(String(j));
      await page.locator("#jump").click();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
  });
