import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { origin, sitemapPaths, structured } from "../src/lib/seo.ts";
import { solutions, inquiry } from "../src/lib/solutions.ts";
const app = (await import("../.vercel/output/functions/__server.func/index.mjs")).default;
const get = (path, host = "www.idenza.site") =>
  app.fetch(
    new Request("https://" + host + path, { headers: { host, accept: "text/html" } }),
    {},
    {},
  );
const sitemap = readFileSync("public/sitemap.xml", "utf8");
assert.equal([...sitemap.matchAll(/<loc>/g)].length, 15);
let schemas = 0;
for (const path of [...sitemapPaths, "/bio", "/politica-de-privacidad"]) {
  const r = await get(path);
  const html = await r.text();
  assert.equal(r.status, 200, path);
  assert(html.includes('rel="canonical"') && html.includes(origin + path), path);
  for (const m of html.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs,
  )) {
    const doc = JSON.parse(m[1]);
    assert(Object.values(structured).some((x) => x["@type"] === doc["@type"]));
    schemas++;
  }
  if (path === "/") {
    assert(html.includes("Diseñamos webs para tu negocio"));
    for (const id of ["miraflores", "vadillo", "rtj-maquinarias", "max-global", "gerenciaglobal"])
      assert(html.includes('href="/proyectos/' + id + '"'));
    for (const s of Object.values(solutions)) {
      assert(html.includes(s.name));
      assert(html.includes(inquiry(s.name, "home").replaceAll("&", "&amp;")));
    }
    for (const url of [
      "https://www.facebook.com/idenza.site",
      "https://www.tiktok.com/@idenza.site",
    ])
      assert.equal(html.split('href="' + url + '"').length - 1, 1);
    assert.equal([...html.matchAll(/<details\b/g)].length, 4);
    assert(html.includes("El cliente revisa el mensaje y decide si lo envía."));
    assert(!html.includes("hero-vadillo"));
    assert(!html.includes("Vista previa sin envíos"));
  }
  console.log("200", path);
}
assert.equal(schemas, 6);
for (const path of ["/proyectos/ausente", "/precios-diseno-web", "/tracker.js"]) {
  const r = await get(path);
  assert.equal(r.status, 404);
  console.log("404", path);
}
const alias = await get("/", "preview.invalid");
assert.equal(alias.status, 421);
assert(alias.headers.get("x-robots-tag")?.includes("noindex"));
console.log("421 alias; 15 sitemap, 6 JSON-LD, home detail SSR and social href PASS");
