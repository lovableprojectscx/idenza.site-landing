import { publicLink } from "@/lib/publicLink";
import type { Status } from "@/hooks/useLeadSubmit";

export function LeadNotice({ status, topic }: { status: Status; topic: string }) {
  const pending = status === "unknown";
  const text = pending
    ? `Hola IDENZA, ¿pueden verificar si recibieron mi solicitud de ${topic}?`
    : `Hola IDENZA, quisiera consultar sobre ${topic}.`;
  return (
    <div role="status" aria-live="polite" aria-atomic="true">
      {status === "invalid" &&
        "Revisa el nombre y el número peruano de WhatsApp (9 dígitos, comienza con 9)."}
      {status === "accepted" &&
        "El servidor de correo aceptó tu solicitud. No necesitas volver a enviarla."}
      {pending &&
        "Confirmación pendiente. Es posible que ya hayamos recibido tu solicitud. No vuelvas a enviarla."}
      {status === "rejected" &&
        "El canal no aceptó la solicitud. Espera a que se habilite el botón o usa WhatsApp."}
      {status === "cooldown" && "Envío en pausa. Espera a que se habilite el botón o usa WhatsApp."}
      {(pending || status === "rejected" || status === "cooldown") && (
        <a
          className="block underline py-2"
          href={publicLink(`https://wa.me/51921585977?text=${encodeURIComponent(text)}`)}
        >
          {pending ? "Consultar recepción por WhatsApp" : "Abrir consulta en WhatsApp"}
        </a>
      )}
    </div>
  );
}

export function LeadSubmit({
  status,
  topic,
  disabled,
}: {
  status: Status;
  topic: string;
  disabled: boolean;
}) {
  return (
    <div className="pt-2 space-y-3 text-sm">
      <p>
        Enviaremos tus datos por correo a IDENZA. Si falta confirmación, podrás consultar por
        WhatsApp sin incluir los datos del formulario.
      </p>
      <a
        href="/politica-de-privacidad"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block underline underline-offset-4"
      >
        Política de privacidad (nueva pestaña)
      </a>
      <button
        type="submit"
        disabled={disabled}
        className="btn-amber w-full py-3.5 text-center text-sm font-semibold rounded-xl flex items-center justify-center gap-2"
      >
        {status === "sending"
          ? "Enviando…"
          : status === "accepted"
            ? "Solicitud enviada"
            : status === "unknown"
              ? "Confirmación pendiente"
              : disabled
                ? "Espera un momento"
                : "Enviar por correo"}
      </button>
      <LeadNotice status={status} topic={topic} />
    </div>
  );
}
