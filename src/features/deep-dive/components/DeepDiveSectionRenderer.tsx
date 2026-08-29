import type { DeepDiveSection } from "../api";
import { ContentSection } from "./ContentSection";
import { KeyLessonsSection } from "./KeyLessonsSection";
import { WatchSection } from "./WatchSection";

type DeepDiveSectionRendererProps = {
  section: DeepDiveSection;
};

/**
 * Renders a single section based on its `type`. Add new section types
 * by extending this switch.
 */
export function DeepDiveSectionRenderer({
  section,
}: DeepDiveSectionRendererProps) {
  switch (section.type) {
    case "WATCH":
      return <WatchSection title={section.title} content={section.content} />;
    case "CONTENT":
      return (
        <ContentSection
          title={section.title}
          content={section.content}
          contentHtml={section.contentHtml}
        />
      );
    case "KEY_LESSONS":
      return (
        <KeyLessonsSection title={section.title} content={section.content} />
      );
    default:
      // Unknown/future section type — render nothing rather than crash.
      return null;
  }
}
