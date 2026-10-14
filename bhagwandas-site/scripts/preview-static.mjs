import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { gzipSync } from "node:zlib";

const root = resolve("out");
const port = Number(process.env.PORT || 3004);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".txt": "text/plain", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".woff2": "font/woff2", ".ico": "image/x-icon", ".pdf": "application/pdf" };

createServer(async (request, response) => {
  if (!["GET", "HEAD"].includes(request.method)) { response.writeHead(405).end(); return; }
  try {
    const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    let file = resolve(root, `.${path}`);
    if (file !== root && !file.startsWith(root + sep)) { response.writeHead(403).end(); return; }
    // Match Pages' clean HTML URLs, including routes with RSC asset directories.
    const candidates = extname(file) ? [file] : [
      ...(file === root ? [] : [`${file}.html`]), resolve(file, "index.html"),
    ];
    let found = false;
    for (const candidate of candidates) {
      try { if ((await stat(candidate)).isFile()) { file = candidate; found = true; break; } } catch { /* Try the next static route shape. */ }
    }
    if (!found) { response.writeHead(404).end("Not found"); return; }
    const extension = extname(file);
    let body = await readFile(file);
    const headers = { "Content-Type": types[extension] || "application/octet-stream", "Vary": "Accept-Encoding", "X-Content-Type-Options": "nosniff" };
    if (/\bgzip\b/.test(request.headers["accept-encoding"] || "") && [".html", ".css", ".js", ".json", ".svg", ".txt"].includes(extension)) {
      body = gzipSync(body); headers["Content-Encoding"] = "gzip";
    }
    headers["Cache-Control"] = path.startsWith("/_next/static/") ? "public, max-age=31536000, immutable" : path.startsWith("/optimized/") ? "public, max-age=3600" : "no-cache";
    headers["Content-Length"] = body.length;
    response.writeHead(200, headers).end(request.method === "HEAD" ? undefined : body);
  } catch { response.writeHead(404).end("Not found"); }
}).listen(port, "127.0.0.1", () => console.log(`Static preview: http://127.0.0.1:${port}`));
