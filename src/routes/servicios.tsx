import { createFileRoute } from "@tanstack/react-router";
import { ServicesHub } from "@/components/ServicePages";
import { pageHead, origin } from "@/lib/seo";
const title = "Servicios de diseño web, marca y contenido | IDENZA";
const description =
  "Conoce nuestras soluciones de páginas web, catálogos, tiendas online, identidad visual, diseño gráfico y edición de video.";
export const Route = createFileRoute("/servicios")({
  head: pageHead({
    links: [{ rel: "canonical", href: origin + "/servicios" }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: origin + "/servicios" },
      { property: "og:image", content: origin + "/og-home.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesHub,
});
