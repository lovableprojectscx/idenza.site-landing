import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { annual, inquiry, solutions, contexts, type Context } from "./solutions";
import { origin, sitemapPaths, structured } from "./seo";

describe("Annual proposals", () => {
  it("distinguishes first year and renewal without advertising prices", () => {
    const text = readFileSync("public/llms.txt", "utf8");
    expect(Object.values(solutions).map((s) => s.name)).toEqual([
      "Web de servicios",
      "Catálogo web a medida",
      "Tienda online",
    ]);
    for (const copy of [text, annual.detail]) {
      expect(copy).toMatch(/primer año.+renovación/);
      expect(copy).not.toMatch(/mensual|pago único|S\/\s*\d|DIZI/i);
    }
    for (const s of Object.values(solutions)) expect(text).toContain(s.name);
    expect(text).toContain(origin + annual.catalog);
  });
  it("registers a service without an offer", () => {
    expect(sitemapPaths).toHaveLength(21);
    expect(Object.keys(structured)).toHaveLength(10);
    expect(structured.catalog.url).toBe(origin + annual.catalog);
    expect(sitemapPaths).not.toContain("/precios-diseno-web");
  });
  it("keeps the recipient and scopes separate", () => {
    const urls = new Set();
    for (const context of Object.keys(contexts) as Context[])
      for (const s of Object.values(solutions)) {
        const url = new URL(inquiry(s.name, context));
        expect(url.origin + url.pathname).toBe("https://wa.me/51921585977");
        const message = url.searchParams.get("text");
        expect(message).toContain(s.name);
        expect(message).toContain("cotización anual personalizada");
        expect(message).toContain(contexts[context]);
        urls.add(url.href);
      }
    expect(urls.size).toBe(12);
  });
});
