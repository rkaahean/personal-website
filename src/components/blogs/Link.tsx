import { twMerge } from "tailwind-merge";
import { BASE_TEXT_COLOR } from "./colors";

export function Link({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={twMerge(
        "rounded-sm font-medium underline underline-offset-4",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne",
        BASE_TEXT_COLOR
      )}
    >
      {children}
    </a>
  );
}
