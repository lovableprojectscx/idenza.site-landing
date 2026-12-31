import { serviceIds, serviceInfo, type ServiceId } from "../content/service-info";

export const goals = [...serviceIds, "orientacion"] as const;
export type Goal = (typeof goals)[number];
type Option = { value: string; label: string; guidance: string };
type Branch = { question: string; options: readonly Option[] };

export const goalLabels: Record<Goal, string> = {
  web: "Mostrar mis servicios",
  catalogo: "Recibir pedidos por WhatsApp",
  tienda: "Vender desde mi web",
  identidad: "Crear o renovar mi logo",
  grafico: "Diseñar flyers o banners",
  video: "Editar un video",
  orientacion: "No sé por dónde empezar",
};

export const branches: Record<Goal, Branch> = {
  web: {
    question: "¿Qué necesitas ordenar primero?",
    options: [
      {
        value: "servicios",
        label: "Presentar servicios y trabajos",
        guidance: "Lista tus servicios y un trabajo que puedas mostrar.",
      },
      {
        value: "consultas",
        label: "Responder consultas repetidas",
        guidance: "Anota las preguntas frecuentes de tus clientes.",
      },
      {
        value: "cotizaciones",
        label: "Recibir solicitudes de cotización",
        guidance: "Enumera qué información necesitas para cotizar.",
      },
    ],
  },
  catalogo: {
    question: "¿Cómo quieres recibir los pedidos?",
    options: [
      {
        value: "productos",
        label: "Mostrar productos y recibir pedidos",
        guidance: "Organiza productos, fotos y precios de referencia.",
      },
      {
        value: "variantes",
        label: "Ordenar tamaños, cantidades y variantes",
        guidance: "Define las variantes que debe elegir el cliente.",
      },
      {
        value: "resumen",
        label: "Evitar repetir los datos por chat",
        guidance: "Identifica qué datos necesita cada pedido.",
      },
    ],
  },
  tienda: {
    question: "¿Qué quieres mejorar del proceso de compra?",
    options: [
      {
        value: "compra",
        label: "Que el cliente compre desde la web",
        guidance: "Describe los pasos de compra de tus clientes.",
      },
      {
        value: "cobro",
        label: "Evaluar cómo cobrar desde la web",
        guidance: "Enumera los medios de cobro que usas y quisieras tener.",
      },
      {
        value: "gestion",
        label: "Organizar pedidos y disponibilidad",
        guidance: "Explica cómo gestionas pedidos, stock y entregas.",
      },
    ],
  },
  identidad: {
    question: "¿Qué necesita tu marca?",
    options: [
      {
        value: "nueva",
        label: "Crear identidad desde cero",
        guidance: "Define el nombre y el público de tu marca.",
      },
      {
        value: "renovar",
        label: "Renovar un logo existente",
        guidance: "Reúne tu logo y anota qué quieres cambiar.",
      },
      {
        value: "sistema",
        label: "Unificar colores, logo y aplicaciones",
        guidance: "Revisa qué versiones de tu marca necesitas.",
      },
    ],
  },
  grafico: {
    question: "¿Qué piezas necesitas?",
    options: [
      {
        value: "flyers",
        label: "Flyers o anuncios de una oferta",
        guidance: "Define la oferta y la acción que esperas del cliente.",
      },
      {
        value: "banners",
        label: "Banners o portadas",
        guidance: "Anota el canal y tamaño de tus banners.",
      },
      {
        value: "redes",
        label: "Piezas para redes sociales",
        guidance: "Elige canales, formatos y cantidad de piezas.",
      },
    ],
  },
  video: {
    question: "¿Qué material quieres editar?",
    options: [
      {
        value: "clips",
        label: "Tengo clips que quiero recortar",
        guidance: "Elige clips y duración aproximada.",
      },
      {
        value: "reels",
        label: "Quiero convertir mi material en reels",
        guidance: "Define el mensaje y formato del reel.",
      },
      {
        value: "pendiente",
        label: "Aún no tengo grabaciones",
        guidance: "Prepara tus propios clips: ofrecemos edición, no grabación.",
      },
    ],
  },
  orientacion: {
    question: "¿Cuál es tu prioridad?",
    options: [
      {
        value: "consultas",
        label: "Que conozcan mis servicios y me consulten",
        guidance: "Define qué debe saber el cliente antes de contactarte.",
      },
      {
        value: "productos",
        label: "Mostrar mis productos y vender mejor",
        guidance: "Aclara si el pedido va por WhatsApp o por la web.",
      },
      {
        value: "imagen",
        label: "Mejorar la imagen de mi negocio",
        guidance: "Revisa tu identidad antes de crear nuevas piezas.",
      },
    ],
  },
};

export const readiness = [
  {
    value: "listo",
    label: "Tengo el material listo",
    guidance: "Reúne tus archivos en una carpeta para revisarlos.",
  },
  {
    value: "parcial",
    label: "Tengo una parte",
    guidance: "Identifica lo que falta por reunir.",
  },
  {
    value: "orientacion",
    label: "Necesito orientación",
    guidance: "Anota tus dudas para que podamos orientarte.",
  },
] as const;

export type Readiness = (typeof readiness)[number]["value"];
export type DiagnosticAnswers = { objetivo: Goal; necesidad: string; material: Readiness };

export function isGoal(value: unknown): value is Goal {
  return typeof value === "string" && goals.some((goal) => value === goal);
}

export function isNeed(goal: Goal, value: unknown): value is string {
  return (
    typeof value === "string" && branches[goal].options.some((option) => option.value === value)
  );
}

export function isReadiness(value: unknown): value is Readiness {
  return typeof value === "string" && readiness.some((option) => option.value === value);
}

export function isCompleteAnswers(value: {
  objetivo?: unknown;
  necesidad?: unknown;
  material?: unknown;
}): value is DiagnosticAnswers {
  return (
    isGoal(value.objetivo) && isNeed(value.objetivo, value.necesidad) && isReadiness(value.material)
  );
}

const limits: Record<ServiceId, string> = {
  web: "La cotización es anual y personalizada según contenido y funcionalidades.",
  catalogo:
    "El cliente prepara el resumen y decide si lo envía por WhatsApp; no se promete un cobro integrado.",
  tienda:
    "La cotización es anual. Medios de pago, disponibilidad y entrega se evalúan según el alcance.",
  identidad: "Logo, variantes, aplicaciones y archivos se acuerdan en la cotización por proyecto.",
  grafico:
    "Cantidad, formatos y revisiones se cotizan por proyecto; no incluye impresión ni publicación salvo acuerdo.",
  video:
    "Servicio piloto de edición de material del cliente, sujeto a disponibilidad; no incluye grabación ni publicación.",
};

export function getOrientation(value: DiagnosticAnswers) {
  const { objetivo, necesidad, material } = value;
  if (!isCompleteAnswers(value)) throw new Error("Completa las respuestas de orientación");
  const option = branches[objetivo].options.find((item) => item.value === necesidad)!;
  const stage = readiness.find((item) => item.value === material)!;
  const service: ServiceId | null =
    objetivo !== "orientacion"
      ? objetivo
      : necesidad === "consultas"
        ? "web"
        : necesidad === "imagen"
          ? "identidad"
          : null;
  return {
    service,
    title: service ? serviceInfo[service].name : "Comparemos catálogo y tienda online",
    reason: service
      ? serviceInfo[service].brief
      : "Catálogo para pedidos por chat; tienda para comprar desde la web.",
    next: [option.guidance, stage.guidance],
    answer: option.label,
    material: stage.label,
    detail: service
      ? limits[service]
      : "Ambas opciones se cotizan anualmente según el funcionamiento que tu negocio necesita.",
  };
}
