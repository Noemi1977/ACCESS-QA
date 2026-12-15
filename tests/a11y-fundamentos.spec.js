const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;

for (const [indice, nombre] of [
  [12, "Tema 1 · Introducción"],
  [16, "Tema 5 · W3C y WAI"],
  [21, "Tema 10 · Pruebas"],
])
  test("axe · " + nombre, async ({ page }, info) => {
    await page.goto("/");
    await page.locator("#index").selectOption(String(indice));
    const results = await new AxeBuilder({ page }).analyze();
    await info.attach("axe-fundamentos-" + indice + ".json", {
      body: JSON.stringify(results, null, 2),
      contentType: "application/json",
    });
    expect(
      results.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    ).toEqual([]);
  });
