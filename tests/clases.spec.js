const { test, expect } = require("@playwright/test");
const Axe = require("@axe-core/playwright").default;
test("Clases, regreso, atajos y repaso independiente", async ({ page }) => {
  await page.goto("/");
  const original = await page.evaluate(() =>
    localStorage.getItem("aq.curso.v1"),
  );
  await page.getByText("Mis clases").click();
  await page.locator("#uno a").first().click();
  await page.click("#classes");
  await expect(page.locator("#paso")).toContainText("1 de 76");
  for (const [modo, total] of [
    [1, 5],
    [2, 9],
    [3, 62],
  ]) {
    if (modo < 3) await page.click('[data-set="' + modo + '"]');
    else await page.selectOption("#modo", "3");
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
