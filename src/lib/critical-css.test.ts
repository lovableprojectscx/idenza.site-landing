import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

it("keeps Tailwind scanning enabled for any UI kit used by the site", () => {
  if (!readFileSync("src/styles.css", "utf8").includes('@source not "./components/ui"')) return;
  const sources = import.meta.glob(
    ["../**/*.{ts,tsx}", "!../components/ui/**", "!../**/*.test.ts"],
    {
      query: "?raw",
      import: "default",
      eager: true,
    },
  );
  for (const [path, source] of Object.entries(sources)) {
    expect(source, `Restore UI kit scanning before using it in ${path}`).not.toMatch(
      /(?:from\s*|import\s*\(?\s*)["'][^"']*\/ui\//,
    );
  }
});
