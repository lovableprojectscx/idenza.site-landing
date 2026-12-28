export const solutions = {
  web: {
    name: "Web de servicios",
    description: "Recoge en un formulario los datos que necesitas para cotizar.",
  },
  catalog: {
    name: "Catálogo web a medida",
    description: "Tus clientes eligen variantes y revisan el mensaje antes de enviarlo.",
  },
  store: {
    name: "Tienda online",
    description: "Evaluamos el proceso de compra y cómo integrar el cobro en tu web.",
  },
} as const;
export const contexts = {
  home: "para mi negocio",
  flowers: "para mi florería",
  local: "para mi negocio en Ayacucho",
  catalog: "para consultar por WhatsApp con variantes y extras",
} as const;
export type Context = keyof typeof contexts;
export const annual = {
  title: "Cotización anual personalizada",
  detail:
    "Trabajamos con planes anuales. Tras el diagnóstico, la propuesta detalla el alcance, el precio del primer año y las condiciones de renovación.",
  diagnosis: "Solicitar diagnóstico gratis",
  contact: "Cotizar por WhatsApp",
  form: "/diagnostico",
  catalog: "/catalogo-whatsapp",
  faq: {
    q: "¿Cómo se calcula la cotización anual?",
    a: "Revisamos cómo atiendes las consultas, qué opciones elige el cliente y qué necesita tu equipo para responder. El alcance de ese recorrido determina la propuesta.",
  },
} as const;
export function inquiry(
  name: (typeof solutions)[keyof typeof solutions]["name"],
  context: Context,
) {
  return (
    "https://wa.me/51921585977?text=" +
    encodeURIComponent(
      `Hola IDENZA, quisiera un diagnóstico y una cotización anual personalizada de ${name} ${contexts[context]}.`,
    )
  );
}
