import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@shared/ui/atoms/button";
import { Skeleton } from "@shared/ui/atoms/feedback";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { useDocumentMeta } from "@shared/hooks";
import { cn } from "@design-system/utils";
import {
  DeepDiveHeader,
  EpisodeList,
  NextEpisodeNav,
} from "@features/deep-dive/components";
import type { DeepDiveSectionType } from "@features/deep-dive/api";
import { useDeepDive } from "@features/deep-dive/useDeepDive";
import MarkdownRenderer from "@shared/ui/organisms/markdown/MarkdownRenderer";

const TAB_ORDER: { type: DeepDiveSectionType; label: string }[] = [
  { type: "WATCH", label: "Watch" },
  { type: "CONTENT", label: "Complete Material" },
  { type: "KEY_LESSONS", label: "Key Lessons" },
];

function DeepDiveSkeleton() {
  return (
    <div className="space-y-6" aria-hidden>
      <div className="rounded-xl border border-border-default bg-bg-surface p-8">
        <Skeleton className="h-4 w-40" variant="text" />
        <Skeleton className="mt-4 h-8 w-3/4" variant="text" />
        <Skeleton className="mt-4 h-4 w-2/3" variant="text" />
      </div>
      {[0, 1, 2].map((index) => (
        <div
          key={index}
          className="rounded-xl border border-border-default bg-bg-surface p-8"
        >
          <Skeleton className="h-4 w-24" variant="text" />
          <Skeleton className="mt-4 h-40 w-full" />
        </div>
      ))}
    </div>
  );
}

function DeepDiveMessage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-border-default bg-bg-surface p-10 text-center">
      <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
      <p className="mt-2 text-text-secondary">{description}</p>
      <Link to="/" className="mt-6 inline-block">
        <Button type="button" variant="primary">
          Back to Home
        </Button>
      </Link>
    </div>
  );
}

export function DeepDivePage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<DeepDiveSectionType>("CONTENT");
  const { seriesSlug = "", episodeSlug } = useParams();

  const {
    series,
    episodes,
    episode,
    nextEpisode,
    isLoading,
    isError,
    notFound,
  } = useDeepDive(seriesSlug, episodeSlug);

  const metaTitle = episode
    ? `${episode.title} | ${series?.title ?? "Deep Dive"} | Kodebin`
    : "Deep Dive | Kodebin";
  const metaDescription =
    episode?.description ??
    series?.description ??
    "A guided technical deep dive into web performance.";

  useDocumentMeta({
    title: metaTitle,
    description: metaDescription,
    noindex: notFound || isError,
  });

  const sortedSections = episode
    ? [...episode.sections].sort((a, b) => a.position - b.position)
    : [];

  const sectionsOfType = (type: DeepDiveSectionType) =>
    sortedSections.filter((section) => section.type === type);

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
      containerClassName="bg-bg-muted min-h-svh h-full"
      isSoon={false}
    >
      {isLoading ? (
        <DeepDiveSkeleton />
      ) : notFound ? (
        <DeepDiveMessage
          title="Deep Dive not found"
          description="This episode doesn't exist or hasn't been published yet."
        />
      ) : isError || !series || !episode ? (
        <DeepDiveMessage
          title="Something went wrong"
          description="We couldn't load this Deep Dive. Please try again."
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_18rem] mx-auto max-w-[1440px] sm:px-8">
          <div className="min-w-0 space-y-6">
            <DeepDiveHeader series={series} episode={episode} />

            {sortedSections.length === 0 ? (
              <div className="rounded-xl border border-border-default bg-bg-surface p-8 text-text-secondary">
                This episode doesn&apos;t have any content yet. Check back soon.
              </div>
            ) : (
              <div>
                <div
                  role="tablist"
                  className="flex gap-1 border-b border-border-subtle"
                >
                  {TAB_ORDER.map((tab) => {
                    const isActive = activeTab === tab.type;
                    return (
                      <button
                        key={tab.type}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.type)}
                        className={cn(
                          "relative px-4 py-2.5 text-sm font-semibold transition-colors",
                          isActive
                            ? "text-text-primary"
                            : "text-text-tertiary hover:text-text-secondary",
                        )}
                      >
                        {tab.label}
                        {isActive ? (
                          <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-action-primary" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-6 rounded-md">
                  {sectionsOfType(activeTab).length === 0 ? (
                    <p className="px-1 text-text-tertiary">Nothing here yet.</p>
                  ) : (
                    sectionsOfType(activeTab).map((section) => {
                      console.log("Rendering section:", section);
                      return (
                        <MarkdownRenderer content={section?.contentHtml} />
                      );
                    })
                  )}
                </div>
              </div>
            )}

            <NextEpisodeNav
              seriesSlug={seriesSlug}
              currentTitle={episode.title}
              nextEpisode={nextEpisode}
            />
          </div>

          {episodes && episodes.length > 0 ? (
            <aside className="lg:sticky lg:top-6 lg:self-start">
              <EpisodeList
                seriesSlug={seriesSlug}
                episodes={episodes}
                currentSlug={episode.slug}
              />
            </aside>
          ) : null}
        </div>
      )}
    </DashboardLayout>
  );
}
