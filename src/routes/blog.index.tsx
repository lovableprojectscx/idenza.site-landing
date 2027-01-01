import { pageHead, origin } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/blog/")({
  head: pageHead({
    links: [{ rel: "canonical", href: `${origin}/blog` }],
    meta: [
      { title: "Blog · Estrategias de Crecimiento y Venta Web | IDENZA" },
      {
        name: "description",
        content:
          "Artículos, guías y análisis sobre diseño web de conversión, investigación de demanda real y analítica con inteligencia artificial en Perú.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "IDENZA" },
      { property: "og:locale", content: "es_PE" },
      { property: "og:url", content: `${origin}/blog` },
      { property: "og:title", content: "Blog · Estrategias de Crecimiento y Venta Web | IDENZA" },
      {
        property: "og:description",
        content:
          "Artículos, guías y análisis sobre diseño web de conversión, investigación de demanda real y analítica con inteligencia artificial en Perú.",
      },
      { property: "og:image", content: `${origin}/og-home.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Blog · Estrategias de Crecimiento y Venta Web | IDENZA" },
      {
        name: "twitter:description",
        content:
          "Artículos, guías y análisis sobre diseño web de conversión, investigación de demanda real y analítica con inteligencia artificial en Perú.",
      },
      { name: "twitter:image", content: `${origin}/og-home.jpg` },
    ],
  }),
  component: BlogIndexPage,
});

const ARTICLES = [
  {
    to: "/blog/por-que-mi-pagina-web-no-vende",
    title: "¿Por qué mi página web no vende?",
    description:
      "Tienes una página web bonita pero no genera ventas. Estas son las 5 razones más comunes por las que tu web no vende, y cómo convertirla en un sistema de ventas que sí trae clientes.",
    category: "Estrategia",
    readTime: "5 min de lectura",
    date: "Julio 2026",
    image: "/blog/web-not-selling-feature.jpg",
  },
] as const;

function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Nav legacyPaper />

      <main className="pt-32 pb-24">
        <section className="mx-auto max-w-5xl px-6 md:px-10">
          <Reveal>
            <p className="eyebrow mb-4">Artículos y guías</p>
            <h1 className="text-4xl md:text-6xl font-display font-medium text-foreground tracking-tight mb-6 max-w-2xl">
              Crecimiento Digital.
            </h1>
            <p className="text-muted-foreground leading-relaxed max-w-lg mb-16">
              Ideas, datos y estrategias para transformar tu sitio web en una máquina de ventas
              basada en demanda real y comprobada.
            </p>
          </Reveal>

          {/* Articles Grid */}
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {ARTICLES.map((article, i) => (
              <Reveal key={article.to} delay={i * 0.1}>
                <Link
                  to={article.to}
                  className="group block bg-card border border-border/40 hover:border-border/80 rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-video w-full overflow-hidden bg-[#0E1420]/5 relative border-b border-border/20">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-[10px] eyebrow bg-secondary/80 text-foreground px-2.5 py-1 rounded-full font-semibold">
                        {article.category}
                      </span>
                      <span className="text-xs text-muted-foreground">{article.date}</span>
                    </div>
                    <h2 className="text-xl md:text-2xl font-display font-bold text-foreground tracking-tight group-hover:text-amber transition-colors duration-300 mb-3">
                      {article.title}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      {article.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{article.readTime}</span>
                      <span className="text-sm font-semibold text-foreground group-hover:text-amber inline-flex items-center gap-1 transition-colors duration-300">
                        Leer artículo
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
