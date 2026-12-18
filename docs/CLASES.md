# Mis clases

Desde la Academia abre **Mis clases**. Cada clase reúne resumen, ejemplos comprobables y preguntas con explicación. La primera enlaza con [cinco pruebas de imágenes](NVDA-IMAGENES.md). La segunda contiene nueve ejercicios desplegables. La tercera combina semántica y WAI-ARIA con diez prácticas. La cuarta reúne WCAG, lectores móviles y cinco prácticas. Los datos son ficticios.

## Cómo revisarlo como QA

1. Abre Mis clases desde el inicio. Comprueba el salto con Tab, Intro y Tab, el retroceso con Mayús + Tab y la visibilidad del foco al 200 %.
2. En la segunda clase despliega cada ejercicio antes de usar las teclas rápidas. Anota navegador, versión de NVDA, pasos, resultado esperado, locución real e impacto. Compara los encabezados con HeadingsMap.
3. En el correo comprueba el vacío, el formato incorrecto y la corrección. Revisa que el resumen devuelve el foco, el mensaje se asocia al campo y el error desaparece al validar de nuevo.
4. Filtra los atajos por herramienta, tecla o acción. Prueba «tablas», «NVDA» y una búsqueda sin coincidencias. Borra el filtro para recuperar todos.
5. Comprueba el repaso por clase (5, 9, 10 y 10 preguntas), Academia (62) y todo el curso (96 en orden aleatorio). Cada respuesta cuenta una sola vez. Cambiar de modalidad o recargar reinicia la ronda. El repaso no escribe en el almacenamiento de la Academia.

## Progreso de las clases

El porcentaje global suma los aciertos únicos y las prácticas completadas de las clases y divide por el total de ambas actividades. Las preguntas propias de la Academia quedan aparte. Con las tres primeras clases completas se muestran 48 de 63 (76 %). Con 62 de 63 se muestra 98 % y con 63 de 63, 100 %.

Cada clase muestra Sin empezar, En proceso o Finalizado. El último estado requiere acertar todas sus preguntas y completar todas sus prácticas manuales. Un error posterior durante un repaso no borra un acierto. Abrir una práctica no la completa.

- Las tarjetas permiten continuar con las pendientes, repetir las falladas y consultar el estado de cada pregunta. Al recargar se reinicia la ronda, pero se conservan los aciertos de clase, también los del repaso mixto.
- En la clase 1 se consulta aq.nvda.imagenes.v1. Solo cuenta «Coincide con lo esperado». Comprueba que «Requiere revisión» mantiene la clase en proceso y que se actualiza al volver del laboratorio.
- En las clases 2, 3 y 4 se marca cada ejercicio tras realizarlo. Quitar una marca reabre una clase finalizada.
- aq.clases.v1 guarda preguntas de las cuatro clases y las marcas manuales desde la segunda por navegador y origen. Las respuestas anteriores que solo existían en memoria no se pueden reconstruir.

## Clase 3 · Prueba manual

Abre clases.html#tres. La chuleta es de consulta y no puntúa. En el laboratorio registra una práctica solo después de comprobar el resultado. Una incidencia detectada también cuenta como trabajo realizado.

1. En Windows, usa NVDA en Firefox y Chrome. Con NVDA + F7 compara regiones y enlaces. Verifica los nombres en español y las descripciones del correo. Comprueba también el anuncio de plazas sin mover el foco.
2. Prueba Intro, Espacio y Escape en los diálogos. Revisa que el foco vuelve al control de apertura. En pestañas usa las flechas en modo foco y compara el foco con la selección antes y después de activar.
3. En Firefox amplía solo texto hasta el 200 % y revisa errores y ventanas. Comprueba también el zoom de página. Restaura la configuración al terminar.
4. Amplía la sesión simulada diez veces. El reloj está detenido y el alias se mantiene solo en el formulario. Esta simulación no comprueba el plazo real de un servidor.
5. Registra navegador y versión, NVDA, pasos, resultado esperado, anuncio real e impacto. Repite la prueba tras la corrección.

## Ampliación

En clases.html añade una sección con un identificador estable y su enlace. En src/clases.js incorpora sus preguntas a bancos y añade la modalidad correspondiente al selector. El banco de Academia se genera desde el curso. Para otra herramienta agrega su nombre y pares de tecla y acción a guias. Actualiza los recuentos en tests/clases.spec.js.

Las comprobaciones automáticas con Playwright y axe complementan el recorrido manual. Escuchar la locución real requiere NVDA en Windows.

## Clase 3 · Lectores y consulta WCAG 2.2

- En clases.html#lectores hay guías de NVDA, VoiceOver (iPhone y Mac) y TalkBack. En Atajos busca el nombre del lector o un gesto. Las combinaciones son orientativas y dependen de la configuración.
- En registro-lectores.html prueba el envío vacío, el correo sin arroba y la corrección. La descarga contiene todo lo necesario para abrir la práctica localmente en un navegador con JavaScript. No se envían ni guardan los valores del formulario. Si solo se dispone de un visor de documentos en el móvil, prueba en un navegador compatible.
- Anota seis comprobaciones por lector en Mis resultados por lector. Guarda los resultados en el mismo navegador y origen (aq.lectores.v1). No se sincronizan entre dispositivos. La actividad es opcional, sin modificar las 63 actividades ni el progreso anterior.
- En clases.html#wcag3 filtra 29 criterios de Perceptible, 34 de Operable, 21 de Comprensible y 2 de Robusto. Los niveles son filtros exactos. Para evaluar conformidad AA hay que revisar también A, el principio 4 y los demás requisitos de conformidad. Las fichas son ejemplos de prueba, no una auditoría completa.
- Comprueba manualmente la locución y los gestos en dispositivos reales. Playwright prueba el formulario sin servidor, los filtros y la persistencia. El análisis de axe cubre una muestra de estados.

## Clase 4 · WCAG y móvil

- Abre clases.html#cuatro. Revisa los cuatro principios, compara NVDA con VoiceOver y TalkBack y practica los cambios de idioma, el registro, la comparación de entornos, los mensajes de estado y la comunicación con desarrollo. La teoría aporta diez aciertos. Las cinco prácticas manuales se marcan por separado.
- La lista guarda una auditoría de práctica por navegador y origen en aq.auditoria.v1. WCAG 2.2 tiene 86 criterios vigentes. Se excluye 4.1.1, retirado de esta versión. Los filtros de consulta conservan los resultados.
- El caso de ARIA guarda un único borrador local en aq.informe4.v1. Usa información ficticia. Descarga el texto y compáralo con la propuesta. La comparación es manual.
- En clases.html#simulacro se eligen tres preguntas por clase sin repetición. Al finalizar se guarda el último resultado por pregunta en aq.simulacro.v1. Repite los errores hasta acertarlos. Recargar antes de terminar descarta el intento en curso. El simulacro es opcional.
- Verifica con dispositivos reales la pronunciación, los gestos y la salida de voz. Anota versiones y configuraciones y restaura los ajustes de reconocimiento al terminar.

## Cuestionario final del curso

En clases.html#evaluacion aparecen las diez preguntas de QA en orden fijo. Cada respuesta tiene tres opciones y un único acierto posible. Comprueba que no se pueda avanzar sin elegir. La nota y las explicaciones aparecen al terminar. El repaso puntúa solo las preguntas repetidas. La clave local aq.evaluacion.v1 conserva el último resultado por pregunta al terminar cada intento, sin modificar el simulacro aleatorio, las clases ni la Academia. Si recargas durante un intento, ese intento se pierde.

## Evaluación global

Desde la Academia o Mis clases abre clases.html#final. Para iniciar, continuar o repasar los fallos de la evaluación final debes ver las 22 lecciones de la Academia (sus cuestionarios son opcionales) y completar las 63 actividades de las cuatro clases, incluidas las prácticas manuales. Un enlace directo muestra los requisitos pendientes. Si desmarcas una práctica, el acceso se bloquea de nuevo y se conserva el intento. El cuestionario y el simulacro de entrenamiento siguen disponibles. Cada intento mezcla las 10 preguntas del cuestionario, una por lección y dos por clase. Se excluyen del sorteo de la clase 4 las preguntas de contraste e imágenes ya presentes en el cuestionario. El objetivo orientativo es 32 de 40. Revisa primero los temas con errores y comprueba tus habilidades en las prácticas manuales.

La clave aq.final.v1 conserva la última nota completa y los fallos pendientes. Tras cada pregunta confirmada de la evaluación completa guarda el orden y las respuestas para continuar tras recargar en el mismo navegador y origen. Un intento completo nuevo reemplaza la nota y los fallos anteriores al terminar. El repaso de fallos no sustituye la nota y no se reanuda si cierras a mitad.


Las visitas se guardan por identificador en aq.vistas.v1. Abrir la portada por sí solo no cuenta. Se registra la visita al entrar en una lección, mostrar su teoría o usar su lectura en voz alta. Las lecciones ya superadas y las que tienen respuestas registradas también cuentan como vistas. Las visitas anteriores sin registro no se pueden reconstruir. El porcentaje de aciertos de la Academia sigue siendo independiente.
