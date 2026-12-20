import { describe, expect, it, vi } from "vitest";
import { getProjects } from "./projects";

const repo = (name: string, over: object = {}) => ({
  name,
  description: `${name} desc`,
  html_url: `https://github.com/rkaahean/${name}`,
  fork: false,
  archived: false,
  stargazers_count: 0,
  pushed_at: "2024-01-01T00:00:00Z",
  ...over,
});

const ok = (body: unknown) =>
  vi.fn().mockResolvedValue({ ok: true, json: async () => body });

describe("getProjects", () => {
  it("maps GitHub repos to projects", async () => {
    const projects = await getProjects(6, ok([repo("a")]));
    expect(projects).toEqual([
      { repo: "a", description: "a desc", link: "https://github.com/rkaahean/a" },
    ]);
  });

  it("skips forks and archived repos", async () => {
    const projects = await getProjects(
      6,
      ok([repo("fork", { fork: true }), repo("old", { archived: true }), repo("keep")])
    );
    expect(projects.map((p) => p.repo)).toEqual(["keep"]);
  });

  it("orders by stars, then most recently pushed, and limits the count", async () => {
    const projects = await getProjects(
      2,
      ok([
        repo("quiet", { pushed_at: "2023-01-01T00:00:00Z" }),
        repo("fresh", { pushed_at: "2025-01-01T00:00:00Z" }),
        repo("starred", { stargazers_count: 5 }),
      ])
    );
    expect(projects.map((p) => p.repo)).toEqual(["starred", "fresh"]);
  });

  it("tolerates repos without a description", async () => {
    const projects = await getProjects(6, ok([repo("a", { description: null })]));
    expect(projects[0].description).toBe("");
  });

  it("returns [] instead of throwing when the network fails", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const projects = await getProjects(6, vi.fn().mockRejectedValue(new Error("ENOTFOUND")));
    expect(projects).toEqual([]);
    expect(warn).toHaveBeenCalled();
  });

  it("returns [] on a non-OK response (e.g. rate limited)", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const res = vi.fn().mockResolvedValue({ ok: false, status: 403, json: async () => ({}) });
    expect(await getProjects(6, res)).toEqual([]);
  });

  it("returns [] on an unexpected payload", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(await getProjects(6, ok({ message: "nope" }))).toEqual([]);
  });
});
