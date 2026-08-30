import type { ContentBody } from "../api";
import { RichText } from "./RichText";
import { SectionShell } from "./SectionShell";

type ContentSectionProps = {
  title: string | null;
  content: ContentBody;
  /** Server-rendered BlockNote HTML for this section, if any. */
  contentHtml?: string | null;
};

export function ContentSection({
  title,
  content,
  contentHtml,
}: ContentSectionProps) {
  return (
    <SectionShell eyebrow="Content" title={title}>
      <RichText html={contentHtml} />

      {content.keyPoints && content.keyPoints.length > 0 ? (
        <ul className="mt-5 space-y-2">
          {content.keyPoints.map((point, index) => (
            <li key={index} className="flex gap-3 text-text-secondary">
              <span
                aria-hidden
                className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-action-primary"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </SectionShell>
  );
}
