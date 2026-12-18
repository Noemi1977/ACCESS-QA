module.exports = async function prepararClases(page, completo) {
  await page.evaluate((completo) => {
    const datos = {};
    ["icono", "adorno", "graficos", "resumen", "reto"].forEach(
      (id) => (datos["c1-" + id] = true),
    );
    document.querySelectorAll("#dos details").forEach((d, i) => {
      datos["c2-" + d.id] = true;
      datos[d.id] = completo || i !== 8;
    });
    for (const id of [
      "titulo",
      "regiones",
      "teclado",
      "idioma",
      "expansion",
      "seleccion",
      "error",
      "anuncio",
      "zoom",
      "sesion",
    ])
      datos["c3-" + id] = true;
    document
      .querySelectorAll("#tres details[id^=aria-]")
      .forEach((d) => (datos[d.id] = true));
    for (const id of [
      "lang",
      "partes",
      "rol",
      "estado",
      "ayudas",
      "contraste",
      "rotor",
      "imagenes",
      "talkback",
      "incidencia",
    ])
      datos["c4-" + id] = true;
    document
      .querySelectorAll("#cuatro details[id]")
      .forEach((d) => (datos[d.id] = true));
    localStorage.setItem("aq.clases.v1", JSON.stringify(datos));
    localStorage.setItem(
      "aq.nvda.imagenes.v1",
      JSON.stringify(
        Object.fromEntries(
          ["contexto", "decoracion", "accion", "datos", "captcha"].map((id) => [
            id,
            { verdict: 1 },
          ]),
        ),
      ),
    );
  }, completo);
};
