import { ClipboardList, Package, ArrowRight, ShoppingBag, CreditCard } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { annual, inquiry, solutions } from "@/lib/solutions";
const headings = {
  home: "¿Qué necesita tu negocio?",
  flowers: "¿Cómo atiendes los encargos de tu florería?",
  local: "Diseño web para negocios de Ayacucho",
};
export function AnnualPlans({ context }: { context: keyof typeof headings }) {
  const local = context === "local";
  return (
    <section
      id="planes"
      className={
        "scroll-mt-16 border-y border-border/50 " +
        (local ? "bg-ink text-bone" : "bg-background text-foreground")
      }
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 py-10 md:py-14">
        <p className={`eyebrow mb-4 ${local ? "text-amber!" : "text-[#505763]!"}`}>
          {annual.title}
        </p>
        <h2 className="max-w-4xl text-3xl md:text-5xl">{headings[context]}</h2>
        <p className="my-4 max-w-3xl leading-relaxed">{annual.detail}</p>
        <Link className="btn-amber min-h-11" to={annual.form}>
          {annual.diagnosis}
        </Link>
        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {Object.values(solutions).map((s, i) => (
            <article
              key={s.name}
              className={
                "flex flex-col rounded-2xl border p-5 lg:p-6 " +
                (s === solutions.catalog ? "border-amber bg-ink text-bone" : "border-current/25")
              }
            >
              <p
                className={`eyebrow mb-2 ${local || s === solutions.catalog ? "text-amber!" : "text-[#505763]!"}`}
              >
                0{i + 1}
              </p>
              <h3 className="text-2xl">{s.name}</h3>
              <Preview index={i} />
              <p className="mb-4 leading-snug opacity-90">{s.description}</p>
              {s === solutions.catalog && (
                <Link
                  className="underline underline-offset-4 min-h-11 inline-flex items-center text-amber"
                  to={annual.catalog}
                >
                  Ver cómo funciona el catálogo
                </Link>
              )}
              <a
                data-solution={s.name}
                aria-label={annual.contact + " · " + s.name}
                className="mt-auto min-h-11 pt-3 border-t border-current/30 font-medium underline underline-offset-4"
                href={inquiry(s.name, context)}
              >
                {annual.contact}
              </a>
            </article>
          ))}
        </div>
        {context === "home" && (
          <details className="mt-5 max-w-2xl">
            <summary className="cursor-pointer font-medium">{annual.faq.q}</summary>
            <p className="mt-3">{annual.faq.a}</p>
          </details>
        )}
      </div>
    </section>
  );
}

function Preview({ index }: { index: number }) {
  return (
    <div className="my-4 rounded-xl border border-current/25 bg-current/5 px-4 py-3 text-sm leading-snug min-h-24 flex flex-col justify-center gap-2">
      {index === 0 ? (
        <>
          <div className="flex items-center gap-2">
            <ClipboardList size={18} aria-hidden />
            Solicitud de servicio
          </div>
          <div className="flex gap-3 items-center">
            <span className="h-px bg-current/40 grow" />
            <ArrowRight size={16} aria-hidden />
            <strong>Cotización</strong>
          </div>
        </>
      ) : index === 1 ? (
        <>
          <div className="flex items-center gap-2">
            <Package size={18} aria-hidden />
            Producto + extras
          </div>
          <div className="rounded-xl rounded-bl-none bg-bone text-ink px-3 py-1.5 font-medium">
            Consulta por WhatsApp
          </div>
        </>
      ) : (
        <>
          <div className="flex gap-2 items-center">
            <ShoppingBag size={17} aria-hidden />
            Compra en línea
          </div>
          <div className="flex items-center gap-2 border-t border-dashed border-current/40 pt-2">
            <CreditCard size={17} aria-hidden />
            Integración a evaluar
          </div>
        </>
      )}
    </div>
  );
}
