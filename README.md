# ACCESS QA

ACCESS QA es un proyecto educativo local para practicar accesibilidad web desde el punto de vista de QA funcional. Está pensado para aprender a detectar barreras, entender criterios WCAG y documentar hallazgos con evidencia.

## Origen y motivación personal

Este proyecto nace como iniciativa personal para complementar mi formación en accesibilidad web y aplicar mis conocimientos como QA funcional. Quise crear un espacio práctico donde pudiera unir aprendizaje técnico, criterio de calidad y revisión manual en un entorno controlado.

## Objetivos de aprendizaje

- Entender criterios de accesibilidad web y su impacto real en personas usuarias.
- Practicar revisión manual con teclado, foco visible, ampliación y apoyo de lector de pantalla.
- Identificar barreras, reproducirlas y describirlas con pasos claros.
- Relacionar hallazgos con criterios WCAG y buenas prácticas de QA.
- Ejercitar pruebas automatizadas básicas de interfaz y accesibilidad.

## Funcionalidades implementadas

- Curso local con 22 lecciones: 12 lecciones prácticas y 10 temas de Fundamentos.
- Contenido de Fundamentos con teoría, resumen, ejemplo cotidiano, ejemplo de QA, comparativa incorrecta/correcta, ejercicios y cuestionario.
- 50 preguntas de autoevaluación en los temas de Fundamentos (5 por tema), con explicación de la respuesta.
- Progreso por lección acertada y cálculo de porcentaje sobre el total del curso.
- Guardado local de progreso y apuntes en el navegador (clave `aq.curso.v1`) y copia de respaldo previa a la migración (`aq.curso.v1.backup`).
- Migración del formato anterior de progreso para conservar índice, apuntes y respuestas cuando es posible.
- Biblioteca/buscador de lecciones por texto (por ejemplo, criterios como `2.1.1`).
- Laboratorio de reserva con dos versiones: A con barrera intencionada de teclado y B con corrección, para practicar detección y verificación.
- Formulario de incidencia con descarga en archivo `.txt`.
- Cuaderno de apuntes con descarga en archivo `.txt`.
- Lectura por voz de la lección mediante la API de síntesis de voz del navegador, cuando está disponible.
- Referencias oficiales del W3C/WAI en el contenido y la documentación.

## Arquitectura y tecnologías

- **HTML**: estructura de la aplicación (`index.html`).
- **CSS**: estilos y adaptación visual (`src/styles.css`).
- **JavaScript sin dependencias de interfaz**: lógica de la aplicación (`src/app.js`, `src/estado.js`, `src/lecciones.js`, `src/contenido/fundamentos.js`).
- **Node.js**: servidor local simple (`server.cjs`) y scripts de validación.
- **Playwright**: pruebas de interfaz end-to-end.
- **axe-core/playwright**: comprobaciones automáticas de accesibilidad.
- **node:test**: pruebas unitarias de estado y validación de contenido.

La aplicación funciona como sitio estático. Los datos se guardan en el navegador del usuario cuando el almacenamiento local está disponible.

## Accesibilidad y referencias

El proyecto toma como referencia las WCAG 2.2 y materiales de apoyo del W3C/WAI:

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/)
- [WAI (Web Accessibility Initiative)](https://www.w3.org/WAI/)

ACCESS QA no declara conformidad con WCAG 2.2. Las comprobaciones automáticas y manuales incluidas son útiles para aprendizaje y detección de problemas, pero no sustituyen una auditoría completa de accesibilidad.

## Metodología QA y criterios de aceptación

El trabajo se apoya en criterios de aceptación documentados en `docs/REQUISITOS.md`. La metodología combina:

- Revisión de requisitos y comportamiento esperado.
- Pruebas manuales guiadas (teclado, foco, lector de pantalla, zoom/reflow).
- Pruebas automatizadas de regresión.
- Registro de incidencias con pasos, resultado observado, resultado esperado e impacto.

El ejercicio de reserva A contiene una barrera intencionada para practicar detección. La versión B sirve para verificar la corrección.

## Pruebas manuales y automatizadas

### Manuales

- Navegación por teclado (`Tab`, `Shift+Tab`, `Enter`, `Espacio`).
- Visibilidad del foco.
- Comprobaciones con ampliación y anchos pequeños (incluyendo 320 px).
- Revisión con lector de pantalla (por ejemplo, NVDA).
- Verificación de lectura por voz en un navegador con voces disponibles.

### Automatizadas

Scripts disponibles en `package.json`:

```bash
npm.cmd run check
npm.cmd run test:unit
npm.cmd test
```

- `check`: valida sintaxis y el esquema del contenido de Fundamentos.
- `test:unit`: ejecuta pruebas unitarias con `node:test`.
- `test`: ejecuta pruebas Playwright, incluyendo comprobaciones con axe.

Comandos útiles adicionales:

```bash
npm.cmd run test:visible
npm.cmd run report
npm.cmd run validate
```

Playwright y axe ayudan a detectar regresiones y problemas automatizables, pero no cubren todos los casos de accesibilidad. Los resultados manuales deben revisarse por separado.

## Uso de inteligencia artificial

El proyecto incluye agentes de apoyo para trabajar con OpenCode en tareas de aprendizaje y revisión. La IA se usa como apoyo, no como sustituto de la validación técnica.

### Funciones de los cuatro agentes

- **@tutora**: explica conceptos de accesibilidad en lenguaje sencillo y guía prácticas breves.
- **@revisora**: revisa cobertura, detecta huecos y señala riesgos o comprobaciones pendientes.
- **@pruebas**: crea o ejecuta pruebas automatizadas y reporta resultados.
- **@desarrolladora**: implementa mejoras pequeñas en la aplicación y propone verificaciones.

Los agentes están definidos en `.opencode/agents/`.

## Instalación y ejecución

### Requisitos

- [Node.js LTS](https://nodejs.org/) (recomendado para servidor local y pruebas).
- Navegador web moderno.

### Ejecutar en local

1. Abre la carpeta del proyecto en VS Code.
2. Instala dependencias (primera vez):

```bash
npm.cmd ci
```

3. Inicia el servidor local:

```bash
npm.cmd start
```

4. Abre en el navegador:

```text
http://127.0.0.1:4173
```

También puedes abrir `index.html` directamente para una revisión rápida, pero para trabajar de forma habitual es recomendable usar la misma URL local.

### Probar

```bash
npx.cmd playwright install chromium
npm.cmd run check
npm.cmd run test:unit
npm.cmd test
```

## Estructura del proyecto

```text
.
├── index.html                      # Estructura principal de la aplicación
├── server.cjs                      # Servidor local
├── docs/
│   └── REQUISITOS.md               # Criterios de aceptación y pruebas
├── src/
│   ├── app.js                      # Lógica de interfaz, progreso, voz y descargas
│   ├── estado.js                   # Estado, migración y persistencia
│   ├── lecciones.js                # Lecciones prácticas
│   ├── styles.css                  # Estilos
│   └── contenido/
│       └── fundamentos.js          # Temas de Fundamentos y cuestionarios
├── tests/                          # Pruebas Playwright, axe y unitarias
├── scripts/
│   └── validar-contenido.cjs       # Validación del esquema de contenido
├── .opencode/
│   └── agents/                     # Agentes para OpenCode
└── AGENTS.md                       # Guía de trabajo del proyecto
```

## Limitaciones actuales

- No sustituye una auditoría profesional de accesibilidad.
- La lectura por voz depende del navegador y de las voces disponibles en el sistema.
- El progreso y los apuntes se guardan en el almacenamiento local del navegador; pueden variar según origen, perfil o equipo.
- Las comprobaciones automáticas cubren una muestra de estados y no detectan todos los problemas.
- Algunas validaciones importantes siguen siendo manuales (teclado completo, lector de pantalla, experiencia real de uso).

## Próximas funcionalidades

- Ampliar la cobertura de pruebas manuales y automatizadas.
- Mejorar la documentación de hallazgos y plantillas de reporte.
- Añadir más escenarios prácticos de accesibilidad en el laboratorio.
- Revisar y ampliar contenidos educativos según necesidades de aprendizaje.

## Autora

Noemí Casaprima

El icono de pestaña de ARIA se sirve desde `src/aria/favicon.svg`. Las cuatro páginas usan una ruta relativa. Al compartir solo el HTML del registro, el ejercicio sigue funcionando sin el icono.
