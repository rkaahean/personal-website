import { twMerge } from "tailwind-merge";
import { formatPostDate } from "@/lib/posts";
import { HEADER_COLOR } from "./colors";

export function Date({ date }: { date: globalThis.Date }) {
  return (
    <time
      dateTime={date.toISOString().slice(0, 10)}
      className={twMerge("shrink-0 text-sm 2xl:text-base", HEADER_COLOR)}
    >
      {formatPostDate(date)}
    </time>
  );
}
