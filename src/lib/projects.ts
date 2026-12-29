import type { ProjectId } from "./seo";
import rtj from "@/assets/portfolio/rtj-960.webp";
import rtjSmall from "@/assets/portfolio/rtj-480.webp";
import max from "@/assets/portfolio/max-720.webp";
import gerencia from "@/assets/portfolio/gerencia-960.webp";
import gerenciaSmall from "@/assets/portfolio/gerencia-480.webp";
import miraflores from "@/assets/portfolio/miraflores.webp";
import vadillo from "@/assets/portfolio/vadillo.webp";

type Project = {
  name: string;
  category: string;
  headline: string;
  summary: string;
  image: string;
  small?: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  url?: string;
};

export const projects: Record<ProjectId, Project> = {
  "rtj-maquinarias": {
    name: "RTJ Maquinarias S.A.C.",
    category: "Maquinaria agrícola y taller · Ayacucho",
    headline: "Identidad de marca y redes",
    summary:
      "Un tractor y un engranaje identifican al negocio en su papelería, sus perfiles y sus publicaciones.",
    image: rtj,
    small: rtjSmall,
    width: 960,
    height: 540,
    alt: "Aplicación de la marca RTJ en tarjetas y papelería",
    caption: "Mockup de identidad · Brand Kit de RTJ",
  },
  "max-global": {
    name: "Max Global",
    category: "Gestión comercial",
    headline: "Sistema web y catálogo",
    summary:
      "Un sistema para gestionar la operación comercial y la red de afiliados, acompañado de un catálogo y piezas gráficas.",
    image: max,
    width: 720,
    height: 113,
    alt: "Logotipo de Max Global",
    caption: "Esquema ilustrativo de módulos · Sin datos reales",
  },
  miraflores: {
    name: "Miraflores Boutique Floral",
    category: "Florería · Lima",
    headline: "Tienda móvil y medición",
    summary:
      "Catálogo de arreglos y pedidos desde el celular, con instrumentación de eventos y auditoría SEO.",
    image: miraflores,
    width: 376,
    height: 446,
    alt: "Vista móvil del catálogo de arreglos de Miraflores",
    caption: "Tienda online · Vista móvil",
    url: "https://floreriamiraflores.com/",
  },
  gerenciaglobal: {
    name: "Grupo Gerencia Global",
    category: "Educación",
    headline: "Contenido y asesoría de redes",
    summary:
      "Banners para presentar cursos y asesoría en curso para la comunicación del grupo en redes sociales.",
    url: "https://www.grupogerenciaglobal.com/",
    image: gerencia,
    small: gerenciaSmall,
    width: 960,
    height: 540,
    alt: "Banner de Escuela de Salud con figura ilustrativa",
    caption: "Pieza gráfica para cursos · Persona ilustrativa",
  },
  vadillo: {
    name: "Fabio Vadillo",
    category: "Vadillo Broker · Lima",
    headline: "Portafolio profesional",
    summary:
      "Una web para presentar el perfil de Fabio, sus servicios como broker y las vías de contacto.",
    image: vadillo,
    width: 481,
    height: 571,
    alt: "Detalle de la portada del portafolio Vadillo Broker",
    caption: "Portafolio profesional · Vista de escritorio",
    url: "https://www.vadillobroker.com/",
  },
};
