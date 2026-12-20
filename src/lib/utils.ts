import { getCollection } from "astro:content";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { filterVisible, sortByDateDesc } from "./posts";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function getBlogs() {
  return sortByDateDesc(
    filterVisible(await getCollection("blog"), import.meta.env.PROD)
  );
}

export async function getNotes() {
  return sortByDateDesc(await getCollection("note"));
}
