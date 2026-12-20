/** Resolve `path` against the configured site so crawlers get absolute URLs. */
export function absoluteUrl(path: string, site: URL | undefined): string {
  if (!site) return path;
  return new URL(path, site).href;
}
