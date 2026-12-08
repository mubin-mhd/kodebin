import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@shared/ui/atoms/badge";
import { Button } from "@shared/ui/atoms/button";
import { Skeleton } from "@shared/ui/atoms/feedback";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { useDocumentMeta } from "@shared/hooks";
import { ArrowRightIcon, BookIcon } from "@shared/ui/icons";
import type { BadgeVariant } from "@design-system/components/atoms/Badge/contract";
import { fetchDeepDives, type DeepDiveListItem } from "@features/deep-dive/api";

type SeriesStatus = "PUBLISHED" | "DRAFT" | "ARCHIVED";

const statusBadgeVariant: Record<SeriesStatus, BadgeVariant> = {
  PUBLISHED: "success",
  DRAFT: "warning",
  ARCHIVED: "neutral",
};

function resolveStatus(item: DeepDiveListItem): SeriesStatus {
  return (item as { status?: SeriesStatus }).status ?? "PUBLISHED";
}

function ListSkeleton() {
  return (
    <ul className="space-y-4" aria-hidden>
      {[0, 1, 2].map((index) => (
        <li
          key={index}
          className="flex items-start gap-5 rounded-2xl border border-border-subtle bg-bg-surface p-5"
        >
          <Skeleton className="h-16 w-16 rounded-2xl" />
          <div className="flex-1">
            <Skeleton className="h-4 w-20" variant="text" />
            <Skeleton className="mt-3 h-5 w-1/2" variant="text" />
            <Skeleton className="mt-3 h-4 w-3/4" variant="text" />
          </div>
        </li>
      ))}
    </ul>
  );
}

function SeriesCard({ item }: { item: DeepDiveListItem }) {
  const status = resolveStatus(item);

  return (
    <li>
      <Link
        to={`/deep-dive/${item.slug}`}
        className="group flex flex-col sm:flex-row items-center gap-5 rounded-xl border border-border-subtle bg-bg-surface p-5 transition-colors hover:border-action-primary/40"
      >
        {item.imageUrl ? (
          <div className="flex h-24 w-full sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-action-primary to-action-primary-hover text-white">
            <img
              src={item.imageUrl}
              alt=""
              className="h-10 w-10 shrink-0 rounded-xl object-cover"
            />
          </div>
        ) : (
          <div className="flex h-24 w-full sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-action-primary to-action-primary-hover text-white">
            <BookIcon className="h-10 w-10" />
          </div>
        )}

        <div className="min-w-0 w-full sm:flex-1">
          <h2 className="mt-2 text-lg font-semibold text-text-primary transition-colors group-hover:text-white">
            {item.title}
          </h2>
          {item.description ? (
            <p className="mt-1 line-clamp-2 text-text-secondary">
              {item.description}
            </p>
          ) : null}
          <div className="mt-3 flex items-center gap-1.5 text-text-secondary">
            <BookIcon className="h-4 w-4" />
            <span className="text-sm">
              {item.episodesCount}{" "}
              {item.episodesCount === 1 ? "episode" : "episodes"}
            </span>
          </div>
        </div>

        <span className="mt-1 hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle text-text-tertiary transition group-hover:border-action-primary/40 group-hover:text-text-primary">
          <ArrowRightIcon className="h-5 w-5 transition group-hover:translate-x-0.5" />
        </span>
      </Link>
    </li>
  );
}

export function DeepDiveListPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useDocumentMeta({
    title: "Deep Dives | Kodebin",
    description:
      "Guided, hands-on breakdowns of how core web and backend concepts really work.",
  });

  const { data, isLoading, isError } = useQuery<DeepDiveListItem[]>({
    queryKey: ["deep-dive", "list"],
    queryFn: fetchDeepDives,
    staleTime: 5 * 60 * 1000,
  });

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
      isSoon={false}
      containerClassName="bg-bg-muted min-h-svh h-full"
    >
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 flex items-start justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-action-primary">
              Go Beyond the Video
            </p>
            <h1 className="mt-3 text-3xl font-bold text-text-primary">
              Deep Dives
            </h1>
            <p className="mt-3 text-text-secondary">
              Saw something interesting in our TikTok or YouTube? Go deeper.
              Explore the full story through episodes, practical examples, and
              hands-on real-world experiments..
            </p>
          </div>
        </header>

        {isLoading ? (
          <ListSkeleton />
        ) : isError ? (
          <p className="px-4 py-10 text-text-secondary">
            We couldn&apos;t load the deep dives right now. Please try again.
          </p>
        ) : !data || data.length === 0 ? (
          <p className="px-4 py-10 text-text-secondary">
            No deep dives have been published yet. Check back soon.
          </p>
        ) : (
          <ul className="space-y-4">
            {data.map((item) => (
              <SeriesCard key={item.slug} item={item} />
            ))}
          </ul>
        )}
      </div>
    </DashboardLayout>
  );
}
