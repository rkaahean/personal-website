import { z } from "astro/zod";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Post dates are written as ISO `YYYY-MM-DD` in frontmatter. YAML parses an
 * unquoted ISO date to a Date; a quoted one arrives as a string. Anything else
 * (e.g. ambiguous `01/14/2024`) is rejected so the build fails loudly.
 */
export const postDateSchema = z.union([
  z.date(),
  z
    .string()
    .regex(ISO_DATE, "Use an ISO date: YYYY-MM-DD")
    .transform((s) => new Date(s)),
]).refine((d) => !Number.isNaN(d.getTime()), "Invalid date");

export function formatPostDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

type Dated = { data: { date: Date } };

export function sortByDateDesc<T extends Dated>(posts: readonly T[]): T[] {
  return [...posts].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

type Flagged = { data: { isDraft?: boolean; isHidden?: boolean } };

/** Drafts and hidden posts only show up in development. */
export function filterVisible<T extends Flagged>(
  posts: readonly T[],
  isProduction: boolean
): T[] {
  return posts.filter(
    (p) => !(isProduction && (p.data.isDraft || p.data.isHidden))
  );
}

/** A random post other than `currentId`, or undefined if there isn't one. */
export function pickRelated<T extends { id: string }>(
  posts: readonly T[],
  currentId: string,
  random: () => number = Math.random
): T | undefined {
  const others = posts.filter((p) => p.id !== currentId);
  return others[Math.floor(random() * others.length)];
}

export function postHref(collection: "blog" | "note", id: string): string {
  return `/${collection}/${id}`;
}

type Feedable = {
  id: string;
  data: { title: string; description: string; date: Date };
};

export function toRssItems(collection: "blog" | "note", posts: readonly Feedable[]) {
  return posts.map((p) => ({
    title: p.data.title,
    description: p.data.description,
    pubDate: p.data.date,
    link: postHref(collection, p.id),
  }));
}
