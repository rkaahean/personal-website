import { Link } from "./Link";
import {
  BaseList,
  BaseText,
  Heading1,
  Heading2,
  Heading3,
  NumberList,
  Table,
  TableDetail,
  TableHeading,
} from "./Text";

/** The single element → component map used to render every post and note. */
export const mdxComponents = {
  a: Link,
  p: BaseText,
  h1: Heading1,
  h2: Heading2,
  h3: Heading3,
  ol: NumberList,
  ul: BaseList,
  table: Table,
  th: TableHeading,
  td: TableDetail,
};
