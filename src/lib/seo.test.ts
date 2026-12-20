import { describe, expect, it } from "vitest";
import { absoluteUrl } from "./seo";

describe("absoluteUrl", () => {
  const site = new URL("https://ranjan.dev");

  it("resolves a root-relative path against the site", () => {
    expect(absoluteUrl("/og.png", site)).toBe("https://ranjan.dev/og.png");
  });

  it("leaves absolute URLs alone", () => {
    expect(absoluteUrl("https://cdn.example.com/a.png", site)).toBe(
      "https://cdn.example.com/a.png"
    );
  });

  it("falls back to the path when no site is configured", () => {
    expect(absoluteUrl("/og.png", undefined)).toBe("/og.png");
  });
});
