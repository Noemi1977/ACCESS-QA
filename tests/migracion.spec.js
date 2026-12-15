const { test, expect } = require("@playwright/test");

test("Migra el formato anterior, crea una copia y conserva la incidencia", async ({
  page,
}) => {
  await page.goto("/");
  const original = JSON.stringify({
    i: 2,
    notes: { 2: "Mi prueba" },
    done: { 0: true },
  });
  await page.evaluate(
    (valor) => {
      localStorage.setItem("aq.curso.v1", valor);
      localStorage.setItem("aq.issue.steps", "Paso guardado");
    },
    original,
  );
  await page.reload();
  await expect(page.locator("#percent")).toHaveText("5 %");
  const datos = await page.evaluate(() => ({
    curso: JSON.parse(localStorage.getItem("aq.curso.v1")),
    copia: localStorage.getItem("aq.curso.v1.backup"),
    pasos: localStorage.getItem("aq.issue.steps"),
  }));
  expect(datos.curso.version).toBe(2);
  expect(datos.curso.answers).toEqual({});
  expect(datos.curso.done).toEqual({ 0: true });
  expect(datos.curso.notes).toEqual({ 2: "Mi prueba" });
  expect(datos.copia).toBe(original);
  expect(datos.pasos).toBe("Paso guardado");
});

test("Un índice fuera de rango se recorta al último tema", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem("aq.curso.v1", JSON.stringify({ i: 40 })),
  );
  await page.reload();
  await expect(page.locator("#index")).toHaveValue("21");
});

test("No se sobrescribe una copia de seguridad existente", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.setItem("aq.curso.v1", JSON.stringify({ i: 1 }));
    localStorage.setItem("aq.curso.v1.backup", "copia-antigua");
  });
  await page.reload();
  expect(
    await page.evaluate(() => localStorage.getItem("aq.curso.v1.backup")),
  ).toBe("copia-antigua");
});

test("Un JSON dañado no rompe la carga ni crea copia", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.setItem("aq.curso.v1", "{roto"));
  await page.reload();
  await expect(page.locator("#percent")).toHaveText("0 %");
  await expect(page.locator("#index")).toHaveValue("0");
  expect(
    await page.evaluate(() => localStorage.getItem("aq.curso.v1.backup")),
  ).toBeNull();
});
