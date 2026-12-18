(() => {
  const fichas = [
    [
      "1.1.1",
      "A",
      "Contenido no textual",
      "non-text-content",
      "Oculta la imagen y escucha su alternativa. Una lupa debe comunicar Buscar y un adorno debe poder ignorarse.",
      "axe y lector",
    ],
    [
      "1.2.1",
      "A",
      "Solo audio o vídeo grabado",
      "audio-only-and-video-only-prerecorded",
      "Contrasta un pódcast con su transcripción o un vídeo mudo con su alternativa textual o sonora.",
      "Revisión manual",
    ],
    [
      "1.2.2",
      "A",
      "Subtítulos grabados",
      "captions-prerecorded",
      "Silencia el vídeo. Comprueba diálogos, hablantes y sonidos relevantes sincronizados.",
      "Revisión manual",
    ],
    [
      "1.2.3",
      "A",
      "Audiodescripción o alternativa",
      "audio-description-or-media-alternative-prerecorded",
      "Busca una descripción sonora o una alternativa completa que explique las acciones visuales de la grabación.",
      "Revisión manual",
    ],
    [
      "1.2.4",
      "AA",
      "Subtítulos en directo",
      "captions-live",
      "En una emisión en directo con vídeo, comprueba que la conversación y los avisos se subtitulan a tiempo.",
      "Revisión manual",
    ],
    [
      "1.2.5",
      "AA",
      "Audiodescripción grabada",
      "audio-description-prerecorded",
      "Escucha sin mirar. Si aparece un dato esencial solo en pantalla, comprueba que la pista sonora lo explica.",
      "Revisión manual",
    ],
    [
      "1.2.6",
      "AAA",
      "Lengua de signos",
      "sign-language-prerecorded",
      "Comprueba que una persona signante pueda seguir todo el audio de una presentación grabada.",
      "Revisión manual",
    ],
    [
      "1.2.7",
      "AAA",
      "Audiodescripción ampliada",
      "extended-audio-description-prerecorded",
      "Cuando las pausas sean insuficientes, busca una versión que detenga la imagen para completar la descripción.",
      "Revisión manual",
    ],
    [
      "1.2.8",
      "AAA",
      "Alternativa a medios grabados",
      "media-alternative-prerecorded",
      "Compara la alternativa completa con el vídeo. Debe conservar la secuencia de acciones e información relevante.",
      "Revisión manual",
    ],
    [
      "1.2.9",
      "AAA",
      "Solo audio en directo",
      "audio-only-live",
      "Comprueba si se ofrece una alternativa textual equivalente durante una emisión de audio en vivo.",
      "Revisión manual",
    ],
    [
      "1.3.1",
      "A",
      "Información y relaciones",
      "info-and-relationships",
      "Recorre títulos, listas y tablas. En una celda debes poder identificar sus encabezados.",
      "axe y lector",
    ],
    [
      "1.3.2",
      "A",
      "Secuencia significativa",
      "meaningful-sequence",
      "Lee de forma lineal dos columnas. Comprueba que se entiende cada paso en el orden anunciado.",
      "Revisión manual",
    ],
    [
      "1.3.3",
      "A",
      "Características sensoriales",
      "sensory-characteristics",
      "Busca instrucciones como «pulsa el círculo de la derecha». Comprueba que también identifican el control por su nombre.",
      "Revisión manual",
    ],
    [
      "1.3.4",
      "AA",
      "Orientación",
      "orientation",
      "Gira el móvil. Una solicitud debe poder completarse en vertical y horizontal salvo orientación esencial.",
      "Revisión manual",
    ],
    [
      "1.3.5",
      "AA",
      "Propósito de los campos",
      "identify-input-purpose",
      "Revisa los datos personales del usuario. Comprueba que el propósito del campo de correo se identifica mediante código, por ejemplo autocomplete=email.",
      "Inspector y autocompletado",
    ],
    [
      "1.3.6",
      "AAA",
      "Propósito de los elementos",
      "identify-purpose",
      "Revisa si el propósito de iconos, regiones y controles se puede determinar mediante código para personalizar la interfaz.",
      "Inspector de accesibilidad",
    ],
    [
      "1.4.1",
      "A",
      "Uso del color",
      "use-of-color",
      "Revisa sin color un formulario con errores. Busca texto o símbolos que distingan los campos afectados.",
      "Revisión manual",
    ],
    [
      "1.4.2",
      "A",
      "Control del audio",
      "audio-control",
      "Si el audio automático dura más de tres segundos, intenta pausarlo, detenerlo o regularlo sin cambiar el volumen general.",
      "Revisión manual",
    ],
    [
      "1.4.3",
      "AA",
      "Contraste mínimo",
      "contrast-minimum",
      "Mide texto y fondo. Busca al menos 4,5 a 1 en texto normal y 3 a 1 en texto grande. Revisa las excepciones.",
      "Medidor de contraste y axe",
    ],
    [
      "1.4.4",
      "AA",
      "Tamaño del texto",
      "resize-text",
      "Amplía hasta 200 %. Repite el envío con errores y comprueba que el aviso se lee completo y el botón sigue disponible.",
      "Firefox y zoom",
    ],
    [
      "1.4.5",
      "AA",
      "Imágenes de texto",
      "images-of-text",
      "Amplía un cartel. Comprueba si podría usarse texto real en lugar de una imagen. Revisa personalización y usos esenciales.",
      "Revisión manual",
    ],
    [
      "1.4.6",
      "AAA",
      "Contraste mejorado",
      "contrast-enhanced",
      "Mide al menos 7 a 1 en texto normal y 4,5 a 1 en grande cuando corresponda.",
      "Medidor de contraste",
    ],
    [
      "1.4.7",
      "AAA",
      "Fondo sonoro",
      "low-or-no-background-audio",
      "En audio grabado de voz comprueba si el fondo se puede quitar, está ausente o queda al menos 20 dB por debajo. Revisa excepciones.",
      "Revisión manual",
    ],
    [
      "1.4.8",
      "AAA",
      "Presentación visual",
      "visual-presentation",
      "Prueba los ajustes de colores, ancho de línea, alineación, separación y ampliación de bloques de texto. Contrasta los límites con la ficha oficial.",
      "Revisión manual",
    ],
    [
      "1.4.9",
      "AAA",
      "Imágenes de texto sin excepción",
      "images-of-text-no-exception",
      "Busca palabras dentro de imágenes. Conserva solo usos decorativos o presentaciones esenciales como un logotipo.",
      "Revisión manual",
    ],
    [
      "1.4.10",
      "AA",
      "Reajuste del contenido",
      "reflow",
      "En lectura vertical usa 320 píxeles CSS de ancho. Evita tener que desplazar en dos direcciones salvo contenidos como mapas que requieren dos dimensiones.",
      "Modo adaptable",
    ],
    [
      "1.4.11",
      "AA",
      "Contraste no textual",
      "non-text-contrast",
      "Mide la información visual necesaria para reconocer controles, estados y gráficos. Busca 3 a 1 respecto a colores adyacentes.",
      "Medidor de contraste",
    ],
    [
      "1.4.12",
      "AA",
      "Espaciado del texto",
      "text-spacing",
      "Ajusta interlineado a 1,5, separación tras párrafos a 2, letras a 0,12 y palabras a 0,16 veces la fuente. Comprueba que nada se corta.",
      "Estilos del navegador",
    ],
    [
      "1.4.13",
      "AA",
      "Contenido al pasar el puntero o enfocar",
      "content-on-hover-or-focus",
      "Abre una ayuda. Comprueba que permanece disponible, que puedes mover el puntero sobre ella y descartarla cuando sea necesario.",
      "Teclado y ratón",
    ],
    [
      "2.1.1",
      "A",
      "Teclado",
      "keyboard",
      "Intenta enviar el formulario sin ratón. Comprueba activación, corrección y envío. Hay excepciones para funciones que dependen de la trayectoria.",
      "Teclado",
    ],
    [
      "2.1.2",
      "A",
      "Sin trampas de teclado",
      "no-keyboard-trap",
      "Entra y sal de un calendario. Si necesitas una combinación especial para salir, comprueba que está explicada.",
      "Teclado",
    ],
    [
      "2.1.3",
      "AAA",
      "Teclado sin excepción",
      "keyboard-no-exception",
      "Repite todas las funciones, incluso las de dibujo o trayectoria, desde el teclado.",
      "Teclado",
    ],
    [
      "2.1.4",
      "A",
      "Atajos de caracteres",
      "character-key-shortcuts",
      "Si una letra sola activa una acción, verifica que se puede desactivar, reasignar con modificador o limitar al control enfocado.",
      "Teclado",
    ],
    [
      "2.2.1",
      "A",
      "Tiempo ajustable",
      "timing-adjustable",
      "Comprueba si se puede desactivar, ajustar o ampliar el límite. En la vía de ampliación busca aviso con al menos 20 segundos y 10 oportunidades. Revisa excepciones.",
      "Cronómetro y teclado",
    ],
    [
      "2.2.2",
      "A",
      "Pausar, detener, ocultar",
      "pause-stop-hide",
      "En un carrusel automático de más de cinco segundos junto a otro contenido prueba los controles. Revisa también actualizaciones automáticas y su frecuencia.",
      "Revisión manual",
    ],
    [
      "2.2.3",
      "AAA",
      "Sin límite de tiempo",
      "no-timing",
      "Identifica tareas que exigen rapidez y revisa si son eventos en tiempo real o multimedia sin interacción.",
      "Revisión manual",
    ],
    [
      "2.2.4",
      "AAA",
      "Interrupciones",
      "interruptions",
      "Intenta aplazar o desactivar avisos durante la lectura, salvo situaciones de emergencia.",
      "Revisión manual",
    ],
    [
      "2.2.5",
      "AAA",
      "Reautenticación",
      "re-authenticating",
      "Deja caducar una sesión de prueba y vuelve a entrar. Comprueba si retomas la tarea sin perder lo escrito.",
      "Revisión manual",
    ],
    [
      "2.2.6",
      "AAA",
      "Inactividad",
      "timeouts",
      "Si pueden perderse datos, busca aviso de cuánto tiempo puedes estar sin actuar. Comprueba si se conservan más de 20 horas.",
      "Revisión manual",
    ],
    [
      "2.3.1",
      "A",
      "Destellos y umbrales",
      "three-flashes-or-below-threshold",
      "Analiza una grabación con una herramienta especializada. Si supera tres destellos en un segundo, revisa los umbrales general y rojo. Evita la exposición directa.",
      "Analizador de destellos",
    ],
    [
      "2.3.2",
      "AAA",
      "Tres destellos",
      "three-flashes",
      "Verifica en un análisis de vídeo que ningún intervalo de un segundo contiene más de tres destellos.",
      "Analizador de destellos",
    ],
    [
      "2.3.3",
      "AAA",
      "Animación por interacción",
      "animation-from-interactions",
      "Activa reducir movimiento y revisa si se pueden desactivar los efectos de desplazamiento no esenciales.",
      "Revisión manual",
    ],
    [
      "2.4.1",
      "A",
      "Evitar bloques",
      "bypass-blocks",
      "Prueba el salto al contenido y los puntos de referencia. Comprueba que puedes omitir el menú repetido.",
      "Teclado y lector",
    ],
    [
      "2.4.2",
      "A",
      "Página titulada",
      "page-titled",
      "Compara títulos de las pestañas de acceso y registro. Deben identificar su tema o propósito.",
      "axe e inspección manual",
    ],
    [
      "2.4.3",
      "A",
      "Orden del foco",
      "focus-order",
      "Sigue Tab y Mayús + Tab. Al cerrar un diálogo comprueba que puedes continuar desde un lugar lógico.",
      "Teclado",
    ],
    [
      "2.4.4",
      "A",
      "Propósito del enlace en contexto",
      "link-purpose-in-context",
      "Revisa «Leer más» junto con el contexto asociado mediante código. Averigua a qué noticia lleva.",
      "Lector e inspector",
    ],
    [
      "2.4.5",
      "AA",
      "Múltiples vías",
      "multiple-ways",
      "Busca una página mediante menú y buscador o mapa. Excluye pasos que dependan de un proceso.",
      "Revisión manual",
    ],
    [
      "2.4.6",
      "AA",
      "Encabezados y etiquetas",
      "headings-and-labels",
      "Lee los títulos y las etiquetas. Comprueba que describen el tema o el dato que se solicita.",
      "Revisión manual",
    ],
    [
      "2.4.7",
      "AA",
      "Foco visible",
      "focus-visible",
      "Usa Tab sin ratón. En cada control debes saber visualmente dónde estás.",
      "Teclado",
    ],
    [
      "2.4.8",
      "AAA",
      "Ubicación",
      "location",
      "En una página profunda busca migas de pan u otra forma de identificar tu posición en el sitio.",
      "Revisión manual",
    ],
    [
      "2.4.9",
      "AAA",
      "Enlace por sí solo",
      "link-purpose-link-only",
      "Abre la lista de enlaces y comprueba si se entiende el destino sin leer el párrafo, salvo ambigüedad general.",
      "Lector",
    ],
    [
      "2.4.10",
      "AAA",
      "Encabezados de sección",
      "section-headings",
      "Recorre un documento extenso y comprueba que sus secciones se organizan con encabezados.",
      "Lector",
    ],
    [
      "2.4.11",
      "AA",
      "Foco no oculto mínimo",
      "focus-not-obscured-minimum",
      "Tabula cerca de cabeceras fijas y avisos. Revisa que el control enfocado no quede totalmente tapado por contenido del sitio.",
      "Teclado",
    ],
    [
      "2.4.12",
      "AAA",
      "Foco no oculto mejorado",
      "focus-not-obscured-enhanced",
      "Repite el recorrido y verifica que ninguna parte del control enfocado queda cubierta por contenido del sitio.",
      "Teclado",
    ],
    [
      "2.4.13",
      "AAA",
      "Apariencia del foco",
      "focus-appearance",
      "Compara los mismos píxeles con y sin foco. Revisa contraste de cambio de 3 a 1 y área equivalente a un perímetro de 2 píxeles CSS. Consulta excepciones.",
      "Capturas y medidor",
    ],
    [
      "2.5.1",
      "A",
      "Gestos del puntero",
      "pointer-gestures",
      "Busca botones de zoom que permitan usar un solo puntero sin trazar una ruta ni pellizcar la pantalla.",
      "Revisión manual",
    ],
    [
      "2.5.2",
      "A",
      "Cancelación del puntero",
      "pointer-cancellation",
      "Presiona y aparta el dedo antes de soltar. Comprueba que puedes cancelar o deshacer la acción según el tipo de control.",
      "Revisión manual",
    ],
    [
      "2.5.3",
      "A",
      "Etiqueta en el nombre",
      "label-in-name",
      "Compara «Enviar solicitud» con el nombre accesible. Debe contener las palabras visibles en ese orden.",
      "Inspector y lector",
    ],
    [
      "2.5.4",
      "A",
      "Activación por movimiento",
      "motion-actuation",
      "Si agitar el móvil ejecuta una acción, busca un control equivalente y prueba a desactivar el gesto. Revisa excepciones.",
      "Revisión manual",
    ],
    [
      "2.5.5",
      "AAA",
      "Tamaño del objetivo mejorado",
      "target-size-enhanced",
      "Mide el área pulsable, no solo el icono. Comprueba 44 por 44 píxeles CSS y las excepciones.",
      "Inspector",
    ],
    [
      "2.5.6",
      "AAA",
      "Entradas simultáneas",
      "concurrent-input-mechanisms",
      "Alterna entre táctil, teclado y ratón durante la misma tarea. Investiga bloqueos o restricciones injustificadas.",
      "Revisión manual",
    ],
    [
      "2.5.7",
      "AA",
      "Movimientos de arrastre",
      "dragging-movements",
      "Prueba a reordenar una lista con clics o toques individuales, por ejemplo mediante botones Subir y Bajar.",
      "Revisión manual",
    ],
    [
      "2.5.8",
      "AA",
      "Tamaño mínimo del objetivo",
      "target-size-minimum",
      "Mide 24 por 24 píxeles CSS. Si es menor, comprueba separación entre objetivos y demás excepciones antes de reportar.",
      "Inspector y axe",
    ],
    [
      "3.1.1",
      "A",
      "Idioma de página",
      "language-of-page",
      "Contrasta el idioma principal con lang en html. Escucha si se pronuncia correctamente.",
      "axe y lector",
    ],
    [
      "3.1.2",
      "AA",
      "Idioma de las partes",
      "language-of-parts",
      "En un párrafo en otro idioma revisa el cambio de lang y la pronunciación con voces instaladas. Considera nombres propios y tecnicismos.",
      "Inspector y lector",
    ],
    [
      "3.1.3",
      "AAA",
      "Palabras inusuales",
      "unusual-words",
      "Busca una definición de los términos especializados o usados con un significado poco habitual.",
      "Revisión manual",
    ],
    [
      "3.1.4",
      "AAA",
      "Abreviaturas",
      "abbreviations",
      "Comprueba que puedes averiguar qué significa una sigla como WCAG a través del texto o un glosario.",
      "Revisión manual",
    ],
    [
      "3.1.5",
      "AAA",
      "Nivel de lectura",
      "reading-level",
      "Si el contenido supera la secundaria básica, busca una versión más sencilla o material de apoyo.",
      "Revisión manual",
    ],
    [
      "3.1.6",
      "AAA",
      "Pronunciación",
      "pronunciation",
      "Si interpretar una palabra depende de pronunciarla bien, verifica que se puede consultar su pronunciación.",
      "Revisión manual",
    ],
    [
      "3.2.1",
      "A",
      "Al recibir foco",
      "on-focus",
      "Tabula hasta un selector. Recibir el foco por sí solo no debería cambiar de página.",
      "Teclado",
    ],
    [
      "3.2.2",
      "A",
      "Al recibir datos",
      "on-input",
      "Cambia una opción. Si provoca un cambio de contexto automático, comprueba que se avisó antes de usarla.",
      "Revisión manual",
    ],
    [
      "3.2.3",
      "AA",
      "Navegación coherente",
      "consistent-navigation",
      "Compara los menús repetidos en varias páginas. Revisa que mantienen el orden relativo salvo cambios pedidos por el usuario.",
      "Revisión manual",
    ],
    [
      "3.2.4",
      "AA",
      "Identificación coherente",
      "consistent-identification",
      "Compara iconos y nombres de controles que realizan la misma función en varias páginas.",
      "Revisión manual",
    ],
    [
      "3.2.5",
      "AAA",
      "Cambios a petición",
      "change-on-request",
      "Verifica que los cambios de contexto los pide la persona o que se pueden desactivar.",
      "Revisión manual",
    ],
    [
      "3.2.6",
      "A",
      "Ayuda coherente",
      "consistent-help",
      "Si se repite el acceso a ayuda, comprueba que mantiene su posición relativa respecto al resto del contenido.",
      "Revisión manual",
    ],
    [
      "3.3.1",
      "A",
      "Identificación de errores",
      "error-identification",
      "Envía el correo vacío. Comprueba que el campo se identifica y el motivo se explica en texto.",
      "Teclado y lector",
    ],
    [
      "3.3.2",
      "A",
      "Etiquetas o instrucciones",
      "labels-or-instructions",
      "Antes de enviar, busca la identificación de campos obligatorios y el formato requerido.",
      "Revisión manual",
    ],
    [
      "3.3.3",
      "AA",
      "Sugerencias de corrección",
      "error-suggestion",
      "Introduce un correo sin arroba. Si se conoce la solución, busca una pista concreta que no comprometa la seguridad.",
      "Revisión manual",
    ],
    [
      "3.3.4",
      "AA",
      "Prevención de errores importantes",
      "error-prevention-legal-financial-data",
      "Simula borrar datos o aceptar un contrato. Comprueba que puedes revertir, revisar y corregir o confirmar antes de finalizar.",
      "Revisión manual",
    ],
    [
      "3.3.5",
      "AAA",
      "Ayuda contextual",
      "help",
      "Busca asistencia específica junto al campo que genera dudas, por ejemplo dónde localizar un número de referencia.",
      "Revisión manual",
    ],
    [
      "3.3.6",
      "AAA",
      "Prevención en todos los envíos",
      "error-prevention-all",
      "Revisa también formularios corrientes. Busca reversión, comprobación con corrección o revisión y confirmación.",
      "Revisión manual",
    ],
    [
      "3.3.7",
      "A",
      "Entrada redundante",
      "redundant-entry",
      "En un mismo proceso comprueba si puedes seleccionar o recuperar datos ya aportados. Revisa excepciones por seguridad, necesidad o caducidad.",
      "Revisión manual",
    ],
    [
      "3.3.8",
      "AA",
      "Autenticación accesible mínima",
      "accessible-authentication-minimum",
      "Prueba pegar códigos y usar gestor de contraseñas. Si hay pruebas cognitivas revisa alternativas, asistencia y excepciones de reconocimiento.",
      "Revisión manual",
    ],
    [
      "3.3.9",
      "AAA",
      "Autenticación accesible mejorada",
      "accessible-authentication-enhanced",
      "Repite el acceso sin depender de memorizar, transcribir ni reconocer imágenes. Comprueba alternativas o asistencia.",
      "Revisión manual",
    ],
    [
      "4.1.2",
      "A",
      "Nombre, función y valor",
      "name-role-value",
      "Inspecciona un desplegable y ábrelo con teclado. Compara el nombre, el rol, el valor y el estado anunciado antes y después.",
      "Inspector y lector",
    ],
    [
      "4.1.3",
      "AA",
      "Mensajes de estado",
      "status-messages",
      "Actualiza los resultados de una búsqueda. Comprueba que se comunica el nuevo recuento sin mover el foco.",
      "Lector de pantalla",
    ],
  ];
  const el = (id) => document.getElementById(id);
  const normalizar = (s) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  const claveWC = "aq.auditoria.v1";
  const opciones = ["Sin probar", "Cumple", "No cumple", "No aplica"];
  let revision = {};
  try {
    const datos = JSON.parse(localStorage.getItem(claveWC));
    if (datos && typeof datos === "object" && !Array.isArray(datos))
      revision = datos;
  } catch {}
  const valor = (id) =>
    opciones.includes(revision[id]) ? revision[id] : opciones[0];
  function recuento() {
    el("auditoria").textContent =
      "Total de la auditoría · " +
      opciones
        .map(
          (op) => op + " " + fichas.filter(([id]) => valor(id) === op).length,
        )
        .join(" · ");
  }
  recuento();
  function filtrar() {
    const consulta = normalizar(el("criterio").value.trim());
    const lista = el("fichas");
    lista.replaceChildren();
    for (const [id, nivel, titulo, slug, prueba, medio] of fichas) {
      if (
        !id.startsWith(el("principio").value) ||
        (el("nivel").value && nivel !== el("nivel").value) ||
        !normalizar([id, titulo, prueba, medio].join(" ")).includes(consulta)
      )
        continue;
      const ficha = document.createElement("details");
      const resumen = document.createElement("summary");
      resumen.textContent = id + " · " + titulo + " (" + nivel + ")";
      const accion = document.createElement("p");
      accion.textContent = prueba;
      const herramienta = document.createElement("strong");
      herramienta.textContent = medio;
      const enlace = document.createElement("a");
      enlace.href = "https://www.w3.org/TR/WCAG22/#" + slug;
      enlace.textContent = "Consultar " + id + " en el W3C (en inglés)";
      const label = document.createElement("label"),
        select = document.createElement("select");
      for (const op of opciones) select.add(new Option(op, op));
      select.value = valor(id);
      select.onchange = () => {
        revision[id] = select.value;
        recuento();
        try {
          localStorage.setItem(claveWC, JSON.stringify(revision));
        } catch {
          el("aviso").textContent = "No se pudo guardar la auditoría.";
        }
      };
      label.append("Resultado de " + id, select);
      ficha.append(resumen, herramienta, accion, enlace, label);
      lista.append(ficha);
    }
    el("recuento").textContent =
      lista.childElementCount +
      " de " +
      fichas.length +
      " criterios. " +
      (lista.childElementCount ? "" : "Prueba otro filtro.");
  }
  el("criterio").oninput = filtrar;
  el("principio").onchange = el("nivel").onchange = filtrar;
  el("limpiarWC").onclick = () => {
    for (const id of ["criterio", "principio", "nivel"]) el(id).value = "";
    filtrar();
    el("criterio").focus();
  };
  filtrar();
  const lectores = ["NVDA", "VoiceOver", "TalkBack"];
  const tareas = [
    "Identifica los campos",
    "Anuncia los obligatorios",
    "Explica los errores",
    "Identifica el botón",
    "Permite terminar el registro",
    "Mantiene un orden lógico",
  ];
  const resultados = ["Sin probar", "Correcto", "Revisar", "No disponible"];
  const clave = "aq.lectores.v1";
  let valores = {};
  try {
    valores = JSON.parse(localStorage.getItem(clave)) || {};
    if (typeof valores !== "object" || Array.isArray(valores)) valores = {};
  } catch {}
  function balance() {
    const marcas = [...el("comparar").querySelectorAll("select")].map(
      (s) => s.value,
    );
    el("evaluadas").textContent = [
      "Correcto",
      "Revisar",
      "Sin probar",
      "No disponible",
    ]
      .map((tipo) => tipo + " " + marcas.filter((m) => m === tipo).length)
      .join(" · ");
  }
  for (const [i, tarea] of tareas.entries()) {
    const grupo = document.createElement("fieldset");
    const leyenda = document.createElement("legend");
    leyenda.textContent = tarea;
    grupo.append(leyenda);
    for (const lector of lectores) {
      const label = document.createElement("label");
      const select = document.createElement("select");
      const id = lector + "-" + i;
      for (const texto of resultados) select.add(new Option(texto, texto));
      if (resultados.includes(valores[id])) select.value = valores[id];
      select.onchange = () => {
        valores[id] = select.value;
        balance();
        try {
          localStorage.setItem(clave, JSON.stringify(valores));
        } catch {
          el("errorLectores").textContent =
            "No se pudo guardar en este navegador.";
        }
      };
      label.append(lector, select);
      grupo.append(label);
    }
    el("comparar").append(grupo);
  }
  balance();
})();
