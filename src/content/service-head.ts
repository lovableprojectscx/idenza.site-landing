import { serviceInfo, type ServiceId } from "./service-info";
import { origin, pageHead, jsonLd } from "@/lib/seo";
type LandingId = Exclude<ServiceId, "catalogo">;
const titles = {
  web: "Diseño de páginas web para empresas y profesionales | IDENZA",
  tienda: "Diseño de tiendas online a medida en Perú | IDENZA",
  identidad: "Diseño de identidad visual y logotipos en Perú | IDENZA",
  grafico: "Diseño gráfico de flyers y banners en Perú | IDENZA",
  video: "Edición de videos y reels para negocios | IDENZA",
};
const descriptions = {
  web: "Presenta tus servicios y facilita consultas y solicitudes de cotización con una web a medida y propuesta anual personalizada.",
  tienda:
    "Diseñamos tiendas online adaptadas a tus productos y proceso de compra. Evaluamos la integración de cobro y gestión de pedidos en una propuesta anual.",
  identidad:
    "Diseño de logotipo, paleta cromática, tipografía y aplicaciones de marca a medida. Conoce el caso RTJ Maquinarias.",
  grafico:
    "Diseñamos flyers, banners y piezas para redes alineadas con tu marca. Cotiza los formatos y piezas que necesitas.",
  video:
    "Servicio piloto de edición de reels y videos cortos a partir del material que envíes. Consulta alcance, formato y disponibilidad.",
};
export const serviceHead = (id: LandingId) => {
  const url = origin + serviceInfo[id].path;
  return pageHead({
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title: titles[id] },
      { name: "description", content: descriptions[id] },
      { property: "og:type", content: "website" },
      { property: "og:title", content: titles[id] },
      { property: "og:description", content: descriptions[id] },
      { property: "og:url", content: url },
      { property: "og:image", content: origin + "/og-home.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: titles[id] },
      { name: "twitter:description", content: descriptions[id] },
    ],
    scripts: id === "video" ? [] : [jsonLd(id)],
  });
};
