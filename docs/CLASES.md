# Mis clases

Desde la Academia abre **Mis clases**. Cada clase reúne resumen, ejemplos comprobables y preguntas con explicación. La primera enlaza con [cinco pruebas de imágenes](NVDA-IMAGENES.md). La segunda contiene nueve ejercicios desplegables. Los datos son ficticios.

## Cómo revisarlo como QA

1. Abre Mis clases desde el inicio. Comprueba el salto con Tab, Intro y Tab, el retroceso con Mayús + Tab y la visibilidad del foco al 200 %.
2. En la segunda clase despliega cada ejercicio antes de usar las teclas rápidas. Anota navegador, versión de NVDA, pasos, resultado esperado, locución real e impacto. Compara los encabezados con HeadingsMap.
3. En el correo comprueba el vacío, el formato incorrecto y la corrección. Revisa que el resumen devuelve el foco, el mensaje se asocia al campo y el error desaparece al validar de nuevo.
4. Filtra los atajos por herramienta, tecla o acción. Prueba «tablas», «NVDA» y una búsqueda sin coincidencias. Borra el filtro para recuperar todos.
5. Comprueba el repaso por clase (5 y 9 preguntas), Academia (62) y todo el curso (76 en orden aleatorio). Cada respuesta cuenta una sola vez. Cambiar de modalidad o recargar reinicia la ronda. El repaso no escribe en el almacenamiento de la Academia.

## Ampliación

En clases.html añade una sección con un identificador estable y su enlace. En src/clases.js incorpora sus preguntas a bancos y añade la modalidad correspondiente al selector. El banco de Academia se genera desde el curso. Para otra herramienta agrega su nombre y pares de tecla y acción a guias. Actualiza los recuentos en tests/clases.spec.js.

Las comprobaciones automáticas con Playwright y axe complementan el recorrido manual. Escuchar la locución real requiere NVDA en Windows.
