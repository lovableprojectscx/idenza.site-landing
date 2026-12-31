import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { sitemapPaths, origin, structured } from "../src/lib/seo.ts";
const app = (await import("../.vercel/output/functions/__server.func/index.mjs")).default;
const get = (path, host = "www.idenza.site") =>
  app.fetch(
    new Request("https://" + host + path, { headers: { host, accept: "text/html" } }),
    {},
    {},
  );
const newPaths = [
  "/servicios",
  "/web-de-servicios",
  "/tiendas-online",
  "/identidad-visual",
  "/diseno-grafico",
  "/edicion-de-video",
];
assert.equal(sitemapPaths.length, 21);
assert.equal([...readFileSync("public/sitemap.xml", "utf8").matchAll(/<loc>/g)].length, 21);
let schemas = 0;
for (const path of [...sitemapPaths, "/bio", "/politica-de-privacidad"]) {
  const r = await get(path);
  const html = await r.text();
  assert.equal(r.status, 200, path);
  assert(html.includes('rel="canonical"') && html.includes(origin + path), path);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, path);
  for (const m of html.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs,
  )) {
    const doc = JSON.parse(m[1]);
    assert(Object.values(structured).some((x) => x["@type"] === doc["@type"]));
    schemas++;
  }
  if (path === "/") {
    assert(html.includes("hero-papel"));
    assert(html.includes("Todos los servicios"));
    assert(!html.includes("Vista previa sin envíos"));
    assert(html.includes("p8-fabio-m"));
  }
  if (path === "/servicios")
    for (const p of [...newPaths.slice(1), "/catalogo-whatsapp"])
      assert(html.includes('href="' + p + '"'), p);
  if (newPaths.slice(1).includes(path)) assert(html.includes("/diagnostico?servicio="), path);
  // Native disclosure bodies and case links must be present before interaction or JS.
  const disclosurePaths = [...newPaths.slice(1), "/catalogo-whatsapp"];
  if (disclosurePaths.includes(path)) {
    const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0] ?? "";
    assert(main.includes("Qué necesitamos de ti"), path);
    assert(main.includes("Conoce los detalles"), path);
    assert(main.includes("/diagnostico?servicio="), path);
    const closed = [...main.matchAll(/<details\b([^>]*)>([\s\S]*?)<\/details>/g)];
    assert(closed.length >= 3, path);
    for (const [, attrs, body] of closed) {
      assert(!/\bopen(?:=|\s|$)/.test(attrs), path);
      assert(body.includes("<summary") && body.includes("s132-panel"), path);
      assert(body.replace(/<[^>]+>/g, "").trim().length > 30, path);
    }
    const evidence = {
      "/web-de-servicios": "/proyectos/vadillo",
      "/catalogo-whatsapp": "/proyectos/miraflores",
      "/tiendas-online": "/proyectos/miraflores",
      "/identidad-visual": "/proyectos/rtj-maquinarias",
      "/diseno-grafico": "/proyectos/gerenciaglobal",
      "/edicion-de-video": "Muestra original de edición",
    };
    assert(main.includes(evidence[path]), path);
  }
  if (path === "/edicion-de-video") {
    assert(html.includes("Muestra original de edición"));
    assert(html.includes('preload="none"'));
    assert(!html.match(/<video[^>]*autoplay/));
  }
  if (path === "/diagnostico") {
    assert(html.includes("Paso 1 de 3"));
    assert(!html.includes('id="nombre"'));
    assert(!html.includes('id="whatsapp"'));
  }
  console.log("200", path);
}
assert.equal(schemas, 10);
for (const path of [
  "/proyectos/ausente",
  "/precios-diseno-web",
  "/tracker.js",
  "/servicios/inexistente",
]) {
  const r = await get(path);
  assert.equal(r.status, 404, path);
}
assert.equal((await get("/r")).status, 307);
const alias = await get("/", "preview.invalid");
assert.equal(alias.status, 421);
assert(alias.headers.get("x-robots-tag")?.includes("noindex"));
console.log("PASS 21 sitemap + bio/privacidad, 10 JSON-LD, 4 404, /r 307, alias 421/noindex");
