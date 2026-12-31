import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Facebook,
  MessageCircle,
  Search,
  LayoutTemplate,
  ChartNoAxesColumn,
  Plus,
} from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { LeadCapturePopup } from "@/components/LeadCapturePopup";
import { annual, inquiry, solutions } from "@/lib/solutions";
import { publicLink } from "@/lib/publicLink";
import type { ProjectId } from "@/lib/seo";
import { type ReactNode } from "react";

import heroPaperMobile from "@/assets/plan12/hero-papel-mobile.webp";
import heroPaperDesktop from "@/assets/plan12/hero-papel-desktop.webp";
import iconWeb from "@/assets/plan12/symbol-web.svg";
import iconCatalog from "@/assets/plan12/symbol-catalogo.svg";
import iconStore from "@/assets/plan12/symbol-tienda.svg";
import rtjSmall from "@/assets/portfolio/rtj-480.webp";
import maxLogo from "@/assets/portfolio/max-720.webp";
import floresMobile from "@/assets/portfolio/mobile-shop.webp";
import floresDesktop from "@/assets/portfolio/vitrina-1200.webp";
import floresMedium from "@/assets/portfolio/vitrina-640.webp";
import fabioCase from "@/assets/planes/p8-fabio-m.webp";
import gerencia from "@/assets/portfolio/gerencia-480.webp";
import jackPhoto from "@/assets/jack.webp";

function Diagnosis({ children = "Diagnóstico gratis" }: { children?: ReactNode }) {
  return (
    <Link to="/diagnostico" className="p12-primary">
      {children} <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
    </Link>
  );
}

function Hero() {
  return (
    <section id="top" className="p12-hero">
      <div className="p12-shell p12-hero-grid">
        <div className="p12-hero-copy">
          <p className="p12-kicker">
            <span aria-hidden="true" /> Diseño web en Perú
          </p>
          <h1>
            Diseñamos webs para tu negocio<span className="p12-dot">.</span>
          </h1>
          <p className="p12-intro">
            Presenta tus servicios, recibe pedidos por WhatsApp o vende en línea.
          </p>
          <div className="p12-hero-actions">
            <Diagnosis />
            <a href="#planes" className="p12-text-link">
              Ver soluciones
            </a>
          </div>
        </div>
        <figure className="p12-hero-art">
          <picture>
            <source
              media="(min-width: 64rem)"
              srcSet={heroPaperDesktop}
              width={1120}
              height={840}
            />
            <img
              src={heroPaperMobile}
              width={720}
              height={540}
              fetchPriority="high"
              decoding="async"
              alt="Ilustración conceptual de un escaparate físico que se convierte en tienda web"
            />
          </picture>
          <figcaption>Ilustración conceptual · IDENZA</figcaption>
        </figure>
      </div>
    </section>
  );
}

const offerCopy = {
  web: {
    benefit: "Presenta tus servicios y recibe consultas.",
    image: iconWeb,
    points: [
      "Muestra servicios, ubicación y contacto.",
      "Facilita que el cliente solicite una cotización.",
    ],
  },
  catalog: {
    benefit: "Tus clientes preparan pedidos por WhatsApp.",
    image: iconCatalog,
    points: [
      "Variantes, cantidades y opciones según tu catálogo.",
      "El cliente revisa el mensaje y decide si lo envía.",
    ],
  },
  store: {
    benefit: "Tus clientes compran desde tu web.",
    image: iconStore,
    points: [
      "Productos y proceso de compra.",
      "Evaluamos cómo integrar el cobro y la gestión de pedidos.",
    ],
  },
} as const;

function Disclosure({
  children,
  label = "Más detalles",
  close = "Cerrar detalles",
  className = "",
  context,
}: {
  children: ReactNode;
  label?: string;
  close?: string;
  className?: string;
  context?: string;
}) {
  return (
    <details
      className={`p12-disclosure ${className}`}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !event.currentTarget.open) return;
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }}
    >
      <summary>
        <span className="p12-more">{label}</span>
        <span className="p12-less">{close}</span>
        {context && <span className="sr-only"> de {context}</span>}
        <Plus className="p12-plus" size={20} strokeWidth={1.8} aria-hidden="true" />
      </summary>
      <div className="p12-disclosure-body">{children}</div>
    </details>
  );
}

function Offers() {
  return (
    <section id="planes" className="p12-offers">
      <div className="p12-shell">
        <div className="p12-section-head">
          <p className="p12-kicker">
            <span aria-hidden="true" /> Cotización anual personalizada
          </p>
          <h2>¿Qué tipo de web necesitas?</h2>
          <p>Tu cotización anual incluye alcance, precio del primer año y renovación.</p>
        </div>
        <div className="p12-offer-grid">
          {(Object.keys(offerCopy) as (keyof typeof offerCopy)[]).map((key) => {
            const offer = offerCopy[key];
            const solution = solutions[key];
            return (
              <article key={key} className="p12-offer">
                <div className="p12-offer-core">
                  <img
                    className="p12-offer-symbol"
                    src={offer.image}
                    alt=""
                    aria-hidden="true"
                    width={54}
                    height={54}
                    loading="lazy"
                  />
                  <div>
                    <h3>{solution.name}</h3>
                    <p>{offer.benefit}</p>
                  </div>
                </div>
                <Disclosure context={solution.name}>
                  <ul>
                    {offer.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {key === "catalog" ? (
                    <Link to="/catalogo-whatsapp" className="p12-detail-link">
                      Ver cómo funciona el catálogo <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  ) : (
                    <Link
                      to="/proyectos/$id"
                      params={{ id: key === "web" ? "vadillo" : "miraflores" }}
                      className="p12-detail-link"
                    >
                      Ver proyecto real <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                  <a
                    data-solution={solution.name}
                    aria-label={annual.contact + " · " + solution.name}
                    href={publicLink(inquiry(solution.name, "home"))}
                    className="p12-detail-link"
                  >
                    <MessageCircle size={16} aria-hidden="true" /> {annual.contact}
                  </a>
                </Disclosure>
              </article>
            );
          })}
        </div>
        <div className="p12-offer-end">
          <Diagnosis>Ayúdame a elegir mi web</Diagnosis>
          <a href="/servicios" className="p12-text-link">
            Todos los servicios <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <Disclosure label={annual.faq.q} close="Cerrar respuesta" className="p12-annual-question">
            <p>
              {annual.faq.a} La propuesta detalla el primer año y las condiciones de renovación.
            </p>
          </Disclosure>
        </div>
      </div>
    </section>
  );
}

const smallProjects: {
  id: ProjectId;
  name: string;
  summary: string;
  image?: string;
  alt?: string;
  width?: number;
  height?: number;
  label?: string;
}[] = [
  {
    id: "rtj-maquinarias",
    name: "RTJ Maquinarias S.A.C.",
    summary: "Marca y redes",
    image: rtjSmall,
    alt: "Mockup de papelería y tarjetas de RTJ Maquinarias",
    width: 480,
    height: 270,
    label: "Mockup de identidad",
  },
  {
    id: "vadillo",
    name: "Fabio Vadillo",
    summary: "Web de seguros",
    image: fabioCase,
    alt: "Interfaz real de los servicios de Vadillo Broker",
    width: 480,
    height: 222,
    label: "Interfaz real",
  },
  {
    id: "max-global",
    name: "Max Global",
    summary: "Sistema comercial y afiliados",
    label: "Diagrama ilustrativo",
  },
  {
    id: "gerenciaglobal",
    name: "Grupo Gerencia Global",
    summary: "Banners y asesoría",
    image: gerencia,
    alt: "Banner de cursos con figura ilustrativa de Escuela de Salud",
    width: 480,
    height: 270,
    label: "Pieza gráfica",
  },
];

function MaxDiagram() {
  return (
    <div
      className="p12-max"
      role="img"
      aria-label="Diagrama ilustrativo de módulos comerciales de Max Global, sin datos reales"
    >
      <img src={maxLogo} width={720} height={113} alt="" loading="lazy" />
      <svg viewBox="0 0 180 50" fill="none" aria-hidden="true">
        <path
          d="M90 0V16M30 30V16H150V30"
          stroke="#29674f"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[9, 69, 129].map((x) => (
          <rect
            key={x}
            x={x}
            y="29"
            width="42"
            height="16"
            rx="4"
            fill="#123c34"
            stroke="#E2A63D"
          />
        ))}
        <path d="M80 16h20" stroke="#29674f" strokeWidth="2.5" />
        <circle cx="90" cy="16" r="3" fill="#E2A63D" />
      </svg>
    </div>
  );
}

function Projects() {
  return (
    <section id="proyectos" className="p12-projects p12-section">
      <div className="p12-shell">
        <div className="p12-section-head">
          <p className="p12-kicker">
            <span aria-hidden="true" /> Nuestro trabajo
          </p>
          <h2>Proyectos reales</h2>
          <p>Webs y diseños para negocios peruanos.</p>
        </div>
        <div className="p12-project-grid">
          <Link
            to="/proyectos/$id"
            params={{ id: "miraflores" }}
            className="p12-project p12-project-feature"
          >
            <figure>
              <picture>
                <source
                  media="(min-width: 64rem)"
                  srcSet={floresMedium + " 640w, " + floresDesktop + " 1200w"}
                  sizes="540px"
                  width={1200}
                  height={529}
                />
                <img
                  src={floresMobile}
                  width={650}
                  height={729}
                  alt="Catálogo real de Miraflores Boutique Floral, sección Lanzamientos especiales"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption>Captura de la tienda online</figcaption>
            </figure>
            <div className="p12-project-caption">
              <div>
                <h3>Miraflores Boutique Floral</h3>
                <p>Tienda online de flores</p>
              </div>
              <ArrowUpRight size={22} aria-hidden="true" />
            </div>
          </Link>
          <div className="p12-project-mosaic">
            {smallProjects.map((project) => (
              <Link
                key={project.id}
                to="/proyectos/$id"
                params={{ id: project.id }}
                className="p12-project"
              >
                <figure>
                  {project.id === "max-global" ? (
                    <MaxDiagram />
                  ) : (
                    <img
                      src={project.image}
                      width={project.width}
                      height={project.height}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  {project.label && <figcaption>{project.label}</figcaption>}
                </figure>
                <div className="p12-project-caption">
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>
                  </div>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
        <Link to="/proyectos" className="p12-outline">
          Ver todos los proyectos <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

const method = [
  { title: "Investigamos", text: "Revisamos qué buscan tus clientes.", icon: Search },
  { title: "Diseñamos", text: "Creamos el recorrido de consulta o compra.", icon: LayoutTemplate },
  { title: "Medimos", text: "Definimos cómo medir visitas y consultas.", icon: ChartNoAxesColumn },
];
function Method() {
  return (
    <section id="metodo" className="p12-method p12-section">
      <div className="p12-shell">
        <div className="p12-section-head">
          <p className="p12-kicker">
            <span aria-hidden="true" /> Nuestro método
          </p>
          <h2>Cómo diseñamos tu web</h2>
        </div>
        <ol className="p12-method-grid">
          {method.map((step, i) => (
            <li key={step.title}>
              <span className="p12-step-icon">
                <step.icon size={23} strokeWidth={1.65} aria-hidden="true" />
              </span>
              <div>
                <p className="p12-step-index" aria-hidden="true">
                  0{i + 1}
                </p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TikTokIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}
function About() {
  return (
    <section id="nosotros" className="p12-about p12-section">
      <div className="p12-shell p12-about-grid">
        <div className="p12-author">
          <img
            src={jackPhoto}
            alt="Jack Lujan, fundador de IDENZA"
            width={600}
            height={600}
            loading="lazy"
            decoding="async"
          />
          <div>
            <p className="p12-kicker">El fundador</p>
            <h2>Jack Lujan</h2>
            <p>Desde Ayacucho, te ayudo a decidir qué web necesita tu negocio.</p>
            <Link to="/fundador" className="p12-text-link">
              Conoce al fundador <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <aside className="p12-social" aria-label="Redes sociales de Idenza">
          <h3>Síguenos en redes</h3>
          <a
            href={publicLink("https://www.facebook.com/idenza.site")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook de IDENZA, idenza.site"
          >
            <Facebook size={22} strokeWidth={1.8} aria-hidden="true" />
            <span>
              <strong>Facebook</strong>
              <small>idenza.site</small>
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a
            href={publicLink("https://www.tiktok.com/@idenza.site")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok de IDENZA, @idenza.site"
          >
            <TikTokIcon />
            <span>
              <strong>TikTok</strong>
              <small>@idenza.site</small>
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </aside>
      </div>
    </section>
  );
}
function Closing() {
  return (
    <section id="contacto" className="p12-closing p12-section">
      <div className="p12-shell">
        <div className="p12-closing-panel">
          <div>
            <p className="p12-kicker">
              <span aria-hidden="true" /> Diagnóstico gratuito
            </p>
            <h2>¿Qué web te conviene?</h2>
            <p>Completa el formulario y te orientamos sobre tu negocio.</p>
          </div>
          <Diagnosis>Solicitar diagnóstico gratis</Diagnosis>
        </div>
        <LeadCapturePopup compact />
      </div>
    </section>
  );
}

export function HomePlan12() {
  return (
    <div className="plan12-home min-h-screen bg-background text-foreground">
      <Nav onPaper />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Offers />
        <Projects />
        <Method />
        <About />
        <Closing />
      </main>
      <Footer hideSocialLinks />
    </div>
  );
}
