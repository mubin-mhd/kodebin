import { useMemo } from "react";
import DOMPurify from "dompurify";
import { cn } from "@design-system/utils";

/** Shared prose styling so BlockNote HTML and plain text read consistently. */
const proseClass = cn(
  "max-w-none text-text-secondary leading-relaxed",
  "[&_h1]:mt-6 [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-text-primary",
  "[&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-text-primary",
  "[&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-text-primary",
  "[&_p]:my-3",
  "[&_a]:text-action-primary [&_a]:underline",
  "[&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6",
  "[&_li]:my-1",
  "[&_code]:rounded [&_code]:bg-bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-sm [&_code]:text-text-primary",
  "[&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-border-subtle [&_pre]:bg-bg-canvas [&_pre]:p-4 [&_pre]:text-sm",
  "[&_blockquote]:my-4 [&_blockquote]:border-l-2 [&_blockquote]:border-border-strong [&_blockquote]:pl-4 [&_blockquote]:italic",
);

type RichTextProps = {
  /** Pre-rendered HTML from the server (BlockNote → blocksToHTMLLossy). */
  html?: string | null;
  /** Plain-text fallback shown when no HTML has been rendered yet. */
  fallbackText?: string;
  className?: string;
};

/**
 * Renders Deep Dive rich text. Prefers server-rendered HTML (sanitised with
 * DOMPurify); otherwise falls back to plain-text paragraphs.
 */
export function RichText({ html, fallbackText, className }: RichTextProps) {
  const safeHtml = useMemo(
    () => (html && html.trim().length > 0 ? DOMPurify.sanitize(html) : null),
    [html],
  );

  if (safeHtml !== null) {
    return (
      <div
        className={cn(proseClass, className)}
        // Sanitised by DOMPurify above.
        dangerouslySetInnerHTML={{ __html: safeHtml }}
      />
    );
  }

  const text = fallbackText ?? "";
  const paragraphs = text
    .split(/\n{2,}/)
    .filter((block) => block.trim().length > 0);

  return (
    <div className={cn(proseClass, className)}>
      {paragraphs.map((paragraph, index) => (
        <p key={index}>
          {paragraph.split("\n").map((line, lineIndex, lines) => (
            <span key={lineIndex}>
              {line}
              {lineIndex < lines.length - 1 ? <br /> : null}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
