import { publicLink } from "@/lib/publicLink";
import { pageHead, origin, jsonLd } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import jackPhoto from "@/assets/jack.webp";
import { Facebook, Instagram } from "lucide-react";

export const Route = createFileRoute("/fundador")({
  head: pageHead({
    links: [{ rel: "canonical", href: `${origin}/fundador` }],
    meta: [
      { title: "Jack Lujan, Fundador de IDENZA · Diseño Web Perú" },
      {
        name: "description",
        content:
          "Conoce a Jack Lujan, fundador de IDENZA. Diseño y desarrollo web con datos para negocios en Perú. Sin plantillas, sin humo, con la cara de por medio.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "IDENZA" },
      { property: "og:locale", content: "es_PE" },
      { property: "og:url", content: `${origin}/fundador` },
      { property: "og:title", content: "Jack Lujan, Fundador de IDENZA · Diseño Web Perú" },
      {
        property: "og:description",
        content:
          "Conoce a Jack Lujan, fundador de IDENZA. Diseño y desarrollo web con datos para negocios en Perú. Sin plantillas, sin humo, con la cara de por medio.",
      },
      { property: "og:image", content: `${origin}/og-home.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Jack Lujan, Fundador de IDENZA · Diseño Web Perú" },
      {
        name: "twitter:description",
        content:
          "Conoce a Jack Lujan, fundador de IDENZA. Diseño y desarrollo web con datos para negocios en Perú. Sin plantillas, sin humo, con la cara de por medio.",
      },
      { name: "twitter:image", content: `${origin}/og-home.jpg` },
    ],
    scripts: [jsonLd("founder")],
  }),
  component: FounderPage,
});

function TiktokIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function FounderPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Nav legacyPaper projectsHref="/#proyectos" />

      <main className="pt-32 pb-24">
        <section className="mx-auto max-w-5xl px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-center">
            {/* Column 1: Text */}
            <div className="md:col-span-7">
              <Reveal>
                <p className="eyebrow mb-6">El fundador</p>
                <h1 className="text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight mb-8">
                  Jack Lujan, fundador de IDENZA.
                </h1>

                <div className="space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed">
                  <p>
                    De Ayacucho, apasionado por la tecnología. Dirijo IDENZA bajo una idea simple.
                    La mayoría de negocios no necesita una página más bonita, necesita una que
                    venda.
                  </p>
                  <p>
                    Hay tres fallas que se repiten siempre. Se construye sin saber si alguien está
                    buscando. Se diseña para lucir bien y no para cerrar. Y nadie mide si funcionó.
                  </p>
                  <p>
                    IDENZA resuelve las tres. Verifico si te conviene antes de cobrarte, construyo
                    con estrategia de venta adentro, y medimos el resultado. Si tu negocio todavía
                    no necesita una web, te lo digo.
                  </p>
                  <p>
                    Código propio, sin plantillas. No una agencia impersonal, sino una consultora
                    donde el fundador te atiende de frente.
                  </p>
                </div>

                {/* Sígueme Social Section */}
                <div className="mt-12 pt-8 border-t border-border/40 space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    Sígueme
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Comparto lo que aprendo construyendo negocios digitales.
                  </p>
                  <div className="flex gap-3">
                    <a
                      href={publicLink("https://www.facebook.com/jack.quispe.313")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl border border-border/60 hover:border-amber hover:text-amber text-foreground transition-all duration-300 bg-card flex items-center justify-center"
                      title="Facebook"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a
                      href={publicLink("https://www.instagram.com/jacklujanm/")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl border border-border/60 hover:border-amber hover:text-amber text-foreground transition-all duration-300 bg-card flex items-center justify-center"
                      title="Instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a
                      href={publicLink("https://www.tiktok.com/@jackfql")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl border border-border/60 hover:border-amber hover:text-amber text-foreground transition-all duration-300 bg-card flex items-center justify-center"
                      title="TikTok"
                    >
                      <TiktokIcon className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <div className="mt-10">
                  <Link to="/diagnostico" className="btn-amber">
                    Solicitar diagnóstico
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Column 2: Photo */}
            <div className="md:col-span-5 flex justify-center">
              <Reveal delay={0.1} className="relative w-full max-w-[320px] aspect-square block">
                <div className="relative w-full h-full group">
                  {/* Decorative background frame offset (Clay Style) */}
                  <div className="absolute inset-0 bg-[#E2A63D]/10 rounded-[2rem] translate-x-3 translate-y-3 border border-[#E2A63D]/25 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />

                  {/* Main image container */}
                  <div className="relative w-full h-full rounded-[2rem] overflow-hidden border-2 border-foreground/10 bg-card shadow-2xl transition-transform duration-500 hover:-translate-x-1 hover:-translate-y-1">
                    <img
                      src={jackPhoto}
                      alt="Jack Lujan — Fundador de IDENZA"
                      width={600}
                      height={600}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Subtle inner shadow / overlay */}
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[2rem] pointer-events-none" />

                    {/* Floating Badge (Founder) */}
                    <div className="absolute bottom-4 left-4 bg-[#0E1420] text-[#F4F2ED] text-[10px] eyebrow px-3 py-1.5 rounded-full border border-white/10 shadow-lg select-none">
                      Founder
                    </div>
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
