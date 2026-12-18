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
test("Cuestionario QA en orden fijo, corrección y repaso independiente", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.click('a[href="#evaluacion"]');
  await page.press("#nuevoQA", "Enter");
  const bloque = page.locator("#examenQA");
  await bloque.locator("button").click();
  await expect(bloque.locator("legend")).toContainText("1 de 10");
  expect(
    (await new Axe({ page }).include("#evaluacion").analyze()).violations,
  ).toEqual([]);
  for (const [i, k] of [1, 0, 2, 1, 0, 2, 1, 1, 2, 1].entries()) {
    await expect(bloque.locator("legend")).toContainText(i + 1 + " de 10");
    await expect(bloque.locator("input")).toHaveCount(3);
    await bloque.locator("input").nth(k).press("Space");
    await expect(page.locator("#notaQA")).toBeEmpty();
    await bloque.locator("button").press("Enter");
  }
  await expect(page.locator("#notaQA h3")).toHaveText(
    "9 de 10 aciertos · 90 %",
  );
  await expect(page.locator("#notaQA details[open]")).toContainText(
    "imágenes informativas",
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await page.reload();
  await expect(page.locator("#repetir4")).toBeDisabled();
  await page.click("#repetirQA");
  await expect(bloque.locator("legend")).toContainText("1 de 1");
  await bloque.locator("input").first().check();
  await bloque.locator("button").click();
  await expect(page.locator("#notaQA h3")).toContainText("1 de 1 aciertos");
  await expect(page.locator("#repetirQA")).toBeDisabled();
  await expect(page.locator("#actividades")).toContainText("0 de 63");
});
const prepararClases = require("./progreso.cjs");
async function academia(page, total) {
  await page.evaluate(
    (n) =>
      localStorage.setItem(
        "aq.curso.v1",
        JSON.stringify({
          version: 2,
          done: Object.fromEntries(
            Array.from({ length: n }, (_, i) => [i, true]),
          ),
        }),
      ),
    total,
  );
}
test("El enlace directo exige todas las lecciones y prácticas, incluso al reanudar", async ({
  page,
}) => {
  await page.goto("/clases.html#final");
  const iniciar = page.locator("#nuevoFinal");
  await expect(iniciar).toBeHidden();
  await expect(page.locator("#nuevoQA")).toBeVisible();
  await expect(page.locator("#nuevo4")).toBeVisible();
  await prepararClases(page, true);
  await academia(page, 21);
  await page.reload();
  await expect(iniciar).toBeHidden();
  await expect(page.locator("#preparacion")).toContainText("21 de 22");
  await academia(page, 22);
  await prepararClases(page, false);
  await page.reload();
  await expect(iniciar).toBeHidden();
  await expect(page.locator("#preparacion")).toContainText("62 de 63");
  await page.click("#pr-salto summary");
  await page.check("#pr-salto input");
  await iniciar.click();
  await page.locator("#examenFinal input").first().check();
  await page.click("#examenFinal button");
  await page.uncheck("#pr-salto input");
  await expect(page.locator("#examenFinal")).toBeHidden();
  await page.reload();
  await expect(iniciar).toBeHidden();
  await page.locator("#pr-salto").evaluate((d) => (d.open = true));
  await page.check("#pr-salto input");
  await expect(iniciar).toContainText("pregunta 2");
});
test("Evaluación completa, pausa, cobertura del temario y nota independiente", async ({
  page,
}) => {
  test.slow();
  await page.setViewportSize({ width: 320, height: 680 });
  await prepararClases(page, true);
  await academia(page, 22);
  await page.goto("/");
  await page.click("#accesoFinal");
  await page.click("#nuevoFinal");
  const form = page.locator("#examenFinal");
  await form.locator("input").first().check();
  await form.locator("button").press("Enter");
  const segunda = await form.locator("legend").innerText();
  const ids = await page.evaluate(
    () => JSON.parse(localStorage.getItem("aq.final.v1")).intento.ids,
  );
  expect(new Set(ids).size).toBe(40);
  for (const [prefijo, total] of [
    ["qa-", 10],
    ["academia-", 22],
    ["c1-", 2],
    ["c2-", 2],
    ["c3-", 2],
    ["c4-", 2],
  ])
    expect(ids.filter((id) => id.startsWith(prefijo))).toHaveLength(total);
  await page.reload();
  await page.click("#nuevoFinal");
  await expect(form.locator("legend")).toHaveText(segunda);
  expect(
    (await new Axe({ page }).include("#final").analyze()).violations,
  ).toEqual([]);
  for (let i = 1; i < 40; i++) {
    await form.locator("input").first().press("Space");
    await form.locator("button").press("Enter");
  }
  await expect(page.locator("#notaFinal details")).toHaveCount(40);
  await expect(page.locator("#notaFinal li")).toHaveCount(27);
  const nota = await page.innerText("#ultimaFinal");
  expect(nota).toContain("de 40 aciertos");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await page.reload();
  await expect(page.locator("#ultimaFinal")).toHaveText(nota);
  await expect(page.locator("#repetirFinal")).toBeEnabled();
  await expect(page.locator("#repetirQA")).toBeDisabled();
  await expect(page.locator("#actividades")).toContainText("63 de 63");
});
test("Las 22 visitas sin contestar desbloquean la evaluación con las clases completas", async ({
  page,
}) => {
  await prepararClases(page, true);
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto("/");
  await expect(page.locator("#vistas")).toHaveText("0 de 22 lecciones vistas");
  await page.click("#resume");
  await page.click("#academy");
  await expect(page.locator("#vistas")).toHaveText("1 de 22 lecciones vistas");
  for (let i = 1; i < 21; i++) await page.selectOption("#index", String(i));
  await page.click("#accesoFinal");
  await expect(page.locator("#preparacion")).toContainText(
    "Has visto 21 de 22",
  );
  await expect(page.locator("#nuevoFinal")).toBeHidden();
  await page.goto("/");
  await page.click("#next");
  await expect(page.locator("#vistas")).toHaveText("22 de 22 lecciones vistas");
  await expect(page.locator("#score")).toHaveText("0 de 22 superadas");
  await page.click("#accesoFinal");
  await expect(page.locator("#nuevoFinal")).toBeVisible();
});
