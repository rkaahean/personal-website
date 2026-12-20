/** Resolve `path` against the configured site so crawlers get absolute URLs. */
export function absoluteUrl(path: string, site: URL | undefined): string {
  if (!site) return path;
  return new URL(path, site).href;
}

export const SITE_NAME = "Ranjan Srinivas";
const DEFAULT_IMAGE = "/og.png";

export function pageTitle(title: string): string {
  return title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
}

const author = (siteUrl: string) =>
  ({ "@type": "Person", name: SITE_NAME, url: siteUrl }) as const;

/** The post's own share image if it has one, else the default, as an absolute URL. */
export function postImage(
  image: string | undefined,
  site: URL | undefined,
  fallback: string = DEFAULT_IMAGE
): string {
  return absoluteUrl(image ?? fallback, site);
}

export function articleJsonLd(post: {
  title: string;
  description: string;
  date: Date;
  url: string;
  image: string;
  siteUrl: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date.toISOString().slice(0, 10),
    image: post.image,
    mainEntityOfPage: post.url,
    author: author(post.siteUrl),
  } as const;
}

export function websiteJsonLd(url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url,
    author: author(url),
  } as const;
}

/** JSON for an inline <script type="application/ld+json">; `<` is escaped. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
