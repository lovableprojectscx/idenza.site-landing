import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { contact, diagnostic, phone, popup, validate } from "./lead";

const sendMail = vi.hoisted(() => vi.fn());
vi.mock("nodemailer", () => ({ default: { createTransport: () => ({ sendMail }) } }));
const request = vi.fn();
const lead = { whatsapp: "9".repeat(9) };
const ok = { status: "accepted" };
const fail = { status: "rejected", retryAfterMs: 15000 };
const unknown = { status: "unknown" };
let deliver: typeof import("./delivery.server").deliver;

beforeEach(async () => {
  vi.resetModules();
  vi.resetAllMocks();
  vi.stubGlobal("fetch", request);
  for (const name of [
    "SMTP_PORT",
    "SMTP_USER",
    "SMTP_PASS",
    "CONTACT_RECEIVER",
    "WEB3FORMS_ACCESS_KEY",
    "VITE_WEB3FORMS_ACCESS_KEY",
  ])
    vi.stubEnv(name, "");
  sendMail.mockResolvedValue({ accepted: ["mock"] });
  deliver = (await import("./delivery.server")).deliver;
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function smtp() {
  vi.stubEnv("SMTP_USER", "mock");
  vi.stubEnv("SMTP_PASS", "mock");
}

it("normalizes Peru phones and rejects malformed or unbounded fields", () => {
  expect(phone.parse("+51 " + lead.whatsapp)).toBe(lead.whatsapp);
  for (const schema of [contact, diagnostic, popup]) {
    for (const whatsapp of ["", "1".repeat(9), "x" + lead.whatsapp, "9".repeat(25), null]) {
      expect(() =>
        validate<unknown>(schema, { whatsapp, ...(schema === popup ? {} : { nombre: "Test" }) }),
      ).toThrow("Datos de contacto inválidos");
    }
  }
  expect(popup.safeParse({ ...lead, origen: "other" }).success).toBe(false);
  for (const nombre of [" ", "a".repeat(101), "a\r\nb"])
    expect(contact.safeParse({ ...lead, nombre }).success).toBe(false);
  expect(contact.safeParse({ ...lead, nombre: "Test", mensaje: "x".repeat(1501) }).success).toBe(
    false,
  );
  expect(diagnostic.safeParse({ ...lead, nombre: "Test", ciudad: "x".repeat(101) }).success).toBe(
    false,
  );
  expect(contact.safeParse({ ...lead, nombre: "Test", email: "extra" }).success).toBe(false);
});

it.each(["contact", "diagnostic", "popup"] as const)(
  "fails closed without provider for %s",
  async (kind) => {
    expect(await deliver(kind, lead)).toEqual(fail);
    expect(request).not.toHaveBeenCalled();
    expect(sendMail).not.toHaveBeenCalled();
  },
);
it("coalesces pending and confirmed submissions", async () => {
  smtp();
  expect(await Promise.all([deliver("popup", lead), deliver("popup", lead)])).toEqual([ok, ok]);
  expect(await deliver("popup", lead)).toEqual(ok);
  expect(sendMail).toHaveBeenCalledTimes(1);
});
it("does not expose SMTP errors or claim success without acceptance", async () => {
  smtp();
  sendMail.mockRejectedValueOnce(new Error("private")).mockResolvedValueOnce({ accepted: [] });
  expect(await deliver("popup", lead)).toEqual(unknown);
  expect(await deliver("contact", lead)).toEqual(unknown);
});
it("prefers confirmed Web3Forms", async () => {
  smtp();
  vi.stubEnv("WEB3FORMS_ACCESS_KEY", "mock");
  request.mockResolvedValue(Response.json({ success: true }));
  expect(await deliver("popup", lead)).toEqual(ok);
  expect(sendMail).not.toHaveBeenCalled();
});
it("falls back once on explicit rejection", async () => {
  smtp();
  vi.stubEnv("WEB3FORMS_ACCESS_KEY", "mock");
  request.mockResolvedValue(Response.json({ success: false }));
  expect(await deliver("popup", lead)).toEqual(ok);
  expect(await deliver("popup", lead)).toEqual(ok);
  expect(request).toHaveBeenCalledTimes(1);
  expect(sendMail).toHaveBeenCalledTimes(1);
});
it.each(["timeout", "invalid", "unknown"])("does not duplicate ambiguous %s", async (mode) => {
  smtp();
  vi.stubEnv("WEB3FORMS_ACCESS_KEY", "mock");
  if (mode === "timeout") request.mockRejectedValue(new Error());
  else request.mockResolvedValue(mode === "invalid" ? new Response("") : Response.json({}));
  expect(await deliver("popup", lead)).toEqual(unknown);
  expect(sendMail).not.toHaveBeenCalled();
});
it("retains uncertainty after acceptance followed by a lost response", async () => {
  vi.useFakeTimers();
  smtp();
  vi.stubEnv("WEB3FORMS_ACCESS_KEY", "mock");
  const accepted = vi.fn();
  request.mockImplementation(async () => {
    accepted();
    await new Promise((resolve) => setTimeout(resolve, 8000));
    throw new Error("timeout");
  });
  const first = deliver("popup", lead);
  await vi.advanceTimersByTimeAsync(8000);
  expect(await first).toEqual(unknown);
  await vi.advanceTimersByTimeAsync(600000);
  expect(await deliver("popup", lead)).toEqual(unknown);
  expect(accepted).toHaveBeenCalledTimes(1);
  expect(sendMail).not.toHaveBeenCalled();
});
it("only permits manual retries after explicit rejection and cooldown", async () => {
  vi.useFakeTimers();
  smtp();
  sendMail.mockResolvedValueOnce({ accepted: [], rejected: ["mock"] });
  expect(await deliver("contact", lead)).toEqual(fail);
  await vi.advanceTimersByTimeAsync(5000);
  expect(await deliver("contact", lead)).toEqual({ status: "cooldown", retryAfterMs: 10000 });
  await vi.advanceTimersByTimeAsync(10000);
  expect(sendMail).toHaveBeenCalledTimes(1);
  expect(await deliver("contact", lead)).toEqual(ok);
});
it("isolates limits and expires them", async () => {
  vi.useFakeTimers();
  smtp();
  for (let i = 0; i < 40; i++)
    expect(await deliver("contact", { whatsapp: String(900000000 + i) })).toEqual(ok);
  for (let i = 0; i < 3; i++)
    expect(await deliver("contact", { ...lead, nombre: String(i) })).toEqual(ok);
  expect(await deliver("diagnostic", lead)).toEqual({ status: "cooldown", retryAfterMs: 60000 });
  await vi.advanceTimersByTimeAsync(60000);
  expect(await deliver("diagnostic", lead)).toEqual(ok);
});
it.each([true, false])("ignores client alias (%s)", async (server) => {
  vi.stubEnv("VITE_WEB3FORMS_ACCESS_KEY", "legacy");
  if (server) vi.stubEnv("WEB3FORMS_ACCESS_KEY", "server");
  request.mockResolvedValue(Response.json({ success: true }));
  if (!server) {
    expect(await deliver("popup", lead)).toEqual(fail);
    expect(request).not.toHaveBeenCalled();
    return;
  }
  expect(await deliver("popup", lead)).toEqual(ok);
  expect(request.mock.calls[0][1].body.get("access_key")).toBe("server");
});
it.each([202, 408, 503])("does not use SMTP on conflicting status %i", async (status) => {
  smtp();
  vi.stubEnv("WEB3FORMS_ACCESS_KEY", "mock");
  request.mockResolvedValue(Response.json({ success: false }, { status }));
  expect(await deliver("popup", lead)).toEqual(unknown);
  expect(sendMail).not.toHaveBeenCalled();
});

it("handles explicit SMTP envelope rejection without disclosing error details", async () => {
  vi.useFakeTimers();
  smtp();
  sendMail.mockRejectedValueOnce({ code: "EENVELOPE", command: "RCPT TO", responseCode: 550 });
  expect(await deliver("contact", lead)).toEqual(fail);
  expect(await deliver("contact", lead)).toEqual({ status: "cooldown", retryAfterMs: 15000 });
});

it("handles final SMTP DATA rejection", async () => {
  smtp();
  sendMail.mockRejectedValueOnce({ code: "EMESSAGE", command: "DATA", responseCode: 554 });
  expect(await deliver("diagnostic", lead)).toEqual(fail);
});
it.each([
  ["accepted", 120000],
  ["unknown", 86400000],
] as const)("expires %s only after its TTL", async (status, ttl) => {
  vi.useFakeTimers();
  smtp();
  if (status === "unknown") sendMail.mockRejectedValue(new Error());
  expect(await deliver("contact", lead)).toEqual({ status });
  await vi.advanceTimersByTimeAsync(ttl - 1);
  expect(await deliver("contact", lead)).toEqual({ status });
  expect(sendMail).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(1);
  await deliver("contact", lead);
  expect(sendMail).toHaveBeenCalledTimes(2);
});
it("requires explicit popup consent and empty trap", () => {
  const data = { ...lead, origen: "popup", consent: true, honeypot: "" };
  expect(popup.safeParse(data).success).toBe(true);
  for (const change of [{ consent: false }, { honeypot: "bot" }, { consent: undefined }])
    expect(popup.safeParse({ ...data, ...change }).success).toBe(false);
});
it("rejects unexpected SMTP ports", async () => {
  smtp();
  vi.stubEnv("SMTP_PORT", "25");
  expect(await deliver("contact", lead)).toEqual(fail);
  expect(sendMail).not.toHaveBeenCalled();
});

it("deduplicates identical diagnostic answers while retaining distinct context", async () => {
  smtp();
  const base = {
    ...lead,
    nombre: "Test",
    objetivo: "video",
    necesidad: "clips",
    material: "listo",
  };
  await expect(deliver("diagnostic", base)).resolves.toEqual(ok);
  await expect(deliver("diagnostic", base)).resolves.toEqual(ok);
  expect(sendMail).toHaveBeenCalledTimes(1);
  expect(sendMail.mock.calls[0][0].text).toContain("objetivo: video");
  expect(sendMail.mock.calls[0][0].text).toContain("necesidad: clips");
  expect(sendMail.mock.calls[0][0].text).toContain("material: listo");
  await expect(deliver("diagnostic", { ...base, material: "parcial" })).resolves.toEqual(ok);
  expect(sendMail).toHaveBeenCalledTimes(2);
  expect(request).not.toHaveBeenCalled();
});
