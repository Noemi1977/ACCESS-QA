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
      ["Mayús + D", "Punto de referencia anterior"],
      ["T", "Tablas"],
      ["Ctrl + Alt + flechas", "Moverse entre celdas de una tabla"],
      ["F", "Campos de formulario"],
      ["E", "Cuadros de edición"],
      ["B", "Botones"],
      ["K", "Enlaces"],
    ],
    "VoiceOver en iPhone": [
      [
        "Deslizar un dedo a derecha o izquierda",
        "Elemento siguiente o anterior",
      ],
      ["Doble toque", "Activar el elemento seleccionado"],
      ["Deslizar tres dedos hacia arriba", "Bajar una página"],
      [
        "Girar dos dedos",
        "Configurar el rotor para navegar, por ejemplo, por encabezados",
      ],
    ],
    "VoiceOver en Mac": [
      ["Comando + F5", "Activar o desactivar VoiceOver"],
      [
        "VO + flechas izquierda o derecha",
        "Recorrer elementos. VO suele ser Control + Opción.",
      ],
      ["VO + Espacio", "Activar el elemento"],
    ],
    "TalkBack en Android": [
      [
        "Deslizar un dedo a derecha o izquierda",
        "Elemento siguiente o anterior",
      ],
      ["Doble toque", "Activar el elemento seleccionado"],
      [
        "Arriba y luego abajo con un dedo",
        "Cambiar el control de lectura de TalkBack",
      ],
      ["Deslizar dos dedos hacia arriba", "Bajar por el contenido"],
      [
        "Ambas teclas de volumen",
        "Mantener pulsadas para activar o desactivar si configuraste el acceso directo",
      ],
    ],
    "Firefox en Windows": [
      [
        "Alt",
        "Abre el menú. En Ver, activa Ampliar solo texto en las opciones de zoom.",
      ],
      [
        "Ctrl + + / Ctrl + -",
        "Aumentar o reducir el zoom. Revisa el texto hasta el 200 %.",
      ],
      [
        "Ctrl + 0",
        "Restaurar el zoom predeterminado. Desactiva aparte Ampliar solo texto.",
      ],
    ],
    "Navegador y teclado": [
      [
        "Flechas izquierda y derecha",
        "Recorrer pestañas horizontales. En activación manual, confirma con Intro o Espacio.",
      ],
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

  function prepararModal(id, abrir) {
    const modal = el(id);
    el(abrir).onclick = () => modal.showModal();
    return modal;
  }
  const ayuda = prepararModal("modal3", "abrir3");
  ayuda.querySelector("button").onclick = () => ayuda.close();
  const sesion = prepararModal("sesion3", "caducar3");
  let ampliaciones = 0;
  el("cancelar3").onclick = () => sesion.close();
  el("ampliar3").onclick = () => {
    sesion.close();
    el("contador3").textContent =
      "Sesión ampliada. Total de ampliaciones: " + ++ampliaciones;
  };
  el("mostrar3").onclick = () => {
    const panel = el("documentos3");
    panel.hidden = !panel.hidden;
    el("mostrar3").setAttribute("aria-expanded", String(!panel.hidden));
  };
  const tabs = [...document.querySelectorAll('#tres [role="tab"]')];
  tabs.forEach((tab, i) => {
    tab.onkeydown = (event) => {
      const destino = {
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        ArrowRight: (i + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (destino === undefined) return;
      event.preventDefault();
      tabs[destino].focus();
    };
    tab.onclick = () => {
      for (const t of tabs) {
        t.tabIndex = t === tab ? 0 : -1;
        t.setAttribute("aria-selected", String(t === tab));
        el(t.getAttribute("aria-controls")).hidden = t !== tab;
      }
    };
  });
  el("validar3").onsubmit = (event) => {
    event.preventDefault();
    const campo = el("email3");
    const error = campo.validity.valueMissing
      ? "Escribe tu correo de contacto."
      : campo.validity.typeMismatch
        ? "Revisa la dirección. Incluye @ y un dominio."
        : "";
    el("motivo3").textContent = error;
    campo.setAttribute("aria-invalid", String(!!error));
    campo.setAttribute(
      "aria-describedby",
      error ? "motivo3 formato3" : "formato3",
    );
    el("resultado3").textContent = error
      ? document.activeElement === campo
        ? error
        : ""
      : "Formato válido. No se ha enviado ningún dato.";
    if (error) campo.focus();
  };
  let plazas = 0;
  el("plazas3").onclick = () => {
    plazas = plazas === 3 ? 5 : 3;
    el("aviso3").textContent = plazas + " plazas disponibles.";
  };
  const clase3 = [
    [
      "¿Dónde buscarías el título que aparece en la pestaña del navegador?",
      ["En el primer header", "En title dentro de head", "En nav"],
      1,
      "El título del documento y el encabezado visible pueden ser distintos.",
      "titulo",
    ],
    [
      "Hay dos navegaciones con funciones distintas. ¿Qué ayuda a distinguirlas en NVDA + F7?",
      [
        "Nombres como Principal y Trámites",
        "Colocarlas en columnas distintas",
        "Usar el mismo nombre en ambas",
      ],
      0,
      "D permite recorrer puntos de referencia. Los nombres indican su propósito.",
      "regiones",
    ],
    [
      "NVDA anuncia Enviar, botón. Tab llega, pero ni Intro ni Espacio lo activan. ¿Qué falta?",
      ["Otro nombre", "Un segundo tabindex", "La activación por teclado"],
      2,
      "El rol comunica la función. Prueba también el comportamiento y el foco visible.",
      "teclado",
    ],
    [
      "La X de una ventana en español se anuncia como Close. ¿Qué pedirías?",
      [
        "Ocultar el botón con aria-hidden",
        "Dar al botón el nombre Cerrar en español",
        "Cambiar solo el color de la X",
      ],
      1,
      "Revisa el idioma de los nombres accesibles aunque no haya texto visible. Solo el adorno puede quedar oculto.",
      "idioma",
    ],
    [
      "El panel ya se ve. NVDA sigue diciendo contraído. ¿Qué reportas?",
      [
        "El estado anunciado no coincide con el panel",
        "El nombre debe decir siempre expandido",
        "El botón necesita el rol pestaña",
      ],
      0,
      "Compara aria-expanded antes y después de activar el botón.",
      "expansion",
    ],
    [
      "En pestañas de activación manual, mueves el foco con una flecha. ¿Cuándo cambia la selección?",
      [
        "Al pasar el ratón",
        "Al pulsar Tab para salir",
        "Al activar la pestaña con Intro o Espacio",
      ],
      2,
      "El panel visible debe corresponder a la pestaña seleccionada, que puede diferir de la enfocada.",
      "seleccion",
    ],
    [
      "El correo se anuncia como inválido. ¿Qué más necesitas para corregirlo?",
      [
        "El color del borde",
        "El motivo del error asociado al campo",
        "El identificador interno",
      ],
      1,
      "aria-describedby puede vincular el mensaje al campo. Verifica también el valor y el estado después de corregir.",
      "error",
    ],
    [
      "Una búsqueda termina sin mover el foco. ¿Qué esperas oír?",
      [
        "El número de resultados cuando haya una pausa",
        "Toda la página desde el inicio",
        "Solo el nombre del navegador",
      ],
      0,
      "Una región de estado puede comunicar el resultado sin interrumpir la tarea.",
      "anuncio",
    ],
    [
      "Al ampliar texto al 200 %, ¿qué investigarías como barrera?",
      [
        "El título ocupa dos líneas",
        "Las tarjetas cambian de columna",
        "El botón de continuar queda tapado e inutilizable",
      ],
      2,
      "Comprueba que se mantienen el contenido y las funciones durante todo el flujo.",
      "zoom",
    ],
    [
      "Si se elige prolongar una sesión según WCAG 2.2.1, ¿qué compruebas?",
      [
        "Un único aviso de cinco segundos",
        "Al menos 20 segundos para responder y al menos 10 ampliaciones sencillas",
        "Que se cierre sin avisar",
      ],
      1,
      "Cronometra el aviso real y verifica que la ampliación funciona con teclado y lector.",
      "sesion",
    ],
  ];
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
  const clase4 = [
    [
      "Una página está en español y Chrome ofrece traducirla. ¿Cómo lo investigas?",
      [
        "Registro un fallo automáticamente",
        "Comparo el idioma real con el lang de html",
        "Desactivo las traducciones",
      ],
      1,
      "El aviso depende de las preferencias. Comprueba el idioma principal según 3.1.1 (A).",
      "lang",
    ],
    [
      "¿Cómo se identifica una frase completa en inglés dentro de un texto en español?",
      [
        "Con lang en el fragmento",
        "Con texto en cursiva",
        "Cambiando el idioma de toda la página",
      ],
      0,
      "3.1.2 (AA) permite que el lector adapte la pronunciación de ese fragmento.",
      "partes",
    ],
    [
      "¿Qué información revisas al abrir un desplegable?",
      [
        "Únicamente su color",
        "Solo el nombre",
        "Nombre, rol y cambios de estado o valor aplicables",
      ],
      2,
      "4.1.2 (A) requiere que las ayudas técnicas puedan obtener esa información.",
      "rol",
    ],
    [
      "El foco queda en Guardar y aparece un mensaje de éxito. ¿Qué compruebas?",
      [
        "Que el foco salte al principio",
        "Que el lector comunique el resultado sin mover el foco",
        "Que la pantalla se recargue",
      ],
      1,
      "El mensaje de estado debe poder anunciarse sin recibir el foco según 4.1.3 (AA).",
      "estado",
    ],
    [
      "¿Para qué se desactiva el reconocimiento automático durante una prueba con VoiceOver?",
      [
        "Para detectar información que la página no proporciona",
        "Para aumentar el contraste",
        "Es un requisito obligatorio de WCAG",
      ],
      0,
      "El reconocimiento puede suplir información ausente. Compara los ajustes y documenta el entorno.",
      "ayudas",
    ],
    [
      "¿Qué contraste mínimo exige el nivel AA para texto normal?",
      ["2:1", "3:1", "4,5:1"],
      2,
      "1.4.3 fija 4,5:1 para texto normal y 3:1 para texto grande. No redondees al alza.",
      "contraste",
    ],
    [
      "¿Cómo recorres encabezados con VoiceOver en iPhone?",
      [
        "Pulsando H en la pantalla",
        "Eligiendo encabezados en el rotor y deslizando arriba o abajo",
        "Haciendo doble toque en cada párrafo",
      ],
      1,
      "Gira dos dedos para elegir la categoría del rotor y usa un dedo para recorrerla.",
      "rotor",
    ],
    [
      "¿Qué verificas en las imágenes informativas?",
      [
        "Que su alternativa transmita la información en contexto",
        "Que todas tengan el mismo texto alternativo",
        "Que solo puedan verse con ratón",
      ],
      0,
      "En 1.1.1 (A) importa la información equivalente. Para un cartel de horarios incluye las horas, no solo la palabra cartel.",
      "imagenes",
    ],
    [
      "¿Cómo activas el botón seleccionado con los gestos habituales de TalkBack?",
      ["Un toque para desplazar la página", "Girar dos dedos", "Doble toque"],
      2,
      "Explorar y activar son acciones diferentes. Desliza a la derecha para avanzar y toca dos veces para activar.",
      "talkback",
    ],
    [
      "Un error solo ocurre en el móvil. ¿Qué envías a desarrollo?",
      [
        "Una captura sin pasos",
        "Entorno, pasos, resultados, impacto, evidencia y criterio justificado",
        "La conclusión de que el lector está roto",
      ],
      1,
      "Registra las versiones y la comparación. Repite el mismo flujo tras la corrección.",
      "incidencia",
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
  const cursoQA = EstadoQA.crearCurso(lessons, temasFundamentos);
  const academia = cursoQA.flatMap((l) =>
    l.quiz.map((p, i) => ({
      ...p,
      origen: l.titulo,
      leccion: l.index,
      id: "academia-" + l.id + "-" + i,
    })),
  );
  const bancos = [
    [],
    adaptar(clase1, "Clase 1"),
    adaptar(clase2, "Clase 2"),
    adaptar(clase3, "Clase 3"),
    adaptar(clase4, "Clase 4"),
    academia,
  ];
  bancos[0] = bancos.slice(1).flat();
  const clave = "aq.clases.v1";
  const casos = ["contexto", "decoracion", "accion", "datos", "captcha"];
  function leer(key) {
    try {
      const obj = JSON.parse(localStorage.getItem(key));
      if (obj && typeof obj === "object" && !Array.isArray(obj)) return obj;
    } catch {
      el("aviso").textContent = "No se pudo recuperar el progreso guardado.";
    }
    return {};
  }
  let estado = leer(clave);
  function guardar() {
    try {
      localStorage.setItem(clave, JSON.stringify(estado));
    } catch {
      el("aviso").textContent =
        "No se pudo guardar el progreso. Los cambios solo estarán disponibles mientras esta página siga abierta.";
    }
  }
  const tarjetas = [],
    clases = [
      {
        n: 1,
        titulo: "Imágenes y NVDA",
        destino: "nvda-imagenes.html?curso=1",
        practicas: [],
      },
      {
        n: 2,
        titulo: "Estructura e interacción",
        destino: "#guiadas",
        practicas: [...document.querySelectorAll("#dos details")],
      },
      {
        n: 3,
        titulo: "Semántica y WAI-ARIA",
        destino: "#practicas3",
        practicas: [...document.querySelectorAll("#tres details[id^=aria-]")],
      },
      {
        n: 4,
        titulo: "WCAG y móvil",
        destino: "#practicas4",
        practicas: [...document.querySelectorAll("#cuatro details[id^=mov-]")],
      },
    ],
    ejercicios = clases.flatMap((c) => c.practicas);
  for (const d of ejercicios) {
    const marca = document.createElement("label");
    marca.className = "registro";
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = estado[d.id] === true;
    check.setAttribute(
      "aria-label",
      "Práctica realizada · " + d.querySelector("summary").textContent.trim(),
    );
    const indicador = document.createElement("span");
    indicador.className = "hecha";
    d.querySelector("summary").append(indicador);
    marca.append(check, " Práctica manual realizada");
    d.append(marca);
    check.onchange = () => {
      estado[d.id] = check.checked;
      guardar();
      actualizar();
    };
  }
  function cuenta(n) {
    const { practicas } = clases.find((c) => c.n === n);
    const total = bancos[n].length;
    const bien = bancos[n].filter((p) => estado[p.id] === true).length;
    const falladas = bancos[n].filter((p) => estado[p.id] === false);
    const pendientes = bancos[n].filter(
      (p) => typeof estado[p.id] !== "boolean",
    );
    const lab = leer("aq.nvda.imagenes.v1");
    const hechas =
      n === 1
        ? casos.filter((id) => lab[id]?.verdict === 1).length
        : practicas.filter((d) => estado[d.id] === true).length;
    const max = n === 1 ? casos.length : practicas.length;
    const revision =
      n === 1 ? casos.filter((id) => lab[id]?.verdict === 2).length : 0;
    const completo = bien === total && hechas === max;
    const iniciado = bien + falladas.length + hechas + revision > 0;
    const nombre = completo
      ? "Finalizado"
      : iniciado
        ? "En proceso"
        : "Sin empezar";
    const resto = max - hechas;
    let texto = completo
      ? "Teoría y prácticas completadas."
      : bien === total
        ? "Teoría superada. " +
          (resto === 1
            ? "Te falta 1 práctica manual."
            : "Te faltan " + resto + " prácticas manuales.")
        : hechas === max
          ? "Prácticas completadas. Termina la teoría."
          : iniciado
            ? "Continúa con las preguntas y prácticas pendientes."
            : "Empieza por las preguntas o las prácticas.";
    if (revision) texto += " En revisión: " + revision + ".";
    return {
      total,
      bien,
      falladas,
      pendientes,
      hechas,
      max,
      nombre,
      completo,
      iniciado,
      texto,
    };
  }
  for (const { n, titulo, destino } of clases) {
    const card = el("tarjeta").content.firstElementChild.cloneNode(true);
    tarjetas[n] = card;
    card.querySelector("small").textContent = "CLASE 0" + n;
    card.querySelector("h3").textContent = titulo;
    const a = card.querySelector(".ir");
    a.href = destino;
    a.textContent = "Ir a las prácticas";
    card.querySelector(".seguir").onclick = () => {
      const { pendientes, falladas } = cuenta(n);
      iniciarClase(
        n,
        pendientes.length
          ? [...pendientes, ...falladas]
          : falladas.length
            ? falladas
            : bancos[n],
      );
    };
    card.querySelector(".fallos").onclick = () =>
      iniciarClase(n, cuenta(n).falladas);
    document.querySelector(".tarjetas").append(card);
  }
  let finalDisponible = false;
  function actualizar() {
    for (const d of ejercicios) {
      const done = estado[d.id] === true;
      d.querySelector(".hecha").textContent = done
        ? " · Realizada"
        : " · Pendiente";
      d.querySelector(".registro input").checked = done;
    }
    let realizadas = 0,
      actividades = 0,
      finalizadas = 0;
    for (const n of tarjetas.keys()) {
      if (!tarjetas[n]) continue;
      const card = tarjetas[n],
        q = (s) => card.querySelector(s);
      const {
        total,
        bien,
        falladas,
        pendientes,
        hechas,
        max,
        nombre,
        completo,
        iniciado,
        texto,
      } = cuenta(n);
      realizadas += bien + hechas;
      actividades += total + max;
      if (completo) finalizadas++;
      q(".estado").textContent = nombre;
      q(".estado").className =
        "estado " + (completo ? "fin" : iniciado ? "activa" : "");
      q(".pendiente").textContent = texto;
      card.querySelectorAll("progress").forEach((bar, i) => {
        bar.max = i ? max : total;
        bar.value = i ? hechas : bien;
        bar.previousElementSibling.querySelector("span").textContent =
          bar.value + " de " + bar.max;
      });
      q("details p").textContent =
        bien +
        " correctas · " +
        falladas.length +
        " falladas · " +
        pendientes.length +
        " pendientes";
      q("ol").replaceChildren(
        ...bancos[n].map((p) => {
          const li = document.createElement("li"),
            b = document.createElement("strong");
          b.textContent =
            estado[p.id] === true
              ? "Correcta"
              : estado[p.id] === false
                ? "Fallada"
                : "Pendiente";
          li.append(b, " · " + p.pregunta);
          return li;
        }),
      );
      q(".seguir").textContent =
        bien === total
          ? "Repasar teoría"
          : pendientes.length === total
            ? "Empezar teoría"
            : pendientes.length
              ? "Continuar teoría"
              : "Reintentar teoría";
      q(".fallos").hidden = !falladas.length || !pendientes.length;
      if (!pendientes.length && falladas.length)
        q(".seguir").textContent = "Repetir falladas";
    }
    const barra = el("global");
    const vistas = EstadoQA.leccionesVistas(
      cursoQA,
      leer(EstadoQA.CURSO_KEY),
      leer(EstadoQA.VISTAS_KEY),
    );
    const listo = vistas.size === cursoQA.length && realizadas === actividades;
    finalDisponible = listo;
    el("contenidoFinal").hidden = !listo;
    el("pendientesFinal").hidden = listo;
    el("preparacion").textContent =
      "Has visto " +
      vistas.size +
      " de " +
      cursoQA.length +
      " lecciones y completado " +
      realizadas +
      " de " +
      actividades +
      " actividades. " +
      (listo
        ? "¡Es el momento de evaluarte!"
        : "Evaluación bloqueada. Para desbloquearla, abre todas las lecciones de la Academia (sus preguntas son opcionales) y completa la teoría y las prácticas de las cuatro clases.");
    el("irFinal").textContent = listo
      ? "¡Temario completado! Haz la evaluación final"
      : "Evaluación final bloqueada · Ver requisitos";
    barra.max = actividades;
    barra.value = realizadas;
    const porcentaje =
      realizadas === actividades
        ? 100
        : Math.min(99, Math.round((100 * realizadas) / actividades));
    el("porcentaje").textContent = porcentaje + " %";
    el("actividades").textContent =
      realizadas + " de " + actividades + " actividades completadas";
    el("finalizadas").textContent =
      finalizadas +
      " de " +
      tarjetas.filter(Boolean).length +
      " clases finalizadas";
  }
  for (const { n, practicas } of clases)
    bancos[n].forEach((p, i) => {
      p.clase = n;
      p.id =
        "c" +
        n +
        "-" +
        (n === 1
          ? ["icono", "adorno", "graficos", "resumen", "reto"][i]
          : n === 2
            ? practicas[i].id
            : (n === 3 ? clase3 : clase4)[i][4]);
    });
  actualizar();
  window.addEventListener("pageshow", actualizar);
  window.addEventListener("storage", (e) => {
    if (e.key === clave || e.key === null) estado = leer(clave);
    if (
      [
        clave,
        "aq.nvda.imagenes.v1",
        EstadoQA.CURSO_KEY,
        EstadoQA.VISTAS_KEY,
        null,
      ].includes(e.key)
    )
      actualizar();
  });
  function iniciarClase(n, lista) {
    el("modo").value = String(n);
    empezar(lista);
    el("reto").focus();
    el("repaso").scrollIntoView();
  }
  function balance(p) {
    if (!p.clase) return "";
    const c = cuenta(p.clase);
    return (
      p.origen +
      " · " +
      c.nombre +
      " · Teoría " +
      c.bien +
      " de " +
      c.total +
      " · Prácticas " +
      c.hechas +
      " de " +
      c.max +
      ". " +
      c.texto
    );
  }
  let ronda, pos, aciertos;
  function mezclar(lista) {
    for (let j = lista.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [lista[j], lista[k]] = [lista[k], lista[j]];
    }
    return lista;
  }
  function empezar(lista) {
    ronda = [...(lista || bancos[el("modo").value])];
    if (el("modo").value === "0") mezclar(ronda);
    pos = aciertos = 0;
    mostrar();
  }
  function mostrar() {
    const p = ronda[pos];
    el("balance").textContent = balance(p);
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
        if (p.clase) {
          if (estado[p.id] !== true) estado[p.id] = ok;
          guardar();
          actualizar();
          el("balance").textContent = balance(p);
        }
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
        if (p.clase) el("respuesta").textContent += " " + balance(p);
        el("siguiente").disabled = false;
      };
      el("opciones").append(b);
    });
  }
  el("modo").onchange = () => empezar();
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
  function guardarExtra(key, datos) {
    try {
      localStorage.setItem(key, JSON.stringify(datos));
    } catch {
      el("aviso4").textContent =
        "No se pudieron guardar los cambios en este navegador.";
    }
  }
  const informe = el("informe4"),
    claveInforme = "aq.informe4.v1";
  const borrador = leer(claveInforme);
  for (const campo of informe.elements)
    if (campo.name) campo.value = borrador[campo.name] || "";
  informe.oninput = () =>
    guardarExtra(claveInforme, Object.fromEntries(new FormData(informe)));
  informe.onsubmit = (e) => {
    e.preventDefault();
    const texto = Array.from(
      new FormData(informe),
      ([k, v]) => k + "\n" + v,
    ).join("\n\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([texto], { type: "text/plain;charset=utf-8" }),
    );
    a.download = "incidencia-clase-4.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  let consultas = 0;
  el("consulta4").onclick = () =>
    (el("plazas4").textContent =
      ++consultas % 2 ? "Dos plazas disponibles." : "Una plaza disponible.");

  const cuestionarioQA = adaptar(
    [
      [
        "¿Cuál es el objetivo principal de una evaluación de accesibilidad digital?",
        [
          "Comprobar únicamente el diseño visual.",
          "Detectar barreras que dificultan el acceso y uso de los contenidos digitales.",
          "Medir exclusivamente la velocidad de carga.",
        ],
        1,
        "Una página puede cargar rápido y tener buen aspecto aunque una persona que usa el teclado no pueda enviar el formulario.",
      ],
      [
        "¿Cuáles son los cuatro principios fundamentales de las WCAG 2.2?",
        [
          "Perceptible, operable, comprensible y robusto.",
          "Visual, auditivo, físico y cognitivo.",
          "Diseño, desarrollo, mantenimiento y evaluación.",
        ],
        0,
        "Comprueba si la persona percibe el contenido, maneja la interfaz, comprende las instrucciones y puede utilizar sus productos de apoyo.",
      ],
      [
        "¿Qué combinación de métodos es más adecuada para evaluar la accesibilidad de una web?",
        [
          "Utilizar exclusivamente herramientas automáticas.",
          "Realizar únicamente una inspección visual.",
          "Combinar herramientas automáticas con pruebas manuales.",
        ],
        2,
        "Un validador puede detectar que falta una alternativa textual. Hace falta revisar el contexto para saber si la descripción es útil.",
      ],
      [
        "¿Qué herramienta permite analizar automáticamente determinados problemas de accesibilidad web?",
        ["Microsoft Excel.", "Axe.", "Microsoft Outlook."],
        1,
        "Axe detecta determinados problemas, por ejemplo, botones sin nombre accesible. Completa el análisis probando la interacción.",
      ],
      [
        "¿Qué debe comprobarse durante una prueba de navegación mediante teclado?",
        [
          "Que todos los elementos interactivos sean accesibles, el foco sea visible y el orden resulte lógico.",
          "Que los elementos funcionen únicamente con el ratón.",
          "Que el usuario pueda cambiar el color de la página.",
        ],
        0,
        "Recorre el flujo con Tab y Mayús + Tab. Usa las flechas cuando corresponda y comprueba que puedes activar los controles y salir de ellos.",
      ],
      [
        "¿Cuál es la relación mínima de contraste exigida por WCAG para texto de tamaño normal en el nivel AA?",
        ["2:1.", "3:1.", "4,5:1."],
        2,
        "El criterio 1.4.3 exige al menos 4,5:1 para texto normal. El umbral de 3:1 se aplica al texto grande.",
      ],
      [
        "¿Qué debe comprobar un tester cuando amplía el texto de una página al 200 %?",
        [
          "Que los colores cambien automáticamente.",
          "Que no se pierda contenido ni funcionalidad y que no se produzcan solapamientos.",
          "Que la página mantenga exactamente su tamaño original.",
        ],
        1,
        "En la prueba de 1.4.4 revisa si al ampliar el texto se corta una instrucción, se tapa un botón o deja de ser posible completar una tarea.",
      ],
      [
        "¿Qué debe verificar un tester cuando una página contiene imágenes informativas?",
        [
          "Que tengan alternativas textuales adecuadas que transmitan su información.",
          "Que todas tengan el mismo texto alternativo.",
          "Que únicamente puedan visualizarse con el ratón.",
        ],
        0,
        "Según 1.1.1, la alternativa debe comunicar la información en su contexto. Si dos carteles muestran horarios distintos, repetir «Horario» en ambos oculta cuándo abre cada centro.",
      ],
      [
        "¿Qué debe comprobarse al evaluar un formulario accesible?",
        [
          "Que todos los campos tengan exactamente el mismo tamaño.",
          "Que los errores se indiquen exclusivamente mediante colores.",
          "Que los campos tengan etiquetas descriptivas y los errores puedan identificarse y corregirse.",
        ],
        2,
        "Prueba con un correo sin arroba. Comprueba que se identifica el campo y se explica el error con texto, incluso si no distingues el color.",
      ],
      [
        "¿Qué debe incluir una muestra representativa para evaluar la accesibilidad de un sitio web?",
        [
          "Únicamente la página de inicio.",
          "Páginas relevantes, diferentes componentes y procesos completos de interacción.",
          "Exclusivamente las páginas que no contienen formularios.",
        ],
        1,
        "Para evaluar una reserva, recorre la selección de fecha, los datos, los errores y la confirmación. Incluye también otros tipos de páginas y componentes del sitio.",
      ],
    ],
    "Evaluación QA",
  ).map((p, i) => ({ ...p, id: "qa-" + (i + 1) }));

  const preguntasClases = clases.flatMap(({ n }) => bancos[n]);
  const temasFinales = [...cuestionarioQA, ...academia, ...preguntasClases];
  function generarFinal() {
    const porLeccion = cursoQA.map(
      (l) => mezclar(academia.filter((p) => p.leccion === l.index))[0],
    );
    const porClase = clases.flatMap(({ n }) =>
      mezclar(
        bancos[n].filter(
          (p) => !["c4-contraste", "c4-imagenes"].includes(p.id),
        ),
      ).slice(0, 2),
    );
    return mezclar([...cuestionarioQA, ...porLeccion, ...porClase]);
  }
  function informeFinal(lista, respuestas) {
    const bloques = new Map();
    for (const [i, p] of lista.entries()) {
      const nombre = p.clase
        ? "Clase " +
          p.clase +
          " · " +
          clases.find((c) => c.n === p.clase).titulo
        : p.origen;
      if (!bloques.has(nombre)) bloques.set(nombre, { bien: 0, total: 0 });
      const b = bloques.get(nombre);
      b.total++;
      if (respuestas[i] === p.correcta) b.bien++;
    }
    const ul = document.createElement("ul");
    for (const [nombre, b] of [...bloques].sort(
      (a, b) => a[1].bien / a[1].total - b[1].bien / b[1].total,
    )) {
      const li = document.createElement("li");
      li.textContent =
        (b.bien < b.total ? "Repasa · " : "") +
        nombre +
        " · " +
        b.bien +
        " de " +
        b.total;
      ul.append(li);
    }
    return ul;
  }
  function prepararEvaluacion(sufijo, claveFinal, todas, generar) {
    const final = leer(claveFinal);
    const completa = sufijo === "Final";
    const nuevo = el("nuevo" + sufijo);
    const pendientes = final.intento;
    const reanudar =
      completa &&
      Array.isArray(pendientes?.ids) &&
      pendientes.ids.length === 40 &&
      pendientes.ids.every((id) => todas.some((p) => p.id === id)) &&
      Array.isArray(pendientes.respuestas) &&
      pendientes.respuestas.length < 40;
    if (reanudar)
      nuevo.textContent =
        "Continuar evaluación · pregunta " + (pendientes.respuestas.length + 1);
    function ultima() {
      if (completa && typeof final.nota === "string")
        el("ultimaFinal").textContent =
          "Última evaluación completa · " + final.nota;
    }
    ultima();
    const examen = el("examen" + sufijo),
      nota = el("nota" + sufijo),
      inicio = el("inicio" + sufijo),
      repetir = el("repetir" + sufijo);
    function fallos() {
      return todas.filter((p) => final[p.id] === false);
    }
    function menuFinal() {
      const total = fallos().length;
      repetir.disabled = !total;
      repetir.textContent = "Repasar fallos (" + total + ")";
    }
    function simular(lista, repaso = false, respuestas = []) {
      if (completa && !finalDisponible) return;
      const puntua = completa && !repaso;
      nota.replaceChildren();
      inicio.hidden = true;
      examen.hidden = false;
      examen.replaceChildren();
      let indice = respuestas.length;
      function preguntar() {
        const p = lista[indice];
        const grupo = document.createElement("fieldset");
        const pregunta = document.createElement("legend");
        pregunta.textContent =
          indice +
          1 +
          " de " +
          lista.length +
          " · " +
          p.origen +
          " · " +
          p.pregunta;
        grupo.append(pregunta);
        p.opciones.forEach((opcion, i) => {
          const label = document.createElement("label"),
            radio = document.createElement("input");
          radio.type = "radio";
          radio.name = "opcion";
          radio.value = i;
          radio.required = true;
          label.append(radio, " " + opcion);
          grupo.append(label);
        });
        const boton = document.createElement("button");
        boton.textContent =
          indice + 1 === lista.length ? "Ver resultados" : "Continuar";
        examen.replaceChildren(grupo, boton);
        grupo.querySelector("input").focus();
      }
      examen.onsubmit = (e) => {
        e.preventDefault();
        if (completa && !finalDisponible) return;
        respuestas.push(Number(new FormData(examen).get("opcion")));
        if (++indice < lista.length) {
          if (puntua) {
            final.intento = { ids: lista.map((p) => p.id), respuestas };
            guardarExtra(claveFinal, final);
          }
          return preguntar();
        }
        if (puntua) {
          delete final.intento;
          for (const p of todas) delete final[p.id];
          nuevo.textContent = "Empezar otra evaluación";
        }
        const titulo = document.createElement("h3");
        nota.append(titulo);
        let puntos = 0;
        lista.forEach((p, i) => {
          const bien = respuestas[i] === p.correcta;
          final[p.id] = bien;
          if (bien) puntos++;
          const d = document.createElement("details"),
            s = document.createElement("summary"),
            exp = document.createElement("p");
          s.textContent = (bien ? "Acierto" : "Revisar") + " · " + p.pregunta;
          exp.textContent =
            "Elegiste «" +
            p.opciones[respuestas[i]] +
            "». Respuesta correcta: " +
            p.opciones[p.correcta].replace(/\.$/, "") +
            ". " +
            p.explicacion;
          d.append(s, exp);
          d.open = !bien;
          nota.append(d);
        });

        titulo.textContent =
          puntos +
          " de " +
          lista.length +
          " aciertos · " +
          Math.round((100 * puntos) / lista.length) +
          " %";
        if (puntua) {
          titulo.textContent +=
            puntos / lista.length >= 0.8
              ? " · Objetivo alcanzado"
              : " · Sigue repasando";
          final.nota = titulo.textContent;
          ultima();
          const h = document.createElement("h4");
          h.textContent = "Resultados por tema";
          titulo.after(h, informeFinal(lista, respuestas));
        }
        guardarExtra(claveFinal, final);
        examen.hidden = true;
        inicio.hidden = false;
        menuFinal();
        titulo.tabIndex = -1;
        titulo.focus();
      };
      preguntar();
    }

    nuevo.onclick = () => {
      if (reanudar && final.intento === pendientes)
        simular(
          pendientes.ids.map((id) => todas.find((p) => p.id === id)),
          false,
          [...pendientes.respuestas],
        );
      else simular(generar());
    };
    repetir.onclick = () => simular(fallos(), true);
    menuFinal();
  }
  prepararEvaluacion(
    "4",
    "aq.simulacro.v1",
    clases.flatMap(({ n }) => bancos[n]),
    () => clases.flatMap(({ n }) => mezclar([...bancos[n]]).slice(0, 3)),
  );
  prepararEvaluacion(
    "QA",
    "aq.evaluacion.v1",
    cuestionarioQA,
    () => cuestionarioQA,
  );
  prepararEvaluacion("Final", "aq.final.v1", temasFinales, generarFinal);
  empezar();
})();
