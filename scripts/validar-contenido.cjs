const { temasFundamentos } = require("../src/contenido/fundamentos.js");
const { validarTemas } = require("../src/estado.js");

const errores = validarTemas(temasFundamentos);
if (errores.length) {
  console.error("Contenido inválido:");
  errores.forEach((error) => console.error("- " + error));
  process.exit(1);
}
const preguntas = temasFundamentos.reduce((total, tema) => total + tema.quiz.length, 0);
const referencias = temasFundamentos.reduce(
  (total, tema) => total + tema.referencias.length,
  0,
);
console.log(
  "Contenido OK: " +
    temasFundamentos.length +
    " temas, " +
    preguntas +
    " preguntas y " +
    referencias +
    " referencias oficiales.",
);
