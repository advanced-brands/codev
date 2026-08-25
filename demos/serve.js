const http = require("http");
const fs = require("fs");
const path = require("path");
const root = __dirname;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".md": "text/markdown; charset=utf-8",
};

http
  .createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    let file = path.join(root, urlPath);
    if (urlPath.endsWith("/")) {
      file = path.join(file, "index.html");
    }
    const resolved = path.resolve(file);
    if (!resolved.startsWith(root)) {
      res.writeHead(403);
      res.end();
      return;
    }
    fs.readFile(resolved, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      res.writeHead(200, { "Content-Type": types[path.extname(resolved)] || "text/plain" });
      res.end(data);
    });
  })
  .listen(8765, "127.0.0.1", () => {
    console.log("http://127.0.0.1:8765/");
  });
