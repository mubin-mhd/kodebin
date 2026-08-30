import { useEffect } from "react";
import { Badge } from "@shared/ui/atoms/badge";
import { Button } from "@shared/ui/atoms/button";
import type { DeepDiveEpisode, DeepDiveSeries } from "../api";

type DeepDiveHeaderProps = {
  series: DeepDiveSeries;
  episode: DeepDiveEpisode;
};

export function DeepDiveHeader({ series, episode }: DeepDiveHeaderProps) {
  return (
    <header className="flex items-start gap-2 w-full">
      <div className="flex-1">
        <div className="mt-3">
          <Badge variant="info" size="md">
            {series.title} / Eps{" "}
            {String(episode.episodeNumber).padStart(2, "0")}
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
      </div>
      <Button variant="ghost" size="md" className="border boder default mt-3">
        Watch Video
      </Button>
    </header>
  );
}
