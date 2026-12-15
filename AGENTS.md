# ACCESS QA

Proyecto educativo local para QA funcional en español. Trabaja con datos ficticios. La versión A de la reserva contiene un fallo intencionado para enseñar WCAG 2.1.1. Conserva la diferencia entre A y B y comprueba ambas. Evita cambiar el orden de las lecciones existentes porque el progreso se vincula al índice. Para ampliar el curso añade las nuevas al final y actualiza pruebas y documentación.

Consulta docs/REQUISITOS.md. Explica los cambios en castellano sencillo. No incluyas secretos ni datos del trabajo. No publiques, envíes ni hagas commits por iniciativa propia. Ejecuta npm run check y npm test después de cambios funcionales e informa de lo que realmente se ha comprobado.
- El curso tiene 22 lecciones: las 12 practicas originales (indices 0-11) y 10 temas de Fundamentos (12-21). No reordenes ni renumeres; anade siempre al final.
- El contenido nuevo vive en src/contenido/fundamentos.js y se valida con scripts/validar-contenido.cjs (10 temas, 5 preguntas por tema, referencias https://www.w3.org/).
- src/estado.js adapta el curso y migra el progreso. Conserva aq.curso.v1 y aq.issue.*; antes de migrar guarda una copia en aq.curso.v1.backup. No borres esa copia.
- Cada tema nuevo necesita teoria, resumen, ejemplo cotidiano, ejemplo de QA, comparativa incorrecta/correcta, ejercicios, cinco preguntas con explicacion y referencias oficiales.
- Manten las comprobaciones de teclado, foco visible, contraste y anchuras desde 320 px. Amplia tests cuando cambies interfaz o contenido.
