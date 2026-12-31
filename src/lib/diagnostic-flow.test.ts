import { describe, expect, it } from "vitest";
import { diagnostic } from "./lead";
import {
  branches,
  getOrientation,
  goals,
  isCompleteAnswers,
  isGoal,
  readiness,
} from "./diagnostic-flow";

const lead = { nombre: "Cliente de prueba", whatsapp: "900000000" };
describe("orientación inicial", () => {
  it.each(goals)("covers every bounded need/readiness combination for %s", (objetivo) => {
    for (const option of branches[objetivo].options) {
      for (const stage of readiness) {
        const answers = { objetivo, necesidad: option.value, material: stage.value };
        expect(isCompleteAnswers(answers)).toBe(true);
        const result = getOrientation(answers);
        expect(result.next).toEqual([option.guidance, stage.guidance]);
        expect(result.answer).toEqual(option.label);
        expect(result.material).toEqual(stage.label);
        expect(result.reason.length).toBeGreaterThan(20);
        expect(diagnostic.parse({ ...lead, ...answers })).toMatchObject(answers);
      }
    }
  });
  it("does not force a sale for an unknown product objective", () => {
    expect(
      getOrientation({ objetivo: "orientacion", necesidad: "productos", material: "orientacion" })
        .service,
    ).toBeNull();
  });
  it("does not recommend filming for video without recordings", () => {
    const result = getOrientation({
      objetivo: "video",
      necesidad: "pendiente",
      material: "orientacion",
    });
    expect(result.next[0]).toContain("no grabación");
    expect(result.detail).toContain("no incluye grabación");
  });
  it("rejects invalid query goals and cross-branch choices", () => {
    expect(isGoal("toString")).toBe(false);
    expect(isGoal(["web"])).toBe(false);
    expect(
      diagnostic.safeParse({ ...lead, objetivo: "web", necesidad: "reels", material: "listo" })
        .success,
    ).toBe(false);
    expect(diagnostic.safeParse({ ...lead, objetivo: "video" }).success).toBe(false);
    expect(diagnostic.safeParse({ ...lead, necesidad: "clips", material: "listo" }).success).toBe(
      false,
    );
    expect(
      diagnostic.safeParse({
        ...lead,
        objetivo: "video",
        necesidad: "clips",
        material: "listo",
        email: "extra",
      }).success,
    ).toBe(false);
    expect(
      diagnostic.safeParse({
        ...lead,
        objetivo: "video",
        necesidad: "a".repeat(33),
        material: "listo",
      }).success,
    ).toBe(false);
    expect(
      diagnostic.safeParse({ ...lead, objetivo: "video", necesidad: "clips\n", material: "listo" })
        .success,
    ).toBe(false);
  });
  it("keeps the existing contact-only diagnostic contract", () => {
    expect(diagnostic.safeParse(lead).success).toBe(true);
  });
});
