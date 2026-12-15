const { test, expect } = require("@playwright/test");
test("ACC-001 · A reproduce el fallo y B lo corrige", async ({ page }) => {
  await page.goto("/");
  await page.locator("#jump").click();
  await page.locator("#start").click();
  await page.keyboard.press("Tab");
  await expect(page.locator("#cancel")).toBeFocused();
  await page.locator("#slot").click();
  await expect(page.locator("#state")).toHaveText("¡Plaza reservada!");
  await page.getByText("Ver solución y probar la corrección").click();
  await page.locator("#fixed").click();
  await page.keyboard.press("Tab");
  await expect(page.locator("#slot button")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#state")).toHaveText("¡Plaza reservada!");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await expect(page.locator("#state")).toHaveText("Reserva cancelada.");
  await page.locator("#steps").fill("Paso de prueba");
  const file = page.waitForEvent("download");
  await page.locator("#save").click();
  expect(
    require("node:fs").readFileSync(await (await file).path(), "utf8"),
  ).toContain("Paso de prueba");
});
