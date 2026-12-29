import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  origin,
  isProject,
  projectIds,
  sitemap,
  sitemapPaths,
  robots,
  structured,
  jsonLd,
} from "./seo";

describe("indexable routes", () => {
  it("matches the checked-in crawler files (node scripts/seo.mjs)", () => {
    expect(origin).toBe("https://www.idenza.site");
    expect(readFileSync("public/robots.txt", "utf8")).toBe(robots);
    expect(readFileSync("public/sitemap.xml", "utf8")).toBe(sitemap);
    expect(new Set(sitemapPaths).size).toBe(sitemapPaths.length);
    expect(sitemap).not.toMatch(/lastmod|portafolio|\/ayacucho<|<loc>[^<]*\?|\/r\//);
    expect(projectIds).toHaveLength(5);
    for (const id of projectIds) {
      expect(isProject(id)).toBe(true);
      expect(sitemapPaths).toContain("/proyectos/" + id);
    }
  });
  it.each([
    "bocafest",
    "velorio",
    "sorpresas",
    "inventado",
    "constructor",
    "toString",
    "__proto__",
  ])("rejects %s", (id) => expect(isProject(id)).toBe(false));
  it("lists only the approved portfolio in public discovery files", () => {
    const text = readFileSync("public/llms.txt", "utf8");
    expect(projectIds).toEqual([
      "rtj-maquinarias",
      "max-global",
      "miraflores",
      "gerenciaglobal",
      "vadillo",
    ]);
    for (const id of projectIds) expect(text).toContain(origin + "/proyectos/" + id + ")");
    expect(text + sitemap).not.toMatch(/bocafest|velorio|sorpresas/i);
  });
  it("emits factual markup without raw script delimiters", () => {
    for (const key of Object.keys(structured) as (keyof typeof structured)[]) {
      const script = jsonLd(key);
      expect(script.children).not.toMatch(/<|LocalBusiness|FAQPage|Offer|logo.png|price/);
      expect(JSON.parse(script.children).url).toBe(structured[key].url);
    }
  });
});
