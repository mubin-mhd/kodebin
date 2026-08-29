import { Link } from "react-router-dom";
import { cn } from "@design-system/utils";
import type { DeepDiveEpisodeSummary } from "../api";

type EpisodeListProps = {
  seriesSlug: string;
  episodes: DeepDiveEpisodeSummary[];
  currentSlug: string | undefined;
};

/** Series overview navigator — lets users jump to any episode. */
export function EpisodeList({
  seriesSlug,
  episodes,
  currentSlug,
}: EpisodeListProps) {
  return (
    <nav
      aria-label="Episodes in this series"
      className="rounded-xl border border-border-default bg-bg-surface p-4 sm:p-5"
    >
      <p className="px-2 text-xs font-bold uppercase tracking-[0.2em] text-text-tertiary">
        In this series
      </p>
      <ul className="mt-3 space-y-1">
        {episodes.map((episode) => {
          const isActive = episode.slug === currentSlug;
          return (
            <li key={episode.slug}>
              <Link
                to={`/deep-dive/${seriesSlug}/${episode.slug}`}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex items-start gap-3 rounded-lg px-2 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-bg-muted text-text-primary"
                    : "text-text-secondary hover:bg-bg-muted",
                )}
              >
                <span className="font-mono text-xs text-text-tertiary">
                  {String(episode.episodeNumber).padStart(2, "0")}
                </span>
                <span className={cn(isActive && "font-semibold")}>
                  {episode.title}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
