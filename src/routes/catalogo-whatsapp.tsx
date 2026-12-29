import { publicLink } from "@/lib/publicLink";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { annual, solutions, inquiry } from "@/lib/solutions";
import { origin, pageHead, jsonLd } from "@/lib/seo";
import box from "@/assets/gift-example.svg";

const title = "Catálogo web a medida para pedidos por WhatsApp en Perú | IDENZA";
const description =
  "Diseñamos catálogos web en Perú para elegir productos, variantes y extras y preparar una consulta editable por WhatsApp. Cotización anual personalizada.";
const url = origin + annual.catalog;
export const Route = createFileRoute("/catalogo-whatsapp")({
  head: pageHead({
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title },
      { name: "description", content: description },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: origin + "/og-home.jpg" },
    ],
    scripts: [jsonLd("catalog")],
  }),
  component: Catalog,
});
const steps = [
  ["Elegir", "El cliente combina producto, variante y extras según las opciones que ofreces."],
  [
    "Consultar",
    "WhatsApp abre un resumen editable. El cliente decide si lo envía. Abrir el chat no reserva productos ni confirma una venta.",
  ],
  [
    "Confirmar",
    "Al recibir la consulta, tu equipo revisa disponibilidad, acuerda entrega y pago y confirma el pedido por separado.",
  ],
];
function Catalog() {
  return (
    <div className="bg-background text-foreground">
      <Nav />
      <main id="contenido" tabIndex={-1}>
        <section className="bg-ink text-bone">
          <div className="mx-auto max-w-7xl px-5 sm:px-10 pt-24 pb-10 lg:pt-24 lg:pb-12 grid lg:grid-cols-[5fr_7fr] items-center gap-8 lg:gap-12">
            <div className="min-w-0">
              <p className="eyebrow mb-4 text-amber!">Diseño web en Perú · Plan anual</p>
              <h1 className="font-display text-[clamp(2.15rem,4.2vw,3.65rem)] tracking-tight leading-[1.04]">
                Catálogo web a medida <span className="text-amber">con consultas por WhatsApp</span>
              </h1>
              <p className="mt-4 max-w-xl text-base lg:text-lg leading-relaxed text-bone/85">
                Tus clientes eligen productos, variantes y extras. Tu equipo recibe los detalles que
                necesita para responder por WhatsApp.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link to={annual.form} className="btn-amber min-h-11">
                  {annual.diagnosis}
                </Link>
                <a
                  data-solution={solutions.catalog.name}
                  href={publicLink(inquiry(solutions.catalog.name, "catalog"))}
                  className="inline-flex items-center min-h-11 underline underline-offset-4"
                >
                  {annual.contact}
                </a>
              </div>
            </div>
            <Example />
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 sm:px-10 py-12 lg:py-16">
          <h2 className="text-3xl md:text-5xl max-w-3xl">De elegir a consultar</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-7">
            {steps.map(([heading, body], i) => (
              <div className="border-t border-foreground/30 pt-4" key={heading}>
                <h3 className="text-2xl mb-2">
                  <span className="text-[#885409]">0{i + 1} · </span>
                  {heading}
                </h3>
                <p className="leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl p-5 md:p-9 bg-secondary grid lg:grid-cols-2 gap-7 items-center">
            <div>
              <p className="eyebrow mb-4 text-[#505763]!">Caso · Lima</p>
              <h2 className="text-3xl">Miraflores Boutique Floral</h2>
              <p className="mt-3 mb-5 max-w-xl">
                En la tienda de Miraflores Boutique Floral, los clientes pueden explorar arreglos y
                preparar pedidos desde el celular.
              </p>
              <Link
                className="inline-flex items-center min-h-11 underline underline-offset-4"
                to="/proyectos/$id"
                params={{ id: "miraflores" }}
              >
                Ver el caso Miraflores Boutique Floral
              </Link>
            </div>
            <figure className="rounded-xl bg-ink text-bone p-5 sm:p-7">
              <figcaption className="text-sm text-amber mb-4">Ejemplo de consulta</figcaption>
              <p className="mb-3 text-sm text-white">
                La caja de regalo es un ejemplo independiente. No representa el proceso de compra de
                Miraflores.
              </p>
              <ol className="divide-y divide-white/25">
                {["Seleccionar una caja", "Revisar los adicionales", "Preparar la consulta"].map(
                  (line, i) => (
                    <li key={line} className="flex gap-4 items-center py-3">
                      <span className="text-amber font-mono text-sm">0{i + 1}</span>
                      {line}
                    </li>
                  ),
                )}
              </ol>
            </figure>
          </div>
        </section>
        <section className="bg-ink text-bone">
          <div className="mx-auto max-w-7xl px-5 sm:px-10 py-16 grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-4xl mb-6">Un catálogo para tu manera de vender</h2>
              <p>
                En el diagnóstico revisamos una consulta habitual de tu negocio. ¿Qué datos se
                repiten? ¿Qué combinaciones debe revisar un asesor? Con esas respuestas diseñamos el
                recorrido y el mensaje sin que tengas que configurar una plantilla por tu cuenta.
              </p>
              <h3 className="mt-7 mb-3 text-2xl">¿El catálogo cobra por WhatsApp?</h3>
              <p>
                El mensaje no acredita el pago. Si necesitas cobrar en la web, evaluamos una tienda
                online y la integración de pago correspondiente.
              </p>
            </div>
            <div>
              <h2 className="text-4xl mb-6">{annual.title}</h2>
              <p className="mb-7">{annual.detail}</p>
              <Link className="btn-amber min-h-11" to={annual.form}>
                {annual.diagnosis}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Example() {
  const [large, setLarge] = useState(false);
  const [extra, setExtra] = useState(true);
  const [note, setNote] = useState("¿Tienen disponibilidad para mañana?");
  const selection = `Hola, quisiera una caja ${large ? "grande" : "mediana"}${extra ? " con globo extra" : ""}.`;
  return (
    <aside
      aria-label="Ejemplo ilustrativo"
      className="rounded-3xl bg-bone text-ink p-5 sm:p-6 shadow-xl"
    >
      <div className="flex items-center justify-between mb-4 border-b border-ink/15 pb-3">
        <h2 className="eyebrow text-[#505763]!">Ejemplo ilustrativo</h2>
        <span className="text-xs font-medium">Sin envío</span>
      </div>
      <div className="grid grid-cols-[38%_1fr] sm:grid-cols-[min(38%,202px)_1fr] items-center gap-3 sm:gap-6">
        <img
          src={box}
          alt="Ilustración de una caja de regalo"
          width="600"
          height="600"
          className="rounded-xl w-full"
        />
        <div>
          <p className="font-display font-medium text-xl sm:text-3xl leading-tight">
            Caja sorpresa
          </p>
          <fieldset className="mt-3">
            <legend className="text-sm mb-1">Tamaño</legend>
            <div className="flex flex-wrap gap-1">
              {["Mediana", "Grande"].map((size, i) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={large === !!i}
                  onClick={() => setLarge(!!i)}
                  className="rounded-lg border border-ink/35 px-2 sm:px-3 min-h-11 text-sm font-medium aria-pressed:bg-ink aria-pressed:text-bone focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  {size}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="flex gap-2 items-center mt-2 min-h-11 text-sm font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={extra}
              onChange={(e) => setExtra(e.target.checked)}
              className="size-5 accent-ink"
            />
            Añadir otro globo
          </label>
        </div>
      </div>
      <div className="mt-4 bg-white rounded-2xl border border-ink/15 p-4">
        <label htmlFor="consulta-ejemplo" className="flex items-center gap-2 text-sm font-semibold">
          <MessageCircle size={17} aria-hidden />
          Consulta por WhatsApp
        </label>
        <p className="mt-2" aria-live="polite">
          {selection}
        </p>
        <textarea
          id="consulta-ejemplo"
          aria-label="Pregunta editable del ejemplo"
          autoComplete="off"
          spellCheck={false}
          maxLength={160}
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full block mt-1 rounded-md border border-ink/30 px-2 py-1 text-base leading-snug focus-visible:outline-2 focus-visible:outline-ink"
        />
      </div>
      <p className="text-sm text-[#505763] mt-3">
        Prueba las opciones y edita la pregunta sin datos personales.
      </p>
    </aside>
  );
}
