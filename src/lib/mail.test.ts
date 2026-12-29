import { describe, it, expect } from "vitest";
import { phone, popup } from "./lead";
import { unlockDelay } from "../hooks/useLeadSubmit";
const validatePeruPhone = (input: string) => phone.safeParse(input).data ?? null;
describe("Lead Capture & Email Notification Tests", () => {
  it("should correctly validate valid 9-digit Peru WhatsApp numbers", () => {
    expect(validatePeruPhone("921585977")).toBe("921585977");
    expect(validatePeruPhone("921 585 977")).toBe("921585977");
    expect(validatePeruPhone("+51 921 585 977")).toBe("921585977");
    expect(validatePeruPhone("51921585977")).toBe("921585977");
  });

  it("should reject invalid phone numbers", () => {
    expect(validatePeruPhone("123456789")).toBeNull(); // Doesn't start with 9
    expect(validatePeruPhone("92158597")).toBeNull(); // Only 8 digits
    expect(validatePeruPhone("921585977123")).toBeNull(); // Too long
    expect(validatePeruPhone("abc")).toBeNull();
  });

  it("validates normalized popup payload before delivery", () => {
    const data = popup.parse({
      whatsapp: "+51 900 000 000",
      origen: "popup",
      consent: true,
      honeypot: "",
    });
    expect(data.whatsapp).toBe("900000000");
  });
  it("zero retry delay still schedules unlock", () => {
    expect(unlockDelay(0)).toBe(1);
    expect(unlockDelay(15000)).toBe(15000);
  });
});
