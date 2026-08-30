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
  const { watchUrl, platform } = buildVideoEmbed(
    content.platform,
    content.videoUrl,
  );

  return (
    <SectionShell eyebrow="Watch" title={title}>
      <div className="flex items-center gap-2">
        <Badge
          variant={platform === "youtube" ? "danger" : "neutral"}
          size="sm"
        >
          {platform === "youtube" ? "YouTube" : "TikTok"} @Kodebin
        </Badge>
      </div>

      {content.caption ? (
        <p className="mt-3 text-text-secondary">{content.caption}</p>
      ) : null}

      <div className="flex justify-center w-full my-10">
        {watchUrl ? (
          <div className="relative mt-4 w-[240px] sm:w-[280px] flex justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 -rotate-[10deg] rounded-lg border border-border-default bg-bg-surface"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 -rotate-[16deg] rounded-lg border border-border-default bg-bg-surface"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 rotate-[14deg] rounded-lg border border-border-default bg-bg-surface"
            />
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg border border-border-subtle bg-black">
              <iframe
                className="h-full w-full absolute z-20"
                src={watchUrl}
                title={title ?? "Deep Dive video"}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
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
      </div>
    </SectionShell>
  );
}
