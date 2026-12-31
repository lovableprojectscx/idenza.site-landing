import { publicLink } from "@/lib/publicLink";
import { origin, missingPage, isProject, type ProjectId } from "@/lib/seo";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";

import { projects } from "@/lib/projects";
import { ProjectArt } from "@/components/Portfolio";
import versions from "@/assets/portfolio/rtj-config-822.webp";
import versionsSmall from "@/assets/portfolio/rtj-config-480.webp";
import palette from "@/assets/portfolio/rtj-palette-960.webp";
import paletteSmall from "@/assets/portfolio/rtj-palette-480.webp";
import arrangementsMedium from "@/assets/portfolio/arreglos-768.webp";
import arrangements from "@/assets/portfolio/arreglos-960.webp";
import arrangementsSmall from "@/assets/portfolio/arreglos-480.webp";
import health from "@/assets/planes/p8-fabio.webp";
import schools from "@/assets/portfolio/escuelas-960.webp";
import schoolsSmall from "@/assets/portfolio/escuelas-480.webp";
import products from "@/assets/portfolio/linea-960.webp";
import productsSmall from "@/assets/portfolio/linea-480.webp";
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
    focus:
      "Quien elige flores desde el celular necesita comparar los colores, el tipo de arreglo y los detalles que acompañan cada opción.",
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
      "El perfil presenta a Fabio. En la sección de seguros, las tarjetas distinguen cada servicio por su nombre, un icono y un color.",
  },
};

type Piece = {
  src: string;
  small?: string;
  medium?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};
const details: Record<ProjectId, { cta: string; pieces: Piece[] }> = {
  "rtj-maquinarias": {
    cta: "Hablemos de la identidad de tu marca y de cómo presentarla en redes.",
    pieces: [
      {
        src: versions,
        small: versionsSmall,
        width: 822,
        height: 433,
        alt: "Versión vertical de RTJ y símbolo de tractor con engranaje",
        caption: "Manual de marca · versiones de la identidad",
      },
      {
        src: palette,
        small: paletteSmall,
        width: 960,
        height: 481,
        alt: "Verde RTJ, grafito, naranja taller y arena",
        caption: "Manual de marca · paleta cromática",
      },
    ],
  },
  "max-global": {
    cta: "Cuéntanos cómo gestionas tu operación y tu catálogo.",
    pieces: [
      {
        src: products,
        small: productsSmall,
        width: 960,
        height: 514,
        alt: "Composición de envases sobre un fondo gráfico verde y crema",
        caption: "Detalle de una pieza gráfica entregada · Max Global",
      },
    ],
  },
  miraflores: {
    cta: "Hablemos de cómo presentar tus productos y recibir pedidos desde el celular.",
    pieces: [
      {
        medium: arrangementsMedium,
        src: arrangements,
        small: arrangementsSmall,
        width: 960,
        height: 540,
        alt: "Arreglos con peluches de jirafa y cerdito",
        caption: "Catálogo · Detalle de arreglos",
      },
    ],
  },
  gerenciaglobal: {
    cta: "Cuéntanos qué contenidos necesitas y en qué te gustaría recibir asesoría para tus redes.",
    pieces: [
      {
        src: schools,
        small: schoolsSmall,
        width: 960,
        height: 217,
        alt: "Encabezado Nuestras Escuelas del sitio de Gerencia y Desarrollo Global",
        caption: "Contexto · Sección de escuelas del sitio público",
      },
    ],
  },
  vadillo: {
    cta: "Hablemos de cómo presentar tu perfil y tus servicios profesionales.",
    pieces: [
      {
        src: health,
        width: 960,
        height: 480,
        alt: "Tarjeta de Seguro de Salud con descripción del servicio y acceso a asesoría",
        caption: "Portafolio · Presentación del seguro de salud",
      },
    ],
  },
};

// Native lazy loading can fetch an entire gallery on the first mobile viewport.
// Reserve its geometry and start loading shortly before it enters view.
function DetailImage({ piece, pair }: { piece: Piece; pair: boolean }) {
  const slot = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!window.IntersectionObserver) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "180px" },
    );
    if (slot.current) observer.observe(slot.current);
    return () => observer.disconnect();
  }, []);
  const image = (
    <img
      src={piece.src}
      alt={piece.alt}
      width={piece.width}
      height={piece.height}
      srcSet={
        piece.small
          ? [
              piece.small + " 480w",
              piece.medium && piece.medium + " 768w",
              piece.src + " " + piece.width + "w",
            ]
              .filter(Boolean)
              .join(", ")
          : undefined
      }
      sizes={
        piece.small
          ? pair
            ? "(max-width:389px) calc(100vw - 40px), (max-width:1279px) calc(50vw - 28px), 586px"
            : "(max-width:712px) calc(100vw - 40px), 672px"
          : undefined
      }
      loading="lazy"
      decoding="async"
      className="rounded-xl border border-ink/10 object-contain w-full h-full"
    />
  );
  return (
    <div
      ref={slot}
      className="rounded-xl bg-secondary"
      style={{ aspectRatio: piece.width + "/" + piece.height }}
    >
      {visible ? image : <noscript>{image}</noscript>}
    </div>
  );
}

function CaseStudyPage() {
  const id = Route.useLoaderData();
  const caseItem = projects[id];
  const note = notes[id];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-amber selection:text-ink">
      <Nav />

      <main
        id="contenido"
        tabIndex={-1}
        className="mx-auto max-w-7xl px-5 md:px-10 pt-20 md:pt-24 pb-14"
      >
        <Link
          to="/proyectos"
          className="inline-flex items-center min-h-11 text-sm text-[#505763] underline underline-offset-4 mb-4"
        >
          ← Todos los proyectos
        </Link>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-12 items-center">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#80500b]">
              {caseItem.category}
            </p>
            <h1
              className={
                (id === "gerenciaglobal" ? "max-sm:max-w-[9em] max-sm:text-balance " : "") +
                "font-display text-4xl sm:text-5xl xl:text-6xl tracking-tight my-3 [overflow-wrap:anywhere]"
              }
            >
              {caseItem.name}
            </h1>
            <p className="font-display text-lg font-semibold">{caseItem.headline}</p>
            <p className="mt-2 text-ink/80 max-w-xl leading-relaxed">{caseItem.summary}</p>
            {id !== "max-global" && (
              <a
                href={
                  id === "rtj-maquinarias"
                    ? "/identidad-visual"
                    : id === "gerenciaglobal"
                      ? "/diseno-grafico"
                      : id === "miraflores"
                        ? "/tiendas-online"
                        : "/web-de-servicios"
                }
                className="inline-flex min-h-11 items-center underline underline-offset-4 mt-2"
              >
                {id === "rtj-maquinarias"
                  ? "Conoce identidad visual"
                  : id === "gerenciaglobal"
                    ? "Conoce diseño gráfico"
                    : id === "miraflores"
                      ? "Conoce tiendas online"
                      : "Conoce web de servicios"}
              </a>
            )}
            {caseItem.url && (
              <a
                href={publicLink(caseItem.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex flex-col justify-center min-h-11 max-w-full focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <span className="flex gap-2 items-center underline underline-offset-4 font-medium">
                  Visitar sitio de{" "}
                  {id === "gerenciaglobal"
                    ? "Grupo Gerencia"
                    : id === "miraflores"
                      ? "Miraflores"
                      : caseItem.name}
                  <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                </span>
                <span className="text-sm mt-1 text-[#505763] break-all">
                  {new URL(caseItem.url).hostname}
                </span>
              </a>
            )}
          </div>
          <ProjectArt id={id} detail priority />
        </div>
        <div className="mt-7 md:mt-12 grid md:grid-cols-3 gap-5 md:gap-9 border-t border-ink/20 pt-6">
          {[
            ["Reto", note.focus],
            ["Alcance", note.work],
            ["Entregables", note.scope],
          ].map(([label, text], i) => (
            <section key={label}>
              <h2 className="font-display text-xl font-semibold mb-1.5">
                <span className="mr-3 text-sm text-[#80500b]" aria-hidden="true">
                  0{i + 1}
                </span>
                {label}
              </h2>
              <p className="text-ink/80 leading-relaxed">{text}</p>
            </section>
          ))}
        </div>
        <section className="mt-7 md:mt-12 border-t border-ink/20 pt-5">
          <h2 className="font-display text-2xl mb-4">En detalle</h2>
          <div
            className={
              details[id].pieces.length === 1
                ? "max-w-2xl"
                : "grid min-[390px]:grid-cols-2 gap-4 md:gap-7"
            }
          >
            {details[id].pieces.map((piece) => (
              <figure key={piece.src} className="min-w-0">
                <DetailImage piece={piece} pair={details[id].pieces.length > 1} />
                <figcaption className="text-xs mt-2 text-[#505763]">{piece.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="mt-8 md:mt-12 rounded-2xl bg-ink text-bone px-5 py-6 md:p-9 flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-lg">
            <h2 className="font-display text-2xl mb-2">¿Quieres algo así?</h2>
            <p>{details[id].cta}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={publicLink(WHATSAPP)} className="btn-amber min-h-11">
              Quiero algo así
            </a>
            <Link
              to="/proyectos"
              className="inline-flex items-center min-h-11 underline underline-offset-4"
            >
              Ver más proyectos
            </Link>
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
      <div className="mx-auto max-w-7xl px-6 md:px-10 h-full flex items-center justify-between">
        <Link to="/" aria-label="IDENZA — Inicio">
          <Logo light={false} />
        </Link>
        <nav className="hidden md:flex items-center gap-9 text-sm">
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
              href={publicLink(l.href)}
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
