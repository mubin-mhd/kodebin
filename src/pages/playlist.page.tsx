import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePlaylists } from "@features/playlists";
import { Badge } from "@shared/ui/atoms/badge";
import { Skeleton } from "@shared/ui/atoms/feedback";
import { SearchField } from "@shared/ui/molecules/search-field/search-field";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";

type SortMode = "popular" | "latest" | "az";

function getTopicFromTitle(title: string): string {
  const text = title.toLowerCase();

  if (text.includes("react")) {
    return "Development";
  }

  if (text.includes("debug")) {
    return "Tools";
  }

  if (text.includes("seo")) {
    return "SEO";
  }

  if (text.includes("performance")) {
    return "Performance";
  }

  return "General";
}

function PlaylistGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          className="space-y-3 rounded-xl border border-border-default bg-bg-surface p-4"
          key={`playlist-skeleton-${index}`}
        >
          <Skeleton className="aspect-video w-full rounded-lg" />
          <Skeleton className="h-4 w-3/4" variant="text" />
          <Skeleton className="h-4 w-1/2" variant="text" />
        </div>
      ))}
    </div>
  );
}

export function PlaylistPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const [sortMode, setSortMode] = useState<SortMode>("popular");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { data: playlists = [], error, isError, isLoading } = usePlaylists();

  const topicOptions = useMemo(() => {
    const dynamicTopics = Array.from(
      new Set(playlists.map((playlist) => getTopicFromTitle(playlist.title))),
    );

    return ["All", ...dynamicTopics];
  }, [playlists]);

  const topicSummary = useMemo(() => {
    const buckets = new Map<string, number>();

    for (const playlist of playlists) {
      const topic = getTopicFromTitle(playlist.title);
      buckets.set(topic, (buckets.get(topic) ?? 0) + 1);
    }

    return Array.from(buckets.entries()).map(([topic, count]) => ({
      count,
      topic,
    }));
  }, [playlists]);

  const filteredPlaylists = useMemo(() => {
    const text = query.trim().toLowerCase();

    const byQuery = playlists.filter((playlist) => {
      const matchesTopic =
        selectedTopic === "All" ||
        getTopicFromTitle(playlist.title) === selectedTopic;
      const matchesText = !text || playlist.title.toLowerCase().includes(text);

      return matchesTopic && matchesText;
    });

    const sorted = [...byQuery];

    if (sortMode === "popular") {
      sorted.sort((a, b) => b.video_count - a.video_count);
      return sorted;
    }

    if (sortMode === "latest") {
      sorted.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
      return sorted;
    }

    sorted.sort((a, b) => a.title.localeCompare(b.title));
    return sorted;
  }, [playlists, query, selectedTopic, sortMode]);

  const featuredPlaylists = filteredPlaylists.slice(0, 4);
  const totalVideos = playlists.reduce(
    (total, playlist) => total + playlist.video_count,
    0,
  );

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
    >
      <div className="space-y-6 pb-6 sm:space-y-8">
        <header className="relative overflow-hidden rounded-2xl border border-indigo-400/20 bg-[#060b2a] px-6 py-8 shadow-[0_0_0_1px_rgba(99,102,241,0.12),0_20px_55px_-25px_rgba(37,99,235,0.6)] sm:px-8 sm:py-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_26%,rgba(168,85,247,0.35),transparent_36%),radial-gradient(circle_at_78%_70%,rgba(59,130,246,0.3),transparent_40%)]" />
          <div className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-[2.2rem] bg-gradient-to-br from-rose-400 via-red-500 to-fuchsia-600 opacity-70 blur-2xl" />
          <div className="pointer-events-none absolute right-10 top-8 hidden rounded-2xl border border-white/20 bg-white/5 px-4 py-2 text-white/85 sm:block">
            <span className="text-sm font-bold">Playlist Hub</span>
          </div>

          <div className="relative z-10 flex items-start justify-between gap-5">
            <div>
              <Badge size="md" variant="warning">
                YouTube Shorts Playlists
              </Badge>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Learn in 60 Seconds or Less
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
                Pick a playlist, jump into focused short lessons, and move fast.
                Every click reveals curated Shorts grouped by topic.
              </p>
            </div>

            <div className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-white/15 bg-white/5 sm:flex">
              <svg
                aria-hidden="true"
                className="h-10 w-10 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M21.58 7.19a2.58 2.58 0 0 0-1.82-1.83C18.16 5 12 5 12 5s-6.16 0-7.76.36A2.58 2.58 0 0 0 2.42 7.2C2 8.8 2 12 2 12s0 3.2.42 4.81a2.58 2.58 0 0 0 1.82 1.82C5.84 19 12 19 12 19s6.16 0 7.76-.37a2.58 2.58 0 0 0 1.82-1.82C22 15.2 22 12 22 12s0-3.2-.42-4.81ZM10 15.5v-7l6 3.5-6 3.5Z" />
              </svg>
            </div>
          </div>
        </header>

        <section className="grid grid-cols-2 gap-3 rounded-xl border border-border-default bg-bg-surface p-4 sm:grid-cols-4">
          <div>
            <p className="text-xl font-bold text-text-primary">
              {playlists.length}+
            </p>
            <p className="text-xs text-text-secondary">Playlists</p>
          </div>
          <div>
            <p className="text-xl font-bold text-text-primary">
              {totalVideos}+
            </p>
            <p className="text-xs text-text-secondary">Videos</p>
          </div>
          <div>
            <p className="text-xl font-bold text-text-primary">Shorts</p>
            <p className="text-xs text-text-secondary">Short-Form Focus</p>
          </div>
          <div>
            <p className="text-xl font-bold text-text-primary">Live</p>
            <p className="text-xs text-text-secondary">Sync Ready</p>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-1 flex-col gap-3 lg:flex-row lg:items-center">
              <div className="w-full lg:max-w-[330px]">
                <SearchField
                  onChange={setQuery}
                  onClear={() => setQuery("")}
                  placeholder="Search playlist"
                  value={query}
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {topicOptions.map((topic) => {
                  const isActive = selectedTopic === topic;

                  return (
                    <button
                      className={[
                        "rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm",
                        isActive
                          ? "border-indigo-400/80 bg-indigo-500/30 text-white"
                          : "border-border-default bg-bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary",
                      ].join(" ")}
                      key={topic}
                      onClick={() => setSelectedTopic(topic)}
                      type="button"
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2 self-start rounded-lg border border-border-default bg-bg-surface px-3 py-1.5 xl:self-auto">
              <span className="text-xs font-semibold text-text-secondary sm:text-sm">
                Sort by
              </span>
              <select
                className="bg-transparent text-xs font-semibold text-text-primary outline-none sm:text-sm"
                onChange={(event) =>
                  setSortMode(event.target.value as SortMode)
                }
                value={sortMode}
              >
                <option value="popular">Popular</option>
                <option value="latest">Latest</option>
                <option value="az">A-Z</option>
              </select>
            </div>
          </div>

          {isLoading ? (
            <PlaylistGridSkeleton />
          ) : isError ? (
            <div className="rounded-xl border border-danger/40 bg-danger/10 p-8 text-center">
              <p className="text-lg font-semibold text-danger">
                Unable to load playlists
              </p>
              <p className="mt-2 text-sm text-text-secondary">
                {(error as Error)?.message || "Please try again in a moment."}
              </p>
            </div>
          ) : filteredPlaylists.length ? (
            <>
              <section className="space-y-3">
                <h2 className="text-xl font-semibold text-text-primary">
                  Featured Playlists
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {featuredPlaylists.map((playlist, index) => (
                    <button
                      className="group relative overflow-hidden rounded-xl border border-indigo-400/25 bg-bg-surface text-left shadow-[0_12px_28px_-22px_rgba(99,102,241,0.8)] transition duration-300 hover:-translate-y-0.5 hover:border-indigo-300/50"
                      key={playlist.id}
                      onClick={() => navigate(`/playlist/${playlist.id}`)}
                      style={{ animationDelay: `${index * 50}ms` }}
                      type="button"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-cyan-400/10 to-transparent opacity-80 transition group-hover:opacity-100" />
                      <div className="relative z-10 p-3.5">
                        <div className="overflow-hidden rounded-lg border border-white/10">
                          <img
                            alt={playlist.title}
                            className="aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                            loading="lazy"
                            src={
                              playlist.thumbnail_url ||
                              "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
                            }
                          />
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <Badge size="sm" variant="info">
                            Featured
                          </Badge>
                          <span className="text-xs font-semibold text-text-secondary">
                            {playlist.video_count} videos
                          </span>
                        </div>
                        <h3 className="mt-2 line-clamp-2 text-base font-semibold text-text-primary">
                          {playlist.title}
                        </h3>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </>
          ) : (
            <div className="rounded-xl border border-border-default bg-bg-surface p-8 text-center">
              <p className="text-lg font-semibold text-text-primary">
                No playlist found
              </p>
              <p className="mt-2 text-sm text-text-secondary">
                Try a different keyword, or run a sync to import latest
                playlists.
              </p>
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}
