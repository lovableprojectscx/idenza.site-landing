export function approved(env: NodeJS.ProcessEnv) {
  return (
    env.VERCEL === "1" &&
    env.VERCEL_ENV === "production" &&
    env.VERCEL_GIT_COMMIT_REF === "main" &&
    env.IDENZA_RELEASE === "approved"
  );
}

const host = "www.idenza.site";
export function trusted(request: Request, build: boolean, env: NodeJS.ProcessEnv) {
  const h = request.headers;
  return (
    build &&
    approved(env) &&
    new URL(request.url).origin === "https://" + host &&
    h.get("host") === host &&
    (!h.has("x-forwarded-host") || h.get("x-forwarded-host") === host) &&
    (!h.has("x-forwarded-proto") || h.get("x-forwarded-proto") === "https")
  );
}

export function canSubmit(r: Request) {
  return (
    trusted(r, __RELEASE_BUILD__, process.env) &&
    r.method === "POST" &&
    r.headers.get("origin") === "https://" + host &&
    new URL(r.url).pathname.startsWith("/_serverFn/") &&
    r.headers.get("content-type")?.split(";")[0] === "application/json"
  );
}
export const releaseHeaders = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
  "content-security-policy":
    "form-action 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
};
export const previewHeaders = {
  ...releaseHeaders,
  "x-robots-tag": "noindex, nofollow, noarchive",
  "content-security-policy":
    "frame-ancestors 'none'; default-src 'self'; connect-src 'self'; form-action 'none'; img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self' data:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; base-uri 'none'; object-src 'none'",
};
