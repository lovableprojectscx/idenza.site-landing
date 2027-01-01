import { ProjectArt } from "@/components/Portfolio";
import { projects } from "@/lib/projects";
import { projectIds } from "@/lib/seo";
import { pageHead, origin } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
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
      <Nav legacyPaper projectsHref="/#proyectos" />

      <main id="contenido" tabIndex={-1} className="pt-24 md:pt-32 pb-24">
        {/* Header Section */}
        <section className="mx-auto max-w-7xl px-6 md:px-10 mb-8 md:mb-12">
          <Reveal>
            <p className="eyebrow mb-4">Portafolio</p>
            <h1 className="text-4xl md:text-6xl font-display font-medium text-foreground tracking-tight max-w-3xl">
              Sistemas web, marca y presencia digital.
            </h1>
            <p className="mt-4 text-base md:text-xl text-[#505763] max-w-2xl leading-relaxed">
              Cinco proyectos para empresas que necesitan gestionar su operación, presentar sus
              servicios o recibir pedidos.
            </p>
          </Reveal>
        </section>

        <section aria-labelledby="projects-heading" className="mx-auto max-w-7xl px-6 md:px-10">
          <h2 id="projects-heading" className="sr-only">
            Proyectos seleccionados
          </h2>
          <div className="grid md:grid-cols-2 gap-x-9 gap-y-8 md:gap-y-12">
            {projectIds.map((id, i) => {
              const item = projects[id];
              return (
                <Link
                  key={id}
                  to="/proyectos/$id"
                  params={{ id }}
                  className={
                    "group min-w-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 " +
                    (i === projectIds.length - 1
                      ? "md:col-span-2 md:grid md:grid-cols-2 gap-9 items-center"
                      : "")
                  }
                >
                  <ProjectArt id={id} directory priority={i === 0} />
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#80500b]">
                      0{i + 1} &nbsp; / &nbsp; {item.headline}
                    </p>
                    <h3 className="my-2 font-display text-2xl lg:text-3xl tracking-tight">
                      {item.name}
                    </h3>
                    <p className="max-w-lg text-ink/80 leading-relaxed">{item.summary}</p>
                    <span className="mt-1 min-h-11 inline-flex gap-2 items-center font-medium underline underline-offset-4">
                      Ver proyecto{" "}
                      <span
                        aria-hidden="true"
                        className="text-[#80500b] transition-transform motion-safe:group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
        {/* Closing CTA */}
        <section className="mx-auto max-w-5xl px-6 md:px-10 pt-14 text-center">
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
