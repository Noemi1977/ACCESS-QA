const { test, expect } = require("@playwright/test");

const TEMAS = Array.from({ length: 10 }, (_, posicion) => 12 + posicion);

function luminancia(rgb) {
  const canales = rgb.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
  const lineal = canales.map((valor) => {
    const v = valor / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * lineal[0] + 0.7152 * lineal[1] + 0.0722 * lineal[2];
}

function contraste(frente, fondo) {
  const a = luminancia(frente);
  const b = luminancia(fondo);
  const claro = Math.max(a, b);
  const oscuro = Math.min(a, b);
  return (claro + 0.05) / (oscuro + 0.05);
}

async function colorDe(page, selector, propiedad) {
  return page
    .locator(selector)
    .first()
    .evaluate((nodo, prop) => getComputedStyle(nodo)[prop], propiedad);
}

test("Los diez temas nuevos tienen teoría, comparativa y referencias oficiales", async ({
  page,
}) => {
  await page.goto("/");
  for (const indice of TEMAS) {
    await page.locator("#index").selectOption(String(indice));
    await expect(page.locator("#topicExtra .compare-card")).toHaveCount(2);
    await expect(page.locator("#quiz fieldset")).toHaveCount(5);
    expect(await page.locator("#theory p").count()).toBeGreaterThanOrEqual(2);
    await expect(page.locator("#question")).toBeHidden();
    const urls = await page
      .locator("#refs a")
      .evaluateAll((enlaces) => enlaces.map((a) => a.href));
    expect(urls.length).toBeGreaterThan(0);
    urls.forEach((url) => expect(url.startsWith("https://www.w3.org/")).toBe(true));
  }
});

test("El cuestionario guarda la respuesta y marca la lección", async ({ page }) => {
  await page.goto("/");
  await page.locator("#index").selectOption("12");
  const correcta = page.locator('#quiz button[data-correct="true"]').first();
  await correcta.click();
  await expect(page.locator("#quiz .quiz-feedback").first()).toContainText(
    "Correcto.",
  );
  await expect(page.locator("#score")).toContainText("1 de 22 superadas");
  await page.reload();
  await page.locator("#index").selectOption("12");
  await expect(page.locator("#quiz .quiz-feedback").first()).toContainText(
    "Correcto.",
  );
  await expect(
    page.locator('#quiz button[aria-pressed="true"]'),
  ).toHaveCount(1);
});

test("Los apuntes de un tema nuevo persisten", async ({ page }) => {
  await page.goto("/");
  await page.locator("#index").selectOption("13");
  await page.locator("#note").fill("Comparar lector y teclado");
  await page.reload();
  await expect(page.locator("#index")).toHaveValue("13");
  await expect(page.locator("#note")).toHaveValue("Comparar lector y teclado");
});

test("La voz se detiene al cambiar de lección", async ({ page }) => {
  await page.addInitScript(() => {
    window.__spoken = [];
    function Utterance(texto) {
      this.text = texto;
    }
    Object.defineProperty(window, "SpeechSynthesisUtterance", {
      configurable: true,
      value: Utterance,
    });
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      value: {
        cancel() {},
        speak(utterance) {
          window.__spoken.push(utterance.text);
        },
      },
    });
  });
  await page.goto("/");
  await page.locator("#index").selectOption("12");
  await page.locator("#speak").click();
  await page.waitForFunction(() => window.__spoken.length > 0);
  await expect(page.locator("#voice")).toContainText("Lectura");
  await page.locator("#index").selectOption("13");
  await expect(page.locator("#voice")).toHaveText("");
});

test("Teclado: se puede enfocar y activar una opción con Intro", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("#index").selectOption("12");
  const correcta = page.locator('#quiz button[data-correct="true"]').first();
  await correcta.focus();
  await expect(correcta).toBeFocused();
  const contorno = await correcta.evaluate(
    (nodo) => getComputedStyle(nodo).outlineStyle,
  );
  expect(contorno).not.toBe("none");
  await page.keyboard.press("Enter");
  await expect(page.locator("#quiz .quiz-feedback").first()).toContainText(
    "Correcto.",
  );
});

test("Contraste suficiente en comparativas y cuestionario", async ({ page }) => {
  await page.goto("/");
  await page.locator("#index").selectOption("12");
  const selectores = [
    ".compare-incorrecto .compare-demo",
    ".compare-correcto .compare-demo",
    ".compare-card small",
    ".quiz-option",
    ".quiz-feedback",
  ];
  for (const selector of selectores) {
    const colores = await page.locator(selector).first().evaluate((nodo) => {
      const fondoEfectivo = (actual) => {
        while (actual) {
          const fondo = getComputedStyle(actual).backgroundColor;
          if (fondo && fondo !== "rgba(0, 0, 0, 0)" && fondo !== "transparent")
            return fondo;
          actual = actual.parentElement;
        }
        return "rgb(255, 255, 255)";
      };
      return [getComputedStyle(nodo).color, fondoEfectivo(nodo)];
    });
    expect(
      contraste(colores[0], colores[1]),
      selector + " (" + colores.join(" sobre ") + ")",
    ).toBeGreaterThanOrEqual(4.5);
  }
});

for (const width of [320, 390, 1280])
  test("Los temas nuevos no desbordan a " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 820 });
    await page.goto("/");
    for (const indice of [12, 16, 21]) {
      await page.locator("#index").selectOption(String(indice));
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
  });
