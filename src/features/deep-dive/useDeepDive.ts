import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { ApiError } from "@lib/apiClient";
import {
    fetchEpisode,
    fetchEpisodes,
    fetchSeries,
    type DeepDiveEpisode,
    type DeepDiveEpisodeSummary,
    type DeepDiveSeries,
} from "./api";

const STALE_TIME = 5 * 60 * 1000;

function isNotFoundError(error: unknown): boolean {
    return error instanceof ApiError && error.status === 404;
}

export interface UseDeepDiveResult {
    series: DeepDiveSeries | undefined;
    episodes: DeepDiveEpisodeSummary[] | undefined;
    episode: DeepDiveEpisode | undefined;
    currentIndex: number;
    previousEpisode: DeepDiveEpisodeSummary | null;
    nextEpisode: DeepDiveEpisodeSummary | null;
    isLoading: boolean;
    isError: boolean;
    notFound: boolean;
    error: unknown;
}

/**
 * Loads a Deep Dive episode with its series context.
 * When `episodeSlug` is omitted, the first published episode is used.
 */
export function useDeepDive(seriesSlug: string, episodeSlug?: string): UseDeepDiveResult {
    const seriesQuery = useQuery({
        queryKey: ["deep-dive", "series", seriesSlug],
        queryFn: () => fetchSeries(seriesSlug),
        staleTime: STALE_TIME,
        enabled: Boolean(seriesSlug),
        retry: (count, error) => !isNotFoundError(error) && count < 1,
    });

    const episodesQuery = useQuery({
        queryKey: ["deep-dive", "episodes", seriesSlug],
        queryFn: () => fetchEpisodes(seriesSlug),
        staleTime: STALE_TIME,
        enabled: Boolean(seriesSlug),
        retry: (count, error) => !isNotFoundError(error) && count < 1,
    });

    const episodes = episodesQuery.data;

    const currentSlug = useMemo(() => {
        if (episodeSlug) return episodeSlug;
        return episodes?.[0]?.slug;
    }, [episodeSlug, episodes]);

    const episodeQuery = useQuery({
        queryKey: ["deep-dive", "episode", currentSlug],
        queryFn: () => fetchEpisode(currentSlug as string),
        staleTime: STALE_TIME,
        enabled: Boolean(currentSlug),
        retry: (count, error) => !isNotFoundError(error) && count < 1,
    });

    const currentIndex = useMemo(() => {
        if (!episodes || !currentSlug) return -1;
        return episodes.findIndex((item) => item.slug === currentSlug);
    }, [episodes, currentSlug]);

    const previousEpisode =
        currentIndex > 0 && episodes ? episodes[currentIndex - 1] : null;
    const nextEpisode =
        currentIndex >= 0 && episodes && currentIndex < episodes.length - 1
            ? episodes[currentIndex + 1]
            : null;

    const anyNotFound =
        isNotFoundError(seriesQuery.error) ||
        isNotFoundError(episodesQuery.error) ||
        isNotFoundError(episodeQuery.error);

    const isError =
        (seriesQuery.isError && !isNotFoundError(seriesQuery.error)) ||
        (episodesQuery.isError && !isNotFoundError(episodesQuery.error)) ||
        (episodeQuery.isError && !isNotFoundError(episodeQuery.error));

    // Missing series/episode (404), no published episodes, or an episode slug
    // that isn't part of this series.
    const notFound =
        anyNotFound ||
        (episodesQuery.isSuccess && (episodes?.length ?? 0) === 0) ||
        (Boolean(episodeSlug) && episodesQuery.isSuccess && currentIndex === -1);

    const isLoading =
        seriesQuery.isLoading ||
        episodesQuery.isLoading ||
        (Boolean(currentSlug) && episodeQuery.isLoading);

    return {
        series: seriesQuery.data,
        episodes,
        episode: episodeQuery.data,
        currentIndex,
        previousEpisode,
        nextEpisode,
        isLoading,
        isError,
        notFound,
        error: seriesQuery.error ?? episodesQuery.error ?? episodeQuery.error,
    };
}
