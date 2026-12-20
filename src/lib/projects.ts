import { z } from "astro/zod";

const GITHUB_REPOS_URL =
  "https://api.github.com/users/rkaahean/repos?type=owner&per_page=100";

const repoSchema = z.object({
  name: z.string(),
  description: z.string().nullable().optional(),
  html_url: z.string(),
  fork: z.boolean(),
  archived: z.boolean(),
  stargazers_count: z.number(),
  pushed_at: z.string().nullable().optional(),
});

export type Projects = {
  repo: string;
  description: string;
  link?: string;
};

type FetchLike = (url: string) => Promise<{
  ok: boolean;
  status?: number;
  json: () => Promise<unknown>;
}>;

/**
 * Top public repos (own, non-fork, non-archived) by stars, then recency.
 * Never throws: a failing network call must not fail the site build, so on any
 * error we warn and return [] (the homepage hides the section when empty).
 */
export async function getProjects(
  number: number,
  fetchImpl: FetchLike = fetch
): Promise<Projects[]> {
  try {
    const res = await fetchImpl(GITHUB_REPOS_URL);
    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);

    const repos = repoSchema.array().parse(await res.json());

    return repos
      .filter((r) => !r.fork && !r.archived)
      .sort(
        (a, b) =>
          b.stargazers_count - a.stargazers_count ||
          Date.parse(b.pushed_at ?? "") - Date.parse(a.pushed_at ?? "")
      )
      .slice(0, number)
      .map((r) => ({
        repo: r.name,
        description: r.description ?? "",
        link: r.html_url,
      }));
  } catch (error) {
    console.warn("[projects] could not load GitHub repos:", error);
    return [];
  }
}
