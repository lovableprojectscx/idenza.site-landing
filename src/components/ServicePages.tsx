import { ServiceDisclosure } from "./ServiceDisclosure";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Search,
  MessageCircle,
  LayoutTemplate,
  Monitor,
  Sparkles,
  ArrowDown,
} from "lucide-react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { details, type Case } from "@/content/service-pages";
import { diagnosisHref, serviceIds, serviceInfo, type ServiceId } from "@/content/service-info";
import { publicLink } from "@/lib/publicLink";
import webImage from "@/assets/planes/p8-fabio.webp";
import catalogImage from "@/assets/planes/p8-demo.webp";
import storeImage from "@/assets/planes/p8-flores.webp";
import idImage from "@/assets/plan14/idenza-identidad-real-v2.webp";
import idImageSmall from "@/assets/plan14/idenza-identidad-real-v2-480.webp";
import graphicImage from "@/assets/plan14/idenza-grafico-real-v2.webp";
import graphicImageSmall from "@/assets/plan14/idenza-grafico-real-v2-480.webp";
import videoImage from "@/assets/plan14/idenza-video-real-v3.webp";
import videoImageSmall from "@/assets/plan14/idenza-video-real-v3-480.webp";
import videoPoster from "@/assets/plan13/idenza-demo-edicion-poster.webp";
import videoDemo from "@/assets/plan13/idenza-demo-edicion.mp4";
import videoTrack from "@/assets/plan13/idenza-demo-edicion.vtt?url";
import rtjVideo from "@/assets/plan13/rtj-fragmento.mp4";
import rtjPoster from "@/assets/plan13/rtj-fragmento-poster.webp";
import "./service-pages.css";
type LandingId = Exclude<ServiceId, "catalogo">;
const hubTiles = {
  web: {
    title: "Web de servicios",
    description: "Presenta tus servicios y recibe consultas.",
    image: webImage,
    alt: "Detalle del sitio web de servicios de Vadillo",
    width: 960,
    height: 480,
    caption: "Interfaz real · Vadillo",
  },
  catalogo: {
    title: "Catálogo para WhatsApp",
    description: "Prepara pedidos por WhatsApp.",
    image: catalogImage,
    alt: "Demostración de catálogo con opciones de producto y consulta por WhatsApp",
    width: 960,
    height: 540,
    caption: "Demo propia · IDENZA",
  },
  tienda: {
    title: "Tienda online",
    description: "Compras y pedidos desde tu web.",
    image: storeImage,
    alt: "Arreglos florales en la tienda online de Miraflores",
    width: 960,
    height: 551,
    caption: "Tienda real · Miraflores",
  },
  identidad: {
    title: "Logos e identidad visual",
    description: "Logo, colores y estilo.",
    image: idImage,
    small: idImageSmall,
    alt: "Logotipo, isotipo y paleta de RTJ junto a una fotografía real de maquinaria",
    width: 1200,
    height: 750,
    caption: "Identidad y foto real · RTJ",
  },
  grafico: {
    title: "Flyers y banners",
    description: "Diseño gráfico para promociones y redes.",
    image: graphicImage,
    small: graphicImageSmall,
    alt: "Composición de flyers y banners reales de RTJ y Grupo Gerencia",
    width: 1200,
    height: 750,
    caption: "Piezas reales · RTJ y Grupo Gerencia",
  },
  video: {
    title: "Edición de video y reels",
    description: "Editamos tu propio material.",
    image: videoImage,
    small: videoImageSmall,
    alt: "Simulación editorial de edición y video vertical con fotos reales de arreglos de Miraflores",
    width: 1200,
    height: 750,
    caption: "Muestra editorial · Miraflores · Piloto",
  },
} as const;
function CTA({ id, children }: { id?: ServiceId; children: string }) {
  return (
    <a className="s13-cta" href={id ? diagnosisHref(id) : "/diagnostico"}>
      {children}
      <ArrowRight size={19} aria-hidden="true" />
    </a>
  );
}
function Crumb({ id }: { id?: ServiceId }) {
  return (
    <nav aria-label="Ruta de navegación" className="s13-crumb">
      <Link to="/">Inicio</Link>
      <span aria-hidden="true">›</span>
      {id ? (
        <>
          <Link to="/servicios">Servicios</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{serviceInfo[id].name}</span>
        </>
      ) : (
        <span aria-current="page">Servicios</span>
      )}
    </nav>
  );
}
function Tile({ id }: { id: ServiceId }) {
  const info = serviceInfo[id];
  const tile = hubTiles[id];
  return (
    <a
      href={info.path}
      className={"s13-tile s14-tile s14-tile-" + id}
      aria-label={"Ver " + tile.title}
    >
      <h3>
        <span>{tile.title}</span>
        <ArrowUpRight size={20} className="s14-tile-arrow" aria-hidden="true" />
      </h3>
      <figure className="s14-media">
        <img
          src={tile.image}
          srcSet={"small" in tile ? tile.small + " 480w, " + tile.image + " 1200w" : undefined}
          sizes={
            "small" in tile
              ? "(min-width: 75rem) 352px, (min-width: 48rem) 30vw, (min-width: 38rem) 45vw, 55vw"
              : undefined
          }
          alt={tile.alt}
          width={tile.width}
          height={tile.height}
          loading="lazy"
        />
        <figcaption>{tile.caption}</figcaption>
      </figure>
      <p className="s14-tile-body">{tile.description}</p>
    </a>
  );
}
export function ServicesHub() {
  return (
    <div className="s13-page s14-hub">
      <Nav onPaper />
      <main id="contenido" tabIndex={-1}>
        <section className="s13-shell s13-hub-hero">
          <Crumb />
          <div className="s14-hero-grid">
            <div>
              <h1>Servicios de diseño web, marca y contenido</h1>
            </div>
            <div className="s14-start">
              <nav className="s14-family-jumps" aria-label="Explorar servicios">
                <a href="#web">
                  <Monitor size={23} aria-hidden="true" />
                  <span>Páginas web</span>
                  <ArrowDown size={18} aria-hidden="true" />
                </a>
                <a href="#marca-contenido">
                  <Sparkles size={23} aria-hidden="true" />
                  <span>Logos, flyers y videos</span>
                  <ArrowDown size={18} aria-hidden="true" />
                </a>
              </nav>
              <a href="/diagnostico" className="s13-link s14-diagnosis">
                ¿Necesitas orientación? Haz el diagnóstico.{" "}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
        <section
          className="s13-family s13-shell"
          id="web"
          tabIndex={-1}
          aria-labelledby="s14-web-title"
        >
          <div className="s13-section-title">
            <h2 id="s14-web-title">Páginas web</h2>
            <p>Cotización anual personalizada · Primer año y renovación.</p>
          </div>
          <div className="s13-grid">
            {serviceIds.slice(0, 3).map((id) => (
              <Tile key={id} id={id} />
            ))}
          </div>
        </section>
        <section
          className="s13-family s13-shell"
          id="marca-contenido"
          tabIndex={-1}
          aria-labelledby="s14-creative-title"
        >
          <div className="s13-section-title">
            <h2 id="s14-creative-title">Logos, flyers y videos</h2>
            <p>Cotización por proyecto · Según alcance y revisiones.</p>
          </div>
          <div className="s13-grid">
            {serviceIds.slice(3).map((id) => (
              <Tile key={id} id={id} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
function ProjectFigure({ piece, priority = false }: { piece: Case; priority?: boolean }) {
  return (
    <figure className="s13-case">
      <img
        src={piece.src}
        srcSet={piece.small ? piece.small + " 480w, " + piece.src + " 960w" : undefined}
        sizes={piece.small ? "(min-width: 768px) 48vw, 90vw" : undefined}
        alt={piece.alt}
        width={piece.width}
        height={piece.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
      <figcaption>
        <a href={piece.path}>
          {piece.label}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}
function VideoExample() {
  return (
    <figure className="s13-video">
      <video controls playsInline preload="none" poster={videoPoster} width={540} height={960}>
        <source src={videoDemo} type="video/mp4" />
        <track kind="captions" src={videoTrack} srcLang="es" label="Texto en pantalla" />
      </video>
      <figcaption>
        Muestra original de edición · No corresponde a un cliente. Video sin audio.
      </figcaption>
      <ServiceDisclosure label="Transcripción de la demostración">
        <p>
          Una pieza vertical a partir de una imagen. Encuadre: elige el detalle. Ritmo: cambia el
          foco. Texto en pantalla: del local a la web. Edición de video a medida, IDENZA. Pieza
          demostrativa, no corresponde a un cliente.
        </p>
      </ServiceDisclosure>
    </figure>
  );
}
export function ServiceLanding({ id }: { id: LandingId }) {
  const d = details[id],
    info = serviceInfo[id];
  const related = serviceIds.filter((x) => x !== id && serviceInfo[x].annual === info.annual);
  return (
    <div className={"s13-page s13-" + id}>
      <Nav onPaper />
      <main id="contenido" tabIndex={-1}>
        <section className="s13-shell s13-detail-hero">
          <Crumb id={id} />
          <div className="s13-hero-grid">
            <div>
              <p className="s13-kicker">
                {info.name} · {info.annual ? "Cotización anual" : "Por proyecto"}
              </p>
              <h1>{d.title}</h1>
              <p className="s13-lead">{d.intro}</p>
              <CTA id={id}>{d.cta}</CTA>
              <p className="s13-quiet">
                {info.annual
                  ? "Propuesta anual con primer año y renovación."
                  : "Propuesta a medida del proyecto."}
              </p>
            </div>
            {id === "video" ? (
              <VideoExample />
            ) : (
              <div className={"s13-hero-media " + (id === "identidad" ? "s13-brand-sheet" : "")}>
                {(id === "identidad" ? d.cases : d.cases.slice(0, 1)).map((piece, i) => (
                  <ProjectFigure key={piece.label} piece={piece} priority={i === 0} />
                ))}
              </div>
            )}
          </div>
        </section>
        <section className="s13-dark">
          <div className="s13-shell s13-two s132-offer">
            <div>
              <h2>Qué podemos hacer por tu negocio</h2>
              <p>{d.fit}</p>
            </div>
            <div>
              <ul className="s13-checks">
                {d.include.map((t) => (
                  <li key={t}>
                    <Check size={20} aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="s132-boundary">{d.excludes}</p>
              <CTA id={id}>{d.cta}</CTA>
            </div>
          </div>
        </section>
        <section className="s13-shell s132-guide" aria-labelledby="s132-guide-title">
          <div>
            <p className="s13-kicker">Antes de decidir</p>
            <h2 id="s132-guide-title">Conoce los detalles</h2>
          </div>
          <div className="s132-rows">
            <ServiceDisclosure label="Qué necesitamos de ti">
              <p>{d.inputs}</p>
            </ServiceDisclosure>
            <ServiceDisclosure
              label={id === "web" ? "Así te encuentran y consultan" : "Cómo trabajamos"}
            >
              <ol className="s13-steps">
                {d.steps.map(([t, body], i) => {
                  const Icon = [Search, LayoutTemplate, MessageCircle][i];
                  return (
                    <li key={t}>
                      {id === "web" ? <Icon size={24} aria-hidden="true" /> : <span>0{i + 1}</span>}
                      <div>
                        <h3>{t}</h3>
                        <p>{body}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </ServiceDisclosure>
            {id === "grafico" && d.cases.length > 1 && (
              <ServiceDisclosure label="Ver otra pieza real · Grupo Gerencia">
                <div className="s132-extra-piece">
                  {d.cases.slice(1).map((piece) => (
                    <ProjectFigure key={piece.label} piece={piece} />
                  ))}
                </div>
              </ServiceDisclosure>
            )}
            {id === "video" && (
              <ServiceDisclosure
                label="Ver ejemplo de contenido RTJ"
                className="s13-video-reference"
              >
                <div className="s13-video-reference-grid">
                  <div>
                    <h3>Una identidad presentada en movimiento</h3>
                    <p>
                      Fragmento de contenido publicado por Idenza sobre identidad RTJ. Se muestran
                      las versiones del signo, la tipografía y las aplicaciones del manual. No
                      corresponde a una contratación de edición.
                    </p>
                    <a
                      href={publicLink(
                        "https://www.tiktok.com/@idenza.site/video/7722861182482337044",
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="s13-link"
                    >
                      Ver publicación de IDENZA <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                  <figure>
                    <video
                      controls
                      playsInline
                      preload="none"
                      poster={rtjPoster}
                      width={540}
                      height={510}
                    >
                      <source src={rtjVideo} type="video/mp4" />
                    </video>
                    <figcaption>
                      Extracto real del contenido de identidad RTJ · Video sin audio.
                    </figcaption>
                  </figure>
                </div>
              </ServiceDisclosure>
            )}
            {d.faq.map(([q, a]) => (
              <ServiceDisclosure key={q} label={q}>
                <p>{a}</p>
              </ServiceDisclosure>
            ))}
          </div>
        </section>
        <section className="s13-shell s13-bottom">
          <a className="s13-link s132-followup" href={diagnosisHref(id)}>
            {d.cta} <ArrowRight size={16} aria-hidden="true" />
          </a>
          <nav aria-label="Otros servicios" className="s13-related">
            <Link to="/servicios">Todos los servicios</Link>
            {related.map((other) => (
              <a key={other} href={serviceInfo[other].path}>
                {serviceInfo[other].name}
              </a>
            ))}
          </nav>
        </section>
      </main>
      <Footer />
    </div>
  );
}
