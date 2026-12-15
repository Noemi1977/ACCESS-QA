// Contenido ampliado del módulo Fundamentos.
// Cada tema se añade al final del curso. No reordena las doce lecciones anteriores.
// Los enlaces apuntan a documentación oficial del W3C/WAI.
const temasFundamentos = [
  {
    id: "fund-01-introduccion",
    area: "Fundamentos",
    tema: 1,
    titulo: "¿Qué es la accesibilidad digital?",
    nivel: "Introducción",
    lead: "La accesibilidad digital es la práctica de construir productos que personas con discapacidad pueden usar de forma autónoma. No es un extra ni una casilla final: es una condición de calidad que se prueba durante todo el proyecto.",
    teoria: [
      "Una interfaz accesible permite percibir la información, entenderla, operarla y confiar en ella con distintas formas de interacción. Si una persona necesita ayuda de otra para completar una tarea cotidiana, existe una barrera.",
      "La discapacidad no está solo en la persona. Aparece en la relación entre sus capacidades, el entorno y el diseño del producto. Un mismo formulario puede funcionar para quien ve la pantalla y bloquear a quien la escucha con un lector.",
      "La accesibilidad beneficia a más gente de la que se suele imaginar: personas mayores, quien usa el móvil con una mano, quien trabaja con ruido o quien tiene una conexión lenta. Diseñar para los casos difíciles mejora la experiencia de todas las personas.",
    ],
    resumen:
      "Accesibilidad = personas con discapacidad pueden completar la misma tarea, con la misma autonomía y en un tiempo razonable.",
    ejemploCotidiano:
      "Una app de transporte muestra el tiempo de espera solo con un mapa animado. Quien no ve la pantalla no puede saber cuándo llega el vehículo aunque el resto de la app funcione.",
    ejemploQA:
      "En QA no preguntes solo «¿se ve bien?». Pregunta «¿puede completar la tarea alguien que no usa el ratón, que amplía al 200 % o que escucha la pantalla?». Anota la tarea, el método y el resultado observable.",
    comparativa: {
      titulo: "Un aviso importante en una tienda online",
      incorrecto: {
        texto: "Solo un borde rojo alrededor del campo.",
        detalle:
          "El color es la única pista. Quien no distingue el rojo o no ve el borde no sabe que el dato es obligatorio.",
      },
      correcto: {
        texto: "Borde rojo y texto «El correo es obligatorio».",
        detalle:
          "La información llega por dos vías: color y texto. El mensaje se puede escuchar y entender.",
      },
    },
    ejercicios: [
      "Elige una tarea de una web real (buscar, comprar, reservar) y escríbela como objetivo verificable.",
      "Repite la tarea solo con teclado y anota el primer paso donde te bloqueas.",
      "Pregunta a una persona que use lector de pantalla qué anuncio espera al enviar un formulario.",
    ],
    quiz: [
      {
        pregunta: "¿Cuándo hay una barrera de accesibilidad?",
        opciones: [
          "Cuando una persona con discapacidad no puede completar una tarea por el diseño",
          "Cuando la web tarda más de tres segundos en cargar",
          "Cuando el diseño no sigue la última moda visual",
        ],
        correcta: 0,
        explicacion:
          "La barrera aparece cuando el diseño impide o dificulta la tarea a una persona con discapacidad, no cuando el estilo no gusta.",
      },
      {
        pregunta: "¿La accesibilidad beneficia solo a personas con discapacidad?",
        opciones: [
          "Sí, es un colectivo cerrado y estable",
          "No, también ayuda a personas mayores o en situaciones temporales",
          "Solo en organismos públicos",
        ],
        correcta: 1,
        explicacion:
          "Las soluciones accesibles mejoran el uso en movilidad, ruido, luz, conexión lenta y muchas otras situaciones.",
      },
      {
        pregunta: "¿Qué significa que una tarea sea accesible?",
        opciones: [
          "Que se puede completar con ayuda de otra persona",
          "Que se puede completar de forma autónoma y con un resultado claro",
          "Que tiene un botón grande",
        ],
        correcta: 1,
        explicacion:
          "La autonomía forma parte de la definición: no vale depender siempre de un tercero para terminar.",
      },
      {
        pregunta: "En una revisión QA, ¿qué pregunta acerca más a una barrera real?",
        opciones: [
          "¿El color del botón combina con la marca?",
          "¿Puedo completar la tarea sin ratón y con la pantalla ampliada?",
          "¿La animación es llamativa?",
        ],
        correcta: 1,
        explicacion:
          "La prueba se centra en la tarea y en distintos métodos de interacción, no en la estética.",
      },
      {
        pregunta: "¿Cuál es el primer paso para probar accesibilidad?",
        opciones: [
          "Pasar un escáner automático y cerrar el informe",
          "Definir la tarea, el alcance y el método de prueba",
          "Cambiar todos los colores de la web",
        ],
        correcta: 1,
        explicacion:
          "Sin tarea y alcance claros no se puede interpretar ningún resultado, automático o manual.",
      },
    ],
    referencias: [
      {
        texto: "WAI · Introducción a la accesibilidad web",
        url: "https://www.w3.org/WAI/fundamentals/accessibility-intro/",
      },
      {
        texto: "WAI · Personas y barreras",
        url: "https://www.w3.org/WAI/people-use-web/",
      },
      {
        texto: "WAI · Accesibilidad, usabilidad e inclusión",
        url: "https://www.w3.org/WAI/accessibility-usability-inclusion/",
      },
    ],
  },
  {
    id: "fund-02-discapacidad",
    area: "Fundamentos",
    tema: 2,
    titulo: "Tipos de discapacidad y barreras frecuentes",
    nivel: "Introducción",
    lead: "Clasificar discapacidades ayuda a organizar pruebas, pero ninguna persona es una categoría. Lo importante es identificar qué barrera concreta aparece en qué tarea.",
    teoria: [
      "Hablamos de discapacidad visual, auditiva, motriz, cognitiva y del habla. También existen discapacidades múltiples y situaciones temporales o situacionales, como un brazo escayolado o trabajar en un entorno ruidoso.",
      "La discapacidad visual incluye baja visión y ceguera. La barrera típica es la información que solo se transmite visualmente: imágenes sin alternativa, vídeo sin audiodescripción o estructuras que un lector no puede interpretar.",
      "La discapacidad auditiva choca con audio sin subtítulos, avisos solo sonoros y vídeos sin transcripción. La motriz afecta a la precisión, la fuerza o el tiempo de respuesta; aquí importan el teclado, los objetivos táctiles y los gestos.",
      "La discapacidad cognitiva o de aprendizaje se relaciona con memoria, atención, lenguaje o comprensión. Los formularios largos, los mensajes ambiguos y los cambios inesperados son barreras habituales.",
    ],
    resumen:
      "No pruebes «una discapacidad»: prueba tareas y observa qué canal, control o instrucción falla para cada persona.",
    ejemploCotidiano:
      "En una sala de espera, el turno se anuncia solo por megafonía. Una persona sorda se pierde aunque esté presente. Una pantalla con el número visible resuelve la barrera sin perjudicar a nadie.",
    ejemploQA:
      "Clasifica cada incidencia por barrera observable: «no se puede percibir», «no se puede operar», «no se comprende». Evita etiquetar por colectivo cuando no lo has comprobado.",
    comparativa: {
      titulo: "Confirmar una cita médica",
      incorrecto: {
        texto: "La confirmación llega solo por una llamada de voz automática.",
        detalle:
          "Quien no puede oír la llamada no confirma. No existe un canal alternativo en el mismo paso.",
      },
      correcto: {
        texto: "La confirmación se ofrece por SMS, correo y llamada.",
        detalle:
          "La persona elige el canal que puede usar. La tarea no depende de una única capacidad.",
      },
    },
    ejercicios: [
      "Haz una tabla con cinco barreras y el canal que falla en cada una.",
      "Busca en tu móvil un ajuste de accesibilidad que no conocías y describe qué resuelve.",
      "Identifica una barrera situacional (luz, ruido, prisa) y una temporal (lesión) en tu propio uso.",
    ],
    quiz: [
      {
        pregunta: "¿Cuál es una barrera típica para una persona con discapacidad auditiva?",
        opciones: [
          "Un vídeo con subtítulos sincronizados",
          "Un aviso importante que solo suena",
          "Un formulario con etiquetas visibles",
        ],
        correcta: 1,
        explicacion:
          "Si la información solo llega por audio, quien no oye se queda sin ella. Necesita una alternativa visual.",
      },
      {
        pregunta: "¿Qué incluye la discapacidad visual?",
        opciones: [
          "Solo la ceguera total",
          "Baja visión y ceguera",
          "Solo la dificultad para distinguir colores",
        ],
        correcta: 1,
        explicacion:
          "La baja visión es muy frecuente y exige contraste, tamaño y ampliación, no solo alternativas para ceguera.",
      },
      {
        pregunta: "¿Qué barrera aparece con frecuencia en la discapacidad motriz?",
        opciones: [
          "Controles que exigen precisión o tiempo de reacción",
          "Textos con mucho contraste",
          "Enlaces que se abren en la misma pestaña",
        ],
        correcta: 0,
        explicacion:
          "Los gestos precisos y los tiempos límite bloquean a quien tiene temblor, fuerza reducida o usa un puntero adaptado.",
      },
      {
        pregunta: "¿Qué ejemplo es una discapacidad situacional?",
        opciones: [
          "Una persona ciega desde el nacimiento",
          "Alguien que no puede oír por el ruido de una obra",
          "Una persona con una discapacidad cognitiva diagnosticada",
        ],
        correcta: 1,
        explicacion:
          "La situación (ruido) crea la barrera aunque no exista un diagnóstico permanente.",
      },
      {
        pregunta: "¿Cómo se redacta mejor una incidencia de accesibilidad?",
        opciones: [
          "«Falla para los ciegos»",
          "«Con lector de pantalla no se anuncia el error del campo correo»",
          "«El diseño es malo»",
        ],
        correcta: 1,
        explicacion:
          "Describe la barrera observable, el método y el elemento afectado. Evita generalizar sobre personas.",
      },
    ],
    referencias: [
      {
        texto: "WAI · Habilidades y barreras",
        url: "https://www.w3.org/WAI/abilities-barriers/",
      },
      {
        texto: "WAI · Cómo usan la web las personas",
        url: "https://www.w3.org/WAI/people-use-web/",
      },
      {
        texto: "WAI · Vídeos de perspectiva",
        url: "https://www.w3.org/WAI/perspective-videos/",
      },
    ],
  },
  {
    id: "fund-03-tecnologias",
    area: "Fundamentos",
    tema: 3,
    titulo: "Tecnologías de asistencia",
    nivel: "Introducción",
    lead: "Las tecnologías de asistencia son herramientas que una persona usa para interactuar con el entorno. No son un accesorio opcional: son su forma habitual de usar la web.",
    teoria: [
      "Un lector de pantalla convierte texto y estructura en voz o braille. Un ampliador aumenta una parte de la pantalla. Un conmutador permite activar controles con una pulsación adaptada. El dictado introduce texto por voz.",
      "Estas herramientas dependen de que el HTML tenga estructura y nombre. Un botón hecho con un div sin rol puede verse bien y no existir para el lector. Una imagen sin alternativa puede anunciarse como «imagen» sin aportar nada.",
      "No todas las personas con discapacidad usan la misma herramienta, y muchas combinan varias. Tampoco hay que fingir que una prueba con lector sustituye a probar con la persona usuaria real.",
      "En QA conviene registrar qué tecnología, versión, navegador y sistema se usaron. Un resultado sin entorno no se puede reproducir.",
    ],
    resumen:
      "La tecnología de asistencia amplía una capacidad. La web debe exponer información y controles de forma que esa herramienta pueda interpretarlos.",
    ejemploCotidiano:
      "Una persona con temblor usa un conmutador para activar el botón «Siguiente». Si el botón solo responde a un gesto de arrastre, el conmutador no tiene nada que activar.",
    ejemploQA:
      "Prueba al menos con teclado, zoom y un lector si está disponible. Anota lo que no has podido comprobar en lugar de darlo por bueno.",
    comparativa: {
      titulo: "Botón de «Añadir al carrito»",
      incorrecto: {
        texto: "<div class=\"boton\">Añadir</div>",
        detalle:
          "Se ve como un botón, pero no tiene rol, foco ni activación por teclado. El lector no lo reconoce como control.",
      },
      correcto: {
        texto: "<button type=\"button\">Añadir al carrito</button>",
        detalle:
          "Expone nombre, rol y comportamiento nativo. Funciona con teclado y con tecnologías de apoyo.",
      },
    },
    ejercicios: [
      "Activa el Narrador de Windows o VoiceOver y recorre tres controles de esta página.",
      "Amplía al 200 % y comprueba si el foco sigue visible.",
      "Instala un lector de pantalla gratuito en un entorno de prueba y documenta la versión.",
    ],
    quiz: [
      {
        pregunta: "¿Para qué sirve un lector de pantalla?",
        opciones: [
          "Para aumentar el tamaño de la letra",
          "Para convertir contenido y estructura en voz o braille",
          "Para cambiar el contraste automáticamente",
        ],
        correcta: 1,
        explicacion:
          "El lector interpreta el árbol de accesibilidad y lo presenta en voz o braille.",
      },
      {
        pregunta: "¿Por qué importa el HTML nativo?",
        opciones: [
          "Porque es más bonito",
          "Porque aporta nombre, rol y comportamiento a las tecnologías de apoyo",
          "Porque carga más rápido siempre",
        ],
        correcta: 1,
        explicacion:
          "Un botón nativo ya comunica qué es y cómo se activa. Reimplementarlo con div suele perder esas garantías.",
      },
      {
        pregunta: "¿Qué debes registrar al probar con una tecnología de asistencia?",
        opciones: [
          "Solo una captura de pantalla",
          "Herramienta, versión, navegador, sistema y pasos",
          "El nombre de la persona que la usa",
        ],
        correcta: 1,
        explicacion:
          "El entorno permite reproducir. Los datos personales no son necesarios para la incidencia.",
      },
      {
        pregunta: "¿Una prueba con lector de pantalla demuestra que toda la web es accesible?",
        opciones: [
          "Sí, si no se oyen errores",
          "No, cubre solo lo comprobado en ese entorno",
          "Sí, siempre que el lector sea de pago",
        ],
        correcta: 1,
        explicacion:
          "Cada prueba tiene un alcance. Hay que combinar métodos y declarar lo pendiente.",
      },
      {
        pregunta: "¿Qué tecnología permite activar controles con una pulsación adaptada?",
        opciones: [
          "Un conmutador",
          "Un ampliador de pantalla",
          "Un corrector ortográfico",
        ],
        correcta: 0,
        explicacion:
          "El conmutador sustituye la precisión del puntero por una entrada sencilla y configurable.",
      },
    ],
    referencias: [
      {
        texto: "WAI · Herramientas y técnicas",
        url: "https://www.w3.org/WAI/tools-techniques/",
      },
      {
        texto: "WAI · Evaluación con tecnologías de asistencia",
        url: "https://www.w3.org/WAI/test-evaluate/",
      },
      {
        texto: "WAI · Prácticas de autoría ARIA (APG)",
        url: "https://www.w3.org/WAI/ARIA/apg/",
      },
    ],
  },
  {
    id: "fund-04-diseno-universal",
    area: "Fundamentos",
    tema: 4,
    titulo: "Diseño universal e inclusión",
    nivel: "Introducción",
    lead: "El diseño universal propone crear soluciones que sirvan al mayor número de personas sin adaptaciones posteriores. La inclusión añade la pregunta por quién se queda fuera y por qué.",
    teoria: [
      "Los siete principios del diseño universal son: uso equitativo, flexibilidad, uso simple e intuitivo, información perceptible, tolerancia al error, bajo esfuerzo físico y tamaño y espacio suficientes.",
      "Accesibilidad, usabilidad e inclusión se relacionan pero no son sinónimos. Accesibilidad elimina barreras para personas con discapacidad. Usabilidad busca que la tarea sea eficaz y satisfactoria. Inclusión pregunta quién participa y quién decide.",
      "Un diseño universal no significa un único diseño para todo el mundo. Significa ofrecer flexibilidad y alternativas equivalentes sin estigmatizar a quien las usa.",
      "En QA, la inclusión se traduce en revisar los casos límite desde el inicio, no al final. Cuanto más tarde aparece una barrera, más cara es de corregir.",
    ],
    resumen:
      "Diseña desde la diversidad: varias formas de percibir, operar y entender. Luego verifica que las alternativas funcionan de verdad.",
    ejemploCotidiano:
      "Una puerta automática con botón y detección de presencia sirve a quien lleva carrito, muletas o las manos ocupadas. No es un extra: es una entrada que funciona en más situaciones.",
    ejemploQA:
      "Incluye en el plan de pruebas perfiles de uso, no solo navegadores. Añade casos con teclado, zoom, contraste, movimiento reducido y lector.",
    comparativa: {
      titulo: "Un menú de navegación",
      incorrecto: {
        texto: "Solo se abre al pasar el ratón por encima.",
        detalle:
          "Quien usa teclado o pantalla táctil no puede abrirlo. La única vía es un dispositivo con puntero.",
      },
      correcto: {
        texto: "Se abre con clic, Enter, Espacio y toque.",
        detalle:
          "Ofrece varias formas equivalentes de operar el mismo menú sin depender de un gesto único.",
      },
    },
    ejercicios: [
      "Aplica los siete principios a la pantalla de pago de una tienda.",
      "Detecta un elemento que exija un gesto único y propone una alternativa.",
      "Revisa si los mensajes de error ofrecen ayuda suficiente para corregir.",
    ],
    quiz: [
      {
        pregunta: "¿Qué busca el diseño universal?",
        opciones: [
          "Un diseño idéntico para todas las personas",
          "Soluciones flexibles que sirvan al mayor número posible sin adaptaciones",
          "Que solo las personas con discapacidad usen la web",
        ],
        correcta: 1,
        explicacion:
          "Universal no es uniforme: ofrece flexibilidad y alternativas sin estigmatizar.",
      },
      {
        pregunta: "¿Cuál es la diferencia clave entre accesibilidad y usabilidad?",
        opciones: [
          "Son exactamente lo mismo",
          "Accesibilidad elimina barreras por discapacidad; usabilidad busca eficacia y satisfacción",
          "La usabilidad solo se prueba con personas expertas",
        ],
        correcta: 1,
        explicacion:
          "Se solapan, pero la accesibilidad tiene un foco explícito en la discapacidad y en la norma.",
      },
      {
        pregunta: "¿Cuándo conviene incluir casos límite de accesibilidad?",
        opciones: [
          "Al final, si sobra tiempo",
          "Desde el plan de pruebas y el diseño",
          "Solo cuando lo pide el cliente",
        ],
        correcta: 1,
        explicacion:
          "Detectarlos tarde encarece la corrección y suele romper la arquitectura ya construida.",
      },
      {
        pregunta: "¿Qué principio del diseño universal habla de tolerar errores?",
        opciones: [
          "Uso equitativo",
          "Tolerancia al error",
          "Bajo esfuerzo físico",
        ],
        correcta: 1,
        explicacion:
          "La tolerancia al error reduce consecuencias de acciones accidentales y permite corregir.",
      },
      {
        pregunta: "¿Qué significa inclusión en la práctica de QA?",
        opciones: [
          "Probar solo el navegador más usado",
          "Preguntar quién queda fuera y añadir esos casos al plan",
          "Añadir un enlace de ayuda al pie",
        ],
        correcta: 1,
        explicacion:
          "La inclusión es una decisión de alcance y de pruebas, no un adorno final.",
      },
    ],
    referencias: [
      {
        texto: "WAI · Accesibilidad, usabilidad e inclusión",
        url: "https://www.w3.org/WAI/accessibility-usability-inclusion/",
      },
      {
        texto: "WAI · Diseño para accesibilidad",
        url: "https://www.w3.org/WAI/designing/",
      },
      {
        texto: "WAI · Consejos para diseñar",
        url: "https://www.w3.org/WAI/tips/",
      },
    ],
  },
  {
    id: "fund-05-w3c-wai",
    area: "Fundamentos",
    tema: 5,
    titulo: "El W3C y la iniciativa WAI",
    nivel: "Introducción",
    lead: "El W3C publica los estándares de la web. La WAI es su iniciativa de accesibilidad y mantiene las pautas, guías y recursos que usamos como referencia.",
    teoria: [
      "El World Wide Web Consortium (W3C) reúne a organizaciones y personas que desarrollan estándares abiertos. Las WCAG son una recomendación del W3C, no una ley.",
      "La Web Accessibility Initiative (WAI) coordina el trabajo de accesibilidad: WCAG, ARIA, guías de evaluación y materiales formativos. Su web es la fuente primaria para interpretar los requisitos.",
      "En muchos países las WCAG se incorporan a la legislación mediante una norma o una referencia contractual. La ley puede añadir obligaciones que la norma técnica no incluye.",
      "Un informe QA debe citar la versión exacta y el documento de interpretación usado. «Cumple WCAG» sin versión ni alcance no es una conclusión verificable.",
    ],
    resumen:
      "W3C publica la norma; WAI explica y acompaña. Cita siempre versión, documento y alcance.",
    ejemploCotidiano:
      "Una empresa anuncia «accesible según W3C» sin decir versión ni nivel. Es como decir «cumple la ley» sin indicar qué ley ni qué artículo.",
    ejemploQA:
      "Enlaza el criterio exacto en tu incidencia: por ejemplo, WCAG 2.2, 2.1.1, nivel A, con la guía de interpretación del W3C.",
    comparativa: {
      titulo: "Citar un requisito en un informe",
      incorrecto: {
        texto: "«Falla la accesibilidad del menú según el W3C».",
        detalle:
          "No identifica criterio, versión, nivel ni documento. No se puede reproducir ni verificar.",
      },
      correcto: {
        texto: "«WCAG 2.2, 2.1.1 (A): el menú no se abre con teclado».",
        detalle:
          "Identifica norma, criterio, nivel y resultado observable. Se puede contrastar con la fuente.",
      },
    },
    ejercicios: [
      "Abre la recomendación WCAG 2.2 y localiza el criterio 2.1.1.",
      "Compara la página de resumen de WCAG con la guía de interpretación.",
      "Escribe una referencia completa para una incidencia de contraste.",
    ],
    quiz: [
      {
        pregunta: "¿Qué publica el W3C?",
        opciones: [
          "Leyes de obligado cumplimiento mundial",
          "Estándares abiertos para la web",
          "Solo navegadores",
        ],
        correcta: 1,
        explicacion:
          "El W3C desarrolla estándares técnicos. Su adopción legal depende de cada país.",
      },
      {
        pregunta: "¿Qué es la WAI?",
        opciones: [
          "Una empresa de auditoría",
          "La iniciativa de accesibilidad del W3C",
          "Un complemento del navegador",
        ],
        correcta: 1,
        explicacion:
          "La WAI coordina las pautas y recursos de accesibilidad del W3C.",
      },
      {
        pregunta: "¿Qué falta en «la web cumple WCAG»?",
        opciones: [
          "El nombre del diseñador",
          "La versión, el nivel y el alcance evaluado",
          "El color corporativo",
        ],
        correcta: 1,
        explicacion:
          "Sin versión, nivel y alcance la afirmación no se puede comprobar.",
      },
      {
        pregunta: "¿Las WCAG son una ley?",
        opciones: [
          "Sí, en todo el mundo",
          "No, son una recomendación técnica que puede citarse en leyes o contratos",
          "Solo son una guía de estilo",
        ],
        correcta: 1,
        explicacion:
          "La norma técnica y la obligación legal son cosas distintas, aunque se relacionen.",
      },
      {
        pregunta: "¿Dónde consultas la interpretación oficial de un criterio?",
        opciones: [
          "En un blog sin fecha",
          "En los documentos de la WAI para esa versión de WCAG",
          "En un foro de opinión",
        ],
        correcta: 1,
        explicacion:
          "La guía de interpretación del W3C/WAI es la referencia primaria para entender el criterio.",
      },
    ],
    referencias: [
      {
        texto: "WAI · Estándares y pautas",
        url: "https://www.w3.org/WAI/standards-guidelines/",
      },
      {
        texto: "WAI · Pautas de accesibilidad para el contenido web",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
      },
      {
        texto: "W3C · Recomendación WCAG 2.2",
        url: "https://www.w3.org/TR/WCAG22/",
      },
    ],
  },
  {
    id: "fund-06-versiones",
    area: "Fundamentos",
    tema: 6,
    titulo: "WCAG 2.0, 2.1 y 2.2: qué cambia",
    nivel: "Introducción",
    lead: "Las versiones de WCAG son acumulativas: cada una añade criterios y mantiene los anteriores. Actualizar la versión no invalida automáticamente lo que ya cumplía.",
    teoria: [
      "WCAG 2.0 se publicó en 2008 y estableció los cuatro principios y los niveles A, AA y AAA. WCAG 2.1 llegó en 2018 con criterios nuevos, entre ellos los centrados en móvil, baja visión y discapacidad cognitiva.",
      "WCAG 2.2 se publicó en 2023. Añade criterios como el tamaño mínimo de objetivo, el foco no oculto y la entrada redundante. Algunos criterios de 2.1 se han mantenido y otros se han marcado como obsoletos en la práctica.",
      "Las versiones no se sustituyen por completo: 2.2 incluye 2.0 y 2.1. Si un proyecto pide 2.2 AA, se evalúan los criterios A y AA de esa versión, no solo los nuevos.",
      "Elegir versión es una decisión de producto y de contrato. En QA debes saber cuál se evaluó y no mezclar resultados de versiones distintas sin decirlo.",
    ],
    resumen:
      "2.2 contiene a 2.1, que contiene a 2.0. Cada versión añade criterios, no reinicia la norma.",
    ejemploCotidiano:
      "Un contrato firmado con WCAG 2.1 AA no se convierte en 2.2 por actualizar el navegador. La versión objetivo debe estar escrita y acordada.",
    ejemploQA:
      "Antes de probar, escribe: «Alcance: WCAG 2.2 AA, páginas X, procesos Y, tecnologías Z». Si el cliente pide 2.1, no añadas criterios de 2.2 como si fueran obligatorios.",
    comparativa: {
      titulo: "Declaración de conformidad",
      incorrecto: {
        texto: "«Cumple WCAG 2.2» sin nivel ni alcance.",
        detalle:
          "No distingue A, AA o AAA, ni qué páginas o procesos se evaluaron.",
      },
      correcto: {
        texto: "«WCAG 2.2 AA en las páginas A y B; proceso de reserva pendiente».",
        detalle:
          "Declara versión, nivel, alcance y lo que queda fuera. Es verificable.",
      },
    },
    ejercicios: [
      "Compara la lista de criterios de 2.1 y 2.2 y localiza tres novedades.",
      "Escribe una declaración de alcance para una web de cinco páginas.",
      "Explica por qué un criterio de 2.2 no se exige si el objetivo es 2.1.",
    ],
    quiz: [
      {
        pregunta: "¿Qué relación hay entre WCAG 2.0, 2.1 y 2.2?",
        opciones: [
          "Son independientes y no comparten criterios",
          "Cada versión incluye las anteriores y añade criterios",
          "2.0 es la más reciente",
        ],
        correcta: 1,
        explicacion:
          "Las versiones son acumulativas. 2.2 incluye 2.1 y 2.0.",
      },
      {
        pregunta: "Si el objetivo es WCAG 2.2 AA, ¿qué criterios se evalúan?",
        opciones: [
          "Solo los nuevos de 2.2",
          "Los A y AA aplicables de 2.2",
          "Solo los AAA",
        ],
        correcta: 1,
        explicacion:
          "AA exige los criterios A y AA aplicables de la versión objetivo.",
      },
      {
        pregunta: "¿Qué añade WCAG 2.1 respecto a 2.0?",
        opciones: [
          "Criterios sobre móvil, baja visión y discapacidad cognitiva",
          "Elimina todos los criterios anteriores",
          "Cambia los cuatro principios por tres",
        ],
        correcta: 0,
        explicacion:
          "2.1 amplió la cobertura sin eliminar la base de 2.0.",
      },
      {
        pregunta: "¿Qué debe incluir una declaración de conformidad?",
        opciones: [
          "Solo el logo de la empresa",
          "Versión, nivel, alcance y exclusiones",
          "El número de empleados",
        ],
        correcta: 1,
        explicacion:
          "La declaración debe permitir saber qué se evaluó y qué no.",
      },
      {
        pregunta: "¿Actualizar a 2.2 obliga a rehacer todo lo que cumplía 2.1?",
        opciones: [
          "Sí, siempre",
          "No, se mantiene lo que sigue cumpliendo y se añaden los criterios nuevos aplicables",
          "Solo si cambia el navegador",
        ],
        correcta: 1,
        explicacion:
          "La base se conserva; hay que evaluar los criterios añadidos y los cambios de interpretación.",
      },
    ],
    referencias: [
      {
        texto: "WAI · Resumen de WCAG",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/glance/",
      },
      {
        texto: "WAI · Novedades en WCAG 2.2",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/",
      },
      {
        texto: "WAI · Novedades en WCAG 2.1",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/new-in-21/",
      },
    ],
  },
  {
    id: "fund-07-pour",
    area: "Fundamentos",
    tema: 7,
    titulo: "Los cuatro principios: POUR",
    nivel: "Introducción",
    lead: "POUR resume la accesibilidad en cuatro preguntas: ¿se puede percibir, operar, entender y confiar en el contenido? Sirve para orientar la revisión, no para sustituir los criterios.",
    teoria: [
      "Perceptible: la información y los componentes deben presentarse de forma que se puedan percibir. Alternativas para imágenes, subtítulos, contraste y estructura legible.",
      "Operable: los componentes y la navegación deben poder usarse. Teclado, tiempo suficiente, orden de foco, ausencia de trampas y objetivos táctiles.",
      "Comprensible: el contenido y el funcionamiento deben entenderse. Idioma, etiquetas, instrucciones, errores y comportamiento predecible.",
      "Robusto: el contenido debe poder interpretarse por una amplia variedad de tecnologías de asistencia. HTML válido, nombre, rol, valor y mensajes de estado.",
    ],
    resumen:
      "POUR = Perceptible, Operable, Comprensible, Robusto. Es una lente para clasificar barreras, no una lista de comprobación completa.",
    ejemploCotidiano:
      "Un vídeo sin subtítulos falla en Perceptible. Un menú que solo abre con ratón falla en Operable. Un error que dice «datos incorrectos» falla en Comprensible. Un botón que el lector no reconoce falla en Robusto.",
    ejemploQA:
      "Clasifica cada hallazgo bajo un principio y luego baja al criterio concreto. Así el informe explica el impacto y permite priorizar.",
    comparativa: {
      titulo: "Formulario de contacto",
      incorrecto: {
        texto: "Campos sin etiqueta y error genérico «Error».",
        detalle:
          "Falla la comprensión y la relación entre etiqueta y campo. El lector no sabe qué introducir ni qué corregir.",
      },
      correcto: {
        texto: "Etiquetas persistentes y error «El teléfono debe tener 9 cifras».",
        detalle:
          "El propósito es claro y la corrección es posible. Cubre Comprensible y la relación de información.",
      },
    },
    ejercicios: [
      "Clasifica cinco barreras de una web real bajo POUR.",
      "Elige un principio y busca un criterio A y otro AA que lo desarrollen.",
      "Explica a otra persona por qué POUR no basta para certificar conformidad.",
    ],
    quiz: [
      {
        pregunta: "¿Qué significa la P de POUR?",
        opciones: [
          "Perceptible",
          "Predecible",
          "Público",
        ],
        correcta: 0,
        explicacion:
          "Perceptible: la información debe poder captarse por distintos sentidos o canales.",
      },
      {
        pregunta: "¿A qué principio corresponde un menú que no se puede abrir con teclado?",
        opciones: [
          "Perceptible",
          "Operable",
          "Robusto",
        ],
        correcta: 1,
        explicacion:
          "Operable cubre el uso de la interfaz, incluida la navegación por teclado.",
      },
      {
        pregunta: "¿A qué principio corresponde un mensaje de error ambiguo?",
        opciones: [
          "Comprensible",
          "Operable",
          "Perceptible",
        ],
        correcta: 0,
        explicacion:
          "Comprensible incluye identificar errores y explicar cómo corregirlos.",
      },
      {
        pregunta: "¿Qué principio se relaciona con nombre, rol y valor?",
        opciones: [
          "Robusto",
          "Perceptible",
          "Comprensible",
        ],
        correcta: 0,
        explicacion:
          "Robusto busca que las tecnologías de apoyo interpreten correctamente los controles.",
      },
      {
        pregunta: "¿POUR sustituye a los criterios de conformidad?",
        opciones: [
          "Sí, es una lista completa",
          "No, orienta la revisión y los criterios concretan el requisito",
          "Solo para nivel AAA",
        ],
        correcta: 1,
        explicacion:
          "POUR es un marco de clasificación; la conformidad se mide con criterios y alcance.",
      },
    ],
    referencias: [
      {
        texto: "WAI · Principios de accesibilidad",
        url: "https://www.w3.org/WAI/fundamentals/accessibility-principles/",
      },
      {
        texto: "WCAG 2.2 · Principios",
        url: "https://www.w3.org/TR/WCAG22/#perceivable",
      },
      {
        texto: "WAI · Guías de interpretación de WCAG 2.2",
        url: "https://www.w3.org/WAI/WCAG22/Understanding/",
      },
    ],
  },
  {
    id: "fund-08-pautas-criterios",
    area: "Fundamentos",
    tema: 8,
    titulo: "De la pauta al criterio de conformidad",
    nivel: "Introducción",
    lead: "Una pauta agrupa buenas prácticas. Un criterio de conformidad es un requisito verificable con un nivel y una forma de evaluarlo. Aprende a leer su numeración.",
    teoria: [
      "Los criterios se numeran por principio, pauta y orden. En 2.1.1, el 2 es Operable, 2.1 es la pauta de teclado y 2.1.1 es el criterio «Teclado», nivel A.",
      "Cada criterio tiene un enunciado normativo y documentos de interpretación con intención, beneficios, ejemplos y técnicas suficientes. Las técnicas no son obligatorias por sí mismas: sirven para demostrar que se cumple el criterio.",
      "Un criterio puede no aplicarse a una página concreta. «No aplica» no es lo mismo que «pasa» ni que «pendiente». Justificar la no aplicación es parte del trabajo.",
      "La evaluación se hace sobre páginas completas y procesos completos. Un componente aislado puede cumplir y el proceso fallar en la confirmación.",
    ],
    resumen:
      "Pauta = orientación. Criterio = requisito verificable. Técnica = forma posible de cumplirlo. Registra siempre «no aplica», «pasa», «falla» o «pendiente».",
    ejemploCotidiano:
      "«Usa el teclado» es una recomendación. «Toda función se puede operar con teclado» es un criterio que se puede probar paso a paso.",
    ejemploQA:
      "Convierte el criterio en un caso: precondición, pasos, resultado esperado y evidencia. Si no puedes observar el resultado, el caso no está bien definido.",
    comparativa: {
      titulo: "Registrar el resultado de un criterio",
      incorrecto: {
        texto: "«2.1.1: OK» sin pasos ni entorno.",
        detalle:
          "No se sabe qué se probó, con qué método ni qué quedó fuera. No es evidencia.",
      },
      correcto: {
        texto: "«2.1.1: falla. Con Tab desde el nombre, el foco salta Reservar. Chrome 131, teclado».",
        detalle:
          "Incluye criterio, resultado, pasos, entorno y método. Es reproducible.",
      },
    },
    ejercicios: [
      "Descompone el criterio 2.4.7 en pasos de prueba observables.",
      "Clasifica tres hallazgos como «falla», «no aplica» o «pendiente» y justifica.",
      "Localiza una técnica suficiente para el criterio 1.4.3 en la documentación del W3C.",
    ],
    quiz: [
      {
        pregunta: "En 2.1.1, ¿qué indica el primer número?",
        opciones: [
          "El principio Operable",
          "El nivel AAA",
          "La versión del navegador",
        ],
        correcta: 0,
        explicacion:
          "El primer dígito corresponde al principio: 1 Perceptible, 2 Operable, 3 Comprensible, 4 Robusto.",
      },
      {
        pregunta: "¿Qué diferencia hay entre pauta y criterio?",
        opciones: [
          "Ninguna, son sinónimos",
          "La pauta orienta; el criterio es un requisito verificable con nivel",
          "La pauta solo existe en AAA",
        ],
        correcta: 1,
        explicacion:
          "Las pautas agrupan criterios. Solo los criterios tienen nivel y se evalúan para conformidad.",
      },
      {
        pregunta: "¿«No aplica» significa lo mismo que «pasa»?",
        opciones: [
          "Sí, ambos cuentan como conformidad",
          "No, hay que justificar por qué el criterio no es aplicable",
          "Solo en nivel A",
        ],
        correcta: 1,
        explicacion:
          "No aplica requiere una razón documentada; no es un aprobado automático.",
      },
      {
        pregunta: "¿Las técnicas del W3C son obligatorias?",
        opciones: [
          "Sí, hay que usar exactamente la misma",
          "No, son formas reconocidas de cumplir; el requisito es el criterio",
          "Solo si son de nivel AAA",
        ],
        correcta: 1,
        explicacion:
          "Puedes cumplir con otras técnicas si demuestras el resultado que exige el criterio.",
      },
      {
        pregunta: "¿Sobre qué se evalúa la conformidad?",
        opciones: [
          "Sobre componentes aislados",
          "Sobre páginas completas y procesos completos",
          "Sobre el código fuente únicamente",
        ],
        correcta: 1,
        explicacion:
          "La conformidad considera páginas y procesos, no solo una pantalla o un widget.",
      },
    ],
    referencias: [
      {
        texto: "WCAG 2.2 · Criterios de conformidad",
        url: "https://www.w3.org/TR/WCAG22/#conformance-reqs",
      },
      {
        texto: "WAI · Referencia rápida WCAG 2.2",
        url: "https://www.w3.org/WAI/WCAG22/quickref/",
      },
      {
        texto: "WAI · Guía de interpretación de la conformidad",
        url: "https://www.w3.org/WAI/WCAG22/Understanding/conformance.html",
      },
    ],
  },
  {
    id: "fund-09-niveles",
    area: "Fundamentos",
    tema: 9,
    titulo: "Niveles A, AA y AAA",
    nivel: "Introducción",
    lead: "Los niveles indican el conjunto de criterios que se compromete a cumplir una página. Son acumulativos: AA incluye A, y AAA incluye AA.",
    teoria: [
      "El nivel A reúne los requisitos básicos sin los cuales algunas personas no pueden usar el contenido. AA añade requisitos habituales en la mayoría de proyectos y es el objetivo más común en políticas y contratos.",
      "AAA incluye requisitos más exigentes que no siempre son posibles para todo el contenido. No es «mejor» sin contexto: puede requerir alternativas específicas o excluir ciertos tipos de contenido.",
      "El nivel no es la gravedad de una incidencia. Un fallo A puede bloquear una tarea completa; un fallo AAA puede ser una mejora. La prioridad se decide por impacto, alcance y alternativas.",
      "Para declarar conformidad hay que cumplir todos los criterios aplicables del nivel y de los niveles inferiores, además de las condiciones de conformidad de la norma.",
    ],
    resumen:
      "A ⊂ AA ⊂ AAA. El nivel es el objetivo de conformidad; la gravedad de la incidencia es otra decisión.",
    ejemploCotidiano:
      "Un edificio puede tener rampa (básico) y además puertas automáticas y señalización táctil (mejoras). La rampa no deja de ser obligatoria porque existan mejoras.",
    ejemploQA:
      "Si el objetivo es AA y falla 2.1.1 (A), el proceso no cumple AA aunque todos los criterios AA concretos pasen. El nivel A también cuenta.",
    comparativa: {
      titulo: "Priorizar una incidencia",
      incorrecto: {
        texto: "«Es nivel A, así que es menos grave que una AAA».",
        detalle:
          "Confunde nivel de conformidad con gravedad. Un fallo A puede impedir completar la compra.",
      },
      correcto: {
        texto: "«Es nivel A y bloquea la confirmación; prioridad alta».",
        detalle:
          "Combina nivel, impacto en la tarea y alternativas disponibles para priorizar.",
      },
    },
    ejercicios: [
      "Elige un criterio A, otro AA y otro AAA y explica su diferencia práctica.",
      "Redacta una incidencia A que bloquee una tarea y otra AAA que sea una mejora.",
      "Comprueba en un contrato ficticio si el nivel objetivo está escrito con versión.",
    ],
    quiz: [
      {
        pregunta: "¿Qué incluye el nivel AA?",
        opciones: [
          "Solo criterios AA",
          "Criterios A y AA aplicables",
          "Todos los AAA",
        ],
        correcta: 1,
        explicacion:
          "Los niveles son acumulativos: AA exige también los criterios A aplicables.",
      },
      {
        pregunta: "¿El nivel WCAG indica la gravedad de la incidencia?",
        opciones: [
          "Sí, siempre",
          "No, la gravedad depende del impacto y el alcance",
          "Solo en nivel AAA",
        ],
        correcta: 1,
        explicacion:
          "Nivel de conformidad y severidad son dimensiones distintas.",
      },
      {
        pregunta: "¿Qué nivel suele ser el objetivo habitual en proyectos públicos y contratos?",
        opciones: [
          "A",
          "AA",
          "AAA",
        ],
        correcta: 1,
        explicacion:
          "AA es el objetivo más extendido porque equilibra cobertura y viabilidad.",
      },
      {
        pregunta: "Si el objetivo es AA y falla un criterio A, ¿se cumple AA?",
        opciones: [
          "Sí, porque el fallo es de otro nivel",
          "No, AA incluye los criterios A aplicables",
          "Depende del navegador",
        ],
        correcta: 1,
        explicacion:
          "No se puede declarar AA si falta un requisito A aplicable en el alcance.",
      },
      {
        pregunta: "¿Qué significa AAA?",
        opciones: [
          "Un nivel opcional sin criterios",
          "El nivel más exigente, que incluye AA y añade criterios",
          "Una versión antigua de WCAG",
        ],
        correcta: 1,
        explicacion:
          "AAA es acumulativo y añade requisitos más estrictos, no siempre aplicables a todo el contenido.",
      },
    ],
    referencias: [
      {
        texto: "WCAG 2.2 · Niveles de conformidad",
        url: "https://www.w3.org/TR/WCAG22/#conformance",
      },
      {
        texto: "WAI · Resumen de WCAG",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/glance/",
      },
      {
        texto: "WAI · Referencia rápida WCAG 2.2",
        url: "https://www.w3.org/WAI/WCAG22/quickref/",
      },
    ],
  },
  {
    id: "fund-10-pruebas",
    area: "Fundamentos",
    tema: 10,
    titulo: "Introducción a las pruebas de accesibilidad",
    nivel: "Introducción",
    lead: "Una prueba de accesibilidad combina herramientas automáticas, revisión manual y, cuando sea posible, personas usuarias. Ninguna de las tres, por separado, demuestra conformidad.",
    teoria: [
      "Las herramientas automáticas detectan una parte de los problemas: contraste, nombres accesibles, estructura básica, idioma. Son rápidas y útiles como primer filtro, pero no entienden el propósito ni el contexto.",
      "La revisión manual cubre lo que la máquina no puede: teclado, orden de foco, zoom, reflow, textos alternativos útiles, mensajes de error y comportamiento de componentes. Se prueba la tarea completa.",
      "Las pruebas con personas usuarias aportan evidencia real, pero requieren consentimiento, planificación y respeto. No se sustituyen por «imaginar» cómo usaría la web una persona con discapacidad.",
      "Un buen informe separa hechos de opiniones, indica el entorno y el alcance, y distingue lo comprobado de lo pendiente. No promete certificaciones que no puede emitir.",
    ],
    resumen:
      "Automático para lo repetible, manual para lo contextual y personas para lo real. Registra entorno, alcance y límites.",
    ejemploCotidiano:
      "Un escáner dice que todas las imágenes tienen alt. Pero el alt de una foto de producto es «imagen123». Técnicamente existe; para la persona que escucha, no comunica nada.",
    ejemploQA:
      "Plan mínimo: teclado, foco visible, zoom 200 %, reflow a 320 px, contraste, formularios, mensajes de estado y una pasada con axe. Después, revisión con lector si el alcance lo exige.",
    comparativa: {
      titulo: "Informe de una auditoría",
      incorrecto: {
        texto: "«0 errores en axe. La web es 100 % accesible».",
        detalle:
          "Confunde ausencia de errores automáticos con conformidad. No cubre teclado, contexto ni personas.",
      },
      correcto: {
        texto: "«axe: 0 errores en 5 páginas. Pendiente: teclado, lector y 320 px».",
        detalle:
          "Declara qué se comprobó y qué falta. La conclusión es honesta y verificable.",
      },
    },
    ejercicios: [
      "Ejecuta axe en una página y anota también los resultados incompletos.",
      "Haz un recorrido completo solo con teclado y documenta el foco.",
      "Prueba a 320 px y al 200 % y busca contenido cortado o inaccesible.",
    ],
    quiz: [
      {
        pregunta: "¿Qué detectan mejor las herramientas automáticas?",
        opciones: [
          "El propósito real de una imagen",
          "Problemas repetibles como contraste o nombres accesibles",
          "La experiencia de una persona usuaria",
        ],
        correcta: 1,
        explicacion:
          "Las herramientas son buenas para reglas objetivas y repetibles, no para contexto.",
      },
      {
        pregunta: "¿Qué comprobación es claramente manual?",
        opciones: [
          "Que un botón tenga nombre accesible",
          "Que el orden de foco tenga sentido al completar una tarea",
          "Que el HTML tenga idioma declarado",
        ],
        correcta: 1,
        explicacion:
          "El orden y el sentido de la navegación requieren recorrer la tarea y valorar el contexto.",
      },
      {
        pregunta: "¿Un informe con 0 errores de axe puede afirmar conformidad total?",
        opciones: [
          "Sí, axe cubre toda la norma",
          "No, hay criterios y contextos que requiren revisión manual",
          "Solo si la página es pequeña",
        ],
        correcta: 1,
        explicacion:
          "La cobertura automática es parcial. Hay que declarar el alcance y lo pendiente.",
      },
      {
        pregunta: "¿Qué debe incluir un informe de pruebas?",
        opciones: [
          "Solo el número de errores",
          "Entorno, alcance, método, resultados, evidencias y pendientes",
          "El presupuesto del proyecto",
        ],
        correcta: 1,
        explicacion:
          "Sin contexto y límites, los resultados no son reproducibles ni interpretables.",
      },
      {
        pregunta: "¿Cuál es un buen primer paso antes de automatizar?",
        opciones: [
          "Comprar la herramienta más cara",
          "Definir tareas, alcance y criterios de aceptación",
          "Revisar solo la portada",
        ],
        correcta: 1,
        explicacion:
          "La herramienta ejecuta comprobaciones; el plan define qué significa pasar y qué se cubre.",
      },
    ],
    referencias: [
      {
        texto: "WAI · Evaluación de accesibilidad",
        url: "https://www.w3.org/WAI/test-evaluate/",
      },
      {
        texto: "WAI · Primeros pasos en la evaluación",
        url: "https://www.w3.org/WAI/test-evaluate/preliminary/",
      },
      {
        texto: "WAI · Herramientas de evaluación",
        url: "https://www.w3.org/WAI/tools/",
      },
    ],
  },
];

if (typeof module !== "undefined" && module.exports)
  module.exports = { temasFundamentos };
