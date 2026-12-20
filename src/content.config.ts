import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { postDateSchema } from "@/lib/posts";

const blogCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    date: postDateSchema,
    description: z.string(),
    isDraft: z.boolean().optional().default(false),
    isHidden: z.boolean().optional().default(false),
  }),
});

const noteCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/note" }),
  schema: z.object({
    title: z.string(),
    date: postDateSchema,
    description: z.string(),
  }),
});

export const collections = {
  blog: blogCollection,
  note: noteCollection,
};
