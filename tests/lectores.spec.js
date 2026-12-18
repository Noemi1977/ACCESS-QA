const { test, expect } = require("@playwright/test");
const Axe = require("@axe-core/playwright").default;
test("WCAG por principio, nivel exacto y búsqueda combinada", async ({
  page,
}) => {
  await page.goto("/clases.html#wcag3");
  const fichas = page.locator("#fichas details");
  await expect(fichas).toHaveCount(86);
  for (const [id, n] of [
    ["1.", 29],
    ["2.", 34],
    ["3.", 21],
  ]) {
    await page.selectOption("#principio", id);
    await expect(fichas).toHaveCount(n);
  }
  await page.selectOption("#nivel", "AA");
  await page.fill("#criterio", "autenticacion");
  await expect(fichas).toHaveCount(1);
  await expect(fichas.locator("summary")).toContainText("3.3.8");
  await page.fill("#criterio", "2.2.1");
  await expect(page.locator("#recuento")).toContainText("0 de 86");
  await page.click("#limpiarWC");
  await page.fill("#criterio", "2.2.1");
  await fichas.locator("summary").click();
  await expect(fichas).toContainText("20 segundos");
  await expect(fichas.locator("a")).toHaveAttribute(
    "href",
    /timing-adjustable$/,
  );
});
test("Resultados independientes por lector, persistencia y atajos", async ({
  page,
}) => {
  await page.goto("/clases.html#lectores");
  await page.getByText("Mis resultados por lector").click();
  const grupo = page.getByRole("group", { name: "Explica los errores" });
  await grupo.getByLabel("TalkBack").selectOption("Revisar");
  await grupo.getByLabel("NVDA").selectOption("Correcto");
  await page.reload();
  await page.getByText("Mis resultados por lector").click();
  await expect(grupo.getByLabel("TalkBack")).toHaveValue("Revisar");
  await expect(grupo.getByLabel("NVDA")).toHaveValue("Correcto");
  await expect(grupo.getByLabel("VoiceOver")).toHaveValue("Sin probar");
  await expect(page.locator("#actividades")).toContainText("0 de 63");
  for (const lector of ["VoiceOver", "TalkBack"]) {
    await page.fill("#buscar", lector);
    await expect(page.locator("#grupos")).toContainText("Doble toque");
  }
});
test("Registro descargable sin servidor y validación por teclado a 320 px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/clases.html#lectores");
  const descarga = page.waitForEvent("download");
  await page.getByText("Descargar registro para el móvil").click();
  const archivo = await descarga;
  expect(archivo.suggestedFilename()).toBe("registro-lectores.html");
  await page.getByText("Abrir registro de prueba").click();
  expect(
    (await new Axe({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
  const ruta = test.info().outputPath("registro.html");
  await archivo.saveAs(ruta);
  await page.goto(require("node:url").pathToFileURL(ruta).href);
  await page.press("button", "Enter");
  await expect(page.locator("#nombre")).toBeFocused();
  await page.fill("#nombre", "Ana");
  await page.fill("#correo", "ana");
  await page.press("button", "Enter");
  await expect(page.locator("#correo")).toBeFocused();
  await expect(page.locator("#correo")).toHaveAccessibleDescription(/arroba/);
  await page.fill("#correo", "ana@example.org");
  await page.press("#correo", "Enter");
  await expect(page.getByRole("status")).toContainText("completado");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
