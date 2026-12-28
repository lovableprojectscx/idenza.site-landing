// Preview branch only. No server functions or provider imports, even with live env vars.
import type { Delivery } from "./lead";

export async function blockedPreview(_options: unknown): Promise<Delivery> {
  return { status: "rejected", retryAfterMs: 0 };
}
export const sendDiagnosticEmail = blockedPreview;
export const sendContactEmail = blockedPreview;
export const sendPopupLeadEmail = blockedPreview;
