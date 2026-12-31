export const origin = "https://www.idenza.site";
export const projectIds = [
  "rtj-maquinarias",
  "max-global",
  "miraflores",
  "gerenciaglobal",
  "vadillo",
] as const;
export type ProjectId = (typeof projectIds)[number];
export const isProject = (id: string): id is ProjectId => projectIds.some((key) => key === id);
const articlePath = "/blog/por-que-mi-pagina-web-no-vende";
// Bio and privacy retain their existing canonical links and sitemap exclusion.
export const sitemapPaths = [
  "/",
  "/servicios",
  "/web-de-servicios",
  "/tiendas-online",
  "/identidad-visual",
  "/diseno-grafico",
  "/edicion-de-video",
  "/florerias",
  "/catalogo-whatsapp",
  "/diseno-web-ayacucho",
  "/fundador",
  "/contacto",
  "/diagnostico",
  "/blog",
  articlePath,
  "/proyectos",
  ...projectIds.map((id) => "/proyectos/" + id),
];
export const robots = `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;
export const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPaths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n")}
</urlset>
`;

const organization = {
  "@type": "Organization",
  "@id": origin + "/#organization",
  name: "IDENZA",
  url: origin + "/",
};
const founder = {
  "@type": "Person",
  "@id": origin + "/fundador#person",
  name: "Jack Lujan",
  url: origin + "/fundador",
};
const service = (name: string, path: string) => ({
  "@type": "Service",
  name,
  url: origin + path,
  provider: organization,
});
export const structured = {
  home: organization,
  web: service("Diseño de páginas web para empresas de servicios", "/web-de-servicios"),
  tienda: service("Diseño de tiendas online", "/tiendas-online"),
  identidad: service("Diseño de identidad visual y logotipos", "/identidad-visual"),
  grafico: service("Diseño gráfico de flyers y banners", "/diseno-grafico"),
  local: service("Diseño web en Ayacucho", "/diseno-web-ayacucho"),
  catalog: service("Catálogo web a medida con consultas por WhatsApp", "/catalogo-whatsapp"),
  flowers: service("Diseño web para florerías", "/florerias"),
  founder: { ...founder, jobTitle: "Fundador", worksFor: organization },
  article: {
    "@type": "Article",
    headline: "¿Por qué mi página web no vende?",
    url: origin + articlePath,
    author: founder,
    publisher: organization,
    image: origin + "/blog/web-not-selling-feature.jpg",
  },
};

// Keep JSON inert even if future editorial fields contain a closing script tag.
export function jsonLd(key: keyof typeof structured) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({ "@context": "https://schema.org", ...structured[key] }).replaceAll(
      "<",
      "\\u003c",
    ),
  };
}

// TanStack can still match a valid prefix on /florerias/extra, for example.
// Never describe that prefix as the canonical page of a missing URL.
type HeadContext = { matches: { globalNotFound?: boolean; status: string }[] };
export const missingPage = ({ matches }: HeadContext) =>
  matches.some((match) => match.globalNotFound || match.status === "notFound");
export function pageHead<T extends object>(head: T) {
  return (context: HeadContext) => (missingPage(context) ? {} : head);
}
