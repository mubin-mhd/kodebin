import { Badge } from "@shared/ui/atoms/badge";
import { Button } from "@shared/ui/atoms/button";
import type { DeepDiveEpisode, DeepDiveSeries } from "../api";

type DeepDiveHeaderProps = {
  series: DeepDiveSeries;
  episode: DeepDiveEpisode;
};

export function DeepDiveHeader({ series, episode }: DeepDiveHeaderProps) {
  return (
    <header className="rounded-xl border border-border-default bg-bg-surface p-6 sm:p-8 md:p-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-text-tertiary">
        {series.title}
      </p>

      <div className="mt-3">
        <Badge variant="info" size="md">
          Episode {String(episode.episodeNumber).padStart(2, "0")}
        </Badge>
      </div>

      <h1 className="mt-4 text-3xl font-bold leading-tight text-text-primary sm:text-4xl">
        {episode.title}
      </h1>

      {episode.description ? (
        <p className="mt-4 max-w-2xl text-lg text-text-secondary">
          {episode.description}
        </p>
      ) : null}

      {episode.videoUrl ? (
        <a
          href={episode.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block"
        >
          <Button type="button" variant="primary">
            Watch the video
          </Button>
        </a>
      ) : null}
    </header>
  );
}
