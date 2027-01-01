import { publicLink } from "@/lib/publicLink";
import { pageHead, origin } from "@/lib/seo";
import { MobileMenu } from "@/components/MobileMenu";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { LeadSubmit } from "@/components/LeadSubmit";
import { contact, phone } from "@/lib/lead";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

import { sendContactEmail } from "@/lib/mail";

export const Route = createFileRoute("/contacto")({
  head: pageHead({
    links: [{ rel: "canonical", href: `${origin}/contacto` }],
    meta: [
      { title: "Contacto · Diseño Web en Perú | IDENZA" },
      {
        name: "description",
        content:
          "Hablemos por WhatsApp o correo. Diseño web, catálogos y sistemas de pedidos para negocios en Perú. Te respondemos directo, sin bots.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "IDENZA" },
      { property: "og:locale", content: "es_PE" },
      { property: "og:url", content: `${origin}/contacto` },
      { property: "og:title", content: "Contacto · Diseño Web en Perú | IDENZA" },
      {
        property: "og:description",
        content:
          "Hablemos por WhatsApp o correo. Diseño web, catálogos y sistemas de pedidos para negocios en Perú. Te respondemos directo, sin bots.",
      },
      { property: "og:image", content: `${origin}/og-home.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contacto · Diseño Web en Perú | IDENZA" },
      {
        name: "twitter:description",
        content:
          "Hablemos por WhatsApp o correo. Diseño web, catálogos y sistemas de pedidos para negocios en Perú. Te respondemos directo, sin bots.",
      },
      { name: "twitter:image", content: `${origin}/og-home.jpg` },
    ],
  }),
  component: ContactPage,
});

const WHATSAPP =
  "https://wa.me/51921585977?text=Hola,%20tengo%20una%20consulta%20para%20mi%20negocio";

function ContactPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    whatsapp: "",
    mensaje: "",
  });

  const { status, handleSubmit, disabled, reset } = useLeadSubmit(
    contact.safeParse(formData).success,
    () => sendContactEmail({ data: formData }),
  );

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Nav />

      <main id="contenido" tabIndex={-1} className="pt-32 pb-24">
        <section className="mx-auto max-w-5xl px-6 md:px-10">
          <div className="grid lg:grid-cols-12 gap-12 md:gap-16 items-start">
            {/* Column 1: Info */}
            <div className="lg:col-span-6 space-y-10">
              <Reveal>
                <p className="eyebrow mb-4">Contacto</p>
                <h1 className="text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight mb-6">
                  Hablemos.
                </h1>
                <p className="text-muted-foreground leading-relaxed">
                  Escríbeme directo. Revisaremos tu consulta para responderte.
                </p>
              </Reveal>

              <Reveal delay={0.05} className="space-y-6">
                <div className="space-y-2">
                  <div className="text-[10px] eyebrow text-muted-foreground/60">WhatsApp</div>
                  <div>
                    <a
                      href={publicLink(WHATSAPP)}
                      className="btn-amber inline-flex items-center gap-2"
                    >
                      WhatsApp · +51 921 585 977
                    </a>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] eyebrow text-muted-foreground/60">
                    Correo electrónico
                  </div>
                  <a
                    href={publicLink("mailto:jack@idenza.site")}
                    className="text-lg font-medium text-foreground hover:text-amber transition-colors duration-300"
                  >
                    jack@idenza.site
                  </a>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] eyebrow text-muted-foreground/60">Ubicación</div>
                  <p className="text-lg text-foreground">Ayacucho, Perú.</p>
                  <p className="text-sm text-muted-foreground">
                    Atención a todo el país, 100% online.
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="text-[10px] eyebrow text-muted-foreground/60">Redes sociales</div>
                  <div className="flex gap-4">
                    <a
                      href={publicLink("https://www.facebook.com/idenza.site")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-medium text-foreground hover:text-amber transition-colors duration-300"
                    >
                      Facebook
                    </a>
                    <a
                      href={publicLink("https://www.tiktok.com/@idenza.site")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-medium text-foreground hover:text-amber transition-colors duration-300"
                    >
                      TikTok
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Column 2: Form */}
            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="bg-card border border-border/40 p-5 sm:p-8 rounded-3xl shadow-xl">
                  <h2 className="font-display font-bold text-xl text-foreground mb-6">
                    Envíame un mensaje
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

                    <div>
                      <label
                        htmlFor="mensaje"
                        className="block text-sm font-semibold text-foreground mb-2"
                      >
                        Mensaje (opcional)
                      </label>
                      <textarea
                        id="mensaje"
                        rows={4}
                        disabled={disabled}
                        maxLength={1500}
                        value={formData.mensaje}
                        onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                        className="w-full bg-background border border-border/60 focus:border-amber/50 rounded-xl px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber transition-colors duration-300 resize-none"
                        placeholder="Cuéntame sobre tu negocio o consulta..."
                      />
                    </div>

                    <LeadSubmit status={status} disabled={disabled} topic="contacto" />
                  </form>
                </div>
              </Reveal>
            </div>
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
    { href: "/servicios", label: "Servicios" },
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
      <div className="mx-auto max-w-7xl px-6 md:px-10 h-full flex items-center justify-between gap-4">
        <Link to="/" aria-label="IDENZA — Inicio" className="flex shrink-0 min-h-11 items-center">
          <Logo light={false} />
        </Link>
        <nav
          aria-label="Principal"
          className="hidden xl:flex shrink-0 whitespace-nowrap items-center gap-9 text-sm"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={publicLink(l.href)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-foreground/75 hover:text-foreground transition-colors duration-300 font-medium"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Link
          to="/diagnostico"
          className="hidden xl:inline-flex shrink-0 whitespace-nowrap min-h-11 items-center text-sm border-b pb-0.5 text-foreground/80 hover:text-foreground border-foreground/30 hover:border-foreground transition-colors duration-300 font-medium"
        >
          Formulario de diagnóstico
        </Link>
        <MobileMenu open={open} setOpen={setOpen} links={links} light={false} />
      </div>
    </header>
  );
}
