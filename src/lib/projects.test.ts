import { describe, expect, it } from "vitest";
import { projects } from "./projects";
import { projectIds } from "./seo";
describe("Public project directory", () => {
  it("only links verified public websites", () => {
    expect(Object.keys(projects)).toEqual([...projectIds]);
    expect(
      Object.fromEntries(
        projectIds.filter((id) => projects[id].url).map((id) => [id, projects[id].url]),
      ),
    ).toEqual({
      miraflores: "https://floreriamiraflores.com/",
      gerenciaglobal: "https://www.grupogerenciaglobal.com/",
      vadillo: "https://www.vadillobroker.com/",
    });
  });
});
