import { publicLink } from "@/lib/publicLink";
import { pageHead, origin } from "@/lib/seo";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { LeadSubmit } from "@/components/LeadSubmit";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { diagnostic, phone } from "@/lib/lead";
import { sendDiagnosticEmail } from "@/lib/mail";
import { serviceInfo } from "@/content/service-info";
import {
  Globe,
  MessageCircle,
  ShoppingBag,
  Palette,
  Image as ImageIcon,
  Film,
  Compass,
} from "lucide-react";
import webSample from "@/assets/planes/p8-fabio-m.webp";
import catalogSample from "@/assets/planes/p8-demo.webp";
import shopSample from "@/assets/portfolio/mobile-shop.webp";
import identitySample from "@/assets/plan13/rtj-identidad-lamina-480.webp";
import graphicSample from "@/assets/plan13/rtj-flyer-extract-480.webp";
import videoSample from "@/assets/plan13/idenza-demo-edicion-poster.webp";

const goalIcons = {
  web: Globe,
  catalogo: MessageCircle,
  tienda: ShoppingBag,
  identidad: Palette,
  grafico: ImageIcon,
  video: Film,
  orientacion: Compass,
} as const;
const samples = {
  web: {
    src: webSample,
    caption: "Ejemplo real · Vadillo Broker",
    alt: "Interfaz de servicios de seguros, sin retratos",
  },
  catalogo: {
    src: catalogSample,
    caption: "Demostración propia · Catálogo web",
    alt: "Ejemplo ilustrativo de catálogo de productos",
  },
  tienda: {
    src: shopSample,
    caption: "Ejemplo real · Miraflores",
    alt: "Catálogo y productos de la tienda floral",
  },
  identidad: {
    src: identitySample,
    caption: "Ejemplo real · RTJ Maquinarias",
    alt: "Logotipo horizontal del manual de identidad de RTJ Maquinarias",
  },
  grafico: {
    src: graphicSample,
    caption: "Ejemplo real · Flyer RTJ Maquinarias",
    alt: "Extracto de diseño gráfico de RTJ para asociaciones",
  },
  video: {
    src: videoSample,
    caption: "Demostración propia · Sin cliente",
    alt: "Escaparate ilustrado de una demostración original de edición, sin reproducción",
  },
} as const;

import {
  branches,
  getOrientation,
  goalLabels,
  goals,
  isCompleteAnswers,
  isGoal,
  isReadiness,
  readiness,
  type Goal,
  type Readiness,
} from "@/lib/diagnostic-flow";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import "@/components/service-pages.css";
import "@/components/diagnostic-flow.css";

const title = "Diagnóstico Digital Gratis para tu Negocio | IDENZA";
const description =
  "Descubre qué web, identidad visual, diseño gráfico o edición de video puede convenir a tu negocio. Recibe orientación inicial gratis y solicita una revisión si la necesitas.";

export const Route = createFileRoute("/diagnostico")({
  validateSearch: (search: Record<string, unknown>): { servicio?: Goal } => ({
    servicio: isGoal(search.servicio) ? search.servicio : undefined,
  }),
  head: pageHead({
    links: [{ rel: "canonical", href: `${origin}/diagnostico` }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "IDENZA" },
      { property: "og:locale", content: "es_PE" },
      { property: "og:url", content: `${origin}/diagnostico` },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: `${origin}/og-home.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${origin}/og-home.jpg` },
    ],
  }),
  component: DiagnosticPage,
});

function DiagnosticPage() {
  const { servicio } = Route.useSearch();
  const initial = isGoal(servicio) ? servicio : undefined;
  return <DiagnosticWizard key={initial ?? "sin-servicio"} initial={initial} />;
}

type Choice = { value: string; label: string };
function Choices({
  items,
  name,
  selected,
  select,
}: {
  items: readonly Choice[];
  name: string;
  selected: string;
  select: (value: string) => void;
}) {
  return (
    <div className="d13-choices">
      {items.map((item) => {
        const Icon = name === "d13-goal" && isGoal(item.value) ? goalIcons[item.value] : null;
        return (
          <label className="d13-choice" key={item.value}>
            {Icon && (
              <Icon aria-hidden="true" className="d13-choice-icon" size={21} strokeWidth={1.7} />
            )}
            <input
              type="radio"
              name={name}
              value={item.value}
              checked={selected === item.value}
              onChange={() => select(item.value)}
            />
            <span>{item.label}</span>
          </label>
        );
      })}
    </div>
  );
}

function DiagnosticWizard({ initial }: { initial?: Goal }) {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<Goal | undefined>(initial);
  const [need, setNeed] = useState("");
  const [material, setMaterial] = useState<Readiness | undefined>();
  const [showContact, setShowContact] = useState(false);
  const [formData, setFormData] = useState({ nombre: "", negocio: "", ciudad: "", whatsapp: "" });
  const transition = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);

  const answers = { objetivo: goal, necesidad: need, material };
  const complete = isCompleteAnswers(answers);
  const result = complete ? getOrientation(answers) : null;
  const data = { ...formData, ...answers };

  const { status, handleSubmit, disabled, reset } = useLeadSubmit(
    complete && diagnostic.safeParse(data).success,
    () => sendDiagnosticEmail({ data }),
  );

  // Move focus only after an explicit action. No motion / focus jump on initial load.
  useEffect(() => {
    if (!transition.current) return;
    transition.current = false;
    heading.current?.focus();
    heading.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [step, showContact]);

  function move(next: number) {
    if (disabled) return;
    if (next === step && !showContact) return;
    transition.current = true;
    setShowContact(false);
    setStep(next);
  }
  const canContinue = step === 1 ? isGoal(goal) : step === 2 ? Boolean(need) : Boolean(material);
  const currentQuestion =
    step === 1
      ? "¿Qué quieres conseguir?"
      : step === 2 && goal
        ? branches[goal].question
        : "¿Con qué cuentas hoy?";
  const sample = result?.service ? samples[result.service] : null;
  const topic = result?.service
    ? serviceInfo[result.service].name.toLowerCase()
    : "orientación digital";
  const whatsappText = result
    ? `Hola IDENZA, quisiera consultar sobre ${topic}. ¿Podemos revisar mi caso?`
    : "";

  return (
    <div className="s13-page d13-page">
      <Nav onPaper />
      <main id="contenido" tabIndex={-1}>
        <section className="d13-shell">
          {step <= 3 ? (
            <div className="d13-intro">
              <p className="s13-kicker">Diagnóstico gratuito</p>
              <h1>Encuentra tu solución digital.</h1>
              <p>Responde tres preguntas y obtén una orientación inicial sin dejar tus datos.</p>
            </div>
          ) : (
            <h1 className="sr-only">Diagnóstico gratuito</h1>
          )}

          {step <= 3 ? (
            <section className="d13-card" aria-label="Guía de diagnóstico">
              <div className="d13-progress" aria-label={`Paso ${step} de 3`}>
                <p aria-live="polite">Paso {step} de 3</p>
                <ol aria-hidden="true">
                  {[1, 2, 3].map((index) => (
                    <li key={index} data-complete={index <= step} />
                  ))}
                </ol>
              </div>
              <h2 ref={heading} tabIndex={-1} id="d13-question">
                {currentQuestion}
              </h2>
              <fieldset aria-labelledby="d13-question">
                {step === 1 ? (
                  <Choices
                    name="d13-goal"
                    selected={goal ?? ""}
                    items={goals.map((value) => ({ value, label: goalLabels[value] }))}
                    select={(value) => {
                      if (!isGoal(value) || value === goal) return;
                      setGoal(value);
                      setNeed("");
                    }}
                  />
                ) : step === 2 && goal ? (
                  <Choices
                    name="d13-need"
                    selected={need}
                    items={branches[goal].options}
                    select={setNeed}
                  />
                ) : (
                  <Choices
                    name="d13-material"
                    selected={material ?? ""}
                    items={readiness}
                    select={(value) => {
                      if (isReadiness(value)) setMaterial(value);
                    }}
                  />
                )}
              </fieldset>
              <div className="d13-actions">
                {step > 1 && (
                  <button type="button" className="d13-back" onClick={() => move(step - 1)}>
                    Atrás
                  </button>
                )}
                <button
                  type="button"
                  className="d13-primary"
                  disabled={!canContinue}
                  onClick={() => {
                    if (!canContinue || (step === 3 && !complete)) return;
                    move(step + 1);
                  }}
                >
                  {step === 3 ? "Ver mi orientación" : "Continuar"}{" "}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </section>
          ) : result ? (
            <section className="d13-card d13-result" aria-label="Resultado orientativo">
              <p className="s13-kicker">Tu orientación inicial</p>
              <h2 ref={!showContact ? heading : undefined} tabIndex={-1}>
                {result.title}
              </h2>
              <figure className="d13-sample" data-service={result.service ?? "orientacion"}>
                {sample ? (
                  <>
                    <img src={sample.src} alt={sample.alt} decoding="async" />
                    {result.service === "video" && (
                      <span className="d13-video-label">
                        <Film size={18} aria-hidden="true" /> Muestra de video · 11,5 s
                      </span>
                    )}
                    {result.service === "identidad" && (
                      <div
                        className="d13-palette"
                        aria-label="Paleta del manual: verde, grafito, naranja y arena"
                        role="img"
                      >
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>
                    )}
                  </>
                ) : (
                  <div className="d13-compare" aria-hidden="true">
                    <span>
                      <MessageCircle size={38} strokeWidth={1.6} />
                      Catálogo
                    </span>
                    <span>
                      <ShoppingBag size={38} strokeWidth={1.6} />
                      Tienda
                    </span>
                  </div>
                )}
                <figcaption>{sample?.caption ?? "Ilustración · Dos formas de vender"}</figcaption>
              </figure>
              <p className="d13-reason">{result.reason}</p>
              <p className="d13-note">
                Orientación inicial. Confirmamos alcance y cotización al revisar tu caso.
              </p>
              {!showContact && (
                <div className="d13-contact-option">
                  <button
                    type="button"
                    className="d13-primary"
                    onClick={() => {
                      transition.current = true;
                      setShowContact(true);
                    }}
                  >
                    Solicitar orientación gratuita
                  </button>
                  <a
                    href={publicLink(
                      `https://wa.me/51921585977?text=${encodeURIComponent(whatsappText)}`,
                    )}
                    className="d13-text-button"
                  >
                    Consultar por WhatsApp
                  </a>
                  <p className="d13-note">
                    Formulario opcional. Tus respuestas solo se envían si tú decides.
                  </p>
                </div>
              )}
              <h3>Dos próximos pasos</h3>
              <ol className="d13-next">
                {result.next.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ol>
              {showContact && (
                <div className="d13-contact-option">
                  <h2 tabIndex={-1} ref={heading}>
                    Cuéntanos cómo contactarte
                  </h2>
                  <p>
                    Solo si deseas una revisión humana. Adjuntaremos al correo la selección de
                    servicio, necesidad y estado del material, además de estos datos.
                  </p>
                  <form
                    method={__RELEASE_BUILD__ ? "post" : "dialog"}
                    onChange={reset}
                    onSubmit={handleSubmit}
                    className="d13-form"
                    aria-busy={status === "sending"}
                  >
                    <div>
                      <label htmlFor="nombre">Tu nombre (obligatorio)</label>
                      <input
                        type="text"
                        id="nombre"
                        autoComplete="name"
                        required
                        disabled={disabled}
                        maxLength={100}
                        value={formData.nombre}
                        aria-invalid={status === "invalid" && !formData.nombre.trim()}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="whatsapp">WhatsApp peruano (obligatorio)</label>
                      <input
                        type="tel"
                        id="whatsapp"
                        autoComplete="tel"
                        required
                        disabled={disabled}
                        maxLength={24}
                        value={formData.whatsapp}
                        aria-describedby="ayuda-telefono"
                        aria-invalid={
                          status === "invalid" && !phone.safeParse(formData.whatsapp).success
                        }
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      />
                      <p id="ayuda-telefono" className="d13-note">
                        9 dígitos, comienza con 9. Prefijo +51 opcional.
                      </p>
                    </div>
                    <div>
                      <label htmlFor="negocio">Negocio y rubro (opcional)</label>
                      <input
                        type="text"
                        id="negocio"
                        disabled={disabled}
                        maxLength={160}
                        value={formData.negocio}
                        onChange={(e) => setFormData({ ...formData, negocio: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="ciudad">Ciudad (opcional)</label>
                      <input
                        type="text"
                        id="ciudad"
                        disabled={disabled}
                        maxLength={100}
                        value={formData.ciudad}
                        onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
                      />
                    </div>
                    <LeadSubmit status={status} disabled={disabled} topic={topic} />
                  </form>
                </div>
              )}
              <details className="d13-detail">
                <summary>
                  Tus respuestas <span aria-hidden="true" />
                </summary>
                <dl className="d13-summary">
                  <div>
                    <dt>Objetivo</dt>
                    <dd>{result.answer}</dd>
                  </div>
                  <div>
                    <dt>Situación</dt>
                    <dd>{result.material}</dd>
                  </div>
                </dl>
              </details>
              <details className="d13-detail">
                <summary>
                  Alcance y cotización <span aria-hidden="true" />
                </summary>
                <p>{result.detail}</p>
              </details>
              <div className="d13-links">
                {result.service ? (
                  <a href={serviceInfo[result.service].path}>
                    Conocer {serviceInfo[result.service].name.toLowerCase()}
                  </a>
                ) : (
                  <>
                    <a href={serviceInfo.catalogo.path}>Catálogo web</a>
                    <a href={serviceInfo.tienda.path}>Tienda online</a>
                  </>
                )}
                {!disabled && (
                  <button type="button" className="d13-text-button" onClick={() => move(1)}>
                    Cambiar respuestas
                  </button>
                )}
              </div>
            </section>
          ) : null}

          {step <= 3 && (
            <div className="d13-other">
              <h2>¿Qué puedes obtener?</h2>
              <p>
                Una orientación inicial sin compromiso, no un presupuesto ni una investigación de
                mercado. Si lo solicitas, una revisión de tu caso para definir alcance y próximos
                pasos.
              </p>
              <a href="/servicios">Explorar todos los servicios →</a>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
