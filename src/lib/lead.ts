import { z } from "zod";
import { goals, isCompleteAnswers, readiness } from "./diagnostic-flow";

// Avoid the dynamic-code capability probe under the preview CSP.
z.config({ jitless: true });

export const phone = z
  .string()
  .max(24)
  .trim()
  .transform((value) => value.replace(/[ -]/g, ""))
  .pipe(z.string().regex(/^(?:\+?51)?9\d{8}$/))
  .transform((value) => value.slice(-9));

const line = (length: number) =>
  z
    .string()
    .max(length)
    .regex(/^[^\p{Cc}\p{Zl}\p{Zp}]*$/u)
    .trim();
const base = z.object({ nombre: line(100).min(1), whatsapp: phone }).strict();
export const diagnostic = base
  .extend({
    negocio: line(160).optional(),
    ciudad: line(100).optional(),
    objetivo: z.enum(goals).optional(),
    necesidad: z
      .string()
      .max(32)
      .regex(/^[a-z]+$/)
      .optional(),
    material: z.enum(readiness.map((item) => item.value)).optional(),
  })
  .refine(
    (data) =>
      (data.objetivo === undefined &&
        data.necesidad === undefined &&
        data.material === undefined) ||
      isCompleteAnswers(data),
    { message: "Orientación incompleta o inválida" },
  );
export const contact = base.extend({
  mensaje: z
    .string()
    .max(1500)
    .refine((s) => !/\p{Cc}/u.test(s.replace(/[\r\n\t]/g, "")))
    .optional(),
});
export const popup = z
  .object({
    whatsapp: phone,
    origen: z.literal("popup"),
    consent: z.literal(true),
    honeypot: z.literal(""),
  })
  .strict();

// Never expose validation details containing submitted values.
export function validate<T>(schema: z.ZodType<T>, input: unknown): T {
  const parsed = schema.safeParse(input);
  if (!parsed.success) throw new Error("Datos de contacto inválidos");
  return parsed.data;
}

export type Delivery =
  { status: "accepted" | "unknown" } | { status: "rejected" | "cooldown"; retryAfterMs: number };
