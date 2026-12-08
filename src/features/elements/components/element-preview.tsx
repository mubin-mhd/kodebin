import { useMemo } from "react";
import { buildPreviewDoc } from "../lib/build-preview-doc";

interface ElementPreviewProps {
  html: string;
  css: string;
  background: string;
  dark: boolean;
  /** true = scripts allowed + clickable (detail page). false = static (cards). */
  interactive: boolean;
  title: string;
  className?: string;
}

export function ElementPreview({
  html,
  css,
  background,
  dark,
  interactive,
  title,
  className = "",
}: ElementPreviewProps) {
  const srcDoc = useMemo(
    () => buildPreviewDoc({ html, css, background, dark }),
    [html, css, background, dark],
  );

  return (
    <iframe
      title={`${title} preview`}
      srcDoc={srcDoc}
      // No allow-same-origin: previewed code cannot touch the parent page.
      sandbox={interactive ? "allow-scripts" : ""}
      loading="lazy"
      tabIndex={interactive ? 0 : -1}
      className={`h-full w-full border-0 ${interactive ? "" : "pointer-events-none"} ${className}`}
    />
  );
}
