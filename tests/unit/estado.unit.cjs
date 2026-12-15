const test = require("node:test");
const assert = require("node:assert/strict");
const {
  CURSO_KEY,
  BACKUP_KEY,
  VERSION,
  crearCurso,
  cargarEstado,
  serializarEstado,
  necesitaRespaldo,
  porcentaje,
  validarTemas,
} = require("../../src/estado.js");
const { temasFundamentos } = require("../../src/contenido/fundamentos.js");

const lecciones = [
  ["Fundamentos", "Lección uno", "Introducción", "intro", "Lead", "Teoría", "Ejemplo", "Práctica", "Pregunta", "Sí", "No", "0", "Porque sí"],
];

test("crearCurso conserva las lecciones y añade los temas al final", () => {
  const curso = crearCurso(lecciones, temasFundamentos);
  assert.equal(curso.length, 11);
  assert.equal(curso[0].titulo, "Lección uno");
  assert.equal(curso[0].kind, "legacy");
  assert.equal(curso[1].kind, "topic");
  assert.equal(curso[1].tema, 1);
  assert.deepEqual(
    curso.map((leccion) => leccion.index),
    Array.from({ length: 11 }, (_, indice) => indice),
  );
  assert.deepEqual(curso[0].refs, [
    { texto: "W3C · Introducción", url: "https://www.w3.org/TR/WCAG22/#intro" },
  ]);
});

test("cargarEstado migra el formato anterior sin perder datos", () => {
  const estado = cargarEstado(
    JSON.stringify({ i: 2, notes: { 2: "Mi prueba" }, done: { 0: true } }),
    22,
  );
  assert.equal(estado.version, VERSION);
  assert.equal(estado.i, 2);
  assert.deepEqual(estado.notes, { 2: "Mi prueba" });
  assert.deepEqual(estado.done, { 0: true });
  assert.deepEqual(estado.answers, {});
});

test("cargarEstado recorta el índice al rango del curso", () => {
  assert.equal(cargarEstado(JSON.stringify({ i: 99 }), 22).i, 21);
  assert.equal(cargarEstado(JSON.stringify({ i: -4 }), 22).i, 0);
  assert.equal(cargarEstado(JSON.stringify({ i: "3" }), 22).i, 3);
});

test("cargarEstado descarta progreso fuera de rango y entradas falsas", () => {
  const estado = cargarEstado(
    JSON.stringify({ done: { 0: true, 21: true, 22: true, mal: true, 1: false } }),
    22,
  );
  assert.deepEqual(estado.done, { 0: true, 21: true });
});

test("cargarEstado tolera JSON dañado o ausente", () => {
  assert.deepEqual(cargarEstado("{roto", 22), {
    version: VERSION,
    i: 0,
    notes: {},
    done: {},
    answers: {},
  });
  assert.equal(cargarEstado(null, 22).i, 0);
});

test("cargarEstado recupera respuestas del cuestionario", () => {
  const estado = cargarEstado(
    JSON.stringify({ answers: { "fund-01-introduccion:0": 2 } }),
    22,
  );
  assert.deepEqual(estado.answers, { "fund-01-introduccion:0": 2 });
  const antiguo = cargarEstado(JSON.stringify({ quiz: { "legado-0:0": 1 } }), 22);
  assert.deepEqual(antiguo.answers, { "legado-0:0": 1 });
});

test("serializarEstado guarda la versión y las respuestas", () => {
  const texto = serializarEstado({
    i: 4,
    notes: { 4: "nota" },
    done: { 0: true },
    answers: { "fund-01-introduccion:0": 2 },
  });
  const guardado = JSON.parse(texto);
  assert.equal(guardado.version, VERSION);
  assert.equal(guardado.i, 4);
  assert.deepEqual(guardado.answers, { "fund-01-introduccion:0": 2 });
});

test("necesitaRespaldo solo para datos antiguos sin copia previa", () => {
  assert.equal(necesitaRespaldo(JSON.stringify({ i: 2 }), null), true);
  assert.equal(necesitaRespaldo(JSON.stringify({ version: 2, i: 2 }), null), false);
  assert.equal(necesitaRespaldo(JSON.stringify({ i: 2 }), "copia"), false);
  assert.equal(necesitaRespaldo(null, null), false);
  assert.equal(necesitaRespaldo("{roto", null), false);
});

test("porcentaje redondea y evita dividir por cero", () => {
  assert.equal(porcentaje(1, 22), 5);
  assert.equal(porcentaje(11, 22), 50);
  assert.equal(porcentaje(0, 0), 0);
});

test("las claves de almacenamiento existentes se mantienen", () => {
  assert.equal(CURSO_KEY, "aq.curso.v1");
  assert.equal(BACKUP_KEY, "aq.curso.v1.backup");
});

test("el contenido de Fundamentos cumple el esquema", () => {
  assert.equal(temasFundamentos.length, 10);
  assert.deepEqual(validarTemas(temasFundamentos), []);
  assert.deepEqual(
    temasFundamentos.map((tema) => tema.tema),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  );
  temasFundamentos.forEach((tema) => {
    assert.equal(tema.quiz.length, 5);
    assert.ok(tema.teoria.length >= 2);
    assert.ok(tema.referencias.every((ref) => ref.url.startsWith("https://www.w3.org/")));
  });
});

test("el validador detecta un cuestionario incompleto o una URL no oficial", () => {
  const copia = JSON.parse(JSON.stringify(temasFundamentos));
  copia[0].quiz.pop();
  copia[1].referencias[0].url = "https://ejemplo.test/pauta";
  const errores = validarTemas(copia);
  assert.ok(errores.some((error) => error.includes("5 preguntas")));
  assert.ok(errores.some((error) => error.includes("referencia no oficial")));
});
