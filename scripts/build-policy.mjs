// Run only after Nitro has finished writing its Vercel Build Output.
import { readFile, writeFile } from "node:fs/promises";
import { approved, previewHeaders, releaseHeaders } from "../src/lib/release.server.ts";
const path = ".vercel/output/config.json";
const config = JSON.parse(await readFile(path, "utf8"));
if (!config.routes.some((r) => r.handle === "filesystem")) throw Error("Unsupported output");
if (approved(process.env)) {
  config.routes.unshift({ src: "/(.*)", headers: releaseHeaders, continue: true });
} else {
  config.routes.unshift({
    src: "/(.*)",
    methods: ["POST", "PUT", "PATCH", "DELETE"],
    status: 405,
    headers: previewHeaders,
  });
  config.routes.unshift({ src: "/(.*)", headers: previewHeaders, continue: true });

  await writeFile(".vercel/output/static/robots.txt", "User-agent: *\nDisallow: /\n");
}

await writeFile(path, JSON.stringify(config, null, 2));
