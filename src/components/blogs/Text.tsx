import { twMerge } from "tailwind-merge";
import { BASE_TEXT_COLOR, BODY_TEXT, HEADER_COLOR } from "./colors";

type Props = { children?: React.ReactNode };

export function Heading1({ children }: Props) {
  return (
    <h1
      className={twMerge(
        "text-xl font-bold tracking-tight lg:text-2xl",
        HEADER_COLOR
      )}
    >
      {children}
    </h1>
  );
}

/** Looks like Heading1 but is an h2, for section titles on pages that already have an h1. */
export function SectionHeading({ children }: Props) {
  return (
    <h2
      className={twMerge(
        "text-xl font-bold tracking-tight lg:text-2xl",
        HEADER_COLOR
      )}
    >
      {children}
    </h2>
  );
}

export function Heading2({ children, id }: Props & { id?: string }) {
  return (
    <h2
      id={id}
      className={twMerge(
        "pt-4 text-lg font-bold tracking-tight 2xl:text-xl",
        HEADER_COLOR
      )}
    >
      {children}
    </h2>
  );
}

export function Heading3({ children, id }: Props & { id?: string }) {
  return (
    <h3
      id={id}
      className={twMerge("pt-2 font-bold 2xl:text-lg", BODY_TEXT, HEADER_COLOR)}
    >
      {children}
    </h3>
  );
}

export function BaseText({ children }: Props) {
  return <p className={twMerge(BODY_TEXT, BASE_TEXT_COLOR)}>{children}</p>;
}

export function BaseList({ children }: Props) {
  return (
    <ul className={twMerge("list-disc space-y-1 pl-5", BODY_TEXT, BASE_TEXT_COLOR)}>
      {children}
    </ul>
  );
}

export function NumberList({ children }: Props) {
  return (
    <ol className={twMerge("list-decimal space-y-1 pl-5", BODY_TEXT, BASE_TEXT_COLOR)}>
      {children}
    </ol>
  );
}

export function Table({ children }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className={twMerge("w-full text-left", BODY_TEXT, BASE_TEXT_COLOR)}>
        {children}
      </table>
    </div>
  );
}

export function TableHeading({ children }: Props) {
  return (
    <th className={twMerge("py-1 pr-4 text-left font-semibold", HEADER_COLOR)}>
      {children}
    </th>
  );
}

export function TableDetail({ children }: Props) {
  return <td className="py-1 pr-4 align-top">{children}</td>;
}
