import { formatPostDate } from "./posts";

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

// Mirrors the site theme tokens in globals.css.
const PAGE = "#1c1917";
const INK = "#fff8ec"; // champagne
const MUTED = "#848784"; // ecru

const TITLE_MAX = 90;
const DESCRIPTION_MAX = 140;

/** Truncate at a word boundary (or hard-cut a lone long word), ending in "…". */
export function clampText(text: string, max: number): string {
  if (text.length <= max) return text;
  const room = text.slice(0, max - 1);
  const space = room.lastIndexOf(" ");
  return `${(space > 0 ? room.slice(0, space) : room).trimEnd()}…`;
}

export function ogImagePath(collection: "blog" | "note", id: string): string {
  return `/og/${collection}/${id}.png`;
}

function titleSize(title: string): number {
  if (title.length <= 40) return 84;
  if (title.length <= 70) return 68;
  return 56;
}

type Card = {
  type: string;
  props: { style?: Record<string, unknown>; children?: unknown };
};

const el = (
  style: Record<string, unknown>,
  children?: unknown
): Card => ({ type: "div", props: { style, children } });

/** satori element tree for a post's 1200x630 share card. */
export function ogCard(post: { title: string; description: string; date: Date }): Card {
  const title = clampText(post.title, TITLE_MAX);

  return el(
    {
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      width: OG_WIDTH,
      height: OG_HEIGHT,
      boxSizing: "border-box",
      padding: 72,
      backgroundColor: PAGE,
      color: INK,
      fontFamily: "Inter",
    },
    [
      el({ fontSize: 32, fontWeight: 500, color: MUTED }, "ranjan.dev"),
      el({ display: "flex", flexDirection: "column", gap: 28 }, [
        el(
          { fontSize: titleSize(title), fontWeight: 700, lineHeight: 1.12, letterSpacing: -2 },
          title
        ),
        el(
          { fontSize: 32, lineHeight: 1.4, color: MUTED },
          clampText(post.description, DESCRIPTION_MAX)
        ),
      ]),
      el({ display: "flex", justifyContent: "space-between", fontSize: 28 }, [
        el({ color: MUTED }, formatPostDate(post.date)),
        el({ fontWeight: 700 }, "Ranjan Srinivas"),
      ]),
    ]
  );
}
