import type { Delivery } from "./lead";
import { createHmac, randomBytes } from "node:crypto";
import nodemailer from "nodemailer";

const subjects = {
  diagnostic: "Nuevo diagnóstico solicitado",
  contact: "Nuevo mensaje de contacto",
  popup: "Nuevo Lead de WhatsApp desde Popup IDENZA",
};
type Kind = keyof typeof subjects;
type Lead = { whatsapp: string } & Record<string, string | undefined>;
type Outcome = "accepted" | "unknown" | "rejected";
type Entry = { until: number; result: Promise<Delivery>; rejected?: boolean };
const recent = new Map<string, Entry>();
const attempts = new Map<string, number[]>();
const salt = randomBytes(32);
const hash = (values: unknown[]) =>
  createHmac("sha256", salt).update(JSON.stringify(values)).digest("hex");

// Local, bounded best effort. A phone is a grouping hint, not a verified identity.
function remember<T>(map: Map<string, T>, key: string, value: T) {
  if (map.size >= 2048) map.delete(map.keys().next().value!);
  map.set(key, value);
}

export async function deliver(kind: Kind, data: Lead): Promise<Delivery> {
  const now = Date.now();
  const key = hash([
    kind,
    data.whatsapp,
    data.nombre,
    data.negocio,
    data.ciudad,
    data.mensaje,
    data.objetivo,
    data.necesidad,
    data.material,
  ]);
  const previous = recent.get(key);
  if (previous && previous.until > now) {
    if (previous.rejected) return { status: "cooldown", retryAfterMs: previous.until - now };
    return previous.result;
  }
  recent.delete(key);
  const group = hash([data.whatsapp]);
  const times = (attempts.get(group) ?? []).filter((t) => t > now - 60000);
  if (times.length >= 3) return { status: "cooldown", retryAfterMs: times[0] + 60000 - now };
  attempts.delete(group);
  remember(attempts, group, [...times, now]);

  const entry: Entry = {
    until: Infinity,
    result: send(kind, data)
      .catch((): Outcome => "unknown")
      .then((status): Delivery => {
        if (status === "rejected") {
          entry.rejected = true;
          entry.until = Date.now() + 15000;
          return { status, retryAfterMs: 15000 };
        }
        entry.until = Date.now() + (status === "unknown" ? 86400000 : 120000);
        return { status };
      }),
  };
  remember(recent, key, entry);
  return entry.result;
}

async function send(kind: Kind, data: Lead): Promise<Outcome> {
  const key = process.env.WEB3FORMS_ACCESS_KEY;
  if (kind === "popup" && key) {
    const body = new FormData();
    body.set("access_key", key);
    body.set("whatsapp", data.whatsapp);
    body.set("origen", "popup");
    body.set("subject", subjects.popup);
    body.set("botcheck", "");
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      redirect: "error",
      body,
      signal: AbortSignal.timeout(8000),
    });
    const payload = await response.json();
    if (response.ok && payload?.success === true) return "accepted";
    // Only explicit rejection permits fallback. Timeouts and malformed replies are ambiguous.
    if (payload?.success !== false || ![200, 400, 401, 403, 422].includes(response.status))
      return "unknown";
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return "rejected";
  const port = Number(process.env.SMTP_PORT || 465);
  if (port !== 465 && port !== 587) return "rejected";
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.zoho.com",
    port,
    secure: port === 465,
    requireTLS: port === 587,
    disableFileAccess: true,
    disableUrlAccess: true,
    tls: { minVersion: "TLSv1.2" },
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });
  try {
    const result = await transport.sendMail({
      from: `IDENZA Web <${user}>`,
      to: process.env.CONTACT_RECEIVER || user,
      subject: subjects[kind],
      text:
        Object.entries(data)
          .map(([field, value]) => `${field}: ${value || "—"}`)
          .join("\n") +
        "\nFecha: " +
        new Date().toLocaleString("es-PE", { timeZone: "America/Lima" }),
    });
    if (result.accepted.length > 0) return "accepted";
    return result.rejected?.length ? "rejected" : "unknown";
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "command" in error &&
      "responseCode" in error &&
      typeof error.command === "string" &&
      ["MAIL FROM", "RCPT TO", "DATA"].includes(error.command) &&
      typeof error.responseCode === "number" &&
      error.responseCode >= 400 &&
      error.responseCode < 600
    )
      return "rejected";
    return "unknown";
  }
}
