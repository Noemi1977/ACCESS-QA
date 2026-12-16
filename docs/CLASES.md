# Mis clases

Desde la Academia abre **Mis clases**. Cada clase reúne resumen, ejemplos comprobables y preguntas con explicación. La primera enlaza con [cinco pruebas de imágenes](NVDA-IMAGENES.md). La segunda contiene nueve ejercicios desplegables. Los datos son ficticios.

## Cómo revisarlo como QA

1. Abre Mis clases desde el inicio. Comprueba el salto con Tab, Intro y Tab, el retroceso con Mayús + Tab y la visibilidad del foco al 200 %.
2. En la segunda clase despliega cada ejercicio antes de usar las teclas rápidas. Anota navegador, versión de NVDA, pasos, resultado esperado, locución real e impacto. Compara los encabezados con HeadingsMap.
3. En el correo comprueba el vacío, el formato incorrecto y la corrección. Revisa que el resumen devuelve el foco, el mensaje se asocia al campo y el error desaparece al validar de nuevo.
4. Filtra los atajos por herramienta, tecla o acción. Prueba «tablas», «NVDA» y una búsqueda sin coincidencias. Borra el filtro para recuperar todos.
5. Comprueba el repaso por clase (5 y 9 preguntas), Academia (62) y todo el curso (76 en orden aleatorio). Cada respuesta cuenta una sola vez. Cambiar de modalidad o recargar reinicia la ronda. El repaso no escribe en el almacenamiento de la Academia.

## Progreso de las clases

El porcentaje global suma los aciertos únicos y las prácticas completadas de las clases y divide por el total de ambas actividades. Las preguntas propias de la Academia quedan aparte. Con 27 de 28 se muestra 96 % y con 28 de 28, 100 %.

Cada clase muestra Sin empezar, En proceso o Finalizado. El último estado requiere acertar todas sus preguntas y completar todas sus prácticas manuales. Un error posterior durante un repaso no borra un acierto. Abrir una práctica no la completa.

- Las tarjetas permiten continuar con las pendientes, repetir las falladas y consultar el estado de cada pregunta. Al recargar se reinicia la ronda, pero se conservan los aciertos de clase, también los del repaso mixto.
- En la clase 1 se consulta aq.nvda.imagenes.v1. Solo cuenta «Coincide con lo esperado». Comprueba que «Requiere revisión» mantiene la clase en proceso y que se actualiza al volver del laboratorio.
- En la clase 2 se marca cada ejercicio tras realizarlo. Quitar una marca reabre una clase finalizada.
- aq.clases.v1 guarda preguntas de las dos clases y las marcas de la segunda por navegador y origen. Las respuestas anteriores que solo existían en memoria no se pueden reconstruir.

## Ampliación

En clases.html añade una sección con un identificador estable y su enlace. En src/clases.js incorpora sus preguntas a bancos y añade la modalidad correspondiente al selector. El banco de Academia se genera desde el curso. Para otra herramienta agrega su nombre y pares de tecla y acción a guias. Actualiza los recuentos en tests/clases.spec.js.

Las comprobaciones automáticas con Playwright y axe complementan el recorrido manual. Escuchar la locución real requiere NVDA en Windows.
