// From the repository root with Node 24: node scripts/seo.mjs
import { writeFileSync } from "node:fs";
import { robots, sitemap } from "../src/lib/seo.ts";

writeFileSync("public/robots.txt", robots);
writeFileSync("public/sitemap.xml", sitemap);
