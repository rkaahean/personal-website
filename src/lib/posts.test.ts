import { describe, expect, it } from "vitest";
import {
  filterVisible,
  formatPostDate,
  pickRelated,
  postHref,
  postDateSchema,
  sortByDateDesc,
  toRssItems,
} from "./posts";

const post = (id: string, date: string, data: object = {}) => ({
  id,
  data: { date: new Date(date), ...data },
});

describe("postDateSchema", () => {
  it("accepts ISO dates", () => {
    expect(postDateSchema.parse("2024-01-14").toISOString()).toBe(
      "2024-01-14T00:00:00.000Z"
    );
  });

  it("accepts a Date (YAML parses unquoted ISO dates to Date)", () => {
    const d = new Date("2025-12-14T00:00:00.000Z");
    expect(postDateSchema.parse(d).toISOString()).toBe(d.toISOString());
  });

  it("rejects ambiguous US-style dates", () => {
    expect(() => postDateSchema.parse("01/14/2024")).toThrow();
  });

  it("rejects garbage", () => {
    expect(() => postDateSchema.parse("not a date")).toThrow();
  });
});

describe("formatPostDate", () => {
  it("formats as 'Month D, YYYY' regardless of timezone", () => {
    expect(formatPostDate(new Date("2023-12-28T00:00:00.000Z"))).toBe(
      "December 28, 2023"
    );
    expect(formatPostDate(new Date("2024-01-01T00:00:00.000Z"))).toBe(
      "January 1, 2024"
    );
  });
});

describe("sortByDateDesc", () => {
  it("orders newest first without mutating the input", () => {
    const input = [
      post("a", "2023-07-29"),
      post("c", "2025-11-13"),
      post("b", "2024-01-14"),
    ];
    const sorted = sortByDateDesc(input);
    expect(sorted.map((p) => p.id)).toEqual(["c", "b", "a"]);
    expect(input.map((p) => p.id)).toEqual(["a", "c", "b"]);
  });
});

describe("filterVisible", () => {
  const posts = [
    post("live", "2024-01-01"),
    post("draft", "2024-01-02", { isDraft: true }),
    post("hidden", "2024-01-03", { isHidden: true }),
  ];

  it("hides drafts and hidden posts in production", () => {
    expect(filterVisible(posts, true).map((p) => p.id)).toEqual(["live"]);
  });

  it("shows drafts and hidden posts in development", () => {
    expect(filterVisible(posts, false).map((p) => p.id)).toEqual([
      "live",
      "draft",
      "hidden",
    ]);
  });
});

describe("pickRelated", () => {
  const posts = [post("a", "2024-01-01"), post("b", "2024-01-02"), post("c", "2024-01-03")];

  it("never returns the current post", () => {
    for (const r of [0, 0.34, 0.67, 0.999]) {
      expect(pickRelated(posts, "b", () => r)?.id).not.toBe("b");
    }
  });

  it("is driven by the injected random source", () => {
    expect(pickRelated(posts, "b", () => 0)?.id).toBe("a");
    expect(pickRelated(posts, "b", () => 0.99)?.id).toBe("c");
  });

  it("returns undefined when there is nothing else to read", () => {
    expect(pickRelated([post("a", "2024-01-01")], "a")).toBeUndefined();
    expect(pickRelated([], "a")).toBeUndefined();
  });
});

describe("postHref", () => {
  it("builds absolute paths", () => {
    expect(postHref("blog", "sync_or_swim")).toBe("/blog/sync_or_swim");
    expect(postHref("note", "ai_trap")).toBe("/note/ai_trap");
  });
});

describe("toRssItems", () => {
  it("maps posts to feed items with absolute-path links", () => {
    const items = toRssItems("blog", [
      { id: "a", data: { title: "A", description: "about a", date: new Date("2024-01-14") } },
    ]);
    expect(items).toEqual([
      {
        title: "A",
        description: "about a",
        pubDate: new Date("2024-01-14"),
        link: "/blog/a",
      },
    ]);
  });
});
