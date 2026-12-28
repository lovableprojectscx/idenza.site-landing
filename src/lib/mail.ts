import { createServerFn } from "@tanstack/react-start";
import { contact, diagnostic, popup, validate } from "./lead";
import { deliver } from "./delivery.server";

export const sendDiagnosticEmail = createServerFn({ method: "POST" })
  .validator((input: unknown) => validate(diagnostic, input))
  .handler(async ({ data }) => deliver("diagnostic", data));

export const sendContactEmail = createServerFn({ method: "POST" })
  .validator((input: unknown) => validate(contact, input))
  .handler(async ({ data }) => deliver("contact", data));

export const sendPopupLeadEmail = createServerFn({ method: "POST" })
  .validator((input: unknown) => validate(popup, input))
  .handler(async ({ data }) => deliver("popup", data));
