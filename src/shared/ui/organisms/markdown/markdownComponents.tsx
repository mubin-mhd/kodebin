import type { Components } from "react-markdown";

import { MdHeading } from "@shared/ui/atoms/markdown/MdHeading";
import { MdParagraph } from "@shared/ui/atoms/markdown/MdParagraph";
import { MdLink } from "@shared/ui/atoms/markdown/MdLink";
import { MdUl, MdOl, MdLi, MdCheckbox } from "@shared/ui/atoms/markdown/MdList";
import { MdInlineCode } from "@shared/ui/atoms/markdown/MdInlineCode";
import { MdCodeBlock } from "@shared/ui/molecules/markdown/MdCodeBlock";
import { MdBlockquote } from "@shared/ui/molecules/markdown/MdBlockquote";
import {
  MdTable,
  MdThead,
  MdTbody,
  MdTr,
  MdTh,
  MdTd,
} from "@shared/ui/molecules/markdown/MdTable";

export const markdownComponents: Components = {
  // Headings
  h1: (props) => <MdHeading level={1} {...props} />,
  h2: (props) => <MdHeading level={2} {...props} />,
  h3: (props) => <MdHeading level={3} {...props} />,
  h4: (props) => <MdHeading level={4} {...props} />,
  h5: (props) => <MdHeading level={5} {...props} />,
  h6: (props) => <MdHeading level={6} {...props} />,

  // Text
  p: MdParagraph,
  a: MdLink,

  // Lists (input = GFM task-list checkbox)
  ul: MdUl,
  ol: MdOl,
  li: MdLi,
  input: MdCheckbox,

  // Code: fenced blocks arrive as <pre>, so MdCodeBlock renders its own <code>.
  // Anything that reaches `code` here is inline.
  pre: MdCodeBlock,
  code: MdInlineCode,

  // Blocks
  blockquote: MdBlockquote,
  table: MdTable,
  thead: MdThead,
  tbody: MdTbody,
  tr: MdTr,
  th: MdTh,
  td: MdTd,

  // Small elements that don't need their own file
  hr: () => (
    <hr className="my-12 h-px border-0 bg-slate-200 dark:bg-slate-800" />
  ),
  strong: ({ node: _node, className, ...rest }) => (
    <strong
      className={`font-semibold text-slate-950 dark:text-white ${className ?? ""}`}
      {...rest}
    />
  ),
  em: ({ node: _node, ...rest }) => <em className="italic" {...rest} />,
  del: ({ node: _node, ...rest }) => (
    <del className="text-slate-500 dark:text-slate-500" {...rest} />
  ),
  img: ({ node: _node, alt, className, ...rest }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt ?? ""}
      loading="lazy"
      className={`my-2 inline-block h-auto max-w-full rounded-lg ${className ?? ""}`}
      {...rest}
    />
  ),
};
