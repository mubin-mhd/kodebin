import ReactMarkdown, { type Options } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import { reindentFences } from "./reindentMarkdown";

import { markdownComponents } from "./markdownComponents";
import "./highlight.css";

const remarkPlugins: Options["remarkPlugins"] = [remarkGfm];
const rehypePlugins: Options["rehypePlugins"] = [
  rehypeSlug,
  [rehypeHighlight, { detect: false, ignoreMissing: true }],
];

export interface MarkdownRendererProps {
  content: any;
  className?: string;
}

export function MarkdownRenderer({
  content,
  className = "",
}: MarkdownRendererProps) {
  return (
    <article
      className={`mx-auto w-full max-w-[44rem] break-words [&>:first-child]:mt-0 [&>:last-child]:mb-0 ${className}`}
    >
      <ReactMarkdown
        remarkPlugins={remarkPlugins}
        rehypePlugins={rehypePlugins}
        components={markdownComponents}
      >
        {reindentFences(content)}
      </ReactMarkdown>
    </article>
  );
}

export default MarkdownRenderer;
