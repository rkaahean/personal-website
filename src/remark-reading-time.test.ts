import { describe, expect, it } from "vitest";
import { remarkReadingTime } from "./remark-reading-time.mjs";

const run = (text: string) => {
  const file = { data: { astro: { frontmatter: {} as Record<string, string> } } };
  remarkReadingTime()({ type: "root", children: [{ type: "text", value: text }] }, file);
  return file.data.astro.frontmatter.readingTime;
};

describe("remarkReadingTime", () => {
  it("writes a friendly estimate to frontmatter", () => {
    expect(run("word ".repeat(500))).toBe("3 min read");
  });

  it("handles very short posts", () => {
    expect(run("hello")).toBe("1 min read");
  });
});
