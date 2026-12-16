const { test, expect } = require("@playwright/test");
const Axe = require("@axe-core/playwright").default;
test("Entrada y retorno a la Academia", async ({ page }) => {
  await page.goto("/");
  await page.locator('a[href*="nvda-imagenes.html"]').click();
  await page.click("#home");
  await expect(page.locator("#heading")).toBeVisible();
});
test("Teclado, ejemplos, respuesta única y persistencia", async ({ page }) => {
  await page.goto("/nvda-imagenes.html");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await expect(page.getByRole("img")).toHaveCount(1);
  await page.fill("#note", "Paso de prueba");
  await page.selectOption("#verdict", { index: 2 });
  await page.locator("input").first().check();
  await page.click("#quiz button");
  await expect(page.locator("#result")).toContainText("Revisa");
  for (const k of [1, 0, 2, 1, 0]) {
    await page.locator("input").nth(k).check();
    await page.click("#quiz button");
    await page.click("#quiz button");
    await expect(page.locator("#result")).toContainText("Correcto");
    await page.click("#next");
  }
  await page.reload();
  await expect(page.locator("#score")).toContainText("5 de 5");
  await expect(page.locator("#note")).toHaveValue("Paso de prueba");
  const report = page.waitForEvent("download");
  await page.click("#export");
  expect(
    require("node:fs").readFileSync(await (await report).path(), "utf8"),
  ).toContain("Requiere revisión\nPaso de prueba");
  await page.selectOption("#pick", "accion");
  const b = page.getByRole("button", { name: "Descargar justificante" });
  await b.focus();
  const file = page.waitForEvent("download");
  await page.keyboard.press("Space");
  expect((await file).suggestedFilename()).toBe("justificante.txt");
  await page.selectOption("#pick", "captcha");
  await page.click("#mail");
  await expect(page.locator("#action")).toContainText("Simulación completada");
});
test("Cinco casos en móvil y axe con informes", async ({ page }, info) => {
  test.setTimeout(80000);
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/nvda-imagenes.html");
  for (let i = 0; i < 5; i++) {
    await page.selectOption("#pick", { index: i });
    await page.click("#help summary");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
    const r = await new Axe({ page }).analyze();
    await info.attach("axe-imagenes-" + i + ".json", {
      body: JSON.stringify(r),
      contentType: "application/json",
    });
    expect(
      r.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    ).toEqual([]);
  }
});
