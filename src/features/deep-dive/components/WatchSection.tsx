import { Button } from "@shared/ui/atoms/button";
import { Badge } from "@shared/ui/atoms/badge";
import type { WatchContent } from "../api";
import { buildVideoEmbed } from "./content-utils";
import { SectionShell } from "./SectionShell";

type WatchSectionProps = {
  title: string | null;
  content: WatchContent;
};

export function WatchSection({ title, content }: WatchSectionProps) {
  const { embedUrl, watchUrl, platform } = buildVideoEmbed(
    content.platform,
    content.videoUrl,
    content.startSeconds,
  );

  return (
    <SectionShell eyebrow="Watch" title={title}>
      <div className="flex items-center gap-2">
        <Badge
          variant={platform === "youtube" ? "danger" : "neutral"}
          size="sm"
        >
          {platform === "youtube" ? "YouTube" : "TikTok"}
        </Badge>
        <span className="text-sm text-text-tertiary">
          You saw the problem. Now let&apos;s understand why it happens.
        </span>
      </div>

      {content.caption ? (
        <p className="mt-3 text-text-secondary">{content.caption}</p>
      ) : null}

      {embedUrl ? (
        <div className="mt-4 aspect-video w-full overflow-hidden rounded-lg border border-border-subtle bg-black">
          <iframe
            className="h-full w-full"
            src={embedUrl}
            title={title ?? "Deep Dive video"}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block"
        >
          <Button type="button" variant="primary">
            Watch the video
          </Button>
        </a>
      )}
    </SectionShell>
  );
}
