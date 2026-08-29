import { Link } from "react-router-dom";
import { Button } from "@shared/ui/atoms/button";
import type { DeepDiveEpisodeSummary } from "../api";

type NextEpisodeNavProps = {
  seriesSlug: string;
  currentTitle: string;
  nextEpisode: DeepDiveEpisodeSummary | null;
};

export function NextEpisodeNav({
  seriesSlug,
  currentTitle,
  nextEpisode,
}: NextEpisodeNavProps) {
  if (!nextEpisode) {
    return (
      <section className="rounded-xl border border-border-default bg-bg-surface p-6 text-center sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-success-500">
          Series complete
        </p>
        <h2 className="mt-2 text-xl font-bold text-text-primary">
          You&apos;ve reached the end of this series
        </h2>
        <p className="mt-2 text-text-secondary">
          Nice work finishing “{currentTitle}”.
        </p>
        <Link to={`/deep-dive/${seriesSlug}`} className="mt-5 inline-block">
          <Button type="button" variant="secondary">
            Back to the start
          </Button>
        </Link>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-border-default bg-bg-surface p-6 sm:p-8">
      <p className="text-sm text-text-secondary">
        You&apos;ve understood “{currentTitle}”.
      </p>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-text-tertiary">
        Next · Episode {String(nextEpisode.episodeNumber).padStart(2, "0")}
      </p>
      <h2 className="mt-1 text-xl font-bold text-text-primary sm:text-2xl">
        {nextEpisode.title}
      </h2>
      {nextEpisode.description ? (
        <p className="mt-2 max-w-2xl text-text-secondary">
          {nextEpisode.description}
        </p>
      ) : null}
      <Link
        to={`/deep-dive/${seriesSlug}/${nextEpisode.slug}`}
        className="mt-5 inline-block"
      >
        <Button type="button" variant="primary">
          Continue →
        </Button>
      </Link>
    </section>
  );
}
