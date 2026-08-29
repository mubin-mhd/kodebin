import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@shared/ui/atoms/feedback";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { useDocumentMeta } from "@shared/hooks";
import { ArrowRightIcon } from "@shared/ui/icons";
import { fetchDeepDives, type DeepDiveListItem } from "@features/deep-dive/api";

function ListSkeleton() {
  return (
    <ul className="space-y-2" aria-hidden>
      {[0, 1, 2, 3].map((index) => (
        <li key={index} className="px-4 py-5">
          <Skeleton className="h-5 w-1/2" variant="text" />
          <Skeleton className="mt-3 h-4 w-3/4" variant="text" />
        </li>
      ))}
    </ul>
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
    >
      <div className="mx-auto max-w-3xl">
        <header className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-action-primary">
            Learn by doing
          </p>
          <h1 className="mt-3 text-3xl font-bold text-text-primary">
            Deep Dives
          </h1>
          <p className="mt-3 text-text-secondary">
            Pick a series to explore. Each one walks you from the original idea
            to hands-on code and measured results.
          </p>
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
          <ul className="space-y-1">
            {data.map((item) => (
              <li key={item.slug}>
                <Link
                  to={`/deep-dive/${item.slug}`}
                  className="group flex items-start gap-4 rounded-2xl px-4 py-5 transition-colors hover:bg-bg-surface"
                >
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-semibold text-text-primary transition-colors group-hover:text-white">
                      {item.title}
                    </h2>
                    {item.description ? (
                      <p className="mt-1 text-text-secondary">
                        {item.description}
                      </p>
                    ) : null}
                  </div>
                  <ArrowRightIcon className="mt-1 h-5 w-5 shrink-0 text-text-tertiary transition group-hover:translate-x-1 group-hover:text-text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </DashboardLayout>
  );
}
