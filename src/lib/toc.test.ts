import { describe, expect, it } from "vitest";
import { buildToc } from "./toc";

const h = (depth: number, slug: string, text = slug) => ({ depth, slug, text });

describe("buildToc", () => {
  it("keeps only h2 headings, as {href, text}", () => {
    const toc = buildToc([h(1, "title"), h(2, "a"), h(3, "a-1"), h(2, "b"), h(2, "c")]);
    expect(toc).toEqual([
      { href: "#a", text: "a" },
      { href: "#b", text: "b" },
      { href: "#c", text: "c" },
    ]);
  });

  it("returns [] for short posts (fewer than 3 sections)", () => {
    expect(buildToc([h(2, "a"), h(2, "b")])).toEqual([]);
    expect(buildToc([])).toEqual([]);
  });

  it("respects a custom minimum", () => {
    expect(buildToc([h(2, "a"), h(2, "b")], 2)).toHaveLength(2);
  });
});
