import type { KeyLessonsContent } from "../api";
import { SectionShell } from "./SectionShell";

type KeyLessonsSectionProps = {
  title: string | null;
  content: KeyLessonsContent;
};

export function KeyLessonsSection({ title, content }: KeyLessonsSectionProps) {
  return (
    <SectionShell eyebrow="Key Lessons" title={title}>
      <ol className="space-y-3">
        {content.points.map((point, index) => (
          <li key={index} className="flex gap-3">
            <span className="font-mono text-sm font-bold text-action-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-text-secondary">{point}</span>
          </li>
        ))}
      </ol>

      {content.summary ? (
        <p className="mt-5 border-t border-border-subtle pt-4 text-text-secondary">
          {content.summary}
        </p>
      ) : null}
    </SectionShell>
  );
}
