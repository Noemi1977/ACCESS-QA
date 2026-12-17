const { test, expect } = require("@playwright/test");
const Axe = require("@axe-core/playwright").default;
test("Teclado, pista, vuelta a la portada y final sin perder la Academia", async ({
  page,
}) => {
  await page.goto("/");
  const prev = await page.evaluate(() => localStorage.getItem("aq.curso.v1"));
  await page.getByRole("link", { name: "El club de ARIA" }).click();
  const tecla = (key) => page.keyboard.press(key);
  await page.focus("#sigue");
  for (let i = 1; i <= 3; i++) {
    await tecla("Enter");
    await expect(page.locator("#titulo")).toBeFocused();
    await tecla("Tab");
  }
  await tecla("Space");
  await tecla("Enter");
  await expect(page.locator("#pista")).toContainText("¿Qué botón");
  await tecla("Tab");
  await tecla("Enter");
  await expect(page.locator("#pista")).toContainText("sí llegó");
  await tecla("Tab");
  await tecla("Enter");
  await expect(page.locator("#titulo")).toHaveText("La idea de Bruno");
  await page.reload();
  await page.click("#sigue");
  await expect(page.locator("#paso")).toContainText("4 de 6");
  await tecla("Tab");
  await tecla("Enter");
  await expect(page.locator("#pista")).toContainText("color");
  await tecla("Tab");
  await tecla("Enter");
  await tecla("Tab");
  await expect(page.getByRole("button", { name: "Mapa" })).toBeFocused();
  await tecla("Tab");
  await expect(page.getByRole("button", { name: "Apuntarme" })).toBeFocused();
  await tecla("Enter");
  await expect(page.locator("#titulo")).toContainText("estrellas");
  await page.click("#inicio");
  await page.reload();
  await expect(page.locator("#paso")).toContainText("resuelto");
  expect(
    await page.evaluate(() => localStorage.getItem("aq.curso.v1")),
  ).toEqual(prev);
});
test("Ajustes, contraste, 320 px y recorrido táctil con letra doble", async ({
  browser,
}) => {
  const p = await browser.newPage({
    viewport: { width: 320, height: 680 },
    hasTouch: true,
  });
  await p.goto("http://127.0.0.1:4173/club.html");
  const ancho = async () =>
    expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(
      320,
    );
  await p.tap("#ajustes");
  await p.selectOption("#letra", "200");
  await p.selectOption("#tema", "oscuro");
  await p.check("#simple");
  await p.check("#espacio");
  await ancho();
  await p.keyboard.press("Escape");
  await expect(p.locator("#ajustes")).toBeFocused();
  await p.reload();
  await expect(p.locator("figure")).toBeHidden();
  await expect(p.locator("html")).toHaveAttribute("data-tema", "oscuro");
  for (const selector of [
    "#sigue",
    "#sigue",
    "#sigue",
    "#reto button",
    "#reto button",
    "#pregunta button:nth-child(2)",
    "#reto button:nth-child(2)",
    "#reto button:nth-child(2)",
  ]) {
    await ancho();
    await p.tap(selector);
  }
  await ancho();
  await expect(p.locator("#titulo")).toContainText("estrellas");
  await p.close();
});
test("axe en portada, ajustes y misión", async ({ page }) => {
  await page.goto("/club.html");
  for (const steps of [
    [],
    ["#ajustes"],
    ["#cerrar", "#sigue", "#sigue", "#sigue", "#reto button", "#reto button"],
  ]) {
    for (const s of steps) await page.click(s);
    const r = await new Axe({ page }).analyze();
    expect(
      r.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    ).toEqual([]);
  }
});
test("Narración opcional, pausa, cancelación y ritmo con voz simulada", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.SpeechSynthesisUtterance = class {
      constructor(text) {
        this.text = text;
      }
    };
    Object.defineProperty(window, "speechSynthesis", {
      value: {
        speak(t) {
          this.actual = t;
        },
        cancel() {
          this.actual = null;
        },
        pause() {
          this.paused = true;
        },
        resume() {
          this.paused = false;
        },
      },
    });
  });
  await page.goto("/club.html");
  await page.click("#escuchar");
  await page.click("#pausa");
  await expect(page.locator("#pausa")).toHaveText("Continuar lectura");
  await page.click("#pausa");
  await page.click("#escuchar");
  await page.click("#ajustes");
  await page.selectOption("#ritmo", "0.7");
  await page.check("#voz");
  await page.click("#cerrar");
  await page.click("#sigue");
  expect(await page.evaluate(() => speechSynthesis.actual.rate)).toBe(0.7);
  expect(await page.evaluate(() => speechSynthesis.actual.text)).toContain(
    "Bruno",
  );
});
test("Cada personaje tiene voz y la ayuda sigue los dos saltos", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.SpeechSynthesisUtterance = class {
      constructor(text) {
        this.text = text;
      }
    };
    Object.defineProperty(window, "speechSynthesis", {
      value: {
        getVoices() {
          return ["Elvira", "Pablo", "Mónica"].map((name) => ({
            name,
            voiceURI: name,
            lang: "es-ES",
          }));
        },
        speak(t) {
          this.actual = t;
        },
        cancel() {
          this.actual = null;
        },
      },
    });
  });
  await page.goto("/club.html");
  await page.click("#ajustes");
  await page.click("#configVoces summary");
  await page.click('[data-muestra="bruno"]');
  const actual = () => page.evaluate(() => speechSynthesis.actual.voice.name);
  expect(await actual()).toBe("Pablo");
  await page.check("#voz");
  await page.click("#cerrar");
  await page.click("#sigue");
  expect(await actual()).toBe("Mónica");
  await page.evaluate(() => speechSynthesis.actual.onend());
  expect(await actual()).toBe("Pablo");
  await page.evaluate(() => speechSynthesis.actual.onend());
  expect(await actual()).toBe("Elvira");
  await page.click("#sigue");
  await page.click("#sigue");
  await page.click("#reto button");
  await expect(page.locator("#camino [aria-current]")).toHaveText("Mapa");
  await page.click("#reto button");
  await expect(page.locator("#camino [aria-current]")).toHaveText("Salir");
  expect(await page.evaluate(() => speechSynthesis.actual.text)).toContain(
    "Mapa. Apuntarme. Salir.",
  );
  await page.click(".repetir");
  await expect(page.locator("#pregunta")).toHaveCount(0);
  await page.click("#ajustes");
  await page.selectOption("#voz-bruno", "Mónica");
  await page.reload();
  await expect(page.locator("#voz-bruno")).toHaveValue("Mónica");
});
