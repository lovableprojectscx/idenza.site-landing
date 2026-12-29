import { expect, it, vi } from "vitest";
import { trusted, approved } from "./release.server";
import server from "../server";
const env = {
  VERCEL: "1",
  VERCEL_ENV: "production",
  VERCEL_GIT_COMMIT_REF: "main",
  IDENZA_RELEASE: "approved",
};
const host = "www.idenza.site";
const req = new Request("https://" + host, { headers: { host } });
it("requires build, platform, explicit approval and canonical HTTPS", () => {
  expect(trusted(req, true, env)).toBe(true);
  expect(trusted(req, false, env)).toBe(false);
  for (const key in env) expect(approved({ ...env, [key]: undefined })).toBe(false);
  for (const url of ["http://" + host, "https://preview.invalid/?release=true"])
    expect(
      trusted(
        new Request(url, { headers: { host, "x-forwarded-host": host, cookie: "release=true" } }),
        true,
        env,
      ),
    ).toBe(false);
});
const provider = vi.hoisted(() => vi.fn());
vi.mock("./delivery.server", () => {
  provider();
  return { deliver: vi.fn() };
});
vi.mock("@tanstack/react-start/server-entry", () => ({
  default: {
    fetch() {
      throw Error();
    },
  },
}));
it.each(["POST", "PUT", "PATCH", "DELETE", "GET"])(
  "preview blocks %s even with credentials and masks errors",
  async (method) => {
    vi.stubEnv("SMTP_PASS", "fixture");
    vi.stubEnv("WEB3FORMS_ACCESS_KEY", "fixture");
    try {
      const r = await server.fetch(
        new Request("https://preview.invalid/_serverFn/test?release=true", {
          method,
          headers: { "x-forwarded-host": host },
        }),
        {},
        {},
      );
      expect(r.status).toBe(method === "GET" ? 500 : 405);
      expect(r.headers.get("x-robots-tag")).toContain("noindex");
      expect(provider).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllEnvs();
    }
  },
);
it("rejects conflicting host signals and a non-production deployment", () => {
  for (const headers of [
    { host: "other.invalid" },
    { host, "x-forwarded-host": "other.invalid" },
    { host, "x-forwarded-proto": "http" },
  ]) {
    expect(
      trusted(new Request(req.url, { headers: new Headers(Object.entries(headers)) }), true, env),
    ).toBe(false);
  }
  expect(trusted(req, true, { ...env, VERCEL_ENV: "preview" })).toBe(false);
});
