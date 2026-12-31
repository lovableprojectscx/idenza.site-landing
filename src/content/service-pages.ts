import type { ServiceId } from "./service-info";
import fabio from "@/assets/planes/p8-fabio-m.webp";
import flores from "@/assets/portfolio/mobile-shop.webp";
import rtj from "@/assets/plan13/rtj-identidad-lamina-960.webp";
import rtjSmall from "@/assets/plan13/rtj-identidad-lamina-480.webp";
import flyer from "@/assets/plan13/rtj-flyer-extract-960.webp";
import flyerSmall from "@/assets/plan13/rtj-flyer-extract-480.webp";
import gerencia from "@/assets/plan13/gdg-banners-details-960.webp";
import gerenciaSmall from "@/assets/plan13/gdg-banners-details-480.webp";
export type Case = {
  src: string;
  small?: string;
  alt: string;
  label: string;
  path: string;
  width: number;
  height: number;
};
type Detail = {
  title: string;
  intro: string;
  cta: string;
  fit: string;
  include: string[];
  excludes: string;
  inputs: string;
  steps: [string, string][];
  faq: [string, string][];
  cases: Case[];
};
export const details: Record<Exclude<ServiceId, "catalogo">, Detail> = {
  web: {
    title: "Presenta tus servicios y facilita que te contacten",
    intro:
      "Una web a medida para explicar qué haces, mostrar tu experiencia y ayudar al cliente a solicitar información o una cotización.",
    cta: "Orientarme sobre mi web",
    fit: "Para profesionales y negocios que venden servicios y necesitan un canal claro de consultas.",
    include: [
      "Servicios e información comercial.",
      "Recorrido de consulta adaptado a móviles.",
      "Formulario o contacto según propuesta.",
    ],
    excludes:
      "No garantizamos clientes ni posiciones en buscadores. Dominio, hosting, mantenimiento y actualizaciones se detallan en la propuesta anual.",
    inputs: "Servicios, público, zona, contacto y material visual autorizado.",
    steps: [
      ["Entiende", "El visitante encuentra lo que ofreces."],
      ["Compara", "Revisa tu experiencia y los detalles del servicio."],
      ["Consulta", "Puede iniciar una consulta o cotización."],
    ],
    faq: [
      [
        "¿Qué necesita mi negocio?",
        "Depende de tus servicios y datos que el cliente necesita para consultar.",
      ],
      [
        "¿Se puede solicitar una cotización desde la web?",
        "Evaluamos qué preguntas necesita responder y qué canal conviene.",
      ],
      [
        "¿Qué pago cada año?",
        "La propuesta distingue alcance, primer año y condiciones de renovación.",
      ],
    ],
    cases: [
      {
        src: fabio,
        alt: "Interfaz real de servicios de Vadillo Broker, sin personas",
        label: "Fabio Vadillo · Interfaz real",
        path: "/proyectos/vadillo",
        width: 480,
        height: 222,
      },
    ],
  },
  tienda: {
    title: "Facilita que tus clientes compren desde tu web",
    intro:
      "Diseñamos el catálogo y el recorrido de compra de tu negocio. Evaluamos contigo las formas de cobro, atención y entrega.",
    cta: "Orientarme sobre mi tienda",
    fit: "Para negocios con productos y un proceso comercial que necesitan organizar compras o pedidos desde su web.",
    include: [
      "Catálogo y fichas de producto.",
      "Recorrido de compra y pedidos acordado.",
      "Evaluación de opciones de pago y entrega.",
    ],
    excludes:
      "No garantiza aprobación de pasarelas, cobros activos, stock sincronizado ni ventas. Integraciones externas se evalúan por separado.",
    inputs: "Productos, precios, stock, entrega y cobro actual.",
    steps: [
      ["Entendemos", "Revisamos cómo vendes y entregas."],
      ["Diseñamos", "Organizamos el catálogo y recorrido de compra."],
      ["Validamos", "Probamos las integraciones acordadas."],
    ],
    faq: [
      [
        "¿Puedo cobrar en la web?",
        "Evaluamos los proveedores, sus requisitos y medios compatibles.",
      ],
      ["¿Cómo se organiza el envío?", "Definimos contigo las opciones de entrega o recogida."],
      [
        "¿Quién actualiza los productos?",
        "Acordamos lo que necesita tu equipo y qué incluye la propuesta anual.",
      ],
    ],
    cases: [
      {
        src: flores,
        alt: "Captura real del catálogo floral de Miraflores",
        label: "Miraflores · Tienda real",
        path: "/proyectos/miraflores",
        width: 650,
        height: 729,
      },
    ],
  },
  identidad: {
    title: "Haz que tu marca se reconozca en cada lugar",
    intro:
      "Creamos un lenguaje visual coherente para que tu negocio se presente con claridad en perfiles, piezas y materiales.",
    cta: "Cotizar identidad",
    fit: "Para negocios que necesitan identidad, logotipo o renovar su imagen.",
    include: [
      "Logotipo y versiones acordadas.",
      "Paleta, tipografías y reglas básicas.",
      "Aplicaciones y archivos finales según propuesta.",
    ],
    excludes:
      "No incluye registro legal de marca, impresión ni derechos de terceros no acordados. Entregables, editables y revisiones se pactan.",
    inputs: "Nombre confirmado, rubro, público, atributos y referencias.",
    steps: [
      ["Entendemos", "Definimos cómo debe sentirse y distinguirse tu marca."],
      ["Diseñamos", "Construimos la dirección visual y sus versiones."],
      ["Entregamos", "Organizamos los formatos y aplicaciones acordados."],
    ],
    faq: [
      [
        "¿Puedo renovar mi logo actual?",
        "Sí, revisamos qué elementos conviene conservar o ajustar.",
      ],
      [
        "¿Logo es lo mismo que identidad?",
        "El logo es el signo. La identidad incluye un sistema de uso visual.",
      ],
      [
        "¿Qué archivos recibiré?",
        "La propuesta indica versiones y formatos (digitales o impresión según acuerdo).",
      ],
    ],
    cases: [
      {
        src: rtj,
        small: rtjSmall,
        alt: "Identidad RTJ Maquinarias: logotipos horizontal y vertical, isotipo de tractor y engranaje, y paleta verde, grafito, naranja y arena.",
        label: "RTJ · Configuraciones y paleta del manual (montaje de originales)",
        path: "/proyectos/rtj-maquinarias",
        width: 960,
        height: 1170,
      },
    ],
  },
  grafico: {
    title: "Diseño gráfico para comunicar tu negocio",
    intro:
      "Creamos flyers, banners y piezas para redes con jerarquía visual clara, cuidando el mensaje y la identidad.",
    cta: "Cotizar piezas gráficas",
    fit: "Para promociones, eventos, cursos o productos que necesitan piezas en formatos definidos.",
    include: [
      "Piezas gráficas por objetivo y formato.",
      "Adaptación de texto y material visual acordado.",
      "Archivos finales en los formatos definidos.",
    ],
    excludes:
      "No implica impresión, publicación, pauta ni gestión de redes. Cantidad, adaptaciones y revisiones se acuerdan.",
    inputs: "Texto confirmado, canal, formato, logo y fotos autorizadas.",
    steps: [
      ["Definimos", "Acordamos mensaje, público, formato y cantidad."],
      ["Diseñamos", "Construimos una composición clara y coherente."],
      ["Revisamos", "Ajustamos y entregamos los formatos acordados."],
    ],
    faq: [
      [
        "¿Necesito logo?",
        "Si ya tienes identidad, la respetamos. Si no, podemos evaluar el servicio de identidad.",
      ],
      [
        "¿Pueden adaptar a otras redes?",
        "Sí, acordamos los tamaños, formatos y versiones necesarios.",
      ],
      ["¿Incluye publicación o impresión?", "No, entregamos archivos en los formatos acordados."],
    ],
    cases: [
      {
        src: flyer,
        small: flyerSmall,
        alt: "Extracto del flyer de RTJ Maquinarias con logotipo, titular sobre adquisición de tractores y texto introductorio.",
        label: "RTJ · Extracto de flyer para asociaciones",
        path: "/proyectos/rtj-maquinarias",
        width: 960,
        height: 516,
      },
      {
        src: gerencia,
        small: gerenciaSmall,
        alt: "Cuatro detalles auténticos de dos banners educativos de Grupo Gerencia: iconos verdes y textos sobre conservación, ecosistemas, recursos forestales y comunidades.",
        label: "Grupo Gerencia · Extractos de iconografía y tipografía de dos banners",
        path: "/proyectos/gerenciaglobal",
        width: 960,
        height: 736,
      },
    ],
  },
  video: {
    title: "Convierte tus grabaciones en videos listos para compartir",
    intro:
      "Damos estructura a tu material audiovisual para comunicar un producto, servicio o mensaje. Servicio piloto por proyecto.",
    cta: "Consultar edición de video",
    fit: "Para negocios que ya tienen clips o material propio y necesitan una edición para comunicar mejor.",
    include: [
      "Selección y montaje de tu material.",
      "Ritmo, textos y subtítulos acordados.",
      "Exportación en el formato definido.",
    ],
    excludes:
      "No incluye filmación, publicación, locución, gestión de redes, anuncios ni licencias de terceros no acordadas. No garantizamos visualizaciones.",
    inputs: "Clips autorizados, objetivo, duración, formato y referencias.",
    steps: [
      ["Brief", "Definimos objetivo, formato y material."],
      ["Edición", "Organizamos el montaje y mensaje."],
      ["Revisión", "Acordamos ajustes y entregamos la versión final."],
    ],
    faq: [
      [
        "¿Debo entregar los videos?",
        "Sí, trabajamos con material del cliente y recursos con derechos de uso.",
      ],
      ["¿Pueden grabar o publicar?", "La oferta piloto es edición, no filmación ni publicación."],
      ["¿Cómo se cotiza?", "Depende del material, duración, complejidad y revisiones."],
    ],
    cases: [],
  },
};
