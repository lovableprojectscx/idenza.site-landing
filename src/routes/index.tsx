import mobileShop from "@/assets/portfolio/mobile-shop.webp";
import { Portfolio } from "@/components/Portfolio";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { AnnualPlans } from "@/components/AnnualPlans";
import { pageHead, origin, jsonLd } from "@/lib/seo";
import collection from "@/assets/portfolio/vitrina-1200.webp";
import smallCollection from "@/assets/portfolio/vitrina-640.webp";
import phone from "@/assets/portfolio/miraflores.webp";
import { LeadCapturePopup } from "@/components/LeadCapturePopup";
import { Nav } from "@/components/Nav";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Reveal } from "@/components/Reveal";

import { Footer } from "@/components/Footer";

import jackPhoto from "@/assets/jack.webp";

export const Route = createFileRoute("/")({
  head: pageHead({
    links: [{ rel: "canonical", href: `${origin}/` }],
    meta: [
      { title: "Diseño Web en Perú · Páginas y Catálogos WhatsApp | IDENZA" },
      {
        name: "description",
        content:
          "Sistemas web, diseño de marca y presencia digital para empresas en Perú. Webs, catálogos y tiendas a medida con cotización anual personalizada.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "IDENZA" },
      { property: "og:locale", content: "es_PE" },
      { property: "og:url", content: `${origin}/` },
      {
        property: "og:title",
        content: "Diseño Web en Perú · Páginas y Catálogos WhatsApp | IDENZA",
      },
      {
        property: "og:description",
        content:
          "Sistemas web, diseño de marca y presencia digital para empresas en Perú. Webs, catálogos y tiendas a medida con cotización anual personalizada.",
      },
      { property: "og:image", content: `${origin}/og-home.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Diseño Web en Perú · Páginas y Catálogos WhatsApp | IDENZA",
      },
      {
        name: "twitter:description",
        content:
          "Sistemas web, diseño de marca y presencia digital para empresas en Perú. Webs, catálogos y tiendas a medida con cotización anual personalizada.",
      },
      { name: "twitter:image", content: `${origin}/og-home.jpg` },
    ],
    scripts: [jsonLd("home")],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="home-page min-h-screen bg-background text-foreground">
      <Nav onPaper />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <AnnualPlans context="home" />
        <Projects />
        <Method />
        <LeadCapturePopup />
        <About />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section id="top" className="bg-bone text-ink">
      <div className="mx-auto grid max-w-7xl items-center gap-4 sm:gap-6 px-5 pt-22 sm:pt-28 pb-6 sm:px-10 lg:grid-cols-[.88fr_1.12fr] lg:gap-10 lg:pt-30 lg:pb-12">
        <div>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[.14em]">
            <span aria-hidden="true" className="h-[3px] w-8 bg-amber" />
            Diseño web en Perú
          </p>
          <h1 className="mt-4 text-[clamp(2.35rem,10.8vw,4.5rem)] font-medium leading-[.99] tracking-[-.055em] lg:text-[clamp(3.75rem,5.65vw,4.9rem)]">
            Diseñamos webs para <span className="whitespace-nowrap">tu negocio</span>
            <span className="text-[#ac6d07]">.</span>
          </h1>
          <p className="mt-4 max-w-lg text-base leading-normal text-[#37404d] sm:text-xl lg:mt-6">
            <span className="sm:hidden">
              Presenta tus servicios, recibe consultas por WhatsApp o vende en línea.
            </span>
            <span className="hidden sm:inline">
              Muestra tus servicios, recibe consultas por WhatsApp con un catálogo o vende en tu
              tienda online.
            </span>
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 min-[360px]:gap-x-5 gap-y-1 lg:mt-8">
            <Link
              to="/diagnostico"
              className="btn-amber min-h-12 rounded-lg px-2! min-[360px]:px-4! max-sm:text-sm!"
            >
              Diagnóstico gratis <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link
              to="/proyectos"
              className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4"
            >
              Ver proyectos
            </Link>
          </div>
          <p className="mt-2 text-sm text-[#465161]">
            <span className="sm:hidden">Completa el formulario y te orientamos.</span>
            <span className="hidden sm:inline">Te orientamos sobre qué web elegir.</span>
          </p>
        </div>
        <Link
          to="/proyectos/$id"
          params={{ id: "miraflores" }}
          className="group block min-w-0 w-full max-w-[680px] justify-self-center rounded-xl focus-visible:outline-offset-4"
          aria-label="Miraflores · Tienda online · Ver caso"
        >
          <figure>
            <div className="relative isolate aspect-[1.68] overflow-hidden rounded-2xl bg-[#172434] sm:aspect-[1.55]">
              <div
                aria-hidden="true"
                className="absolute left-[35%] top-[-36%] -z-10 aspect-square w-[92%] rounded-full bg-[#26384b] ring-1 ring-white/15"
              />
              <div
                aria-hidden="true"
                className="absolute left-[49%] top-[14%] -z-10 aspect-square w-[65%] rounded-full border border-amber/50"
              />
              <div className="shop-window absolute left-[5%] top-[14%] w-[79%] overflow-hidden rounded-lg border border-white/50 bg-white shadow-2xl sm:top-[16%]">
                <div
                  aria-hidden="true"
                  className="flex aspect-[15] items-center gap-[1%] bg-[#ebe9e6] px-[3%]"
                >
                  {[1, 2, 3].map((i) => (
                    <span key={i} className="aspect-square w-[1.6%] rounded-full bg-[#85888a]" />
                  ))}
                </div>
                <picture>
                  <source media="(width < 40rem)" srcSet={mobileShop} width="650" height="729" />
                  <img
                    src={collection}
                    srcSet={smallCollection + " 640w, " + collection + " 1200w"}
                    sizes="(min-width:1280px) 512px,(min-width:1024px) calc(44.24vw - 53px), (min-width:760px) 538px, (min-width:640px) calc(79vw - 63px), calc(79vw - 32px)"
                    width={1200}
                    height={529}
                    fetchPriority="high"
                    alt="Colección de arreglos florales en la web de Miraflores"
                  />
                </picture>
              </div>
              <div className="shop-phone absolute bottom-[5%] right-[5%] aspect-[194/398] w-[22%] overflow-hidden rounded-[17%/8%] shadow-2xl">
                <img
                  loading="lazy"
                  src={phone}
                  width={376}
                  height={446}
                  className="absolute top-[-6.6%] left-[-54.5%] w-[193.8%] max-w-none"
                  alt="Presentación móvil de la tienda"
                />
              </div>
            </div>
            <figcaption className="flex min-h-11 items-center justify-between gap-2 text-sm sm:text-base">
              <span>
                <strong className="font-semibold">Miraflores</strong> · Tienda online
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium group-hover:underline sm:text-sm">
                Ver caso <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </figcaption>
          </figure>
        </Link>
      </div>
    </section>
  );
}

/* ---------- METHOD ---------- */
function Method() {
  const steps = [
    {
      n: "01",
      t: "Investigación",
      d: "Verificamos con datos reales que tus clientes ya te están buscando, y qué buscan.",
    },
    {
      n: "02",
      t: "Sistema",
      d: "Diseñamos el recorrido desde tu oferta hasta la consulta o la compra.",
    },
    {
      n: "03",
      t: "Evidencia",
      d: "Definimos qué medir según el proyecto, como visitas y clics a WhatsApp.",
    },
  ];
  return (
    <section id="metodo" className="border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-12 md:py-16">
        <Reveal className="mb-8">
          <p className="eyebrow mb-4">Método</p>
          <h2 className="text-4xl md:text-6xl font-display font-medium text-foreground tracking-tight max-w-4xl">
            Cómo diseñamos tu web
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Antes de diseñar, revisamos qué buscan tus clientes y cómo les respondes.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="method-item p-8 bg-card border border-border/40 hover:border-amber/30 transition-all duration-300 shadow-xl rounded-2xl h-full flex flex-col justify-between">
                <div>
                  <div className="eyebrow mb-8 text-foreground/50">
                    {s.n} · {s.t}
                  </div>
                  <p className="text-muted-foreground/90 leading-relaxed text-sm">{s.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROJECTS ---------- */
function Projects() {
  return (
    <section id="proyectos" className="border-y border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-10 md:py-14">
        <p className="eyebrow mb-4">Proyectos</p>
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight max-w-3xl mb-10">
          <span className="sm:hidden">Trabajos de Idenza</span>
          <span className="hidden sm:inline">Sistemas web, identidad y presencia digital.</span>
        </h2>
        <Portfolio />
        <div className="mt-8 text-center">
          <Reveal delay={0.2}>
            <Link
              to="/proyectos"
              className="btn-outline px-8 py-3.5 inline-flex items-center justify-center rounded-xl text-sm"
            >
              Ver todos los proyectos
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section id="nosotros" className="border-t border-border/40">
      <div className="mx-auto max-w-5xl px-6 md:px-10 py-12 md:py-16">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-center">
          {/* Column 1: Text */}
          <div className="md:col-span-7">
            <Reveal>
              <p className="eyebrow mb-6">El fundador</p>
              <h2 className="text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight max-w-xl mb-8">
                Jack Lujan, fundador de IDENZA.
              </h2>
              <div className="bio-copy space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed">
                <p>
                  Desde Ayacucho, reviso contigo qué buscan tus clientes y cómo atiendes sus
                  consultas. Así podemos decidir qué debe hacer tu web.
                </p>
                <p>Si tu negocio todavía no necesita una web, te lo digo.</p>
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
                  <div className="founder-badge absolute bottom-4 left-4 bg-[#0E1420] text-[#F4F2ED] text-[10px] eyebrow px-3 py-1.5 rounded-full border border-white/10 shadow-lg select-none">
                    Founder
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCta() {
  return (
    <section id="contacto" className="border-t border-border/40">
      <div className="mx-auto max-w-5xl px-6 md:px-10 py-12 md:py-16">
        <Reveal>
          <p className="eyebrow mb-6">Diagnóstico gratuito</p>
          <h2 className="text-4xl md:text-7xl font-display font-medium text-foreground tracking-tight leading-[0.98] mb-6">
            ¿Qué web te conviene?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mb-12">
            Solicita tu diagnóstico gratis para revisar la demanda y cómo llegan las consultas a tu
            negocio.
          </p>
          <div>
            <Link to="/diagnostico" className="btn-amber">
              Solicitar diagnóstico gratis
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
