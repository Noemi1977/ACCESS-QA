(() => {
  const $ = (id) => document.getElementById(id);
  const paginas = [
    ["El club de ARIA", ["narrador", "El misterio del botón invisible"]],
    [
      "Una noche en el bosque",
      [
        "narrador",
        "Bruno ha dibujado un mapa de las estrellas. Esta noche quiere enseñárselo a ARIA en la casa del árbol.",
      ],
      ["bruno", "¡Mira, ARIA! La estrella más brillante tiene forma de erizo."],
      [
        "aria",
        "¡Y la de al lado parece una búhita! Vamos a apuntarnos para verlas.",
      ],
    ],
    [
      "Un salto muy raro",
      [
        "bruno",
        "Yo uso el teclado. Cada vez que pulso la tecla Tab, un marco salta de un botón a otro.",
      ],
      ["aria", "Ese marco se llama foco. Te dice qué botón puedes usar."],
      [
        "bruno",
        "¡Qué raro! Hay tres botones, pero el marco solo visita dos. ¿Me ayudas a descubrir cuál se salta?",
      ],
    ],
    [
      "Sigue la pista",
      [
        "aria",
        "Fíjate en los tres nombres. Vamos a seguir los saltos del marco de Bruno.",
      ],
    ],
    [
      "La idea de Bruno",
      ["bruno", "¡Eso es! Veo «Apuntarme», pero la tecla Tab se lo salta."],
      [
        "aria",
        "¿Qué podemos cambiar para que Bruno llegue al botón con su teclado?",
      ],
    ],
    [
      "La prueba final",
      ["aria", "¡Buena idea! Ya hemos arreglado el botón. Vamos a probarlo."],
      ["bruno", "¡Esta vez quiero apuntarme yo!"],
    ],
    [
      "¡Dos plazas bajo las estrellas!",
      ["bruno", "¡Funciona! Ahora puedo apuntarme con mi teclado."],
      [
        "narrador",
        "En la casa del árbol, Bruno une tres estrellas en su mapa.",
      ],
      ["bruno", "A ver, ARIA, ¿qué ves?"],
      ["aria", "¡Una tecla gigante!"],
      [
        "narrador",
        "Has resuelto el misterio. Un botón puede estar a la vista y ser invisible para el teclado. ¿Qué otro botón probarías en casa?",
      ],
    ],
  ];
  const papeles = {
    narrador: {
      nombre: "Narración",
      tono: 1,
      ritmo: 1,
      muestra: "Aquella noche, el bosque se llenó de estrellas.",
    },
    aria: {
      nombre: "ARIA",
      tono: 1.04,
      ritmo: 0.97,
      muestra: "¡Hola! Soy Aria. ¿Buscamos la primera pista?",
    },
    bruno: {
      nombre: "Bruno",
      tono: 1.13,
      ritmo: 1.04,
      muestra: "¡Soy Bruno! ¿Has visto mi mapa de las estrellas?",
    },
  };
  const clave = "aq.club.v1";
  let datos = {};
  try {
    const valor = JSON.parse(localStorage.getItem(clave));
    if (valor && typeof valor === "object" && !Array.isArray(valor))
      datos = valor;
  } catch {}
  function guardar() {
    try {
      localStorage.setItem(clave, JSON.stringify(datos));
    } catch {
      $("guardado").textContent =
        "Puedes seguir jugando. Al cerrar esta página no se guardarán los cambios.";
    }
  }
  const vozDisponible =
    !!window.speechSynthesis && !!window.SpeechSynthesisUtterance;
  let lectura = null,
    voces = [],
    automaticas = {};
  const actores = Object.keys(papeles);
  function actualizarVoces() {
    voces = (speechSynthesis.getVoices?.() || []).filter((v) =>
      /^es([-_]|$)/i.test(v.lang),
    );
    const puntuacion = (v) =>
      (/natural|neural|premium|enhanced|mejorada/i.test(v.name) ? 6 : 0) +
      (/^es[-_]ES/i.test(v.lang) ? 3 : 0) +
      (v.default ? 1 : 0);
    voces.sort((a, b) => puntuacion(b) - puntuacion(a));
    const libres = [...voces];
    for (const actor of ["aria", "bruno", "narrador"]) {
      const preferida =
        actor === "bruno"
          ? /pablo|jorge|álvaro|alvaro|diego|carlos|miguel|martín|andrés|raul|raúl/i
          : /elvira|mónica|monica|lucía|lucia|helena|paulina|sabina|dalia|laura|maría|maria/i;
      const indice = libres.findIndex((v) => preferida.test(v.name));
      automaticas[actor] = libres.splice(Math.max(0, indice), 1)[0] || voces[0];
      const sel = $("voz-" + actor);
      const asignada = automaticas[actor];
      sel.replaceChildren(
        new Option(
          asignada ? "Automática · " + asignada.name : "Voz del dispositivo",
          "",
        ),
      );
      for (const v of voces)
        sel.add(new Option(v.name + " · " + v.lang, v.voiceURI));
      if (voces.some((v) => v.voiceURI === datos[sel.id]))
        sel.value = datos[sel.id];
    }
    $("infoVoz").textContent =
      voces.length >= 3
        ? "Puedes elegir una voz distinta para cada personaje."
        : voces.length
          ? "Hay menos de tres voces en español. Algunos personajes compartirán voz, con distinto tono y ritmo."
          : "Usaremos la voz del dispositivo si está disponible. Puedes leer el cuento sin sonido.";
  }
  function detener() {
    if (lectura) {
      lectura = null;
      speechSynthesis.cancel();
      if (speechSynthesis.paused) speechSynthesis.resume();
    }
    $("escuchar").querySelector("span").textContent = "Escuchar";
    $("pausa").hidden = true;
    $("pausa").textContent = "Pausar";
    for (const boton of document.querySelectorAll("[data-muestra]"))
      boton.textContent = "Probar";
    document.querySelector(".hablando")?.classList.remove("hablando");
  }
  function leer(turnos, muestra = null) {
    detener();
    $("audio").textContent = $("avisoVoz").textContent = "";
    if (!vozDisponible) return;
    const sesion = { muestra };
    lectura = sesion;
    if (muestra) muestra.textContent = "Detener";
    else {
      $("escuchar").querySelector("span").textContent = "Detener lectura";
      $("pausa").hidden = false;
    }
    function fin(error) {
      if (lectura !== sesion) return;
      const enfocar = document.activeElement === $("pausa");
      lectura = null;
      detener();
      if (enfocar) $("escuchar").focus();
      if (error)
        $(muestra ? "avisoVoz" : "audio").textContent =
          "No se ha podido reproducir esta voz. Prueba otra en A mi manera.";
    }
    function siguiente() {
      if (lectura !== sesion) return;
      document.querySelector(".hablando")?.classList.remove("hablando");
      if (!turnos.length) return fin(false);
      const [actor, texto, nodo] = turnos.shift();
      const perfil = papeles[actor];
      const frase = new SpeechSynthesisUtterance(
        texto.replace(/\bARIA\b/g, "Aria").replace(/\bTab\b/g, "tabulador"),
      );
      const voz =
        voces.find((v) => v.voiceURI === $("voz-" + actor).value) ||
        automaticas[actor];
      if (voz) frase.voice = voz;
      frase.lang = voz?.lang || "es-ES";
      frase.rate = Number($("ritmo").value) * perfil.ritmo;
      frase.pitch = perfil.tono;
      sesion.frase = frase;
      nodo?.classList.add("hablando");
      frase.onend = siguiente;
      frase.onerror = () => fin(true);
      try {
        speechSynthesis.speak(frase);
      } catch {
        fin(true);
      }
    }
    siguiente();
  }
  function instrucciones() {
    const opciones =
      $("pregunta") || ([4, 5].includes(pagina) ? $("reto") : null);
    const texto = $("pista").textContent;
    if (!opciones) return texto;
    return (
      texto +
      " Puedes elegir. " +
      [...opciones.querySelectorAll("button")]
        .map((b) => b.textContent)
        .join(". ") +
      "."
    );
  }
  function escuchar() {
    const turnos = paginas[pagina]
      .slice(1)
      .map(([actor, texto], i) => [actor, texto, $("historia").children[i]]);
    if ($("pista").textContent) turnos.push(["aria", instrucciones()]);
    return leer(turnos);
  }
  if (vozDisponible) {
    for (const [actor, perfil] of Object.entries(papeles)) {
      const fila = document.createElement("div"),
        etiqueta = document.createElement("label"),
        sel = document.createElement("select"),
        b = document.createElement("button");
      sel.id = "voz-" + actor;
      etiqueta.append(perfil.nombre, sel);
      b.textContent = "Probar";
      b.dataset.muestra = actor;
      b.setAttribute("aria-describedby", "rol-" + actor);
      const nombre = document.createElement("span");
      nombre.id = "rol-" + actor;
      nombre.hidden = true;
      nombre.textContent = perfil.nombre;
      b.onclick = () =>
        lectura?.muestra === b ? detener() : leer([[actor, perfil.muestra]], b);
      sel.onchange = () => {
        detener();
        datos[sel.id] = sel.value;
        guardar();
      };
      fila.append(etiqueta, b, nombre);
      $("voces").append(fila);
    }
    actualizarVoces();
    speechSynthesis.addEventListener?.("voiceschanged", actualizarVoces);
  } else {
    $("escuchar").hidden = $("configVoces").hidden = true;
    $("voz").disabled = $("ritmo").disabled = true;
    $("infoVoz").textContent =
      "Este navegador no ofrece narración. Puedes leer todo el cuento en pantalla.";
  }
  $("escuchar").onclick = () => (lectura ? detener() : escuchar());
  $("pausa").onclick = () => {
    if (speechSynthesis.paused) {
      speechSynthesis.resume();
      $("pausa").textContent = "Pausar";
    } else {
      speechSynthesis.pause();
      $("pausa").textContent = "Continuar lectura";
    }
  };
  window.addEventListener("pagehide", detener);
  function aplicar() {
    document.documentElement.style.fontSize = $("letra").value + "%";
    document.documentElement.dataset.tema = $("tema").value;
    for (const id of ["simple", "espacio"])
      document.body.classList.toggle(id, $(id).checked);
  }
  for (const c of document.querySelectorAll(".prefs input, .prefs select")) {
    if (c.type === "checkbox") c.checked = datos[c.id] === true;
    else if ([...c.options].some((o) => o.value === datos[c.id]))
      c.value = datos[c.id];
    c.onchange = () => {
      datos[c.id] = c.type === "checkbox" ? c.checked : c.value;
      if (c.id === "voz" && !c.checked) detener();
      aplicar();
      guardar();
    };
  }
  aplicar();
  function ajustar(abierto) {
    $("opciones").hidden = !abierto;
    $("ajustes").setAttribute("aria-expanded", String(abierto));
    if (abierto) {
      detener();
      $("letra").focus();
    } else {
      detener();
      $("ajustes").focus();
    }
  }
  $("ajustes").onclick = () => ajustar($("opciones").hidden);
  $("cerrar").onclick = () => ajustar(false);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("opciones").hidden) ajustar(false);
  });
  let pagina = 0;
  function guia(texto) {
    $("pista").textContent = texto;
  }
  function pista(texto) {
    detener();
    guia(texto);
    $("pista").scrollIntoView({ block: "nearest" });
    if ($("voz").checked) leer([["aria", instrucciones()]]);
  }
  function investigar() {
    const nombres = ["Mapa", "Apuntarme", "Salir"];
    const camino = document.createElement("ol");
    camino.id = "camino";
    camino.setAttribute("aria-label", "La pantalla de Bruno");
    for (const nombre of nombres) {
      const casilla = document.createElement("li");
      casilla.textContent = nombre;
      camino.append(casilla);
    }
    $("pantalla").append(camino);
    let paso = 0;
    guia("Pulsa «Dar un salto» y descubre dónde cae el marco.");
    const avanzar = opcion("Dar un salto", () => {
      if (paso === 2) {
        $("pregunta").remove();
        paso = 0;
      }
      const marca = camino.children[paso === 0 ? 0 : 2];
      for (const item of camino.children) item.removeAttribute("aria-current");
      marca.setAttribute("aria-current", "step");
      paso++;
      if (paso === 1) {
        avanzar.className = "principal";
        avanzar.textContent = "Dar otro salto";
        pista(
          "Primero, «Mapa». Pulsa «Dar otro salto» y fíjate en el siguiente nombre.",
        );
      } else {
        avanzar.className = "repetir";
        avanzar.textContent = "Repetir los saltos";
        const grupo = document.createElement("div");
        grupo.id = "pregunta";
        $("reto").append(grupo);
        for (const nombre of nombres) {
          const b = opcion(nombre, () =>
            nombre === "Apuntarme"
              ? mostrar(4)
              : pista(
                  "Bruno sí llegó a «" +
                    nombre +
                    "». Prueba con el nombre que hay entre «Mapa» y «Salir».",
                ),
          );
          b.className = "principal";
          grupo.append(b);
        }
        pista(
          "De «Mapa» pasó a «Salir». ¿Qué botón se saltó? Elige su nombre.",
        );
      }
    });
    avanzar.className = "principal";
  }
  function opcion(texto, accion) {
    const b = document.createElement("button");
    b.textContent = texto;
    b.onclick = accion;
    $("reto").append(b);
    return b;
  }
  function parrafo(id, texto) {
    const p = document.createElement("p");
    p.textContent = texto;
    $(id).append(p);
    return p;
  }
  function mostrar(n, inicial = false) {
    detener();
    pagina = n;
    const [titulo, ...lineas] = paginas[n];
    const final = n === paginas.length - 1;
    if (n) {
      datos.pagina = n;
      if (final) datos.terminado = true;
      guardar();
    }
    const continuar =
      !n &&
      Number.isInteger(datos.pagina) &&
      datos.pagina > 0 &&
      datos.pagina < paginas.length - 1;
    document.body.classList.toggle("portada", !n);
    $("paso").textContent = n
      ? "El club de ARIA · " + n + " de 6"
      : datos.terminado
        ? "Misterio resuelto · Aventura 1"
        : "Aventura 1";
    $("titulo").textContent = titulo;
    if (!n) {
      const aria = document.createElement("strong");
      aria.textContent = "ARIA";
      $("titulo").replaceChildren("El club de ", aria);
    }
    $("historia").replaceChildren();
    for (const [actor, texto] of lineas) {
      const p = parrafo("historia", texto);
      if (actor !== "narrador") {
        const nombre = document.createElement("strong");
        nombre.textContent = papeles[actor].nombre + " · ";
        p.prepend(nombre);
      }
    }
    $("pantalla").replaceChildren();
    $("pista").textContent = $("audio").textContent = "";
    $("reto").replaceChildren();
    $("inicio").hidden = !n;
    $("atras").hidden = n === 0;
    $("sigue").hidden = n === 3 || n === 4 || n === 5;
    $("sigue").textContent = final
      ? "Leer de nuevo"
      : n
        ? "Siguiente"
        : continuar
          ? "Continuar en la página " + datos.pagina
          : datos.terminado
            ? "Volver a jugar"
            : "Empezar la aventura";
    $("sigue").onclick = () =>
      mostrar(final ? 1 : continuar ? datos.pagina : n + 1);
    if (continuar) opcion("Empezar desde el principio", () => mostrar(1));
    const ayudas = [
      continuar
        ? "Pulsa «Continuar» para volver a tu pista, o empieza otra vez."
        : "Ayuda a Bruno a descubrir qué botón se salta su teclado. " +
          (datos.terminado
            ? "Pulsa «Volver a jugar»."
            : "Toca «Empezar la aventura» o llega con Tab y pulsa Intro."),
      "Pulsa «Seguir el cuento» para ver qué descubre Bruno.",
      "Pulsa «Investigar con Bruno». Luego probarás los saltos paso a paso.",
      "",
      "Elige una de las dos ideas. Puedes probar las dos.",
      "Toca «Apuntarme». Si usas teclado, pulsa Tab hasta «Mapa», otra vez hasta «Apuntarme» y después Intro.",
      "¡Misterio resuelto! Puedes leerlo de nuevo o volver a la portada.",
    ];
    guia(ayudas[n]);
    if (n === 1) $("sigue").textContent = "Seguir el cuento";
    if (n === 2) $("sigue").textContent = "Investigar con Bruno";
    if (n === 3) investigar();
    if (n === 4) {
      opcion("Pintar el botón de amarillo", () =>
        pista(
          "Cambiar el color no cambia el recorrido de Tab. ¿Qué podemos hacer para que el teclado llegue al botón?",
        ),
      );
      opcion("Hacer que Tab llegue a «Apuntarme»", () => mostrar(5));
    }
    if (n === 5) {
      opcion("Mapa", () =>
        pista("El mapa está listo. El siguiente botón sirve para apuntarse."),
      );
      opcion("Apuntarme", () => mostrar(6));
      opcion("Salir", () =>
        pista(
          "En esta prueba seguimos en el cuento. Vuelve un botón con Mayús y Tab o elige «Apuntarme».",
        ),
      );
    }
    if (!inicial) {
      $("titulo").focus();
      $("titulo").scrollIntoView({ block: "center" });
      if ($("voz").checked) escuchar();
    }
  }
  $("inicio").onclick = () => mostrar(0);
  $("atras").onclick = () => mostrar(pagina - 1);
  mostrar(0, true);
})();
