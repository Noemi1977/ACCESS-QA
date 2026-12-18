const { test, expect } = require("@playwright/test");
const Axe = require("@axe-core/playwright").default;
test.beforeEach(async ({ page }) => {
  await page.goto("/clases.html#cuatro");
});
test("La cuarta clase necesita teoría y cinco prácticas", async ({ page }) => {
  const card = page.locator(".tarjetas article").nth(3);
  await page.click('[data-set="4"]');
  for (const [i, k] of [1, 0, 2, 1, 0, 2, 1, 0, 2, 1].entries()) {
    if (i) await page.click("#siguiente");
    await page.locator("#opciones button").nth(k).click();
    await expect(page.locator("#respuesta")).toContainText("Correcto.");
  }
  await expect(card.locator(".estado")).toHaveText("En proceso");
  await expect(card.locator(".pendiente")).toContainText("5 prácticas");
  for (const d of await page.locator("#cuatro details[id]").all()) {
    await d.locator("summary").first().click();
    await d.locator(".registro input").check();
  }
  await page.press("#consulta4", "Enter");
  await expect(page.locator("#consulta4")).toBeFocused();
  await expect(page.locator("#plazas4")).toHaveText("Dos plazas disponibles.");
  await page.reload();
  await expect(card.locator(".estado")).toHaveText("Finalizado");
  await expect(page.locator("#actividades")).toContainText("15 de 63");
});
test("La auditoría conserva los resultados al filtrar y recargar", async ({
  page,
}) => {
  await page.selectOption("#principio", "4.");
  await expect(page.locator("#fichas details")).toHaveCount(2);
  await page.selectOption("#nivel", "AA");
  await page.click("#fichas summary");
  await page.getByLabel("Resultado de 4.1.3").selectOption("No cumple");
  await page.click("#limpiarWC");
  await expect(page.locator("#auditoria")).toContainText("Sin probar 85");
  await page.reload();
  await expect(page.getByLabel("Resultado de 4.1.3")).toHaveValue("No cumple");
});
test("El caso de ARIA recupera y exporta la evidencia como texto", async ({
  page,
}) => {
  await page.click("#mov-caso > summary");
  for (const campo of await page
    .locator("#informe4 input, #informe4 textarea")
    .all())
    await campo.fill("Prueba ficticia");
  await page.reload();
  await page.locator("#mov-caso").evaluate((d) => (d.open = true));
  const evento = page.waitForEvent("download");
  await page.click("#informe4 button");
  const archivo = await evento;
  expect(
    require("node:fs").readFileSync(await archivo.path(), "utf8"),
  ).toContain("Evidencia\nPrueba ficticia");
});
test("Simulacro accesible a 320 px y reintento de errores sin alterar las clases", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.evaluate(() => {
    Math.random = () => 0.99999;
  });
  await page.press("#nuevo4", "Enter");
  await expect(page.locator("#examen4 input").first()).toBeFocused();
  expect(
    (await new Axe({ page }).include("#simulacro").analyze()).violations,
  ).toEqual([]);
  for (let i = 0; i < 12; i++) {
    await page.locator("#examen4 input").first().press("Space");
    await page.press("#examen4 button", "Enter");
  }
  await expect(page.locator("#nota4 details")).toHaveCount(12);
  const errores = await page.locator("#nota4 details[open]").count();
  expect(errores).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await page.reload();
  await expect(page.locator("#repetir4")).toContainText("(" + errores + ")");
  await page.click("#repetir4");
  await expect(page.locator("#examen4 legend")).toContainText(
    "1 de " + errores,
  );
  await expect(page.locator("#actividades")).toContainText("0 de 63");
});
