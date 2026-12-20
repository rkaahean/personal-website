import { describe, expect, it } from "vitest";
import { clampText, ogCard, ogImagePath } from "./og";

type Node = { type: string; props: { children?: unknown; [k: string]: unknown } };

/** All string leaves of a satori element tree. */
function texts(node: unknown): string[] {
  if (typeof node === "string") return [node];
  if (Array.isArray(node)) return node.flatMap(texts);
  if (node && typeof node === "object" && "props" in node) {
    return texts((node as Node).props.children);
  }
  return [];
}

describe("clampText", () => {
  it("leaves short text alone", () => {
    expect(clampText("Sync or Swim", 40)).toBe("Sync or Swim");
  });

  it("cuts at a word boundary and adds an ellipsis", () => {
    expect(clampText("Practical asyncio patterns for real programs", 25)).toBe(
      "Practical asyncio…"
    );
  });

  it("never exceeds the limit", () => {
    const out = clampText("word ".repeat(100), 30);
    expect(out.length).toBeLessThanOrEqual(30);
    expect(out.endsWith("…")).toBe(true);
  });

  it("hard-cuts a single very long word", () => {
    const out = clampText("x".repeat(100), 10);
    expect(out).toBe("xxxxxxxxx…");
  });
});

describe("ogCard", () => {
  const card = ogCard({
    title: "Sync or Swim",
    description: "Demystifying concurrency in Rust",
    date: new Date("2023-12-28T00:00:00.000Z"),
  });

  it("is a 1200x630-friendly flex container satori can render", () => {
    expect(card.type).toBe("div");
    expect((card.props.style as Record<string, unknown>).display).toBe("flex");
  });

  it("sizes the card with border-box so padding doesn't push the footer off-canvas", () => {
    const style = card.props.style as Record<string, unknown>;
    expect(style.boxSizing).toBe("border-box");
    expect(style.width).toBe(1200);
    expect(style.height).toBe(630);
  });

  it("shows title, description, date and the site name", () => {
    const all = texts(card).join(" | ");
    expect(all).toContain("Sync or Swim");
    expect(all).toContain("Demystifying concurrency in Rust");
    expect(all).toContain("December 28, 2023");
    expect(all).toContain("ranjan.dev");
  });

  it("clamps an overlong title", () => {
    const long = ogCard({
      title: "a very ".repeat(40),
      description: "d",
      date: new Date("2024-01-01"),
    });
    const title = texts(long).find((t) => t.startsWith("a very"))!;
    expect(title.length).toBeLessThanOrEqual(90);
    expect(title.endsWith("…")).toBe(true);
  });
});

describe("ogImagePath", () => {
  it("is the generated card's path for a post", () => {
    expect(ogImagePath("blog", "sync_or_swim")).toBe("/og/blog/sync_or_swim.png");
    expect(ogImagePath("note", "ai_trap")).toBe("/og/note/ai_trap.png");
  });
});
