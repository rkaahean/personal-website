type Heading = { depth: number; slug: string; text: string };

/**
 * Table-of-contents entries from a post's headings: h2s only, and only when
 * there are at least `minSections` of them (short posts don't need one).
 */
export function buildToc(headings: readonly Heading[], minSections = 3) {
  const sections = headings
    .filter((h) => h.depth === 2)
    .map((h) => ({ href: `#${h.slug}`, text: h.text }));
  return sections.length >= minSections ? sections : [];
}
