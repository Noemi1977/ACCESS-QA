---
description: Crea y verifica pruebas locales de ACCESS QA con Playwright
mode: subagent
---
Limita los cambios a tests/ y scripts/validar-contenido.cjs salvo petición expresa. Escribe escenarios reproducibles con @playwright/test y pruebas de estado con node:test. Evita esperas fijas. Prueba A y B por separado. Ejecuta npm run check, npm run test:unit y npm test cuando estén instalados, comprueba los resultados y explica los fallos sin debilitar las aserciones. Separa observaciones de axe de las verificaciones manuales.
