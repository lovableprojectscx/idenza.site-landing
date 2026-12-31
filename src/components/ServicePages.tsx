import { ServiceDisclosure } from "./ServiceDisclosure";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Search,
  MessageCircle,
  LayoutTemplate,
} from "lucide-react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { details, type Case } from "@/content/service-pages";
import { diagnosisHref, serviceIds, serviceInfo, type ServiceId } from "@/content/service-info";
import { publicLink } from "@/lib/publicLink";
import webImage from "@/assets/planes/p8-fabio-m.webp";
import catalogImage from "@/assets/planes/p8-demo-m.webp";
import storeImage from "@/assets/portfolio/mobile-shop.webp";
import idImage from "@/assets/plan13/rtj-identidad-lamina-480.webp";
import graphicImage from "@/assets/plan13/rtj-flyer-extract-480.webp";
import videoPoster from "@/assets/plan13/idenza-demo-edicion-poster.webp";
import videoDemo from "@/assets/plan13/idenza-demo-edicion.mp4";
import videoTrack from "@/assets/plan13/idenza-demo-edicion.vtt?url";
import rtjVideo from "@/assets/plan13/rtj-fragmento.mp4";
import rtjPoster from "@/assets/plan13/rtj-fragmento-poster.webp";
import "./service-pages.css";
type LandingId = Exclude<ServiceId, "catalogo">;
const media = {
  web: webImage,
  catalogo: catalogImage,
  tienda: storeImage,
  identidad: idImage,
  grafico: graphicImage,
  video: videoPoster,
};
const captions = {
  web: "Interfaz real · Vadillo",
  catalogo: "Demo propia · IDENZA",
  tienda: "Tienda real · Miraflores",
  identidad: "Manual · RTJ",
  grafico: "Extracto flyer · RTJ",
  video: "Piloto · Demo propia",
};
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
  return (
    <a href={info.path} className="s13-tile" aria-label={"Ver " + info.name}>
      <figure>
        <img src={media[id]} alt="" width={480} height={320} loading="lazy" />
        <figcaption>{captions[id]}</figcaption>
      </figure>
      <div>
        <div className="s13-tile-title">
          <h3>{info.name}</h3>
          <ArrowUpRight size={19} aria-hidden="true" />
        </div>
        <p>{info.brief}</p>
      </div>
    </a>
  );
}
export function ServicesHub() {
  return (
    <div className="s13-page">
      <Nav onPaper />
      <main id="contenido" tabIndex={-1}>
        <section className="s13-shell s13-hub-hero">
          <Crumb />
          <p className="s13-kicker">Servicios · IDENZA</p>
          <h1>¿Qué necesita tu negocio?</h1>
          <p className="s13-lead">
            Webs, identidad y contenido para comunicar mejor y facilitar el contacto con tus
            clientes.
          </p>
          <CTA>Ayúdame a elegir</CTA>
        </section>
        <section className="s13-family s13-shell" id="web">
          <div className="s13-section-title">
            <div>
              <p className="s13-kicker">01 · Webs a medida</p>
              <h2>Tu negocio en internet</h2>
            </div>
            <p>Cotización anual personalizada. La propuesta distingue primer año y renovación.</p>
          </div>
          <div className="s13-grid">
            {serviceIds.slice(0, 3).map((id) => (
              <Tile key={id} id={id} />
            ))}
          </div>
        </section>
        <section className="s13-family s13-shell" id="marca-contenido">
          <div className="s13-section-title">
            <div>
              <p className="s13-kicker">02 · Marca y contenido</p>
              <h2>Una imagen que comunica</h2>
            </div>
            <p>Cotización por proyecto, según material, formato, alcance y revisiones.</p>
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
