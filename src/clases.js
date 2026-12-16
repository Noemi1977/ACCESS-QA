(() => {
  const el = (id) => document.getElementById(id);
  let intentos = 0;
  el("intento").onclick = () => {
    intentos++;
    el("veces").textContent =
      intentos === 1 ? "1 intento" : intentos + " intentos";
  };
  el("formulario").onsubmit = (e) => {
    e.preventDefault();
    const campo = el("correo");
    const error = campo.validity.valueMissing
      ? "Escribe tu correo electrónico."
      : campo.validity.typeMismatch
        ? "Revisa el correo. Incluye una dirección con @ y dominio, como ana@example.org."
        : "";
    el("errores").hidden = !error;
    el("error").textContent = el("volver").textContent = error;
    campo.setAttribute("aria-describedby", error ? "error ayuda" : "ayuda");
    campo.setAttribute("aria-invalid", String(!!error));
    el("confirmacion").textContent = error
      ? ""
      : "Formato válido. Simulación completada sin enviar datos.";
    if (error) el("errores").focus();
  };
  const guias = {
    "NVDA en la web": [
      [
        "NVDA + F7",
        "Lista de elementos. Elige enlaces, encabezados, campos de formulario, botones o regiones.",
      ],
      ["NVDA + Espacio", "Alternar entre modo foco y modo exploración."],
      ["G", "Gráficos e imágenes"],
      ["H", "Encabezados"],
      ["1 a 6", "Encabezado del nivel elegido"],
      ["L", "Listas"],
      ["I", "Elemento de lista"],
      ["D", "Regiones"],
      ["T", "Tablas"],
      ["Ctrl + Alt + flechas", "Moverse entre celdas de una tabla"],
      ["F", "Campos de formulario"],
      ["E", "Cuadros de edición"],
      ["B", "Botones"],
      ["K", "Enlaces"],
    ],
    "Navegador y teclado": [
      ["Tab", "Avanzar al siguiente control"],
      ["Mayús + Tab", "Retroceder al control anterior"],
      ["Intro", "Seguir un enlace o activar un botón"],
      ["Espacio", "Activar un botón o marcar una casilla"],
      [
        "Flechas",
        "Cambiar la opción de un grupo de botones de radio con el foco dentro",
      ],
      ["Esc", "Cerrar un diálogo cuando admite esta tecla"],
    ],
  };
  const normal = (t) =>
    t
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  function filtrar() {
    const q = normal(el("buscar").value.trim());
    let total = 0;
    el("grupos").replaceChildren();
    for (const [nombre, filas] of Object.entries(guias)) {
      const lista = document.createElement("dl");
      for (const [tecla, accion] of filas) {
        if (!normal([nombre, tecla, accion].join(" ")).includes(q)) continue;
        const dt = document.createElement("dt"),
          dd = document.createElement("dd");
        dt.textContent = tecla;
        dd.textContent = accion;
        lista.append(dt, dd);
        total++;
      }
      if (lista.childElementCount) {
        const titulo = document.createElement("h3");
        titulo.textContent = nombre;
        el("grupos").append(titulo, lista);
      }
    }
    el("total").textContent = total
      ? total + " coincidencias"
      : "Sin coincidencias. Prueba otra palabra.";
  }
  el("buscar").oninput = filtrar;
  filtrar();

  const clase1 = [
    [
      "¿Qué debería comunicar la imagen de un botón de descarga sin texto?",
      ["El color del icono", "La acción de descargar"],
      1,
      "El nombre debe explicar qué ocurrirá al pulsarlo.",
    ],
    [
      "Una estrella solo adorna un título. ¿Qué alt usas?",
      ['alt=""', 'alt="estrella amarilla"'],
      0,
      "El alt vacío evita repetir decoración al leer.",
    ],
    [
      "¿Qué tecla de NVDA recorre gráficos en exploración?",
      ["T", "G"],
      1,
      "G avanza y Mayús + G retrocede. T busca tablas.",
    ],
    [
      "¿Cómo compartes los datos de un gráfico complejo?",
      ["Con un resumen y una tabla cercana", "Solo con el nombre del archivo"],
      0,
      "Los valores deben poder consultarse sin interpretar el dibujo.",
    ],
    [
      "El registro exige reconocer una foto. ¿Qué pruebas?",
      [
        "Solo el tamaño de la foto",
        "Si hay alternativas que permiten completar el registro",
      ],
      1,
      "La comprobación debe incluir el final del proceso.",
    ],
  ];
  const clase2 = [
    [
      "El título de una sección está en negrita y falta en NVDA + F7. ¿Qué revisas?",
      ["Su marcado de encabezado", "La fuente utilizada"],
      0,
      "La estructura debe poder reconocerse sin depender del estilo.",
    ],
    [
      "¿Qué estructura asocia un término con su definición?",
      ["Una serie de guiones", "dl con dt y dd"],
      1,
      "El marcado expresa la relación entre término y descripción.",
    ],
    [
      "Dos menús con funciones diferentes se anuncian igual. ¿Qué sugieres?",
      ["Poner nombres que distingan sus funciones", "Ocultar uno al lector"],
      0,
      "El nombre ayuda a elegir el destino en la lista de regiones.",
    ],
    [
      "Hay dos lunes en la tabla. ¿Qué identifica la celda con precisión?",
      ["El color de la fila", "Grupo, semana y día"],
      1,
      "Los encabezados asociados permiten interpretar el valor.",
    ],
    [
      "¿Qué da nombre a un grupo de opciones dentro de fieldset?",
      ["legend", "El atributo value"],
      0,
      "Cada opción necesita también su propia etiqueta.",
    ],
    [
      "Solo se oye «entrada inválida». ¿Qué falta comprobar?",
      [
        "Si el borde es rojo",
        "Si el campo tiene asociado un mensaje que explica la corrección",
      ],
      1,
      "El estado por sí solo no describe el error.",
    ],
    [
      "¿Qué nombre resulta más claro en una lista de enlaces?",
      ["Leer más acerca de las becas", "Leer más"],
      0,
      "Comprueba el contexto programático antes de declarar un fallo de nivel A.",
    ],
    [
      "¿Qué prueba confirma que el botón funciona sin ratón?",
      [
        "Comprobar que tiene role",
        "Llegar con teclado y activarlo con Intro y Espacio",
      ],
      1,
      "El rol no implementa el comportamiento.",
    ],
    [
      "Tras saltar al contenido, ¿qué compruebas?",
      ["Dónde continúa el siguiente Tab", "Solo el desplazamiento visual"],
      0,
      "El foco debe continuar después del bloque omitido.",
    ],
  ];
  const adaptar = (items, origen) =>
    items.map(([pregunta, opciones, correcta, explicacion]) => ({
      pregunta,
      opciones,
      correcta,
      explicacion,
      origen,
    }));
  const academia = EstadoQA.crearCurso(lessons, temasFundamentos).flatMap((l) =>
    l.quiz.map((p) => ({ ...p, origen: l.titulo })),
  );
  const bancos = [
    [],
    adaptar(clase1, "Clase 1"),
    adaptar(clase2, "Clase 2"),
    academia,
  ];
  bancos[0] = bancos.slice(1).flat();
  let ronda, pos, aciertos;
  function empezar() {
    ronda = [...bancos[el("modo").value]];
    if (el("modo").value === "0") {
      for (let j = ronda.length - 1; j > 0; j--) {
        const k = Math.floor(Math.random() * (j + 1));
        [ronda[j], ronda[k]] = [ronda[k], ronda[j]];
      }
    }
    pos = aciertos = 0;
    mostrar();
  }
  function mostrar() {
    const p = ronda[pos];
    el("paso").textContent = pos + 1 + " de " + ronda.length + " · " + p.origen;
    el("enunciado").textContent = p.pregunta;
    el("respuesta").textContent = "";
    el("opciones").replaceChildren();
    el("siguiente").disabled = true;
    el("siguiente").textContent =
      pos === ronda.length - 1 ? "Nueva ronda" : "Siguiente pregunta";
    p.opciones.forEach((opcion, i) => {
      const b = document.createElement("button");
      b.textContent = opcion;
      b.onclick = () => {
        if (!el("siguiente").disabled) return;
        const ok = i === p.correcta;
        if (ok) aciertos++;
        for (const boton of el("opciones").children)
          boton.setAttribute("aria-disabled", "true");
        el("respuesta").textContent =
          (ok
            ? "Correcto. "
            : "Revisa tu respuesta. Solución: " +
              p.opciones[p.correcta] +
              ". ") +
          p.explicacion +
          " Aciertos: " +
          aciertos +
          " de " +
          (pos + 1) +
          ".";
        el("siguiente").disabled = false;
      };
      el("opciones").append(b);
    });
  }
  el("modo").onchange = empezar;
  el("siguiente").onclick = () => {
    if (++pos === ronda.length) empezar();
    else mostrar();
    el("enunciado").focus();
  };
  for (const boton of document.querySelectorAll("[data-set]"))
    boton.onclick = () => {
      el("modo").value = boton.dataset.set;
      empezar();
      el("reto").focus();
      el("repaso").scrollIntoView();
    };
  empezar();
})();
