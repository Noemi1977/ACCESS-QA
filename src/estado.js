// Estado, migración y adaptación del curso.
// Funciona como script clásico en el navegador y con require en Node.
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.EstadoQA = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const CURSO_KEY = "aq.curso.v1";
  const BACKUP_KEY = "aq.curso.v1.backup";
  const VERSION = 2;

  function esObjeto(valor) {
    return valor !== null && typeof valor === "object" && !Array.isArray(valor);
  }

  function copiar(valor) {
    return Object.assign({}, valor);
  }

  function limitar(numero, minimo, maximo) {
    return Math.min(maximo, Math.max(minimo, numero));
  }

  function leccionLegada(tupla, indice) {
    const slugs = String(tupla[3] || "").split(" ").filter(Boolean);
    const niveles = String(tupla[2] || "").split(" / ");
    return {
      id: "legado-" + indice,
      kind: "legacy",
      index: indice,
      area: tupla[0],
      titulo: tupla[1],
      nivel: tupla[2],
      lead: tupla[4],
      teoria: [tupla[5]],
      resumen: "",
      ejemploCotidiano: tupla[6],
      ejemploQA: tupla[7],
      comparativa: null,
      ejercicios: [tupla[7]],
      quiz: [
        {
          pregunta: tupla[8],
          opciones: [tupla[9], tupla[10]],
          correcta: Number(tupla[11]),
          explicacion: tupla[12],
        },
      ],
      refs: slugs.map(function (slug, posicion) {
        return {
          texto: "W3C · " + (niveles[posicion] || niveles[0] || "WCAG"),
          url: "https://www.w3.org/TR/WCAG22/#" + slug,
        };
      }),
    };
  }

  function temaNuevo(tema, indice) {
    return {
      id: tema.id,
      kind: "topic",
      index: indice,
      area: tema.area,
      titulo: tema.titulo,
      nivel: tema.nivel,
      tema: tema.tema,
      lead: tema.lead,
      teoria: tema.teoria.slice(),
      resumen: tema.resumen,
      ejemploCotidiano: tema.ejemploCotidiano,
      ejemploQA: tema.ejemploQA,
      comparativa: tema.comparativa,
      ejercicios: tema.ejercicios.slice(),
      quiz: tema.quiz.slice(),
      refs: tema.referencias.slice(),
    };
  }

  function crearCurso(lecciones, temas) {
    const curso = [];
    (lecciones || []).forEach(function (tupla, indice) {
      curso.push(leccionLegada(tupla, indice));
    });
    (temas || []).forEach(function (tema) {
      curso.push(temaNuevo(tema, curso.length));
    });
    curso.forEach(function (leccion, indice) {
      leccion.index = indice;
    });
    return curso;
  }

  function estadoVacio() {
    return { version: VERSION, i: 0, notes: {}, done: {}, answers: {} };
  }

  function cargarEstado(texto, total) {
    let guardado = null;
    try {
      guardado = texto ? JSON.parse(texto) : null;
    } catch (error) {
      guardado = null;
    }
    const estado = estadoVacio();
    if (!esObjeto(guardado)) return estado;
    if (Number.isFinite(Number(guardado.i))) estado.i = Number(guardado.i);
    if (esObjeto(guardado.notes)) estado.notes = copiar(guardado.notes);
    if (esObjeto(guardado.done)) estado.done = copiar(guardado.done);
    if (esObjeto(guardado.answers)) estado.answers = copiar(guardado.answers);
    // La versión anterior del curso usaba `quiz` como mapa de respuestas.
    if (esObjeto(guardado.quiz)) estado.answers = Object.assign({}, guardado.quiz, estado.answers);

    const maximo = Math.max(0, (total || 0) - 1);
    estado.i = limitar(Math.trunc(Number(estado.i)) || 0, 0, maximo);

    const completadas = {};
    Object.keys(estado.done).forEach(function (clave) {
      const numero = Number(clave);
      if (
        estado.done[clave] &&
        Number.isInteger(numero) &&
        numero >= 0 &&
        (!total || numero < total)
      )
        completadas[numero] = true;
    });
    estado.done = completadas;
    return estado;
  }

  function serializarEstado(estado) {
    return JSON.stringify({
      version: VERSION,
      i: estado.i,
      notes: estado.notes,
      done: estado.done,
      answers: estado.answers || {},
    });
  }

  // Devuelve el texto original si hay que respaldarlo antes de migrar.
  function necesitaRespaldo(texto, respaldoExistente) {
    if (texto == null || texto === "" || respaldoExistente) return false;
    try {
      const guardado = JSON.parse(texto);
      if (!esObjeto(guardado)) return false;
      return guardado.version !== VERSION;
    } catch (error) {
      return false;
    }
  }

  function porcentaje(completadas, total) {
    if (!total) return 0;
    return Math.round((100 * completadas) / total);
  }

  function validarTemas(temas) {
    const errores = [];
    if (!Array.isArray(temas) || temas.length !== 10)
      errores.push("Deben existir exactamente 10 temas de Fundamentos.");
    const ids = new Set();
    const numeros = new Set();
    (temas || []).forEach(function (tema, posicion) {
      const etiqueta = "Tema " + (posicion + 1);
      if (!tema || typeof tema !== "object") {
        errores.push(etiqueta + ": no es un objeto.");
        return;
      }
      ["id", "area", "titulo", "nivel", "lead", "resumen", "ejemploCotidiano", "ejemploQA"].forEach(
        function (campo) {
          if (typeof tema[campo] !== "string" || !tema[campo].trim())
            errores.push(etiqueta + ": falta " + campo + ".");
        },
      );
      if (ids.has(tema.id)) errores.push(etiqueta + ": id duplicado.");
      ids.add(tema.id);
      if (!Number.isInteger(tema.tema) || tema.tema < 1 || tema.tema > 10)
        errores.push(etiqueta + ": tema fuera de 1-10.");
      if (numeros.has(tema.tema)) errores.push(etiqueta + ": número de tema duplicado.");
      numeros.add(tema.tema);
      if (!Array.isArray(tema.teoria) || tema.teoria.length < 2)
        errores.push(etiqueta + ": teoria necesita al menos dos párrafos.");
      if (!Array.isArray(tema.ejercicios) || tema.ejercicios.length < 3)
        errores.push(etiqueta + ": ejercicios necesita al menos tres propuestas.");
      const comparativa = tema.comparativa || {};
      ["incorrecto", "correcto"].forEach(function (lado) {
        if (
          !comparativa[lado] ||
          typeof comparativa[lado].texto !== "string" ||
          typeof comparativa[lado].detalle !== "string"
        )
          errores.push(etiqueta + ": comparativa." + lado + " incompleta.");
      });
      if (!Array.isArray(tema.referencias) || !tema.referencias.length)
        errores.push(etiqueta + ": faltan referencias.");
      (tema.referencias || []).forEach(function (ref) {
        if (!ref || typeof ref.texto !== "string" || typeof ref.url !== "string")
          errores.push(etiqueta + ": referencia incompleta.");
        else if (!/^https:\/\/www\.w3\.org\//.test(ref.url))
          errores.push(etiqueta + ": referencia no oficial (" + ref.url + ").");
      });
      if (!Array.isArray(tema.quiz) || tema.quiz.length !== 5)
        errores.push(etiqueta + ": el cuestionario necesita 5 preguntas.");
      (tema.quiz || []).forEach(function (pregunta, indice) {
        if (!pregunta || typeof pregunta.pregunta !== "string")
          errores.push(etiqueta + ": pregunta " + (indice + 1) + " sin enunciado.");
        if (!Array.isArray(pregunta && pregunta.opciones) || pregunta.opciones.length < 2)
          errores.push(etiqueta + ": pregunta " + (indice + 1) + " sin opciones.");
        if (
          !Number.isInteger(pregunta && pregunta.correcta) ||
          pregunta.correcta < 0 ||
          pregunta.correcta >= (pregunta.opciones || []).length
        )
          errores.push(etiqueta + ": pregunta " + (indice + 1) + " con respuesta inválida.");
        if (!pregunta || typeof pregunta.explicacion !== "string" || !pregunta.explicacion.trim())
          errores.push(etiqueta + ": pregunta " + (indice + 1) + " sin explicación.");
      });
    });
    return errores;
  }

  function leccionesVistas(curso, estado, visitas) {
    return new Set(curso.filter((l) =>
      visitas?.[l.id] === true || estado.done?.[l.index] === true ||
      l.quiz.some((_, k) => Number.isInteger(estado.answers?.[l.id + ":" + k]))
    ).map((l) => l.id));
  }

  return {
    VISTAS_KEY: "aq.vistas.v1",
    leccionesVistas,
    CURSO_KEY: CURSO_KEY,
    BACKUP_KEY: BACKUP_KEY,
    VERSION: VERSION,
    crearCurso: crearCurso,
    cargarEstado: cargarEstado,
    serializarEstado: serializarEstado,
    necesitaRespaldo: necesitaRespaldo,
    porcentaje: porcentaje,
    validarTemas: validarTemas,
  };
});
