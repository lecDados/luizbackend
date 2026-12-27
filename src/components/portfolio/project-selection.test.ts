import { describe, expect, it } from "vitest";
import { swapFeaturedProject } from "./project-selection";

describe("troca do projeto em destaque", () => {
  it("promove o card pequeno e devolve o grande ao lugar dele", () => {
    const order = ["1", "2", "3", "4"];
    expect(swapFeaturedProject(order, "3")).toEqual(["3", "2", "1", "4"]);
    expect(order).toEqual(["1", "2", "3", "4"]);
  });

  it("permite continuar as trocas e restaurar o projeto original", () => {
    const first = swapFeaturedProject(["1", "2", "3", "4"], "2");
    const second = swapFeaturedProject(first, "4");
    expect(second).toEqual(["4", "1", "3", "2"]);
    expect(swapFeaturedProject(second, "1")).toEqual(["1", "4", "3", "2"]);
  });
});