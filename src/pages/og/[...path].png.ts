import { renderOgPng } from "@/lib/og-render";
import { getBlogs, getNotes } from "@/lib/utils";
import type { APIRoute, GetStaticPaths } from "astro";

export const getStaticPaths = (async () => {
  const [blogs, notes] = await Promise.all([getBlogs(), getNotes()]);
  return [
    ...blogs.map((post) => ({ params: { path: `blog/${post.id}` }, props: { post } })),
    ...notes.map((post) => ({ params: { path: `note/${post.id}` }, props: { post } })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { title, description, date } = props.post.data;
  const png = await renderOgPng({ title, description, date });
  return new Response(png, { headers: { "Content-Type": "image/png" } });
};
