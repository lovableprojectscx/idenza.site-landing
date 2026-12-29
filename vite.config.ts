import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { approved } from "./src/lib/release.server";
import { nitro } from "nitro/vite";

const release = approved(process.env);
export default defineConfig({
  nitro: false, // Disable default Cloudflare configuration
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    define: { __RELEASE_BUILD__: JSON.stringify(release) },
    plugins: [
      // Unit tests need Vite transforms but do not start a deployment server.
      !process.env.VITEST &&
        nitro({
          preset: "vercel", // Build for Vercel Serverless
          routeRules: {
            "/assets/**": {
              headers: { "cache-control": "public, max-age=31536000, immutable" },
            },
            "/fonts/**": {
              headers: { "cache-control": "public, max-age=31536000, immutable" },
            },
          },
        }),
    ],
    build: {
      target: "esnext",
      cssMinify: true,
    },
  },
});
