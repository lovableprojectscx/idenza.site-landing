import { createServerFn } from "@tanstack/react-start";
import { contact, diagnostic, popup, validate } from "./lead";
import { getRequest } from "@tanstack/react-start/server";
import { canSubmit } from "./release.server";
async function deliver(...args: Parameters<typeof import("./delivery.server").deliver>) {
  if (!canSubmit(getRequest())) throw new Error("Acción bloqueada");
  return (await import("./delivery.server")).deliver(...args);
}

export const sendDiagnosticEmail = createServerFn({ method: "POST" })
  .validator((input: unknown) => validate(diagnostic, input))
  .handler(async ({ data }) => deliver("diagnostic", data));

export const sendContactEmail = createServerFn({ method: "POST" })
  .validator((input: unknown) => validate(contact, input))
  .handler(async ({ data }) => deliver("contact", data));

export const sendPopupLeadEmail = createServerFn({ method: "POST" })
  .validator((input: unknown) => validate(popup, input))
  .handler(async ({ data }) => deliver("popup", { whatsapp: data.whatsapp, origen: data.origen }));
