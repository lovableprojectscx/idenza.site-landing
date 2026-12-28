import { Portfolio } from "@/components/Portfolio";
import { pageHead, origin } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/proyectos/")({
  head: pageHead({
    links: [{ rel: "canonical", href: `${origin}/proyectos` }],
    meta: [
      { title: "Portafolio de sistemas web y branding | IDENZA Perú" },
      {
        name: "description",
        content:
          "Conoce proyectos de sistemas web, comercio electrónico, identidad visual y contenido digital para empresas de maquinaria, educación, servicios y comercio.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "IDENZA" },
      { property: "og:locale", content: "es_PE" },
      { property: "og:url", content: `${origin}/proyectos` },
      { property: "og:title", content: "Portafolio de sistemas web y branding | IDENZA Perú" },
      {
        property: "og:description",
        content:
          "Conoce proyectos de sistemas web, comercio electrónico, identidad visual y contenido digital para empresas de maquinaria, educación, servicios y comercio.",
      },
      { property: "og:image", content: `${origin}/og-home.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Portafolio de sistemas web y branding | IDENZA Perú" },
      {
        name: "twitter:description",
        content:
          "Conoce proyectos de sistemas web, comercio electrónico, identidad visual y contenido digital para empresas de maquinaria, educación, servicios y comercio.",
      },
      { name: "twitter:image", content: `${origin}/og-home.jpg` },
    ],
  }),
  component: ProjectsPage,
});

const WHATSAPP =
  "https://wa.me/51921585977?text=Hola,%20solicito%20diagnostico%20gratis%20para%20mi%20negocio";

function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Nav />

      <main id="contenido" tabIndex={-1} className="pt-32 pb-24">
        {/* Header Section */}
        <section className="mx-auto max-w-7xl px-6 md:px-10 mb-16">
          <Reveal>
            <p className="eyebrow mb-4">Portafolio</p>
            <h1 className="text-4xl md:text-6xl font-display font-medium text-foreground tracking-tight max-w-3xl">
              Sistemas web, marca y presencia digital.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Cinco proyectos para empresas que necesitan gestionar su operación, presentar sus
              servicios o recibir pedidos.
            </p>
          </Reveal>
        </section>

        <section aria-labelledby="projects-heading" className="mx-auto max-w-7xl px-6 md:px-10">
          <h2 id="projects-heading" className="sr-only">
            Proyectos seleccionados
          </h2>
          <Portfolio firstVisible />
        </section>
        {/* Closing CTA */}
        <section className="mx-auto max-w-5xl px-6 md:px-10 pt-28 text-center">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-foreground tracking-tight mb-8">
              ¿Quieres tu negocio aquí?
            </h2>
            <Link to="/diagnostico" className="btn-amber">
              Solicita tu diagnóstico
            </Link>
          </Reveal>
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
    { href: "/#proyectos", label: "Proyectos" },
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
        <nav className="hidden md:flex items-center gap-9 text-sm">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-foreground/75 hover:text-foreground transition-colors duration-300 font-medium"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Link
          to="/diagnostico"
          className="hidden md:inline-flex text-sm border-b pb-0.5 text-foreground/80 hover:text-foreground border-foreground/30 hover:border-foreground transition-colors duration-300 font-medium"
        >
          Solicitar diagnóstico
        </Link>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 -mr-2" aria-label="Menú">
          <div className="w-6 h-px mb-1.5 bg-foreground" />
          <div className="w-6 h-px mb-1.5 bg-foreground" />
          <div className="w-6 h-px bg-foreground" />
        </button>
      </div>
      {open && (
        <div className="md:hidden px-6 py-6 flex flex-col gap-5 bg-background border-t border-border/40 shadow-xl">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-foreground/80 hover:text-foreground font-medium text-lg"
            >
              {l.label}
            </a>
          ))}
          <Link to="/diagnostico" className="btn-amber mt-2 w-full text-center">
            Solicitar diagnóstico
          </Link>
        </div>
      )}
    </header>
  );
}
