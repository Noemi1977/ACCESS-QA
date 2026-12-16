const { test, expect } = require("@playwright/test");
test("ARIA ofrece ayuda por contexto y respeta la preferencia de ocultarla", async ({
  page,
}) => {
  await page.goto("/");
  const owl = page.locator(".aq-body .aq-owl");
  await expect(owl).toHaveAttribute("data-pose", "1");
  await page.getByText("Necesito ánimo").click();
  await expect(owl).toHaveAttribute("data-pose", "11");
  await page.keyboard.press("Escape");
  await expect(page.getByText("Mostrar a ARIA")).toBeFocused();
  await page.goto("/clases.html");
  await expect(owl).toBeHidden();
  await page.getByText("Mostrar a ARIA").click();
  await expect(page.locator(".aq-text")).toContainText("0 de 28");
  await page.goto("/nvda-imagenes.html?curso=1");
  await page.selectOption("#pick", "datos");
  await page.getByText("Dame una pista").click();
  await expect(page.locator(".aq-text")).toContainText("Pulsa T");
  await page.selectOption("#pick", "accion");
  await expect(owl).toHaveAttribute("data-pose", "3");
});
test("Ayuda automática tras un error sin mover el foco, desactivación y reactivación", async ({
  page,
}) => {
  await page.goto("/clases.html");
  await page.selectOption("#modo", "1");
  const incorrecta = page.locator("#opciones button").first();
  await incorrecta.focus();
  await page.keyboard.press("Enter");
  await expect(incorrecta).toBeFocused();
  await expect(page.locator(".aq-advice")).toHaveCount(1);
  await page.getByRole("button", { name: "Ocultar a ARIA" }).click();
  await expect(page.locator(".aq-advice")).toHaveCount(0);
  await page.reload();
  await expect(page.locator(".aq-body")).toBeHidden();
  await page.selectOption("#modo", "1");
  await incorrecta.click();
  await expect(page.locator("#respuesta")).toContainText("Revisa");
  await expect(page.locator(".aq-reaction")).toBeHidden();
  await expect(page.locator(".aq-advice")).toHaveCount(0);
  await page.getByText("Mostrar a ARIA").focus();
  await page.keyboard.press("Space");
  await page.reload();
  await expect(page.locator(".aq-body")).toBeVisible();
});
test("Pista automática del laboratorio y ayuda en Fundamentos", async ({
  page,
}) => {
  await page.goto("/nvda-imagenes.html?curso=1");
  await page.locator("#quiz input").first().check();
  await page.click("#quiz button");
  await expect(page.locator(".aq-advice")).toContainText("flecha");
  await page.goto("/");
  await page.selectOption("#index", "12");
  await page.locator('#quiz button[data-correct="false"]').first().click();
  await expect(page.locator(".aq-advice")).toHaveCount(1);
});
