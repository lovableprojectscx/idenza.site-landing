import { Portfolio } from "@/components/Portfolio";
import { useState } from "react";
import { AnnualPlans } from "@/components/AnnualPlans";
import { pageHead, origin, jsonLd } from "@/lib/seo";
import { HeroVideo } from "@/components/HeroVideo";
import heroPoster from "@/assets/consultas.svg";
import { LeadCapturePopup } from "@/components/LeadCapturePopup";
import { Nav } from "@/components/Nav";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Reveal } from "@/components/Reveal";

import { Footer } from "@/components/Footer";
import { Ban, TrendingDown, Search } from "lucide-react";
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
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <LeadCapturePopup />
        <WhyWebsDie />
        <Method />
        <Projects />
        <Tracker />
        <StatsStrip />
        <AnnualPlans context="home" />
        <About />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- WHY WEBS DIE ---------- */
function WhyWebsDie() {
  const points = [
    { label: "Sin gestión", icon: Ban },
    { label: "Sin tráfico", icon: TrendingDown },
    { label: "Sin demanda verificada", icon: Search },
  ];

  return (
    <section className="border-t border-border/40 bg-background">
      <div className="mx-auto max-w-5xl px-6 md:px-10 py-24 md:py-32 text-center">
        <Reveal>
          <p className="eyebrow mb-4">El problema</p>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-foreground tracking-tight mb-16">
            Por qué las webs mueren.
          </h2>
        </Reveal>

        <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto items-start">
          {points.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.label} delay={i * 0.1}>
                <div className="flex flex-col items-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-foreground/5 flex items-center justify-center text-foreground/75 border border-foreground/10">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xs sm:text-sm md:text-base font-display font-semibold tracking-tight text-foreground/90 leading-tight">
                    {p.label}
                  </h3>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-20">
            <span className="text-2xl md:text-4xl font-display font-medium text-foreground tracking-tight leading-tight italic block max-w-2xl mx-auto">
              "Una web sola es un barco de lujo sin mar."
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StatsStrip() {
  const stats = [
    { title: "Demanda", phrase: "Qué buscan tus clientes" },
    { title: "Visitas", phrase: "Cuántas veces visitan tu web" },
    { title: "Clics", phrase: "Cuántas veces abren WhatsApp" },
    { title: "Tasa de clics", phrase: "Clics por cada cien visitas" },
  ];

  return (
    <section className="border-t border-border/40 bg-[color:var(--secondary)]/35">
      <div className="mx-auto max-w-5xl px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6 text-center">
          {stats.map((s, i) => (
            <Reveal key={s.phrase} delay={i * 0.05}>
              <div className="flex flex-col items-center space-y-3">
                <div className="font-display text-2xl font-semibold">{s.title}</div>
                <div className="text-[10px] md:text-xs font-sans font-medium uppercase tracking-wider text-muted-foreground leading-snug max-w-[150px]">
                  {s.phrase}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[min(92svh,790px)] w-full overflow-hidden bg-[#0E1420]"
    >
      <HeroVideo src="/landing.mp4" poster={heroPoster} />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/65 to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0E1420] via-transparent to-transparent" />

      <div className="relative z-10 w-full pt-28 mx-auto max-w-7xl px-6 md:px-10 grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-center pb-20 lg:pb-24">
        <div className="min-w-0">
          <p className="eyebrow mb-4 text-bone!">Diseño web a medida · Perú</p>
          <h1 className="font-display font-medium text-[clamp(2.1rem,10vw,2.75rem)] leading-[1.05] sm:text-6xl lg:text-[clamp(3rem,5.3vw,5rem)] text-white tracking-tight">
            Demanda real
            <br />
            antes que diseño.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl">
            Diseñamos webs y sistemas a medida para negocios peruanos que ya reciben consultas,
            cotizaciones y pedidos por WhatsApp.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Link to="/diagnostico" className="btn-amber">
              Formulario de diagnóstico
            </Link>
            <Link
              to="/proyectos"
              className="btn-ghost px-3! text-sm! !border-white/30 !text-white hover:!border-white hover:!bg-white/10"
            >
              Ver proyectos
            </Link>
            <a
              href="#planes"
              className="btn-ghost px-3! text-sm! !border-white/30 !text-white hover:!border-white hover:!bg-white/10"
            >
              Ver planes
            </a>
          </div>
        </div>
        <ServiceExample />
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
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32">
        <Reveal className="mb-16">
          <p className="eyebrow mb-4">Método</p>
          <h2 className="text-4xl md:text-6xl font-display font-medium text-foreground tracking-tight max-w-4xl">
            Investigación, sistema, evidencia.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Diseñamos y desarrollamos tu página web, tienda virtual y tu catálogo online sobre
            demanda comprobada.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="p-8 bg-card border border-border/40 hover:border-amber/30 transition-all duration-300 shadow-xl rounded-2xl h-full flex flex-col justify-between">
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
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-20 md:py-28">
        <p className="eyebrow mb-4">Proyectos</p>
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight max-w-3xl mb-10">
          Sistemas web, identidad y presencia digital.
        </h2>
        <Portfolio />
        <div className="mt-16 text-center">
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

/* ---------- TRACKER ---------- */
function Tracker() {
  return (
    <section className="border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-16 items-center">
        <Reveal>
          <p className="eyebrow mb-4">Tracker</p>
          <h2 className="text-4xl md:text-6xl font-display font-medium text-foreground tracking-tight">
            El dato, no la promesa.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Un clic a WhatsApp indica interés. La venta se confirma por separado.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <TrackerMock />
        </Reveal>
      </div>
    </section>
  );
}

function TrackerMock() {
  return (
    <div className="rounded-2xl bg-card border border-border/40 p-6 shadow-2xl relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-amber/5 blur-[80px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-[10px] eyebrow text-muted-foreground tracking-wider">
            Métricas del negocio
          </div>
          <div className="text-xl font-display font-semibold text-foreground mt-0.5">
            IDENZA Tracker
          </div>
        </div>
        <span className="text-xs font-semibold text-foreground text-right max-w-36">
          Vista de ejemplo · datos ilustrativos
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
        {[
          { k: "Visitas", v: "1,284", trend: "+12.4%" },
          { k: "Clics a WhatsApp", v: "97", trend: "+8.3%" },
          { k: "Tasa de clics", v: "7.6%", trend: "+1.2%" },
        ].map((s) => (
          <div
            key={s.k}
            className="p-2.5 sm:p-3 rounded-xl bg-background border border-border/40 hover:border-amber/30 transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] sm:text-[10px] font-sans font-medium uppercase tracking-wider text-muted-foreground/80 leading-none">
                {s.k}
              </span>
            </div>
            <div className="mt-2.5">
              <div className="text-xl font-sans font-medium tabular-nums text-foreground tracking-tight leading-none">
                {s.v}
              </div>
              <div className="text-[9px] font-sans font-medium tabular-nums text-emerald-600 mt-1 select-none flex items-center gap-0.5">
                <span>▲</span>
                <span>{s.trend}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="space-y-2.5">
        <div className="flex justify-between items-center text-[10px] eyebrow text-muted-foreground">
          <span>Pedidos esta semana</span>
          <span>Lun - Dom</span>
        </div>
        <div className="flex items-end gap-1.5 h-28 pt-2 px-1">
          {[30, 55, 40, 70, 45, 90, 65, 80, 50, 95, 75, 100].map((h, i) => (
            <div
              key={i}
              className="flex-1 flex flex-col items-center group relative h-full justify-end"
            >
              {/* Tooltip */}
              <div className="absolute bottom-[calc(100%+4px)] bg-amber text-ink text-[9px] font-bold py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none select-none shadow-md z-10 font-display">
                {Math.round(h * 1.5)}
              </div>
              {/* Bar */}
              <div
                className="w-full rounded-t-md bg-gradient-to-t from-amber-deep to-amber group-hover:from-amber group-hover:to-ink/30 transition-all duration-300 shadow-[0_0_12px_rgba(226,166,61,0.05)] group-hover:shadow-[0_0_16px_rgba(226,166,61,0.25)]"
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section id="nosotros" className="border-t border-border/40">
      <div className="mx-auto max-w-5xl px-6 md:px-10 py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-center">
          {/* Column 1: Text */}
          <div className="md:col-span-7">
            <Reveal>
              <p className="eyebrow mb-6">El fundador</p>
              <h2 className="text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight max-w-xl mb-8">
                Jack Lujan, fundador de IDENZA.
              </h2>
              <div className="space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed">
                <p>
                  De Ayacucho, apasionado por la tecnología. Dirijo IDENZA bajo una idea simple. La
                  mayoría de negocios no necesita una página más bonita, necesita una que venda.
                </p>
                <p>
                  Hay tres fallas que se repiten siempre. Se construye sin saber si alguien está
                  buscando. Se diseña para lucir bien y no para cerrar. Y nadie mide si funcionó.
                </p>
                <p>
                  Reviso la demanda y cómo atiendes a tus clientes para proponer un recorrido a
                  medida. Si tu negocio todavía no necesita una web, te lo digo.
                </p>
                <p>
                  Código propio, sin plantillas. No una agencia impersonal, sino una consultora
                  donde el fundador te atiende de frente.
                </p>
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
      </div>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCta() {
  return (
    <section id="contacto" className="border-t border-border/40">
      <div className="mx-auto max-w-5xl px-6 md:px-10 py-28 md:py-36">
        <Reveal>
          <p className="eyebrow mb-6">Diagnóstico gratuito</p>
          <h2 className="text-4xl md:text-7xl font-display font-medium text-foreground tracking-tight leading-[0.98] mb-6">
            Antes de construir, verificamos.
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mb-12">
            Solicita tu diagnóstico gratis para revisar la demanda y cómo llegan las consultas a tu
            negocio.
          </p>
          <div>
            <Link to="/diagnostico" className="btn-amber">
              Formulario de diagnóstico
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceExample() {
  const [catalog, setCatalog] = useState(false);
  return (
    <aside
      className="example-board min-w-0 bg-ink text-bone border border-white/25 rounded-3xl p-4 sm:p-7 shadow-2xl"
      aria-label="Ejemplo ilustrativo de atención"
    >
      <div className="flex justify-between items-center mb-5">
        <span className="text-sm font-medium text-amber">Ejemplo ilustrativo</span>
        <span aria-hidden className="text-xl tracking-[.15em]">
          ···
        </span>
      </div>
      <div className="flex gap-1 p-1 rounded-xl bg-white/10 mb-6">
        {["Servicios", "Catálogo"].map((s, i) => (
          <button
            key={s}
            type="button"
            onClick={() => setCatalog(!!i)}
            aria-pressed={catalog === !!i}
            className="flex-1 rounded-lg py-3 text-sm font-medium aria-pressed:bg-amber aria-pressed:text-ink focus-visible:outline-2 focus-visible:outline-white"
          >
            {s}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p className="text-2xl sm:text-3xl font-display mb-4">
          {catalog ? "Consulta de producto" : "Solicitud de cotización"}
        </p>
        <dl className="text-sm divide-y divide-white/25">
          {(catalog
            ? [
                ["Producto", "Caja de regalo"],
                ["Tamaño", "Mediano"],
                ["Adicional", "Globo"],
              ]
            : [
                ["Servicio", "Mantenimiento"],
                ["Equipo", "Compresor"],
                ["Atención", "En planta"],
              ]
          ).map(([label, val]) => (
            <div key={label} className="flex justify-between gap-3 py-3">
              <dt className="text-bone/75">{label}</dt>
              <dd className="font-medium">{val}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 bg-bone text-ink rounded-xl p-4">
          <p className="text-sm font-semibold mb-1">Consulta por WhatsApp</p>
          <p>
            {catalog
              ? "¿Tienen una caja mediana con globo para mañana?"
              : "¿Pueden cotizar el mantenimiento de un compresor en planta?"}
          </p>
        </div>
      </div>
    </aside>
  );
}
