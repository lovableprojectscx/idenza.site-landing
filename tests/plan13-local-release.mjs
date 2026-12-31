// Test harness only: serve local release build using canonical request semantics.
// Explicit GET-only listener; no provider credentials, no mutations or network.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
const output = process.cwd() + "/.vercel/output/";
const app = (await import(output + "functions/__server.func/index.mjs")).default;
const root = output + "static/";
const mime = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".vtt": "text/vtt",
  ".js": "text/javascript",
  ".css": "text/css",
  ".xml": "application/xml",
  ".txt": "text/plain",
};
createServer(async (req, res) => {
  if (req.method !== "GET") {
    res.writeHead(405).end();
    return;
  }
  try {
    const url = new URL(req.url, "https://www.idenza.site");
    if (url.origin !== "https://www.idenza.site") {
      res.writeHead(400).end();
      return;
    }
    const file = path.resolve(root, "." + url.pathname);
    if (file.startsWith(root) && mime[path.extname(file)])
      try {
        const data = await readFile(file);
        res.writeHead(200, { "content-type": mime[path.extname(file)] }).end(data);
        return;
      } catch {}
    const result = await app.fetch(
      new Request(url, { headers: { host: "www.idenza.site", accept: "text/html" } }),
      {},
      {},
    );
    res.writeHead(result.status, Object.fromEntries(result.headers));
    if (result.body) Readable.fromWeb(result.body).pipe(res);
    else res.end();
  } catch {
    res.writeHead(500).end();
  }
}).listen(5750, "127.0.0.1");
