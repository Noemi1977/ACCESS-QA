const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const routes = new Map([
  ["/src/aria/favicon.svg", "src/aria/favicon.svg"],
  ["/src/aria.js", "src/aria.js"],
  ["/src/aria.css", "src/aria.css"],
  ["/src/aria/guia.png", "src/aria/guia.png"],
  ["/src/aria/animo.png", "src/aria/animo.png"],
  ["/src/aria/apoyo.png", "src/aria/apoyo.png"],
  ["/", "index.html"],
  ["/nvda-imagenes.html", "nvda-imagenes.html"],
  ["/clases.html", "clases.html"],
  ["/registro-lectores.html", "registro-lectores.html"],
  ["/src/repaso-wcag.js", "src/repaso-wcag.js"],
  ["/src/clases.js", "src/clases.js"],
  ["/index.html", "index.html"],
  ["/src/app.js", "src/app.js"],
  ["/src/lecciones.js", "src/lecciones.js"],
  ["/src/estado.js", "src/estado.js"],
  ["/src/contenido/fundamentos.js", "src/contenido/fundamentos.js"],
  ["/src/styles.css", "src/styles.css"],
]);
const mime = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
};
http
  .createServer((req, res) => {
    const file = routes.get(req.url.split("?")[0]);
    if (!file) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.writeHead(200, {
      "Content-Type": mime[path.extname(file)] + "; charset=utf-8",
      "Cache-Control": "no-store",
    });
    fs.createReadStream(path.join(__dirname, file)).pipe(res);
  })
  .listen(4173, "127.0.0.1", () =>
    console.log(
      "ACCESS QA en http://127.0.0.1:4173   |   Ctrl+C para terminar",
    ),
  );
