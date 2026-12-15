const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;
for (const screen of ["Academia", "Reserva B", "Biblioteca", "Cuaderno"])
  test("axe · " + screen, async ({ page }, info) => {
    await page.goto("/");
    if (screen === "Reserva B") {
      await page.locator("#jump").click();
      await page.getByText("Ver solución y probar la corrección").click();
      await page.locator("#fixed").click();
    }
    if (screen === "Biblioteca") await page.locator("#guide").click();
    if (screen === "Cuaderno") await page.locator("#noteslink").click();
    const results = await new AxeBuilder({ page }).analyze();
    await info.attach("axe.json", {
      body: JSON.stringify(results, null, 2),
      contentType: "application/json",
    });
    expect(
      results.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    ).toEqual([]);
  });
