import { HomePlan12 } from "@/components/HomePlan12";
import { pageHead, origin, jsonLd } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: pageHead({
    links: [{ rel: "canonical", href: `${origin}/` }],
    meta: [
      { title: "Diseño Web en Perú · Páginas y Catálogos WhatsApp | IDENZA" },
      {
        name: "description",
        content:
          "Sistemas web, diseño de marca y presencia digital para empresas en Perú. Webs, catálogos y tiendas a medida con cotización anual personalizada.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "IDENZA" },
      { property: "og:locale", content: "es_PE" },
      { property: "og:url", content: `${origin}/` },
      {
        property: "og:title",
        content: "Diseño Web en Perú · Páginas y Catálogos WhatsApp | IDENZA",
      },
      {
        property: "og:description",
        content:
          "Sistemas web, diseño de marca y presencia digital para empresas en Perú. Webs, catálogos y tiendas a medida con cotización anual personalizada.",
      },
      { property: "og:image", content: `${origin}/og-home.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Diseño Web en Perú · Páginas y Catálogos WhatsApp | IDENZA",
      },
      {
        name: "twitter:description",
        content:
          "Sistemas web, diseño de marca y presencia digital para empresas en Perú. Webs, catálogos y tiendas a medida con cotización anual personalizada.",
      },
      { name: "twitter:image", content: `${origin}/og-home.jpg` },
    ],
    scripts: [jsonLd("home")],
  }),
  component: HomePlan12,
});
