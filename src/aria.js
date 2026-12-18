(() => {
  const by = (id) => document.getElementById(id);
  const clases = !!by("avance"),
    lab = !!by("pick");
  const anchor = lab ? by("task") : by("home");
  const panel = document.createElement("div");
  panel.className = "aq-guide";
  panel.innerHTML = `<button type="button" hidden aria-controls="aq-auto">Mostrar a ARIA</button>
 <div class="aq-body" id="aq-auto"><div class="aq-copy"><strong class="aq-name">ARIA · AYUDA AUTOMÁTICA</strong>
 <div class="aq-text" role="status" aria-atomic="true"></div>
 <div class="aq-buttons"></div><small class="aq-setting">Puedes desactivar la ayuda en toda la aplicación y volver a activarla aquí.</small></div><div class="aq-owl" aria-hidden="true"></div></div>`;
  if (clases) by("avance").querySelector(".global").after(panel);
  else anchor.after(panel);
  const [open, body] = panel.children,
    actions = panel.querySelector(".aq-buttons"),
    owl = panel.querySelector(".aq-owl");
  function say(n, text) {
    const k = n - 1;
    owl.dataset.pose = n;
    if (n === 11) {
      owl.style.backgroundImage = 'url("src/aria/animo.png")';
      owl.style.backgroundPosition = "center";
      panel.querySelector(".aq-text").textContent = text;
      return;
    }
    owl.style.backgroundImage =
      n > 9 ? 'url("src/aria/apoyo.png")' : 'url("src/aria/guia.png")';
    owl.style.backgroundPosition =
      (k % 3) * 50 +
      "% " +
      (n > 9 ? 0 : [0, 45.1, 91.3][Math.floor(k / 3)]) +
      "%";
    panel.querySelector(".aq-text").textContent = text;
  }
  function action(label, fn) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.onclick = fn;
    actions.append(b);
  }
  function link(label, url) {
    const a = document.createElement("a");
    a.textContent = label;
    a.href = url;
    actions.append(a);
  }
  const notice = document.createElement("div");
  notice.setAttribute("role", "status");
  panel.append(notice);
  const feedback = document.createElement("div");
  feedback.className = "aq-guide aq-reaction";
  feedback.hidden = true;
  const mini = document.createElement("div");
  mini.className = "aq-owl";
  mini.setAttribute("aria-hidden", "true");
  feedback.append(mini);
  function show(visible) {
    if (!visible) {
      feedback.hidden = true;
      document.querySelectorAll(".aq-advice").forEach((node) => node.remove());
    }
    open.hidden = visible;
    body.hidden = !visible;
  }
  const key = "aq.aria.oculta";
  function restore() {
    try {
      const wasFocused =
        body.contains(document.activeElement) ||
        document.activeElement === open;
      show(localStorage.getItem(key) !== "1");
      if (wasFocused) (body.hidden ? open : actions.firstElementChild).focus();
    } catch {}
  }
  restore();
  window.addEventListener("pageshow", restore);
  window.addEventListener("storage", (e) => {
    if (e.key === key || e.key === null) restore();
  });
  function toggle(value) {
    show(value);
    try {
      localStorage.setItem(key, value ? "0" : "1");
      notice.textContent = "";
    } catch {
      notice.textContent =
        "No se pudo guardar la preferencia. Solo se aplicará en esta página.";
    }
    (value ? actions.firstElementChild : open).focus();
  }
  open.onclick = () => toggle(true);
  function progress() {
    const bar = by("global"),
      cards = [...document.querySelectorAll(".tarjetas article")];
    const next = cards.find((card) => !card.querySelector(".fin"));
    if (!next)
      return say(
        12,
        "¡Has completado todas las clases disponibles! ¿Qué barrera te gustaría investigar ahora por tu cuenta?",
      );
    const pending = next.querySelector(".pendiente").textContent;
    const title = next.querySelector("h3").textContent;
    say(
      cards.length > 1 && document.querySelector(".tarjetas .fin") ? 7 : 6,
      (document.querySelector(".tarjetas .fin")
        ? "¡Ya has finalizado una clase! "
        : "") +
        "Llevas " +
        bar.value +
        " de " +
        bar.max +
        " actividades. Sigue con «" +
        title +
        "». " +
        pending,
    );
  }
  const hints = {
    contexto: "Piensa qué dirección perderías si no vieras la flecha.",
    decoracion:
      "Escucha si la estrella añade información o repite el encabezado.",
    accion:
      "En NVDA + F7, busca los botones. ¿Sabes qué descargarás antes de activarlos?",
    datos: "Pulsa T. ¿Puedes averiguar qué mes tuvo más matrículas?",
    captcha:
      "Busca una forma de terminar el registro sin interpretar la imagen.",
  };
  if (clases) {
    progress();
    new MutationObserver(progress).observe(by("finalizadas"), {
      childList: true,
    });
    action("¿Qué me falta?", progress);
    link("Repasar preguntas", "#repaso");
    link("Consultar atajos", "#atajos");
    link("Comparar lectores", "#lectores");
    link("Resolver mi caso de la clase 4", "#mov-caso");
    link("Simulacro final", "#simulacro");
    link("Practicar WAI-ARIA", "#practicas3");
    action("Pista para la clase 3", () =>
      say(
        4,
        "Prueba las pestañas con flechas y luego con Intro. ¿Cuándo cambia el foco y cuándo cambia el panel?",
      ),
    );
  } else if (lab) {
    const investigate = () =>
      say(
        3,
        "Vamos a investigar «" +
          by("title").textContent +
          "». Compara A y B y registra lo que oyes en Mi evidencia de QA.",
      );
    investigate();
    new MutationObserver(investigate).observe(by("title"), { childList: true });
    action("Dame una pista", () => say(4, hints[by("pick").value]));
    action("Documentar el hallazgo", () =>
      say(
        8,
        "Anota navegador y versión de NVDA, pasos, resultado esperado, qué escuchaste y cómo afectó a la tarea. Usa datos ficticios.",
      ),
    );
    link("Mi progreso", "clases.html#avance");
  } else {
    say(
      1,
      "¡Hola! ¿Seguimos investigando barreras juntas? Puedes retomar tu lección o revisar las prácticas que te quedan.",
    );
    action("Guiarme en esta lección", () =>
      say(
        6,
        "En «" +
          by("heading").textContent +
          "», prueba este reto. " +
          by("task").textContent,
      ),
    );
    link("Ver mi progreso", "clases.html#avance");
    action("Consejo de QA", () =>
      say(
        9,
        "Recorre la página con Tab y vuelve con Mayús + Tab. ¿En qué momento dejas de ver dónde está el foco?",
      ),
    );
  }
  action("Necesito ánimo", () =>
    say(
      11,
      "¡Vamos, tú puedes! Prueba una vez más, paso a paso. Elige un control y comprueba si puedes activarlo solo con el teclado.",
    ),
  );
  action("Hacer una pausa", () =>
    say(
      10,
      "Tómate un descanso. Puedes dejar esta página abierta y continuar aquí cuando vuelvas.",
    ),
  );
  action("Ocultar a ARIA", () => toggle(false));
  panel.onkeydown = (e) => {
    if (
      e.key === "Escape" &&
      !body.hidden &&
      !document.querySelector("dialog[open]")
    )
      toggle(false);
  };

  // Escuchar las respuestas nuevas, sin reaccionar a resultados restaurados.
  const result = by("respuesta") || by("result") || by("feedback");
  const quiz = by("quiz");
  function respond(target) {
    feedback.hidden = true;
    if (body.hidden) return;
    const text = target.textContent;
    const correct = /^¡?Correcto/.test(text);
    if (!correct && !/^Revisa/.test(text)) return;
    if (!correct) {
      const advice = document.createElement("span");
      advice.className = "aq-advice";
      advice.textContent =
        " ARIA · " +
        (lab
          ? hints[by("pick").value]
          : clases
            ? by("paso").textContent.includes("· Clase 3")
              ? "Compara lo que ves con lo que anuncia NVDA. Revisa el rol, el nombre, el valor y el estado cuando correspondan."
              : "Vamos paso a paso. Puedes repetir las preguntas falladas desde Mi progreso."
            : "Vuelve al ejemplo de la lección. ¿Qué intenta hacer la persona y qué se lo impide?");
      target.append(advice);
    }
    mini.style.backgroundImage = 'url("src/aria/guia.png")';
    mini.style.backgroundPosition = correct ? "50% 45.1%" : "50% 0%";
    target.after(feedback);
    feedback.hidden = false;
  }
  const listen = new MutationObserver((records) => {
    const changed = new Set();
    for (const { target, addedNodes } of records) {
      if (target !== result && !target.matches(".quiz-feedback")) continue;
      if (addedNodes[0]?.classList?.contains("aq-advice")) continue;
      changed.add(target);
    }
    changed.forEach(respond);
  });
  listen.observe(result, { childList: true });
  if (!lab && !clases) listen.observe(quiz, { childList: true, subtree: true });
})();
