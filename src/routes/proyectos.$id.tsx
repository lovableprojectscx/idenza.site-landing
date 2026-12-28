import { origin, missingPage, isProject, type ProjectId } from "@/lib/seo";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

import { projects } from "@/lib/projects";
import { ProjectArt } from "@/components/Portfolio";
import rtjLogo from "@/assets/portfolio/rtj-logo-620.webp";

import { ExternalLink } from "lucide-react";

export const Route = createFileRoute("/proyectos/$id")({
  loader: ({ params }) => {
    if (!isProject(params.id)) throw notFound();
    return params.id;
  },
  head: ({ loaderData: id, matches }) => {
    if (!id || missingPage({ matches })) return {};
    const item = projects[id];
    const title = item.name + " · " + item.headline + " | IDENZA";
    const desc = item.summary;
    return {
      links: [{ rel: "canonical", href: `${origin}/proyectos/${id}` }],
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "IDENZA" },
        { property: "og:locale", content: "es_PE" },
        { property: "og:url", content: `${origin}/proyectos/${id}` },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:image", content: `${origin}/og-home.jpg` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
        { name: "twitter:image", content: `${origin}/og-home.jpg` },
      ],
    };
  },
  component: CaseStudyPage,
});

const WHATSAPP =
  "https://wa.me/51921585977?text=Hola,%20solicito%20diagnostico%20gratis%20para%20mi%20negocio";

const notes: Record<ProjectId, { focus: string; work: string; scope: string }> = {
  "rtj-maquinarias": {
    focus:
      "La identidad debía representar tanto la maquinaria agrícola como el trabajo del taller en Ayacucho.",
    work: "El símbolo combina un tractor y un engranaje. El manual de marca y el kit visual reúnen los elementos que identifican a RTJ en distintos formatos.",
    scope:
      "La primera fase se entregó en diciembre de 2026. Incluyó perfiles y portadas para Facebook, Instagram y TikTok, publicaciones y flyers.",
  },
  "max-global": {
    focus:
      "La operación comercial de Max Global combina la gestión de una red de afiliados con la presentación de su catálogo.",
    work: "Desarrollamos un sistema web para la gestión comercial de la red y preparamos el catálogo y los recursos visuales para presentar sus líneas.",
    scope:
      "La entrega incluyó el sistema de gestión, el catálogo, banners y piezas gráficas. El esquema representa los módulos sin mostrar el entorno de trabajo.",
  },
  miraflores: {
    focus: "El catálogo de la florería reúne arreglos que sus clientes consultan desde el celular.",
    work: "Trabajamos en la tienda online y en la presentación de los arreglos para que el cliente pueda revisar opciones y preparar su pedido desde el móvil.",
    scope:
      "El trabajo de medición incluyó Meta Pixel y la API de conversiones (CAPI). También realizamos una auditoría SEO de la tienda.",
  },
  gerenciaglobal: {
    focus:
      "La oferta de cursos del grupo necesita piezas que distingan cada escuela y presenten sus áreas de formación.",
    work: "Diseñamos banners para cursos. En la pieza de Escuela de Salud, el nombre del área encabeza la composición y los temas se agrupan al pie.",
    scope:
      "La asesoría de redes continúa. El trabajo presentado aquí corresponde a la comunicación gráfica y los contenidos para redes.",
  },
  vadillo: {
    focus:
      "Fabio necesitaba un espacio profesional para explicar su trabajo como broker y facilitar el contacto.",
    work: "Organizamos su portafolio web alrededor del perfil profesional, la presentación de sus servicios y las formas de comunicarse con él.",
    scope:
      "La portada reúne la propuesta de Vadillo Broker y el acceso a las consultas desde el sitio.",
  },
};

function CaseStudyPage() {
  const id = Route.useLoaderData();
  const caseItem = projects[id];
  const note = notes[id];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-amber selection:text-ink">
      <Nav />

      <main id="contenido" tabIndex={-1} className="pt-28 pb-20">
        <section className="mx-auto max-w-5xl px-6 md:px-10">
          {/* Header */}
          <Reveal>
            <div className="mb-6">
              <Link
                to="/proyectos"
                className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Volver a todos los proyectos
              </Link>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border text-foreground/80 text-xs font-medium mb-4">
              <span>{caseItem.category}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-foreground tracking-tight mb-6">
              {caseItem.name}
            </h1>
          </Reveal>

          <div className="mb-8 flex flex-wrap justify-between items-center gap-4">
            <p className="font-medium text-lg">{caseItem.headline}</p>
            {caseItem.url && (
              <a
                href={caseItem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-amber text-sm"
              >
                Visitar sitio en vivo <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
          <div className="mb-12">
            <ProjectArt id={id} detail priority />
          </div>
          <div className="grid md:grid-cols-12 gap-12 mb-20">
            <div className="md:col-span-8 space-y-12">
              <Reveal>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  El contexto
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">{note.focus}</p>
              </Reveal>

              <Reveal>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  El trabajo
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">{note.work}</p>
              </Reveal>

              <Reveal>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  Alcance
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">{note.scope}</p>
              </Reveal>
            </div>

            <div className="md:col-span-4 space-y-8">
              {id === "rtj-maquinarias" && (
                <img
                  className="rounded-xl w-full"
                  alt="RTJ Maquinarias, tractor y engranaje"
                  src={rtjLogo}
                  width={620}
                  height={284}
                  loading="lazy"
                />
              )}
              <Reveal delay={0.1}>
                <div className="p-8 rounded-3xl bg-card border border-border/40 shadow-xl space-y-6">
                  <h3 className="font-display font-bold text-xl text-foreground">
                    ¿Quieres algo así?
                  </h3>
                  <p className="text-sm text-[#505763] leading-relaxed">
                    {id === "rtj-maquinarias"
                      ? "Hablemos de la identidad de tu marca y de cómo presentarla en redes."
                      : id === "gerenciaglobal"
                        ? "Cuéntanos qué contenidos necesitas y en qué te gustaría recibir asesoría para tus redes."
                        : "Podemos construir un sistema a medida sobre la demanda real de tu negocio."}
                  </p>
                  <div className="pt-2 flex flex-col gap-4">
                    <a href={WHATSAPP} className="btn-amber w-full text-center">
                      Quiero algo así
                    </a>
                    <Link
                      to="/proyectos"
                      className="btn-outline w-full text-center py-2.5 text-xs rounded-xl"
                    >
                      Ver más proyectos
                    </Link>
                  </div>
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
