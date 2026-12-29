import { canSubmit, previewHeaders, releaseHeaders, trusted } from "./lib/release.server";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

function blocked(status: number) {
  return new Response(null, {
    status,
    headers: { ...previewHeaders, "cache-control": "no-store" },
  });
}
async function invalidBodyStatus(r: Request) {
  const reader = r.body?.getReader();
  if (!reader) return 400;
  const decoder = new TextDecoder();
  let body = "";
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 16384) {
      void reader.cancel();
      return 413;
    }
    body += decoder.decode(value, { stream: true });
  }
  // Reject invalid JSON before the RPC parser can log fragments of the body.
  try {
    const envelope: unknown = JSON.parse(body + decoder.decode());
    return envelope &&
      typeof envelope === "object" &&
      "t" in envelope &&
      envelope.t &&
      typeof envelope.t === "object"
      ? 0
      : 400;
  } catch {
    return 400;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const release = trusted(request, __RELEASE_BUILD__, process.env);
      const path = new URL(request.url).pathname;
      const read = request.method === "GET" || request.method === "HEAD";
      if (!read) {
        if (!release || request.method !== "POST") return blocked(405);
        if (!canSubmit(request)) return blocked(403);
        const failure = await invalidBodyStatus(request.clone());
        if (failure) return blocked(failure);
      }
      if (__RELEASE_BUILD__ && !release) return blocked(421);
      if (path === "/tracker.js") return blocked(404);
      if (path === "/r" || path.startsWith("/r/")) {
        if (!release) return blocked(404);
        return new Response(null, {
          status: 307,
          headers: {
            ...releaseHeaders,
            location: "https://grupogerencia-cert.lovable.app/",
            "referrer-policy": "no-referrer",
            "cache-control": "no-store",
          },
        });
      }
      const response = await (await getServerEntry()).fetch(request, env, ctx);
      if (response.status >= 500) throw new Error();
      const headers = new Headers(response.headers);
      for (const [key, value] of Object.entries(release ? releaseHeaders : previewHeaders))
        headers.set(key, value);
      headers.set("cache-control", "no-store");
      return new Response(response.body, { status: response.status, headers });
    } catch {
      return new Response(renderErrorPage(), {
        status: 500,
        headers: {
          ...previewHeaders,
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
        },
      });
    }
  },
};
