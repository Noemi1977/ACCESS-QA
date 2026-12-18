/* global lessons, temasFundamentos, EstadoQA */
const el = (id) => document.getElementById(id);
function begin() {
  el("state").textContent = "";
  el("alias").focus();
}
el("start").onclick = begin;
el("slot").onclick = (e) => {
  if (e.target !== el("slot")) el("state").textContent = "¡Plaza reservada!";
};
el("cancel").onclick = () => (el("state").textContent = "Reserva cancelada.");
const original = el("slot").innerHTML;
function change(b) {
  el("slot").innerHTML = b ? "<button>Reservar plaza</button>" : original;
  el("version").textContent = b
    ? "VERSIÓN B · Corrección"
    : "VERSIÓN A · Simulación con un fallo intencionado";
  begin();
}
el("fixed").onclick = () => change(true);
el("again").onclick = () => change(false);
el("save").onclick = () => {
  const t = [
    "ACCESS QA · Taller de fotografía · Prueba de teclado",
    ...Array.from(
      document.querySelectorAll("#lab textarea"),
      (x) => x.labels[0].textContent + "\n" + x.value,
    ),
  ].join("\n\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([t], { type: "text/plain;charset=utf-8" }),
  );
  a.download = "ACC-001.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};

const curso = EstadoQA.crearCurso(lessons, temasFundamentos);
const erroresContenido = EstadoQA.validarTemas(temasFundamentos);
if (erroresContenido.length) console.warn("Contenido de Fundamentos:", erroresContenido);

function leerClave(nombre) {
  try {
    return localStorage.getItem(nombre);
  } catch {
    return null;
  }
}
const guardado = leerClave(EstadoQA.CURSO_KEY);
const estado = EstadoQA.cargarEstado(guardado, curso.length);
let i = estado.i,
  notes = estado.notes,
  done = estado.done,
  answers = estado.answers;
try {
  if (EstadoQA.necesitaRespaldo(guardado, leerClave(EstadoQA.BACKUP_KEY)))
    localStorage.setItem(EstadoQA.BACKUP_KEY, guardado);
} catch {}
function saveData() {
  try {
    localStorage.setItem(
      EstadoQA.CURSO_KEY,
      EstadoQA.serializarEstado({ i, notes, done, answers }),
    );
    el("store").textContent = "Guardado en este navegador.";
  } catch {
    el("store").textContent =
      "Guardado local no disponible. Descarga tu cuaderno antes de cerrar.";
  }
}
function leerVisitas() {
  try {
    return JSON.parse(leerClave(EstadoQA.VISTAS_KEY)) || {};
  } catch {
    return {};
  }
}
function mostrarVisitas() {
  const vistas = EstadoQA.leccionesVistas(curso, estado, leerVisitas());
  el("vistas").textContent = vistas.size + " de " + curso.length + " lecciones vistas";
  curso.forEach((l, j) => {
    el("index").options[j].textContent =
      (done[j] ? "✓ " : "") + (j + 1) + ". " + l.titulo +
      (vistas.has(l.id) && !done[j] ? " · Vista" : "");
  });
}
function marcarVista() {
  const visitas = leerVisitas();
  if (visitas[curso[i].id] === true) return;
  try {
    localStorage.setItem(EstadoQA.VISTAS_KEY, JSON.stringify({ ...visitas, [curso[i].id]: true }));
    mostrarVisitas();
  } catch {
    el("vistas").textContent = "No se pudo guardar la visita en este navegador.";
  }
}
function report() {
  mostrarVisitas();
  const n = Object.keys(done).length;
  dashboard(n);
  el("score").textContent = n + " de " + curso.length + " superadas";
  el("bar").max = curso.length;
  el("bar").value = n;
  el("list").textContent = "";
  curso.forEach((l, j) => {
    const p = document.createElement("p");
    p.style.whiteSpace = "pre-wrap";
    p.style.overflowWrap = "anywhere";
    p.textContent =
      el("index").options[j].textContent +
      "\n" +
      l.nivel +
      "\n" +
      (notes[j] || "Sin apuntes");
    el("list").append(p);
  });
}

function renderTheory(leccion) {
  const root = el("theory");
  root.textContent = "";
  leccion.teoria.forEach((parrafo) => {
    const p = document.createElement("p");
    p.textContent = parrafo;
    root.append(p);
  });
}

function crearBotonOpcion(texto, indice, alElegir) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "light quiz-option";
  b.textContent = texto;
  b.onclick = () => alElegir(indice, b);
  return b;
}

function responderLegado(indice) {
  const pregunta = curso[i].quiz[0];
  const ok = indice === pregunta.correcta;
  if (ok) done[i] = true;
  el("feedback").textContent =
    (ok ? "¡Correcto! " : "Revisa tu respuesta y prueba otra vez. ") +
    pregunta.explicacion;
  report();
  saveData();
}

function renderQuiz(leccion) {
  const quiz = el("quiz");
  quiz.textContent = "";
  el("feedback").textContent =
    leccion.kind === "legacy" && done[i]
      ? "Pregunta superada. Puedes volver a practicar."
      : "";

  if (leccion.kind === "legacy") {
    const pregunta = leccion.quiz[0];
    el("question").hidden = false;
    el("question").textContent = pregunta.pregunta;
    pregunta.opciones.forEach((opcion, j) => {
      const b = crearBotonOpcion(opcion, j, (indice) => responderLegado(indice));
      b.id = j === 0 ? "first" : "second";
      b.dataset.correct = String(j === pregunta.correcta);
      quiz.append(b);
    });
    return;
  }

  el("question").hidden = true;
  el("question").textContent = "";
  leccion.quiz.forEach((pregunta, k) => {
    const bloque = document.createElement("fieldset");
    bloque.className = "quiz-block";
    const leyenda = document.createElement("legend");
    leyenda.textContent = "Pregunta " + (k + 1) + " de " + leccion.quiz.length;
    const enunciado = document.createElement("p");
    enunciado.className = "quiz-question";
    enunciado.textContent = pregunta.pregunta;
    const opciones = document.createElement("div");
    opciones.className = "quiz-options";
    const respuesta = document.createElement("p");
    respuesta.className = "quiz-feedback";
    respuesta.setAttribute("role", "status");
    const clave = leccion.id + ":" + k;

    if (Number.isInteger(answers[clave])) {
      respuesta.textContent =
        (answers[clave] === pregunta.correcta ? "Correcto. " : "Revisa. ") +
        pregunta.explicacion;
    }
    pregunta.opciones.forEach((opcion, j) => {
      const b = crearBotonOpcion(opcion, j, (indice) => {
        answers[clave] = indice;
        const acierto = indice === pregunta.correcta;
        if (acierto) done[i] = true;
        respuesta.textContent =
          (acierto ? "Correcto. " : "Revisa. ") + pregunta.explicacion;
        opciones.querySelectorAll("button").forEach((boton, posicion) => {
          boton.setAttribute("aria-pressed", String(posicion === indice));
        });
        report();
        saveData();
      });
      b.setAttribute("aria-pressed", String(answers[clave] === j));
      b.dataset.correct = String(j === pregunta.correcta);
      opciones.append(b);
    });
    bloque.append(leyenda, enunciado, opciones, respuesta);
    quiz.append(bloque);
  });
}

function renderExtra(leccion) {
  const root = el("topicExtra");
  root.textContent = "";
  if (leccion.kind !== "topic") return;

  const resumen = document.createElement("div");
  resumen.className = "box resumen";
  const titulo = document.createElement("b");
  titulo.textContent = "Para recordar";
  const texto = document.createElement("p");
  texto.textContent = leccion.resumen;
  resumen.append(titulo, texto);

  const comparativa = document.createElement("div");
  comparativa.className = "compare";
  const h2 = document.createElement("h2");
  h2.textContent = "Comparativa: " + leccion.comparativa.titulo;
  const grid = document.createElement("div");
  grid.className = "compare-grid";
  [
    ["incorrecto", "Incorrecto", "✗"],
    ["correcto", "Correcto", "✓"],
  ].forEach(([lado, etiqueta, marca]) => {
    const figura = document.createElement("figure");
    figura.className = "compare-card compare-" + lado;
    const caption = document.createElement("figcaption");
    const simbolo = document.createElement("span");
    simbolo.setAttribute("aria-hidden", "true");
    simbolo.textContent = marca + " ";
    caption.append(simbolo, document.createTextNode(etiqueta));
    const demo = document.createElement("p");
    demo.className = "compare-demo";
    demo.textContent = leccion.comparativa[lado].texto;
    const detalle = document.createElement("small");
    detalle.textContent = leccion.comparativa[lado].detalle;
    figura.append(caption, demo, detalle);
    grid.append(figura);
  });
  comparativa.append(h2, grid);

  const ejercicios = document.createElement("div");
  ejercicios.className = "exercises";
  const h3 = document.createElement("h2");
  h3.textContent = "Ejercicios propuestos";
  const lista = document.createElement("ol");
  leccion.ejercicios.forEach((ejercicio) => {
    const li = document.createElement("li");
    li.textContent = ejercicio;
    lista.append(li);
  });
  ejercicios.append(h3, lista);

  root.append(resumen, comparativa, ejercicios);
}

function renderRefs(leccion) {
  const root = el("refs");
  root.textContent = "";
  leccion.refs.forEach((ref) => {
    const a = document.createElement("a");
    a.href = ref.url;
    a.textContent = ref.texto;
    root.append(a, "  ");
  });
}

function draw(move, visita = true) {
  stopVoice();
  const l = curso[i];
  el("index").selectedIndex = i;
  el("unit").textContent =
    i + 1 + " / " + curso.length + " · " + l.area + " · " + l.nivel;
  el("heading").textContent = l.titulo;
  el("lead").textContent = l.lead;
  el("example").textContent = l.ejemploCotidiano;
  el("task").textContent = l.ejemploQA;
  renderTheory(l);
  renderExtra(l);
  renderQuiz(l);
  renderRefs(l);
  el("prev").disabled = i === 0;
  el("next").textContent =
    i === curso.length - 1 ? "Ver mi progreso" : "Siguiente lección →";
  el("note").value = notes[i] || "";
  el("lab").open = false;
  el("book").open = false;
  if (visita) marcarVista();
  report();
  saveData();
  if (move) {
    el("heading").focus();
    el("unit").scrollIntoView();
  }
}
curso.forEach((l) => el("index").add(new Option(l.titulo, l.index)));
el("index").onchange = (e) => {
  i = Number(e.target.value);
  draw(false);
};
el("prev").onclick = () => {
  if (i > 0) {
    i--;
    draw(true);
  }
};
el("next").onclick = () => {
  if (i < curso.length - 1) {
    i++;
    draw(true);
  } else el("noteslink").click();
};
for (const [id, target] of [
  ["jump", "lab"],
  ["noteslink", "book"],
])
  el(id).onclick = (e) => {
    e.preventDefault();
    el(target).open = true;
    el(target).querySelector("summary").focus();
    el(target).scrollIntoView();
  };
el("note").oninput = (e) => {
  notes[i] = e.target.value;
  saveData();
  report();
};
el("export").onclick = () => {
  const a = document.createElement("a");
  a.download = "Mi-cuaderno-ACCESS-QA.txt";
  a.href = URL.createObjectURL(
    new Blob(
      [
        curso
          .map((l, j) =>
            [
              j + 1 + ". " + l.titulo,
              l.nivel,
              done[j] ? "Superada" : "Pendiente",
              l.ejemploQA,
              notes[j] || "Sin apuntes",
            ].join("\n"),
          )
          .join("\n\n"),
      ],
      { type: "text/plain;charset=utf-8" },
    ),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
};
function searchLessons() {
  const norm = (s) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  const root = el("matches");
  root.textContent = "";
  const q = norm(el("filter").value.trim());
  curso.forEach((leccion, index) => {
    const contenido = [
      leccion.titulo,
      leccion.area,
      leccion.nivel,
      leccion.lead,
      leccion.teoria.join(" "),
      leccion.resumen,
      leccion.ejemploCotidiano,
      leccion.ejemploQA,
      leccion.quiz.map((p) => p.pregunta).join(" "),
    ].join(" ");
    if (!norm(contenido).includes(q)) return;
    const b = document.createElement("button");
    b.className = "light";
    b.textContent = leccion.titulo + " · " + leccion.nivel;
    b.onclick = () => {
      i = index;
      el("library").open = false;
      draw(true);
    };
    if (q && norm(leccion.nivel).startsWith(q)) root.prepend(b);
    else root.append(b);
  });
  el("count").textContent = "Resultados: " + root.childElementCount;
}
el("filter").oninput = searchLessons;
el("guide").onclick = (e) => {
  e.preventDefault();
  el("library").open = true;
  el("filter").focus();
};
el("academy").onclick = (e) => {
  marcarVista();
  e.preventDefault();
  el("library").open = false;
  el("heading").focus();
  el("unit").scrollIntoView();
};
let currentVoice;
function stopVoice() {
  currentVoice = null;
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  el("voice").textContent = "";
}
el("stop").onclick = stopVoice;
el("speak").onclick = () => {
  marcarVista();
  stopVoice();
  if (!window.speechSynthesis) {
    el("voice").textContent = "Este navegador no dispone de lectura de voz.";
    return;
  }
  const l = curso[i];
  const chunks = [
    l.lead,
    ...l.teoria,
    l.resumen,
    l.ejemploCotidiano,
    l.ejemploQA,
  ]
    .filter(Boolean)
    .join(". ")
    .match(/.{1,190}(?:\s|$)/g);
  if (!chunks) return;
  function read() {
    if (!chunks.length) {
      stopVoice();
      return;
    }
    const u = new SpeechSynthesisUtterance(chunks.shift());
    currentVoice = u;
    u.lang = "es-ES";
    u.rate = 0.95;
    u.onend = () => {
      if (currentVoice === u) read();
    };
    u.onerror = () => {
      if (currentVoice === u)
        el("voice").textContent =
          "No hay voz disponible. Revisa las voces del dispositivo.";
    };
    speechSynthesis.speak(u);
  }
  el("voice").textContent = "Lectura de la teoría y el ejercicio en curso.";
  read();
};
for (const id of ["steps", "actual", "expected", "impact"]) {
  try {
    el(id).value = localStorage.getItem("aq.issue." + id) || "";
  } catch {}
  el(id).oninput = () => {
    try {
      localStorage.setItem("aq.issue." + id, el(id).value);
    } catch {}
  };
}
let step = 0;
function showStep(focus = false) {
  const [title, body, q, a] = fundamentos[step];
  const panel = el("basics");
  panel.innerHTML =
    '<h2 tabindex="-1"></h2><p></p><b></b><details><summary>Comprobar mi respuesta</summary><p></p></details>';
  const h = panel.querySelector("h2");
  h.textContent = step + 1 + " de 6 · " + title;
  panel.querySelector("p").textContent = body;
  panel.querySelector("b").textContent = q;
  panel.querySelector("details > p").textContent = a;
  el("backStep").disabled = step === 0;
  el("advance").textContent =
    step === 5 ? "Volver a la lección" : "Siguiente paso";
  if (focus) h.focus();
}
el("advance").onclick = () => {
  if (step === 5) {
    el("intro").open = false;
    el("heading").focus();
    step = 0;
    showStep();
  } else {
    step++;
    showStep(true);
  }
};
el("backStep").onclick = () => {
  if (step) {
    step--;
    showStep(true);
  }
};
showStep();
const areas = [...new Set(curso.map((l) => l.area))];
const buttons = areas.map((area, k) => {
  const b = document.createElement("button");
  b.innerHTML =
    "<span>" +
    String(k + 1).padStart(2, "0") +
    "</span><span>" +
    area +
    "</span><small></small>";
  b.onclick = () => {
    const group = curso
      .map((l, j) => (l.area === area ? j : -1))
      .filter((j) => j >= 0);
    i = group.find((j) => !done[j]) ?? group[0];
    draw(true);
  };
  el("route").append(b);
  return b;
});
function dashboard(n) {
  const percent = EstadoQA.porcentaje(n, curso.length);
  el("percent").textContent = percent + " %";
  el("ring").style.setProperty("--angle", percent * 3.6 + "deg");
  el("intro").hidden = i !== 0;
  el("welcome").textContent =
    n === curso.length
      ? "¡Curso completado!"
      : n || i
        ? "Continúa tu aprendizaje"
        : "Aprende a detectar barreras";
  el("resumeTitle").textContent = "Lección " + (i + 1) + " · " + curso[i].titulo;
  el("resume").textContent = done[i]
    ? "Repasar lección →"
    : n || i
      ? "Continuar lección →"
      : "Empezar el curso →";
  buttons.forEach((b, k) => {
    const group = curso
      .map((l, j) => (l.area === areas[k] ? j : -1))
      .filter((j) => j >= 0);
    b.querySelector("small").textContent =
      group.filter((j) => done[j]).length + "/" + group.length;
    if (group.includes(i)) b.setAttribute("aria-current", "step");
    else b.removeAttribute("aria-current");
  });
}
el("resume").onclick = () => {
  if (i === 0 && !done[0]) el("intro").open = true;
  el("academy").click();
};
searchLessons();
draw(false, false);
el("quiz").addEventListener("click", marcarVista);
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) marcarVista();
  }).observe(el("theory"));
}
window.addEventListener("pageshow", mostrarVisitas);
window.addEventListener("storage", (e) => {
  if (e.key === EstadoQA.VISTAS_KEY) mostrarVisitas();
});
