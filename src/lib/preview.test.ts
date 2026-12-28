import { expect, it, vi } from "vitest";
import { sendContactEmail, sendDiagnosticEmail, sendPopupLeadEmail } from "./mail";
import server from "../server";

vi.mock("./delivery.server", () => {
  throw Error("Provider imported");
});
it("blocks every preview delivery and rejects POST before dispatch", async () => {
  const network = vi.fn();
  vi.stubGlobal("fetch", network);
  try {
    for (const send of [sendContactEmail, sendDiagnosticEmail, sendPopupLeadEmail]) {
      expect((await send({ data: {} })).status).toBe("rejected");
    }
    const r = await server.fetch(
      new Request("https://preview.invalid/_serverFn/test", { method: "POST" }),
      {},
      {},
    );
    expect(r.status).toBe(405);
    expect(network).not.toHaveBeenCalled();
  } finally {
    vi.unstubAllGlobals();
  }
});
