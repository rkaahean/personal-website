import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { toRssItems } from "@/lib/posts";
import { getBlogs } from "@/lib/utils";

export async function GET(context: APIContext) {
  return rss({
    title: "Ranjan Srinivas",
    description: "Blog posts by Ranjan Srinivas",
    site: context.site!,
    items: toRssItems("blog", await getBlogs()),
  });
}
