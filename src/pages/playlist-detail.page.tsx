import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Badge } from "@shared/ui/atoms/badge";
import { Button } from "@shared/ui/atoms/button";
import { Skeleton } from "@shared/ui/atoms/feedback";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import {
  usePlaylist,
  usePlaylistShortVideos,
  YoutubeEmbed,
} from "@features/playlists";

function PlaylistDetailSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-72" variant="text" />
      <Skeleton className="h-5 w-56" variant="text" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="space-y-3 rounded-xl border border-border-default bg-bg-surface p-3" key={`video-skeleton-${index}`}>
            <Skeleton className="aspect-[9/16] w-full rounded-xl" />
            <Skeleton className="h-4 w-5/6" variant="text" />
            <Skeleton className="h-3 w-1/3" variant="text" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PlaylistDetailPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const navigate = useNavigate();
  const { playlistId } = useParams();

  const {
    data: playlist,
    error: playlistError,
    isError: isPlaylistError,
    isLoading: isPlaylistLoading,
  } = usePlaylist(playlistId);

  const {
    data: videos = [],
    error: videosError,
    isError: isVideosError,
    isLoading: isVideosLoading,
  } = usePlaylistShortVideos(playlistId);

  const isLoading = isPlaylistLoading || isVideosLoading;
  const isError = isPlaylistError || isVideosError;

  const errorMessage = useMemo(() => {
    if (!isError) {
      return "";
    }

    const maybeError = (playlistError || videosError) as Error | undefined;
    return maybeError?.message || "Failed to load playlist videos.";
  }, [isError, playlistError, videosError]);

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
    >
      <div className="space-y-6 pb-6 sm:space-y-8">
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => navigate("/playlist")} size="sm" type="button" variant="secondary">
            Back to Playlists
          </Button>
          {playlist ? (
            <Button
              onClick={() =>
                window.open(
                  `https://www.youtube.com/playlist?list=${playlist.youtube_playlist_id}`,
                  "_blank",
                  "noopener,noreferrer",
                )
              }
              size="sm"
              type="button"
              variant="primary"
            >
              Open on YouTube
            </Button>
          ) : null}
        </div>

        {isLoading ? (
          <PlaylistDetailSkeleton />
        ) : isError ? (
          <div className="rounded-xl border border-danger/40 bg-danger/10 p-8 text-center">
            <p className="text-lg font-semibold text-danger">Unable to load playlist</p>
            <p className="mt-2 text-sm text-text-secondary">{errorMessage}</p>
          </div>
        ) : !playlist ? (
          <div className="rounded-xl border border-border-default bg-bg-surface p-8 text-center">
            <p className="text-lg font-semibold text-text-primary">Playlist not found</p>
            <p className="mt-2 text-sm text-text-secondary">The playlist may have been removed.</p>
          </div>
        ) : (
          <>
            <header className="relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 px-6 py-8 sm:px-8 sm:py-10">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(56,189,248,0.24),transparent_36%),radial-gradient(circle_at_80%_85%,rgba(234,179,8,0.2),transparent_42%)]" />
              <div className="relative z-10">
                <Badge size="md" variant="info">
                  Shorts Playlist
                </Badge>
                <h1 className="mt-3 text-2xl font-semibold text-white sm:text-4xl">
                  {playlist.title}
                </h1>
                <p className="mt-2 text-sm text-white/75 sm:text-base">
                  Showing only videos under 60 seconds from this playlist.
                </p>
                <p className="mt-1 text-xs font-medium text-white/60 sm:text-sm">
                  Total videos synced: {playlist.video_count}
                </p>
              </div>
            </header>

            {videos.length ? (
              <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {videos.map((video) => (
                  <article className="space-y-3 rounded-xl border border-border-default bg-bg-surface p-3" key={video.id}>
                    <YoutubeEmbed title={video.title} videoId={video.youtube_video_id} />
                    <h2 className="line-clamp-2 text-sm font-semibold text-text-primary sm:text-base">
                      {video.title}
                    </h2>
                    <p className="text-xs text-text-tertiary">
                      Published: {video.published_at ? new Date(video.published_at).toLocaleDateString() : "Unknown"}
                    </p>
                  </article>
                ))}
              </section>
            ) : (
              <section className="rounded-xl border border-border-default bg-bg-surface p-8 text-center">
                <p className="text-lg font-semibold text-text-primary">No Shorts found</p>
                <p className="mt-2 text-sm text-text-secondary">
                  Sync may still be running, or this playlist has no videos under 60 seconds.
                </p>
              </section>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
