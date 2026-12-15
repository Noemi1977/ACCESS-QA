# ACCESS QA · Plan de aceptación 1.0

Como QA en formación quiero entender un requisito, reproducir una barrera y documentar su impacto.

| ID | Prueba y resultado esperado | Cobertura |
|---|---|---|
| AC-01 | Abrir las doce lecciones prácticas, equivocarse y acertar dos veces. Solo el primer acierto incrementa el progreso. | curso.spec.js |
| AC-02 | Buscar 2.1.1. La primera coincidencia es la lección de teclado. | curso.spec.js |
| AC-03 | Escribir un apunte, recargar y descargar el cuaderno. Conserva el texto. | curso.spec.js |
| AC-04 | Abrir el laboratorio a 320, 390 y 1280 píxeles. La página no desborda horizontalmente. | curso.spec.js |
| ACC-001 | Desde el nombre, Tab omite Reservar en A. El ratón funciona. En B, Tab llega a Reservar, Intro confirma y Espacio en Cancelar anula. | reserva.spec.js |
| AC-06 | Descargar la incidencia con los pasos escritos. | reserva.spec.js |
| AC-07 | Evaluar con axe la primera lección, reserva B, biblioteca y cuaderno. Revisar también los resultados incompletos del adjunto axe.json. | a11y.spec.js |
| AC-08 | Escuchar y detener la lección en un dispositivo con voz disponible. Comprobar que al cambiar de lección la voz anterior se detiene. | Manual |
| AC-09 | Recorrer controles en orden inverso y directo, observar el foco al 200 % y comprobar con NVDA que se anuncia la reserva en B. | Manual |

## Plantilla para una incidencia

Indica entorno y versión, criterio y nivel, precondiciones, pasos, resultado observado, resultado esperado, impacto y evidencia anonimizada. Repite el caso tras la corrección y anota si sigue ocurriendo. El nivel WCAG y la gravedad de la incidencia se valoran por separado.

## Alcance

Selección inicial de criterios A y AA. Las pruebas automáticas cubren una muestra de estados. El ejercicio A queda fuera de la evaluación general porque contiene una barrera deliberada. Conservarla permite aprender por qué hacen falta pruebas manuales.

[Norma WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Explicaciones del W3C](https://www.w3.org/WAI/WCAG22/Understanding/)

## Versión 2.0

- AC-10. Desde el botón de inicio de la primera lección, recorrer la introducción, revelar las soluciones y regresar al título con el foco. Ver portada.spec.js.
- AC-11. Recuperar apuntes y progreso con el formato de la versión anterior en el mismo origen. Una sección del itinerario abre su primera lección pendiente. Ver portada.spec.js.
- AC-12. En una nueva sesión de OpenCode comprobar que se puede seleccionar @desarrolladora y pedir una explicación sin cambios. Verificación manual.

## Ampliación de Fundamentos

La ampliación añade diez temas al final del curso. Las doce lecciones anteriores conservan su índice, su contenido y su progreso. El curso pasa de 12 a 22 lecciones y el porcentaje se calcula sobre el total nuevo.

- AC-13. Abrir el temario y contar 22 lecciones. Las doce primeras conservan título, orden y pregunta. Los diez temas nuevos aparecen como índices 12 a 21. Ver curso.spec.js.
- AC-14. Recorrer los diez temas nuevos. Cada uno muestra al menos dos párrafos de teoría, un resumen, un ejemplo cotidiano, un ejemplo de QA, una comparativa incorrecta/correcta y tres ejercicios. Ver fundamentos.spec.js.
- AC-15. Responder las cinco preguntas de un tema. Cada respuesta muestra su explicación, la primera correcta marca la lección como superada y el resto no incrementa el progreso. La respuesta persiste al recargar. Ver fundamentos.spec.js.
- AC-16. Abrir con datos de la versión anterior. Se conservan índice, apuntes y progreso, se crea una copia en aq.curso.v1.backup antes de migrar y el índice se recorta al rango válido. Ver migracion.spec.js.
- AC-17. Buscar por texto en la biblioteca. Los temas nuevos aparecen por título, nivel o contenido. La búsqueda de 2.1.1 sigue abriendo Navegar sin ratón. Ver curso.spec.js y fundamentos.spec.js.
- AC-18. Recorrer un tema nuevo con teclado, activar una opción con Intro, comprobar el foco visible, detener la voz al cambiar de lección y revisar que no hay desbordamiento a 320, 390 y 1280 píxeles. Ver fundamentos.spec.js.
- AC-19. Evaluar con axe los temas 1, 5 y 10 y comprobar el contraste de comparativas, opciones y mensajes. Ver a11y-fundamentos.spec.js y fundamentos.spec.js.
- AC-20. Repetir ACC-001 en A y B y confirmar que el fallo intencionado y las claves aq.issue.* siguen intactos. Ver reserva.spec.js y migracion.spec.js.

Las pruebas nuevas se reparten entre node:test para el estado y el esquema de contenido, Playwright para la interfaz y axe para la accesibilidad. La cobertura automática no sustituye las comprobaciones manuales con lector de pantalla ni la revisión con personas usuarias.
