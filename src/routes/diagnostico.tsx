import { publicLink } from "@/lib/publicLink";
import { pageHead, origin } from "@/lib/seo";
import { MobileMenu } from "@/components/MobileMenu";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { LeadSubmit } from "@/components/LeadSubmit";
import { diagnostic, phone } from "@/lib/lead";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

import { sendDiagnosticEmail } from "@/lib/mail";

export const Route = createFileRoute("/diagnostico")({
  head: pageHead({
    links: [{ rel: "canonical", href: `${origin}/diagnostico` }],
    meta: [
      { title: "Diagnóstico Web Gratis para tu Negocio | IDENZA" },
      {
        name: "description",
        content:
          "Solicita tu diagnóstico web gratis: te mostramos si tus clientes te buscan y dónde pierdes ventas. Sin compromiso. IDENZA, diseño web en Perú.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "IDENZA" },
      { property: "og:locale", content: "es_PE" },
      { property: "og:url", content: `${origin}/diagnostico` },
      { property: "og:title", content: "Diagnóstico Web Gratis para tu Negocio | IDENZA" },
      {
        property: "og:description",
        content:
          "Solicita tu diagnóstico web gratis: te mostramos si tus clientes te buscan y dónde pierdes ventas. Sin compromiso. IDENZA, diseño web en Perú.",
      },
      { property: "og:image", content: `${origin}/og-home.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Diagnóstico Web Gratis para tu Negocio | IDENZA" },
      {
        name: "twitter:description",
        content:
          "Solicita tu diagnóstico web gratis: te mostramos si tus clientes te buscan y dónde pierdes ventas. Sin compromiso. IDENZA, diseño web en Perú.",
      },
      { name: "twitter:image", content: `${origin}/og-home.jpg` },
    ],
  }),
  component: DiagnosticPage,
});

function DiagnosticPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    negocio: "",
    ciudad: "",
    whatsapp: "",
  });

  const { status, handleSubmit, disabled, reset } = useLeadSubmit(
    diagnostic.safeParse(formData).success,
    () => sendDiagnosticEmail({ data: formData }),
  );

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Nav />

      <main id="contenido" tabIndex={-1} className="pt-32 pb-24">
        <section className="mx-auto max-w-xl px-6">
          <Reveal>
            <p className="eyebrow mb-4">Diagnóstico gratuito</p>
            <h1 className="text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight mb-6">
              Antes de construir, verificamos.
            </h1>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Te hago un diagnóstico gratis de tu negocio. Reviso si tus clientes ya te buscan,
              dónde se te están escapando las ventas, y qué te conviene. Sin compromiso y sin
              tecnicismos.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="bg-card border border-border/40 p-5 sm:p-8 rounded-3xl shadow-xl">
              <h2 className="font-display font-bold text-xl text-foreground mb-6">
                Completa tus datos
              </h2>

              <form
                method={__RELEASE_BUILD__ ? "post" : "dialog"}
                onChange={reset}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div>
                  <label
                    htmlFor="nombre"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Tu nombre (obligatorio)
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    autoComplete="name"
                    required
                    disabled={disabled}
                    maxLength={100}
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    className="w-full bg-background border border-border/60 focus:border-amber/50 rounded-xl px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber transition-colors duration-300"
                    placeholder="Ej. Carlos Mendoza"
                  />
                </div>

                <div>
                  <label
                    htmlFor="negocio"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Negocio y rubro (opcional)
                  </label>
                  <input
                    type="text"
                    id="negocio"
                    disabled={disabled}
                    maxLength={160}
                    value={formData.negocio}
                    onChange={(e) => setFormData({ ...formData, negocio: e.target.value })}
                    className="w-full bg-background border border-border/60 focus:border-amber/50 rounded-xl px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber transition-colors duration-300"
                    placeholder="Ej. Marca de ropa"
                  />
                </div>

                <div className="grid gap-6">
                  <div>
                    <label
                      htmlFor="ciudad"
                      className="block text-sm font-semibold text-foreground mb-2"
                    >
                      Ciudad (opcional)
                    </label>
                    <input
                      type="text"
                      id="ciudad"
                      disabled={disabled}
                      maxLength={100}
                      value={formData.ciudad}
                      onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
                      className="w-full bg-background border border-border/60 focus:border-amber/50 rounded-xl px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber transition-colors duration-300"
                      placeholder="Ej. Ayacucho"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="whatsapp"
                      className="block text-sm font-semibold text-foreground mb-2"
                    >
                      WhatsApp (obligatorio)
                    </label>
                    <input
                      type="tel"
                      id="whatsapp"
                      autoComplete="tel"
                      aria-describedby="ayuda-telefono"
                      aria-invalid={
                        status === "invalid" && !phone.safeParse(formData.whatsapp).success
                      }
                      required
                      disabled={disabled}
                      maxLength={24}
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full bg-background border border-border/60 focus:border-amber/50 rounded-xl px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber transition-colors duration-300"
                      placeholder="Ej. +51 912 345 678"
                    />
                    <p id="ayuda-telefono" className="mt-2 text-xs text-muted-foreground">
                      Celular peruano de 9 dígitos. El prefijo +51 es opcional.
                    </p>
                  </div>
                </div>

                <LeadSubmit status={status} disabled={disabled} topic="diagnóstico gratuito" />
              </form>

              <div className="mt-6 text-center">
                <span className="text-xs text-muted-foreground italic">
                  Revisaremos tu consulta para responderte.
                </span>
              </div>
            </div>
          </Reveal>

          {/* Benefits Grid */}
          <div className="mt-16 border-t border-border/30 pt-16">
            <Reveal>
              <h2 className="font-display font-bold text-xl text-foreground mb-8 text-center">
                Qué recibes en tu diagnóstico:
              </h2>
              <div className="grid sm:grid-cols-3 gap-6 text-sm text-muted-foreground/90">
                <div className="p-6 rounded-2xl bg-card border border-border/30 space-y-3">
                  <div className="text-lg font-bold text-amber font-display">01</div>
                  <h3 className="font-semibold text-foreground">Demanda real</h3>
                  <p className="leading-relaxed">
                    Verificamos si hay demanda real y búsquedas activas de tu rubro en tu ciudad.
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-card border border-border/30 space-y-3">
                  <div className="text-lg font-bold text-amber font-display">02</div>
                  <h3 className="font-semibold text-foreground">Fugas de ventas</h3>
                  <p className="leading-relaxed">
                    Analizamos dónde se te están escapando los contactos y clientes potenciales
                    actualmente.
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-card border border-border/30 space-y-3">
                  <div className="text-lg font-bold text-amber font-display">03</div>
                  <h3 className="font-semibold text-foreground">Sistema recomendado</h3>
                  <p className="leading-relaxed">
                    Determinamos qué tipo de canal y sistema web te conviene construir, y cuál no.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

/* ---------- NAV ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/#metodo", label: "Método" },
    { href: "/proyectos", label: "Proyectos" },
    { href: "/#planes", label: "Planes" },
    { href: "/fundador", label: "El fundador" },
    { href: "/blog", label: "Blog" },
  ];
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solid || open
          ? "bg-background/80 backdrop-blur-md border-b border-border/40 h-16"
          : "bg-transparent h-20"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 h-full flex items-center justify-between">
        <Link to="/" aria-label="IDENZA — Inicio">
          <Logo light={false} />
        </Link>
        <nav aria-label="Principal" className="hidden lg:flex items-center gap-9 text-sm">
          {links.map((l) => (
            <a
              key={l.href}
              href={publicLink(l.href)}
              className="text-foreground/75 hover:text-foreground transition-colors duration-300 font-medium"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Link
          to="/diagnostico"
          className="hidden lg:inline-flex text-sm border-b pb-0.5 text-foreground/80 hover:text-foreground border-foreground/30 hover:border-foreground transition-colors duration-300 font-medium"
        >
          Formulario de diagnóstico
        </Link>
        <MobileMenu open={open} setOpen={setOpen} links={links} light={false} />
      </div>
    </header>
  );
}
