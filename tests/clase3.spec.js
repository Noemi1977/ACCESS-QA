const { test, expect } = require("@playwright/test");
test.beforeEach(async ({ page }) => {
  await page.goto("/clases.html#tres");
});
test("La clase 3 conserva los resultados anteriores y distingue teoría de práctica", async ({
  page,
}) => {
  await page.evaluate(() =>
    localStorage.setItem(
      "aq.clases.v1",
      JSON.stringify({
        "c1-icono": true,
        "pr-salto": true,
        "c2-pr-salto": true,
      }),
    ),
  );
  await page.reload();
  const card = page.locator(".tarjetas article").nth(2);
  await expect(page.locator("#actividades")).toContainText("3 de 48");
  await card.locator(".seguir").click();
  for (const [i, k] of [1, 0, 2, 1, 0, 2, 1, 0, 2, 1].entries()) {
    if (i) await page.click("#siguiente");
    await page.locator("#opciones button").nth(k).click();
    await expect(page.locator("#respuesta")).toContainText("Correcto.");
  }
  await expect(card.locator(".pendiente")).toContainText("10 prácticas");
  await expect(card.locator(".estado")).toHaveText("En proceso");
  await card.locator(".ir").click();
  await expect(page.locator("#practicas3")).toBeFocused();
  await expect(page.locator("#guia3 .registro")).toHaveCount(0);
  for (const d of await page.locator("#tres details[id^=aria-]").all()) {
    await d.locator("summary").click();
    await d.locator(".registro input").check();
  }
  await page.reload();
  await expect(card.locator(".estado")).toHaveText("Finalizado");
  await expect(page.locator("#actividades")).toContainText("23 de 48");
  await expect(page.locator("#dos .registro input:checked")).toHaveCount(1);
  await page.click("#aria-qa summary");
  await page.uncheck("#aria-qa .registro input");
  await expect(card.locator(".pendiente")).toContainText("1 práctica manual");
});
test("Foco, Escape, panel y pestañas manuales", async ({ page }) => {
  const key = (k) => page.keyboard.press(k);
  await page.click("#aria-boton summary");
  await page.press("#abrir3", "Enter");
  await expect(
    page.getByRole("button", { name: "Cerrar ayuda" }),
  ).toBeFocused();
  await key("Escape");
  await expect(page.locator("#abrir3")).toBeFocused();
  await expect(page.locator(".aq-body")).toBeVisible();
  await page.click("#aria-panel summary");
  await page.press("#mostrar3", "Space");
  await expect(page.locator("#mostrar3")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await key("Tab");
  await expect(page.locator("#documentos3 a")).toBeFocused();
  await key("Shift+Tab");
  await key("Enter");
  await key("Tab");
  await expect(page.locator("#aria-panel input")).toBeFocused();
  await page.click("#aria-tabs summary");
  await page.press("#turno3", "ArrowRight");
  await expect(page.locator("#sede3")).toBeFocused();
  await expect(page.locator("#turno3")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await key("Space");
  await expect(page.locator("#sede3")).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#panelTurno")).toBeHidden();
  await key("Tab");
  await expect(page.locator("#panelSede")).toBeFocused();
});
test("Correo, anuncios y diez ampliaciones con el alias intacto", async ({
  page,
}) => {
  await page.click("#aria-form summary");
  await page.click("#validar3 button");
  const email = page.locator("#email3");
  await expect(email).toBeFocused();
  await expect(email).toHaveAccessibleDescription(/Escribe tu correo/);
  await email.fill("ana");
  await email.press("Enter");
  await expect(email).toHaveAccessibleDescription(/Revisa la dirección/);
  await email.fill("ana@example.org");
  await email.press("Enter");
  await expect(email).toHaveAttribute("aria-invalid", "false");
  await page.click("#aria-vivo summary");
  await page.press("#plazas3", "Enter");
  await expect(page.locator("#plazas3")).toBeFocused();
  await expect(page.locator("#aviso3")).toHaveText("3 plazas disponibles.");
  await page.click("#aria-tiempo summary");
  await page.fill("#alias3", "Test");
  for (let i = 0; i < 10; i++) {
    await page.press("#caducar3", "Enter");
    await expect(page.locator("#ampliar3")).toBeFocused();
    await page.keyboard.press("Space");
    await expect(page.locator("#caducar3")).toBeFocused();
  }
  await expect(page.locator("#contador3")).toContainText("10");
  await expect(page.locator("#alias3")).toHaveValue("Test");
});
