import { NotFoundComponent } from "@/components/NotFound";
import { origin } from "@/lib/seo";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  type ErrorComponentProps,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";

import { LeadCapturePopup } from "../components/LeadCapturePopup";

function ErrorComponent({ reset }: ErrorComponentProps) {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          No se pudo cargar la página
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Puedes volver a intentarlo o regresar al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Reintentar
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "404 · Página no encontrada | IDENZA" },
      {
        name: "description",
        content:
          "Consultoría de crecimiento digital en Perú. Sistemas de venta basados en demanda real y comprobada: investigación, marca, web de conversión y datos con IA.",
      },
      { name: "author", content: "IDENZA · Jack Lujan" },
      {
        name: "keywords",
        content:
          "consultoría digital Perú, sistemas de venta, web que vende, investigación de demanda, tracker con IA, Jack Lujan, IDENZA",
      },
      { property: "og:title", content: "404 · Página no encontrada | IDENZA" },
      {
        property: "og:description",
        content:
          "Consultoría de crecimiento digital en Perú. Sistemas de venta basados en demanda real y comprobada: investigación, marca, web de conversión y datos con IA.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "es_PE" },
      { property: "og:site_name", content: "IDENZA" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "404 · Página no encontrada | IDENZA" },
      {
        name: "twitter:description",
        content:
          "Consultoría de crecimiento digital en Perú. Sistemas de venta basados en demanda real y comprobada: investigación, marca, web de conversión y datos con IA.",
      },
      { name: "theme-color", content: "#0E1420" },
      { property: "og:image", content: `${origin}/og-home.jpg` },
      { name: "twitter:image", content: `${origin}/og-home.jpg` },
      { name: "geo.region", content: "PE-AYC" },
      { name: "geo.placename", content: "Ayacucho" },
    ],
    links: [
      {
        rel: "preload",
        href: "/fonts/space-grotesk-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/inter-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/brand/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (__RELEASE_BUILD__) return;
    function block(event: Event) {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (event.type !== "submit" && (!link || link.origin === location.origin)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const notice = document.getElementById("preview-notice");
      if (notice) notice.textContent = "Acción bloqueada · Vista previa sin envíos";
    }
    const events = ["submit", "click", "auxclick", "contextmenu", "dragstart"];
    for (const name of events) window.addEventListener(name, block, true);
    return () => {
      for (const name of events) window.removeEventListener(name, block, true);
    };
  }, []);
  return (
    <html lang="es-PE" suppressHydrationWarning>
      <head suppressHydrationWarning>
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
        {children}
        {!__RELEASE_BUILD__ && (
          <div
            id="preview-notice"
            role="status"
            className="pointer-events-none fixed bottom-0 left-0 z-[9999] bg-ink px-2 py-1 text-xs text-white"
          >
            Vista previa sin envíos
          </div>
        )}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const routerState = useRouterState();
  const path = routerState.location.pathname.replace(/\/$/, "") || "/";
  const landing = [
    "/",
    "/florerias",
    "/diseno-web-ayacucho",
    "/catalogo-whatsapp",
    "/servicios",
    "/web-de-servicios",
    "/tiendas-online",
    "/identidad-visual",
    "/diseno-grafico",
    "/edicion-de-video",
  ].includes(path);
  const form = ["/contacto", "/diagnostico"].includes(path);

  return (
    <QueryClientProvider client={queryClient}>
      {(landing || form || path === "/proyectos" || path.startsWith("/proyectos/")) && (
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:z-[1000] focus:top-2 focus:left-2 focus:bg-background focus:p-3"
        >
          Saltar al contenido
        </a>
      )}
      <Outlet />
      {!landing && !form && path !== "/bio" && <LeadCapturePopup key={path} />}
    </QueryClientProvider>
  );
}
