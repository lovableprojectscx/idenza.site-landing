import { z } from "zod";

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
export const diagnostic = base.extend({
  negocio: line(160).optional(),
  ciudad: line(100).optional(),
});
export const contact = base.extend({
  mensaje: z
    .string()
    .max(1500)
    .refine((s) => !/\p{Cc}/u.test(s.replace(/[\r\n\t]/g, "")))
    .optional(),
});
export const popup = z.object({ whatsapp: phone, origen: z.literal("popup").optional() }).strict();

// Never expose validation details containing submitted values.
export function validate<T>(schema: z.ZodType<T, z.ZodTypeDef, unknown>, input: unknown): T {
  const parsed = schema.safeParse(input);
  if (!parsed.success) throw new Error("Datos de contacto inválidos");
  return parsed.data;
}

export type Delivery =
  | { status: "accepted" | "unknown" }
  | { status: "rejected" | "cooldown"; retryAfterMs: number };
