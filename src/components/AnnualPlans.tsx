import { ArrowUpRight } from "lucide-react";
import { publicLink } from "@/lib/publicLink";
import fabio from "@/assets/planes/p8-fabio.webp";
import fabioMobile from "@/assets/planes/p8-fabio-m.webp";
import demo from "@/assets/planes/p8-demo.webp";
import demoMobile from "@/assets/planes/p8-demo-m.webp";
import store from "@/assets/planes/p8-flores.webp";
import storeMobile from "@/assets/planes/p8-flores-m.webp";
import { Link } from "@tanstack/react-router";
import { annual, inquiry, solutions } from "@/lib/solutions";
const examples = {
  web: {
    desktop: fabio,
    mobile: fabioMobile,
    label: "Proyecto real · Fabio Vadillo",
    alt: "Servicios de seguros en la web de Fabio Vadillo",
    height: 480,
    mobileHeight: 222,
    surface: "bg-[#f8fafc]",
  },
  catalog: {
    desktop: demo,
    mobile: demoMobile,
    label: "Demo interactiva · Idenza",
    alt: "Ejemplo independiente de Idenza con tamaño, globo extra y pregunta editable",
    height: 540,
    mobileHeight: 420,
    surface: "bg-[#f4f2ed]",
  },
  store: {
    desktop: store,
    mobile: storeMobile,
    label: "Proyecto real · Miraflores",
    alt: "Arreglos del catálogo de Miraflores Boutique Floral",
    height: 551,
    mobileHeight: 413,
    surface: "bg-[#faf8f5]",
  },
} satisfies Record<
  keyof typeof solutions,
  {
    desktop: string;
    mobile: string;
    label: string;
    alt: string;
    height: number;
    mobileHeight: number;
    surface: string;
  }
>;
const headings = {
  home: "¿Qué tipo de web necesitas?",
  flowers: "¿Cómo atiendes los encargos de tu florería?",
  local: "Diseño web para negocios de Ayacucho",
};
export function AnnualPlans({ context }: { context: keyof typeof headings }) {
  const home = context === "home";
  const local = context === "local";
  return (
    <section
      id="planes"
      className={
        "scroll-mt-16 border-y border-border/50 " +
        (local || home ? "bg-ink text-bone" : "bg-background text-foreground")
      }
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 py-10 max-sm:py-6 md:py-14">
        <p
          className={`eyebrow mb-4 max-sm:mb-2 ${local || home ? "text-amber!" : "text-[#505763]!"}`}
        >
          {annual.title}
        </p>
        <div className={home ? "grid gap-2 lg:grid-cols-2 lg:items-center lg:gap-10" : ""}>
          <h2 className="max-w-4xl text-3xl md:text-5xl">{headings[context]}</h2>
          <p
            className={
              home ? "leading-relaxed text-bone/85" : "my-4 max-sm:my-3 max-w-3xl leading-relaxed"
            }
          >
            {annual.detail}
          </p>
        </div>
        {!home && (
          <Link className="btn-amber min-h-11" to={annual.form}>
            {annual.diagnosis}
          </Link>
        )}
        <div className="solutions-list mt-7 max-sm:mt-4 grid gap-4 max-sm:gap-3 lg:grid-cols-3">
          {(Object.keys(solutions) as (keyof typeof solutions)[]).map((key, i) => {
            const s = solutions[key];
            const example = examples[key];
            const dark = local || key === "catalog";
            return (
              <article
                key={s.name}
                className={
                  "flex flex-col rounded-2xl border p-4 max-sm:py-3.5 sm:p-5 sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:gap-x-5 sm:max-lg:items-center " +
                  (s === solutions.catalog
                    ? "border-amber bg-ink text-bone"
                    : home
                      ? "bg-bone text-ink border-transparent"
                      : "border-current/25")
                }
              >
                <p
                  className={`eyebrow mb-1 ${local || s === solutions.catalog ? "text-amber!" : home ? "text-amber! sm:text-[#505763]!" : "text-[#505763]!"}`}
                >
                  0{i + 1}
                </p>
                <h3 className="text-[1.36rem] sm:max-lg:mb-2 xl:text-2xl">{s.name}</h3>
                <figure
                  className={`my-3 max-sm:my-2 rounded-xl border overflow-hidden shadow-sm sm:max-lg:col-start-2 sm:max-lg:row-start-1 sm:max-lg:row-span-5 sm:max-lg:my-0 ${dark ? "bg-[#1C2430] border-white/20 text-bone" : "bg-white border-ink/15 text-[#394552]"}`}
                >
                  <figcaption className="flex items-center gap-2 px-3 h-8 text-xs font-medium">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full ${dark ? "bg-amber" : "bg-[#92610e]"}`}
                    />
                    {example.label}
                  </figcaption>
                  <picture
                    className={`block max-sm:h-[clamp(132px,36vw,140px)] sm:aspect-[1.88] ${example.surface}`}
                  >
                    <source
                      media="(max-width: 639px)"
                      srcSet={example.mobile}
                      width={480}
                      height={example.mobileHeight}
                    />
                    <img
                      src={example.desktop}
                      srcSet={example.desktop + " 960w"}
                      sizes="(min-width: 1280px) 346px, (min-width:1024px) calc(33vw - 80px), 45vw"
                      width={960}
                      height={example.height}
                      loading="lazy"
                      decoding="async"
                      alt={example.alt}
                      className="block size-full object-contain"
                    />
                  </picture>
                </figure>
                <p className="solution-text mb-2 leading-snug opacity-90">
                  {home && key === "catalog"
                    ? "Tu cliente elige productos y decide si envía el resumen por WhatsApp."
                    : s.description}
                </p>
                {s === solutions.catalog && (
                  <Link
                    className="underline underline-offset-4 min-h-11 inline-flex items-center text-amber"
                    to={annual.catalog}
                  >
                    Ver cómo funciona el catálogo
                  </Link>
                )}
                {key !== "catalog" && (
                  <a
                    className="underline underline-offset-4 min-h-11 inline-flex items-center"
                    href={key === "web" ? "/web-de-servicios" : "/tiendas-online"}
                  >
                    {key === "web" ? "Conoce la web de servicios" : "Conoce la tienda online"}
                  </a>
                )}
                <a
                  data-solution={s.name}
                  aria-label={annual.contact + " · " + s.name}
                  className="mt-auto min-h-11 pt-3 border-t border-current/30 font-medium underline underline-offset-4"
                  href={publicLink(inquiry(s.name, context))}
                >
                  {annual.contact}
                  {home && (
                    <ArrowUpRight className="case-arrow hidden" size={16} aria-hidden="true" />
                  )}
                </a>
              </article>
            );
          })}
        </div>
        {context === "home" && (
          <div className="mt-4 flex flex-wrap items-center gap-x-6">
            <Link to={annual.form} className="btn-amber min-h-11 rounded-lg">
              Ayúdame a elegir mi web
            </Link>
            <details className="mt-5 max-sm:mt-3 max-w-2xl">
              <summary className="cursor-pointer font-medium max-sm:min-h-11">
                {annual.faq.q}
              </summary>
              <p className="mt-3">{annual.faq.a}</p>
            </details>
          </div>
        )}
      </div>
    </section>
  );
}
