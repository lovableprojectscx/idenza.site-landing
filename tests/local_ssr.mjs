import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
const dir = process.cwd() + "/.vercel/output/";
const app = (await import(dir + "functions/__server.func/index.mjs")).default;
const root = dir + "static/";
createServer(async (req, res) => {
  try {
    if (req.method !== "GET") {
      res.writeHead(405).end();
      return;
    }
    const url = new URL(req.url, "http://127.0.0.1:5293");
    const p = path.resolve(root, "." + url.pathname);
    if (p.startsWith(root) && path.extname(p)) {
      const mime = {
        ".png": "image/png",
        ".ico": "image/x-icon",
        ".mp4": "video/mp4",
        ".js": "text/javascript",
        ".css": "text/css",
        ".woff2": "font/woff2",
        ".webp": "image/webp",
        ".xml": "application/xml",
        ".txt": "text/plain",
        ".jpg": "image/jpeg",
      }[path.extname(p)];
      if (mime) {
        try {
          const data = await readFile(p);
          res.setHeader("Content-Type", mime);
          // Optional local approximation of static TTLs for cold/warm comparisons.
          if (process.env.PERF_CACHE === "1") {
            const versioned = /^\/(assets|fonts)\//.test(url.pathname);
            res.setHeader(
              "Cache-Control",
              versioned ? "public, max-age=31536000, immutable" : "public, max-age=86400",
            );
          }
          res.end(data);
          return;
        } catch {}
      }
    }
    const r = await app.fetch(new Request(url, { headers: { accept: "text/html" } }), {});
    res.writeHead(r.status, Object.fromEntries(r.headers));
    if (r.body) Readable.fromWeb(r.body).pipe(res);
    else res.end();
  } catch (e) {
    console.error(e.name, e.message.slice(0, 140));
    res.writeHead(500).end();
  }
}).listen(5293, "127.0.0.1");
