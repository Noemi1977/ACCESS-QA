const { test, expect } = require("@playwright/test");
test("Introducción guiada y regreso al curso", async ({ page }) => {
  await page.goto("/");
  await page.click("#resume");
  for (let j = 1; j <= 6; j++) {
    await expect(page.locator("#basics h2")).toContainText(j + " de 6");
    await page.click("#basics summary");
    await expect(page.locator("#basics details p")).toBeVisible();
    await page.click("#advance");
  }
  await expect(page.locator("#heading")).toBeFocused();
});
test("Recupera el formato de la versión anterior", async ({ page }) => {
  await page.goto("/");
  const original = JSON.stringify({
    i: 2,
    notes: { 2: "Mi prueba" },
    done: { 0: true },
  });
  await page.evaluate(
    (valor) => localStorage.setItem("aq.curso.v1", valor),
    original,
  );
  await page.reload();
  await expect(page.locator("#percent")).toHaveText("5 %");
  await expect(page.locator("#note")).toHaveValue("Mi prueba");
  await page.locator("#route button").first().click();
  await expect(page.locator("#index")).toHaveValue("1");
});
