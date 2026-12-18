const { test, expect } = require("@playwright/test");
const Axe = require("@axe-core/playwright").default;
test("Clases, regreso, atajos y repaso independiente", async ({ page }) => {
  test.slow(); // Recorre las 96 preguntas y comprueba la explicación de cada una.
  await page.goto("/");
  const original = await page.evaluate(() =>
    localStorage.getItem("aq.curso.v1"),
  );
  await page.getByText("Mis clases").click();
  await page.locator("#uno a").first().click();
  await page.click("#classes");
  await expect(page.locator("#paso")).toContainText("1 de 96");
  for (const [modo, total] of [
    [1, 5],
    [2, 9],
    [3, 10],
    [4, 10],
    [5, 62],
  ]) {
    if (modo < 5) await page.click('[data-set="' + modo + '"]');
    else await page.selectOption("#modo", "5");
    for (let i = 1; i <= total; i++) {
      await expect(page.locator("#paso")).toContainText(i + " de " + total);
      await page.locator("#opciones button").first().click();
      await expect(page.locator("#respuesta")).toContainText("de " + i + ".");
      await expect(page.locator("#respuesta")).not.toContainText("undefined");
      await page.click("#siguiente");
    }
  }
  await page.fill("#buscar", "tablas");
  await expect(page.locator("#grupos dt")).toHaveText("T");
  expect(
    await page.evaluate(() => localStorage.getItem("aq.curso.v1")),
  ).toEqual(original);
});
test("Salto, errores vinculados y activación por teclado", async ({ page }) => {
  await page.goto("/clases.html");
  for (const t of ["Tab", "Enter", "Tab"]) await page.keyboard.press(t);
  await expect(page.locator('nav a[href="#uno"]')).toBeFocused();
  await page.click("#registro summary");
  await page.click("#formulario button");
  await expect(page.locator("#errores")).toBeFocused();
  await page.click("#volver");
  await expect(page.locator("#correo")).toBeFocused();
  await page.fill("#correo", "ana");
  await page.keyboard.press("Enter");
  await expect(page.locator("#correo")).toHaveAccessibleDescription(
    /Revisa el correo/,
  );
  await page.fill("#correo", "ana@example.org");
  await page.keyboard.press("Enter");
  await expect(page.locator("#errores")).toBeHidden();
  await expect(page.locator("#correo")).toHaveAttribute(
    "aria-invalid",
    "false",
  );
  await page.locator("#dos summary").nth(7).click();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Space");
  await expect(page.locator("#veces")).toHaveText("2 intentos");
});
test("Clases desplegadas a 320 px con axe", async ({ page }, info) => {
  test.slow(); // Abre todas las fichas y revisa la página completa con axe.
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/clases.html");
  for (const s of await page.locator("summary").all()) await s.click();
  await page.click("#formulario button");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  const r = await new Axe({ page }).analyze();
  await info.attach("axe-clases.json", {
    body: JSON.stringify(r),
    contentType: "application/json",
  });
  expect(r.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual(
    [],
  );
});
test("Teoría y resultados manuales de NVDA, reintento y persistencia", async ({
  page,
}) => {
  await page.goto("/clases.html");
  const card = page.locator(".tarjetas article").first();
  await expect(card.locator(".estado")).toHaveText("Sin empezar");
  await card.locator(".seguir").click();
  await page.locator("#opciones button").first().click();
  await page.reload();
  await expect(card.locator("li").first()).toContainText("Fallada");
  await card.locator(".fallos").click();
  await expect(page.locator("#paso")).toContainText("1 de 1");
  await page.locator("#opciones button").nth(1).click();
  await card.locator(".seguir").click();
  for (const k of [0, 1, 0, 1]) {
    await page.locator("#opciones button").nth(k).click();
    await page.click("#siguiente");
  }
  await expect(card.locator(".pendiente")).toContainText(
    "Teoría superada. Te faltan 5 prácticas",
  );
  await card.locator(".ir").click();
  for (let i = 0; i < 5; i++) {
    await page.selectOption("#pick", { index: i });
    await page.selectOption("#verdict", { index: i === 4 ? 2 : 1 });
  }
  await page.click("#classes");
  await expect(card.locator(".estado")).toHaveText("En proceso");
  await expect(card.locator(".pendiente")).toContainText(
    "Te falta 1 práctica manual. En revisión: 1",
  );
  await card.locator(".ir").click();
  await page.selectOption("#verdict", { index: 1 });
  await page.click("#classes");
  await expect(card.locator(".estado")).toHaveText("Finalizado");
});
test("Una práctica abierta no cuenta, desmarcar revierte la finalización", async ({
  page,
}) => {
  await page.goto("/clases.html");
  const card = page.locator(".tarjetas article").nth(1);
  for (const d of await page.locator("#dos details").all())
    await d.locator("summary").click();
  await expect(card.locator(".estado")).toHaveText("Sin empezar");
  const checks = page.locator("#dos .registro input");
  for (const check of await checks.all()) await check.check();
  await expect(card.locator(".estado")).toHaveText("En proceso");
  await card.locator(".seguir").click();
  for (let i = 0; i < 9; i++) {
    await page
      .locator("#opciones button")
      .nth(i % 2)
      .click();
    if (i < 8) await page.click("#siguiente");
  }
  await expect(page.locator("#balance")).toContainText("Finalizado");
  await page.reload();
  await expect(card.locator(".estado")).toHaveText("Finalizado");
  await page.locator("#dos summary").first().click();
  await checks.first().uncheck();
  await expect(card.locator(".estado")).toHaveText("En proceso");
  await expect(card.locator(".pendiente")).toContainText(
    "Te falta 1 práctica manual",
  );
});
test("El progreso global cuenta cada actividad una vez y reserva el 100 % para el final", async ({
  page,
}) => {
  await page.goto("/clases.html");
  const porcentaje = page.locator("#porcentaje");
  await expect(porcentaje).toHaveText("0 %");
  await page.evaluate(() => {
    const datos = {};
    ["icono", "adorno", "graficos", "resumen", "reto"].forEach(
      (id) => (datos["c1-" + id] = true),
    );
    document.querySelectorAll("#dos details").forEach((d, i) => {
      datos["c2-" + d.id] = true;
      datos[d.id] = i !== 8;
    });
    for (const id of [
      "titulo",
      "regiones",
      "teclado",
      "idioma",
      "expansion",
      "seleccion",
      "error",
      "anuncio",
      "zoom",
      "sesion",
    ])
      datos["c3-" + id] = true;
    document
      .querySelectorAll("#tres details[id^=aria-]")
      .forEach((d) => (datos[d.id] = true));
    for (const id of [
      "lang",
      "partes",
      "rol",
      "estado",
      "ayudas",
      "contraste",
      "rotor",
      "imagenes",
      "talkback",
      "incidencia",
    ])
      datos["c4-" + id] = true;
    document
      .querySelectorAll("#cuatro details[id]")
      .forEach((d) => (datos[d.id] = true));
    localStorage.setItem("aq.clases.v1", JSON.stringify(datos));
    localStorage.setItem(
      "aq.nvda.imagenes.v1",
      JSON.stringify(
        Object.fromEntries(
          ["contexto", "decoracion", "accion", "datos", "captcha"].map((id) => [
            id,
            { verdict: 1 },
          ]),
        ),
      ),
    );
  });
  await page.reload();
  await expect(porcentaje).toHaveText("98 %");
  await expect(page.locator("#actividades")).toContainText("62 de 63");
  await expect(page.locator("#finalizadas")).toContainText("3 de 4");
  await page.click("#pr-salto summary");
  await page.check("#pr-salto input");
  await expect(porcentaje).toHaveText("100 %");
  await expect(page.locator("#finalizadas")).toContainText("4 de 4");
  await page.reload();
  await expect(porcentaje).toHaveText("100 %");
  await page.click("#pr-salto summary");
  await page.uncheck("#pr-salto input");
  await expect(porcentaje).toHaveText("98 %");
});
