import { describe, expect, it } from "vitest";
import {
  absoluteUrl,
  articleJsonLd,
  pageTitle,
  serializeJsonLd,
  websiteJsonLd,
} from "./seo";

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

describe("pageTitle", () => {
  it("appends the site name", () => {
    expect(pageTitle("Sync or Swim")).toBe("Sync or Swim | Ranjan Srinivas");
  });

  it("does not repeat the site name when already present", () => {
    expect(pageTitle("Ranjan Srinivas | Software Engineer")).toBe(
      "Ranjan Srinivas | Software Engineer"
    );
  });
});

describe("articleJsonLd", () => {
  const ld = articleJsonLd({
    title: "Sync or Swim",
    description: "Demystifying concurrency in Rust",
    date: new Date("2023-12-28T00:00:00.000Z"),
    url: "https://ranjan.dev/blog/sync_or_swim/",
    image: "https://ranjan.dev/og.png",
  });

  it("describes a BlogPosting", () => {
    expect(ld["@context"]).toBe("https://schema.org");
    expect(ld["@type"]).toBe("BlogPosting");
    expect(ld.headline).toBe("Sync or Swim");
    expect(ld.datePublished).toBe("2023-12-28");
    expect(ld.mainEntityOfPage).toBe("https://ranjan.dev/blog/sync_or_swim/");
    expect(ld.author).toEqual({ "@type": "Person", name: "Ranjan Srinivas", url: "https://ranjan.dev" });
  });
});

describe("websiteJsonLd", () => {
  it("describes the site and its owner", () => {
    const ld = websiteJsonLd("https://ranjan.dev/");
    expect(ld["@type"]).toBe("WebSite");
    expect(ld.url).toBe("https://ranjan.dev/");
    expect(ld.name).toBe("Ranjan Srinivas");
  });
});

describe("serializeJsonLd", () => {
  it("escapes < so a title can't close the script tag", () => {
    const out = serializeJsonLd({ headline: "</script><b>x" });
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out).headline).toBe("</script><b>x");
  });
});
