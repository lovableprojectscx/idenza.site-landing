import { publicLink } from "@/lib/publicLink";
import { Portfolio } from "@/components/Portfolio";
import { annual } from "@/lib/solutions";
import { AnnualPlans } from "@/components/AnnualPlans";
import { pageHead, origin, jsonLd } from "@/lib/seo";
import { LeadCapturePopup } from "@/components/LeadCapturePopup";
import { MobileMenu } from "@/components/MobileMenu";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Reveal } from "@/components/Reveal";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import {
  MapPin,
  Search,
  MessageSquare,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Zap,
  Globe,
  HelpCircle,
  Code2,
} from "lucide-react";

import heroClientAyacucho from "@/assets/hero-client-ayacucho.webp";

export const Route = createFileRoute("/diseno-web-ayacucho")({
  head: pageHead({
    links: [
      { rel: "canonical", href: `${origin}/diseno-web-ayacucho` },
      { rel: "preload", as: "image", href: heroClientAyacucho, fetchpriority: "high" },
    ],
    meta: [
      { title: "Diseño de Páginas Web en Ayacucho | IDENZA" },
      {
        name: "description",
        content:
          "Diseño de páginas web y catálogos online en Ayacucho. Consultas por WhatsApp, diagnóstico gratis y cotización anual personalizada.",
      },
      {
        name: "keywords",
        content:
          "diseño de páginas web en ayacucho, diseño web ayacucho, desarrollo web ayacucho, desarrollo de páginas web en ayacucho, páginas web ayacucho, páginas web huamanga, catálogo whatsapp ayacucho, tienda online ayacucho, servicios web ayacucho, desarrollador web ayacucho",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "IDENZA" },
      { property: "og:locale", content: "es_PE" },
      { property: "og:url", content: `${origin}/diseno-web-ayacucho` },
      { property: "og:title", content: "Diseño de Páginas Web en Ayacucho | IDENZA" },
      {
        property: "og:description",
        content:
          "Diseño de páginas web y catálogos online en Ayacucho. Consultas por WhatsApp, diagnóstico gratis y cotización anual personalizada.",
      },
      { property: "og:image", content: `${origin}/og-home.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Diseño de Páginas Web en Ayacucho | IDENZA" },
      {
        name: "twitter:description",
        content:
          "Diseño de páginas web y catálogos online en Ayacucho. Consultas por WhatsApp, diagnóstico gratis y cotización anual personalizada.",
      },
      { name: "twitter:image", content: `${origin}/og-home.jpg` },
      { name: "geo.region", content: "PE-AYC" },
      { name: "geo.placename", content: "Ayacucho" },
    ],
    scripts: [jsonLd("local")],
  }),
  component: AyacuchoLandingPage,
});

const WHATSAPP =
  "https://wa.me/51921585977?text=Hola%20IDENZA%2C%20solicito%20diagn%C3%B3stico%20gratis%20para%20mi%20negocio%20en%20Ayacucho";

const GOOGLE_BUSINESS_PROFILE = "https://maps.google.com/?q=IDENZA+Dise%C3%B1o+Web+Ayacucho";

/* ---------- MAIN LANDING PAGE ---------- */
function AyacuchoLandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-amber selection:text-ink">
      <Nav />
      <main id="contenido" tabIndex={-1}>
        <HeroSection />
        <LeadCapturePopup />
        <LocalSection />
        <DevelopmentVsDesignSection />
        <MethodSection />
        <LocalProofSection />
        <AnnualPlans context="local" />
        <FaqSection />
        <CtaSection />
        <LocalSignalsSection />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- NAVBAR ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/#metodo", label: "Método" },
    { href: "/proyectos", label: "Proyectos" },
    { href: "/servicios", label: "Servicios" },
    { href: "/diseno-web-ayacucho", label: "Ayacucho" },
    { href: "/contacto", label: "Contacto" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solid || open
          ? "bg-[#0E1420]/95 backdrop-blur-md border-b border-white/10 h-16 shadow-lg"
          : "bg-transparent h-20"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 h-full flex items-center justify-between gap-4">
        <Link to="/" aria-label="IDENZA — Inicio" className="flex shrink-0 min-h-11 items-center">
          <Logo light />
        </Link>
        <nav
          aria-label="Principal"
          className="hidden xl:flex shrink-0 whitespace-nowrap items-center gap-8 text-sm font-medium"
        >
          {links.map((l) =>
            l.href.startsWith("/#") ? (
              <a
                key={l.href}
                href={publicLink(l.href)}
                className="inline-flex min-h-11 min-w-11 items-center justify-center text-white/80 hover:text-white transition-colors duration-200"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.href}
                to={l.href}
                className="inline-flex min-h-11 min-w-11 items-center justify-center text-white/80 hover:text-white transition-colors duration-200"
              >
                {l.label}
              </Link>
            ),
          )}
        </nav>
        <Link
          to="/diagnostico"
          className="hidden xl:inline-flex shrink-0 whitespace-nowrap min-h-11 items-center text-xs font-display font-medium px-4 py-2 rounded-full border border-white/20 text-white/90 hover:border-amber hover:text-amber transition-all duration-300"
        >
          Formulario de diagnóstico
        </Link>
        <MobileMenu open={open} setOpen={setOpen} links={links} light={true} />
      </div>
    </header>
  );
}

/* ---------- 1 · HERO SECTION (FULL BACKGROUND BANNER) ---------- */
function HeroSection() {
  return (
    <section className="relative pt-32 pb-24 md:pt-44 md:pb-36 bg-[#0E1420] text-white border-b border-white/10 overflow-hidden">
      {/* Full Background Image (Vivid & Clear Visibility) */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        <img
          src={heroClientAyacucho}
          alt="Diseño de Páginas Web en Ayacucho — IDENZA"
          width={1400}
          height={781}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-[center_30%] sm:object-[right_center] opacity-75 md:opacity-65 scale-100"
        />
        {/* Soft Contrast Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1420]/95 via-[#0E1420]/75 to-[#0E1420]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1420] via-transparent to-[#0E1420]/60" />
      </div>

      <div className="mx-auto max-w-5xl px-6 md:px-10 relative z-10 text-center md:text-left">
        <div className="max-w-3xl space-y-6">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
              <MapPin className="w-3.5 h-3.5 text-amber shrink-0" />
              <span className="text-xs font-sans tracking-wide text-white/90 font-medium">
                Consultoría de crecimiento digital · Ayacucho & Huamanga
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold text-white tracking-tight leading-[1.04]">
              Diseño de Páginas Web en Ayacucho
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-base sm:text-xl text-white/90 max-w-2xl font-sans leading-relaxed">
              Construimos tu{" "}
              <strong className="text-white font-semibold">
                página web o catálogo online en Ayacucho
              </strong>{" "}
              con pedidos directos a tu WhatsApp. Configuramos el SEO local para tus productos y
              servicios.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-4 pt-2">
              <a
                href={publicLink(WHATSAPP)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-amber px-8 py-4 rounded-xl text-base font-medium shadow-xl hover:shadow-amber/20 transition-all duration-300 text-center"
              >
                Diagnóstico por WhatsApp
              </a>
              <Link
                to="/proyectos"
                className="btn-ghost text-white border-white/30 hover:border-white/60 hover:bg-white/15 backdrop-blur-md px-8 py-4 rounded-xl text-base text-center font-medium"
              >
                Ver proyectos
              </Link>
            </div>
          </Reveal>

          {/* Sub-signals under Hero CTA */}
          <Reveal delay={0.2}>
            <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-center md:justify-start gap-x-8 gap-y-3 text-xs sm:text-sm text-white/80 font-sans">
              <div className="flex items-center gap-2">
                <span className="text-amber font-bold">✓</span>
                <span>Código propio sin plantillas</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber font-bold">✓</span>
                <span>Pedidos directos a WhatsApp</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber font-bold">✓</span>
                <span>Optimización móvil</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2 · LOCAL SECTION ---------- */
function LocalSection() {
  return (
    <section className="py-20 md:py-28 bg-background border-b border-border/40">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border text-foreground/80 text-xs font-medium mb-6">
            <MapPin className="w-3.5 h-3.5 text-amber-deep" />
            <span>Mercado Local Ayacucho & Huamanga</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight max-w-3xl leading-[1.08] mb-6">
            Tu negocio en Ayacucho ya tiene clientes. El problema es cerrarlos.
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl mb-8">
            Tus clientes pueden llegar desde redes sociales o Google, elegir productos y enviarte su
            pedido por WhatsApp.
          </p>
        </Reveal>

        {/* Highlight Callout Pill */}
        <Reveal delay={0.1}>
          <div className="p-6 md:p-7 rounded-2xl bg-card border border-border shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
            <div className="space-y-1">
              <div className="text-xs eyebrow text-muted-foreground">
                Atención 100% directa en Ayacucho
              </div>
              <div className="text-base md:text-lg font-display font-medium text-foreground">
                Atendemos negocios de Ayacucho y alrededores, y todo el Perú, 100% online.
              </div>
            </div>
            <a
              href={publicLink(WHATSAPP)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-amber shrink-0 text-xs font-medium py-3 px-5 rounded-xl"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </Reveal>

        {/* 3 Local Advantage Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <Reveal delay={0.1}>
            <div className="p-6 rounded-2xl bg-card border border-border/60 space-y-3 hover:border-amber/30 transition-colors duration-300">
              <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-foreground border border-border">
                <Search className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-base font-display font-semibold text-foreground">
                Captura la intención en Google
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                Organizamos tus servicios y zonas de atención para que Google entienda qué ofreces
                en Ayacucho.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="p-6 rounded-2xl bg-card border border-border/60 space-y-3 hover:border-amber/30 transition-colors duration-300">
              <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-foreground border border-border">
                <MessageSquare className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-base font-display font-semibold text-foreground">
                Consultas por WhatsApp
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                El cliente revisa su selección y decide si te envía el detalle por WhatsApp.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="p-6 rounded-2xl bg-card border border-border/60 space-y-3 hover:border-amber/30 transition-colors duration-300">
              <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-foreground border border-border">
                <BarChart3 className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-base font-display font-semibold text-foreground">
                Consulta las visitas y los clics
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                Si se acuerda incluir Tracker, puedes comparar las visitas a tus productos y los
                clics a WhatsApp.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- SEO SECTION: DESARROLLO VS DISEÑO WEB ---------- */
function DevelopmentVsDesignSection() {
  return (
    <section className="py-20 bg-card border-b border-border/40">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border text-foreground/80 text-xs font-medium mb-6">
            <Code2 className="w-3.5 h-3.5" />
            <span>Desarrollo Web en Ayacucho vs Plantillas</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight max-w-3xl leading-[1.08] mb-6">
            Desarrollo de Páginas Web en Ayacucho: ¿Qué podemos adaptar a tu negocio?
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl mb-8">
            Usamos React y Vite para adaptar el catálogo a pantallas móviles y optimizar la carga de
            imágenes.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          <Reveal delay={0.1}>
            <div className="p-6 rounded-2xl bg-background border border-border space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-md bg-foreground/5 text-foreground/70 flex items-center justify-center font-bold text-xs">
                  ✕
                </div>
                <h3 className="text-base font-display font-semibold text-foreground">
                  Webs tradicionales con plantillas
                </h3>
              </div>
              <ul className="space-y-2 text-xs md:text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span>•</span> Los recursos innecesarios pueden retrasar la carga.
                </li>
                <li className="flex gap-2">
                  <span>•</span> La navegación puede dificultar la selección de variantes.
                </li>
                <li className="flex gap-2">
                  <span>•</span> Formularios con campos innecesarios.
                </li>
                <li className="flex gap-2">
                  <span>•</span> Falta de seguimiento de consultas.
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="p-6 rounded-2xl bg-background border border-foreground/20 space-y-3 shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-md bg-amber/20 text-amber-deep flex items-center justify-center font-bold text-xs">
                  ✓
                </div>
                <h3 className="text-base font-display font-semibold text-foreground">
                  Desarrollo Web IDENZA (Ayacucho)
                </h3>
              </div>
              <ul className="space-y-2 text-xs md:text-sm text-foreground/80 font-medium">
                <li className="flex gap-2">✓ Imágenes optimizadas para la carga en celulares.</li>
                <li className="flex gap-2">
                  ✓ Integración directa con WhatsApp para revisar consultas con los detalles del
                  pedido.
                </li>
                <li className="flex gap-2">
                  ✓ Estructurada desde cero para el algoritmo local de Google.
                </li>
                <li className="flex gap-2">✓ Panel de visitas y clics por producto.</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3 · MÉTODO SECTION ---------- */
function MethodSection() {
  const steps = [
    {
      num: "01",
      title: "Verificamos la demanda.",
      desc: "Con datos reales confirmamos que tu cliente ya te busca en Ayacucho y Huamanga, antes de construir nada.",
      highlight: "Investigación de volumen de búsquedas en Google Ayacucho.",
      icon: Search,
    },
    {
      num: "02",
      title: "Construimos tu sistema.",
      desc: "Tu web, tu catálogo y el flujo hasta tu WhatsApp, con código propio, no plantillas de agencia.",
      highlight: "Desarrollo web optimizado para móviles y redes sociales.",
      icon: Zap,
    },
    {
      num: "03",
      title: "Evaluamos qué medir.",
      desc: "Podemos evaluar visitas al catálogo y clics a WhatsApp. Un clic no confirma una venta.",
      highlight: "Ejemplo de indicador: clics por producto.",
      icon: BarChart3,
    },
  ];

  return (
    <section
      id="metodo"
      className="py-20 md:py-28 bg-[#0E1420] text-white border-b border-white/10"
    >
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs font-medium mb-6">
            <span>Tu diferencia</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-white tracking-tight max-w-3xl leading-[1.08] mb-12">
            No hacemos webs bonitas. Hacemos sistemas que venden.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.num} delay={idx * 0.08}>
                <div className="p-7 rounded-2xl bg-[#141C2D] border border-white/10 flex flex-col h-full relative">
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-2xl font-bold text-amber">{s.num}</span>
                    <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/80 border border-white/10">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-display font-semibold text-white mb-2">{s.title}</h3>

                  <p className="text-xs md:text-sm text-white/70 leading-relaxed mb-5 flex-1">
                    {s.desc}
                  </p>

                  <div className="pt-4 border-t border-white/10 text-xs text-white/80 font-sans font-medium flex items-center gap-1.5">
                    <span className="text-amber">✓</span>
                    <span>{s.highlight}</span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4 · PRUEBA LOCAL SECTION ---------- */
function LocalProofSection() {
  return (
    <section className="py-20 md:py-28 bg-background border-b border-border/40">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border text-foreground/80 text-xs font-medium mb-6">
            <span>Casos reales</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight max-w-3xl leading-[1.08] mb-12">
            Identidad y redes para un taller de Ayacucho.
          </h2>
        </Reveal>
        <div className="mb-10">
          <Portfolio only="rtj-maquinarias" />
        </div>
        {/* View All Projects Button */}
        <Reveal delay={0.15}>
          <div className="text-center">
            <Link
              to="/proyectos"
              className="btn-outline px-6 py-3 rounded-xl text-xs font-medium inline-flex items-center gap-2"
            >
              <span>Ver todos los proyectos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FaqSection() {
  const faqs = [
    annual.faq,
    {
      q: "¿Cuál es la diferencia entre desarrollo web propio y plantillas?",
      a: "Con código propio adaptamos la navegación, el catálogo y el flujo de pedidos a tu negocio sin depender de una plantilla prediseñada.",
    },
    {
      q: "¿Qué ocurre cuando alguien consulta desde Ayacucho?",
      a: "El cliente puede editar y enviar el resumen por WhatsApp. Tu equipo revisa disponibilidad y acuerda entrega y pago antes de confirmar el pedido.",
    },
    {
      q: "¿Mi página web en Ayacucho aparecerá en los primeros lugares de Google?",
      a: "Nadie puede garantizar una posición en Google. Trabajamos los títulos, las descripciones y el mapa del sitio para facilitar el rastreo de tus páginas.",
    },
  ];

  return (
    <section className="py-20 bg-background border-b border-border/40">
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border text-foreground/80 text-xs font-medium mb-6">
            <HelpCircle className="w-3.5 h-3.5 text-amber-deep" />
            <span>Preguntas frecuentes</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight leading-[1.08] mb-10">
            Preguntas sobre diseño y desarrollo web en Ayacucho
          </h2>
        </Reveal>

        <div className="divide-y divide-border border-t border-b border-border">
          {faqs.map((faq, idx) => (
            <Reveal key={idx} delay={idx * 0.05}>
              <details className="group py-5 cursor-pointer">
                <summary className="flex items-center justify-between font-display font-semibold text-base md:text-lg text-foreground list-none group-open:text-amber-deep transition-colors">
                  <span>{faq.q}</span>
                  <span className="text-xl font-normal text-foreground/60 group-open:rotate-45 transition-transform duration-200">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-xs md:text-sm text-muted-foreground leading-relaxed pr-6">
                  {faq.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 6 · CTA SECTION ---------- */
function CtaSection() {
  return (
    <section className="py-24 md:py-32 bg-background border-b border-border/40 relative overflow-hidden">
      <div className="mx-auto max-w-4xl px-6 md:px-10 text-center relative z-10">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border text-foreground/80 text-xs font-display font-semibold mb-6">
            <span>Diagnóstico gratis para Ayacucho</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-foreground tracking-tight leading-[1.02] mb-6">
            Antes de construir, verificamos.
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
            Solicita tu diagnóstico gratis para revisar las búsquedas en Ayacucho y cómo recibes las
            consultas.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={publicLink(WHATSAPP)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-amber text-sm font-medium px-7 py-3.5 rounded-xl w-full sm:w-auto"
            >
              Diagnóstico por WhatsApp
            </a>
            <a
              href={publicLink("https://wa.me/51921585977")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-sm font-medium px-7 py-3.5 rounded-xl w-full sm:w-auto inline-flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp +51 921 585 977</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 7 · SEÑALES LOCALES (FOOTER LOCAL & GOOGLE PROFILE) ---------- */
function LocalSignalsSection() {
  return (
    <section className="py-14 bg-[#090D15] text-white border-t border-white/10">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <Reveal>
          <div className="p-7 rounded-2xl bg-[#111723] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-white/70 text-xs font-display font-semibold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5 text-amber" />
                <span>SEO Local Ayacucho & Huamanga</span>
              </div>
              <p className="text-sm md:text-base font-display font-medium text-white max-w-xl">
                IDENZA · Diseño y Desarrollo Web en Ayacucho, Perú. Atención a todo el país, 100%
                online.
              </p>
              <div className="text-xs text-white/50">
                WhatsApp: +51 921 585 977 · Correo: jack@idenza.site
              </div>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-3">
              <a
                href={publicLink(GOOGLE_BUSINESS_PROFILE)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-xs text-white/80 border-white/20 hover:bg-white/5 px-4 py-2.5 rounded-xl inline-flex items-center gap-2"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Perfil de Empresa de Google</span>
                <ExternalLink className="w-3 h-3 text-white/50" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
