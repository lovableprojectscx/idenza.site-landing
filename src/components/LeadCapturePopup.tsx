import { publicLink } from "@/lib/publicLink";
import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Loader2, TrendingUp } from "lucide-react";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { LeadNotice } from "./LeadSubmit";
import { phone } from "@/lib/lead";
import { sendPopupLeadEmail } from "@/lib/mail";

export function WhatsAppLink() {
  return (
    <a
      className="inline-flex items-center min-h-11 text-sm underline underline-offset-4"
      href={publicLink(
        "https://wa.me/51921585977?text=Hola%20IDENZA%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n",
      )}
      target="_blank"
      rel="noopener noreferrer"
    >
      Escribir por WhatsApp
    </a>
  );
}

export function LeadCapturePopup({ compact = false }: { compact?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  const [previouslySent, setPreviouslySent] = useState(false);
  const dismissRef = useRef<HTMLButtonElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    try {
      setPreviouslySent(localStorage.getItem("idza_popup_submitted") === "true");
    } catch {
      // Optional persistence may be unavailable in private browsing.
    }
  }, []);
  const [whatsapp, setWhatsapp] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [consentError, setConsentError] = useState("");
  const {
    status,
    disabled,
    handleSubmit: submit,
  } = useLeadSubmit(true, async () => {
    const result = await sendPopupLeadEmail({
      data: { whatsapp, origen: "popup", consent, honeypot },
    });
    if (result.status === "accepted") {
      try {
        localStorage.setItem("idza_popup_submitted", "true");
      } catch {
        // Confirmation remains valid if storage is unavailable.
      }
    }
    return result;
  });
  const sent = status === "accepted";
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!sent) return;
    closeRef.current?.focus();
  }, [sent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled) return;
    setPhoneError("");
    setConsentError("");

    // Anti-spam Honeypot check: silently drop submission
    if (honeypot.trim() !== "") {
      setOpen(false);
      return;
    }

    // Validate phone
    const normalizedPhone = phone.safeParse(whatsapp).data;
    if (!normalizedPhone) {
      phoneRef.current?.focus();
      setPhoneError("Ingresa un número de WhatsApp peruano válido (9 dígitos).");
      return;
    }

    // Validate consent
    if (!consent) {
      consentRef.current?.focus();
      setConsentError("Debes aceptar la política de privacidad para continuar.");
      return;
    }

    await submit(e);
  };

  return (
    <aside
      aria-label="Contacto directo"
      className="border-y border-border/50 bg-background text-foreground"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 py-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        {!previouslySent && (
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className="flex items-center gap-3 min-h-11 text-left text-sm font-semibold">
              <TrendingUp className="size-5 shrink-0 text-amber-deep" aria-hidden="true" />
              {sent
                ? "Ver confirmación de la solicitud"
                : compact
                  ? "Déjanos tu WhatsApp"
                  : "Pedir orientación gratis · Abrir formulario"}
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[998] bg-black/70" />
              <Dialog.Content
                aria-modal="true"
                className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[999] max-h-[92dvh] overflow-y-auto overscroll-contain w-[min(26rem,calc(100%-1.5rem))] rounded-2xl bg-[#F4F2ED] text-[#0E1420] shadow-2xl"
                onOpenAutoFocus={(event) => {
                  event.preventDefault();
                  (sent
                    ? closeRef.current
                    : disabled
                      ? dismissRef.current
                      : phoneRef.current
                  )?.focus({ preventScroll: true });
                }}
              >
                <div className="relative bg-[#0E1420] text-white px-5 py-6 pr-14">
                  <p className="eyebrow mb-2 text-amber">Diagnóstico gratuito</p>
                  <Dialog.Title className="font-display text-xl font-semibold">
                    {sent ? "Solicitud enviada" : "¿Qué web necesita tu negocio?"}
                  </Dialog.Title>
                  <Dialog.Close
                    ref={dismissRef}
                    aria-label="Cerrar ventana"
                    className="absolute top-2 right-2 grid size-11 place-items-center rounded-full hover:bg-white/10"
                  >
                    <X aria-hidden="true" className="size-5" />
                  </Dialog.Close>
                </div>
                <div className="p-5 space-y-4">
                  <Dialog.Description className="text-sm leading-relaxed">
                    {sent
                      ? "El proveedor aceptó tu solicitud. Te contactaremos por WhatsApp."
                      : "Déjanos tu número para conversar por WhatsApp sobre tu negocio y orientarte sobre el tipo de web que necesitas."}
                  </Dialog.Description>
                  {sent ? (
                    <Dialog.Close ref={closeRef} className="btn-amber w-full">
                      Cerrar
                    </Dialog.Close>
                  ) : (
                    <form
                      method={__RELEASE_BUILD__ ? "post" : "dialog"}
                      onSubmit={handleSubmit}
                      className="space-y-3.5"
                      noValidate
                    >
                      {/* Hidden origin field */}
                      <input type="hidden" name="origen" value="popup" />

                      {/* Honeypot field for anti-spam */}
                      <div className="sr-only" aria-hidden="true">
                        <input
                          type="text"
                          name="website"
                          tabIndex={-1}
                          autoComplete="off"
                          value={honeypot}
                          onChange={(e) => setHoneypot(e.target.value)}
                        />
                      </div>

                      {/* WhatsApp Input */}
                      <div className="space-y-1">
                        <label
                          htmlFor="popup-whatsapp"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0E1420]/75"
                        >
                          Tu número de WhatsApp <span className="text-[#E2A63D]">*</span>
                        </label>
                        <input
                          id="popup-whatsapp"
                          ref={phoneRef}
                          autoComplete="tel"
                          aria-invalid={!!phoneError}
                          aria-describedby={phoneError ? "popup-phone-error" : undefined}
                          disabled={disabled}
                          maxLength={24}
                          type="tel"
                          required
                          placeholder="9 dígitos"
                          value={whatsapp}
                          onChange={(e) => {
                            setWhatsapp(e.target.value);
                            if (phoneError) setPhoneError("");
                          }}
                          className={`w-full bg-[#EAE8E1] text-[#0E1420] placeholder:text-[#0E1420]/40 px-3.5 py-3 rounded-md border text-base transition-colors ${
                            phoneError
                              ? "border-red-500 focus:border-red-500"
                              : "border-[#0E1420]/20 focus:border-[#E2A63D]"
                          }`}
                        />
                        {phoneError && (
                          <p role="alert" id="popup-phone-error" className="text-sm text-red-800">
                            {phoneError}
                          </p>
                        )}
                      </div>

                      {/* Consent Checkbox */}
                      <div className="space-y-1">
                        <label className="flex items-start gap-2.5 cursor-pointer group select-none">
                          <input
                            type="checkbox"
                            required
                            ref={consentRef}
                            aria-invalid={!!consentError}
                            aria-describedby={consentError ? "popup-consent-error" : undefined}
                            disabled={disabled}
                            checked={consent}
                            onChange={(e) => {
                              setConsent(e.target.checked);
                              if (consentError) setConsentError("");
                            }}
                            className="mt-0.5 w-4 h-4 rounded-xs border-[#0E1420]/30 bg-[#EAE8E1] text-[#E2A63D] focus:ring-[#E2A63D] focus:ring-offset-[#F4F2ED] shrink-0 cursor-pointer"
                          />
                          <span className="text-xs text-[#0E1420]/75 group-hover:text-[#0E1420] transition-colors leading-normal font-sans">
                            Acepto ser contactado y el tratamiento de mis datos según la{" "}
                            <Link
                              to="/politica-de-privacidad"
                              target="_blank"
                              className="underline text-[#0E1420] font-semibold hover:text-[#E2A63D] transition-colors"
                              onClick={(e) => e.stopPropagation()}
                            >
                              política de privacidad
                            </Link>
                          </span>
                        </label>
                        {consentError && (
                          <p role="alert" id="popup-consent-error" className="text-sm text-red-800">
                            {consentError}
                          </p>
                        )}
                      </div>

                      <p className="text-xs">
                        Enviaremos tu número a IDENZA para responderte por WhatsApp. Puedes
                        consultar la recepción por WhatsApp.
                      </p>
                      <button
                        type="submit"
                        disabled={disabled}
                        className="w-full bg-[#E2A63D] hover:bg-[#d4962d] text-[#0E1420] font-bold text-sm py-3.5 px-5 rounded-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed mt-1"
                      >
                        {status === "sending" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Enviando...</span>
                          </>
                        ) : (
                          <span>
                            {status === "unknown"
                              ? "Confirmación pendiente"
                              : disabled
                                ? "Espera un momento"
                                : "Quiero mi diagnóstico gratis"}
                          </span>
                        )}
                      </button>

                      <LeadNotice status={status} topic="diagnóstico gratuito" />

                      {/* Microcopy */}
                      <p className="text-xs text-[#0E1420]/60 text-center pt-0.5 font-sans font-medium">
                        Revisaré tu consulta para responderte.
                      </p>
                    </form>
                  )}
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        )}
        <WhatsAppLink />
      </div>
    </aside>
  );
}
