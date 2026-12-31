export const serviceIds = ["web", "catalogo", "tienda", "identidad", "grafico", "video"] as const;
export type ServiceId = (typeof serviceIds)[number];
export const serviceInfo = {
  web: {
    name: "Web de servicios",
    path: "/web-de-servicios",
    brief: "Presenta tus servicios y facilita las consultas.",
    annual: true,
    reason:
      "Una web de servicios organiza lo que ofreces, el contacto y las solicitudes de cotización.",
  },
  catalogo: {
    name: "Catálogo web a medida",
    path: "/catalogo-whatsapp",
    brief: "Tus clientes preparan pedidos por WhatsApp.",
    annual: true,
    reason:
      "Un catálogo permite elegir productos y preparar una consulta editable, que el cliente decide enviar.",
  },
  tienda: {
    name: "Tienda online",
    path: "/tiendas-online",
    brief: "Organiza compras y pedidos desde tu web.",
    annual: true,
    reason:
      "Una tienda permite diseñar el recorrido de compra y evaluar qué opciones de pago y entrega convienen.",
  },
  identidad: {
    name: "Identidad visual y logo",
    path: "/identidad-visual",
    brief: "Dale a tu marca una imagen coherente y reconocible.",
    annual: false,
    reason:
      "Una identidad visual ayuda a presentar tu negocio de forma coherente en distintos formatos.",
  },
  grafico: {
    name: "Flyers, banners y diseño gráfico",
    path: "/diseno-grafico",
    brief: "Comunica promociones, servicios y eventos con claridad.",
    annual: false,
    reason:
      "Las piezas gráficas sirven para comunicar una oferta concreta según su objetivo y el formato.",
  },
  video: {
    name: "Edición de video y reels",
    path: "/edicion-de-video",
    brief: "Convierte tu material en videos para el formato acordado.",
    annual: false,
    reason: "Si ya tienes material, una edición puede darle un mensaje claro y un ritmo adecuado.",
  },
} as const;
export const isService = (value: unknown): value is ServiceId =>
  typeof value === "string" && serviceIds.some((id) => id === value);
export const diagnosisHref = (id: ServiceId) => "/diagnostico?servicio=" + id;
