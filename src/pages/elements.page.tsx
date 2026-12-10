import { useState } from "react";
import { useAuth } from "@hooks/useAuth";
import { useAdminAccess } from "@features/elements/hooks/use-admin-access";
import { Link, useSearchParams } from "react-router-dom";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { Skeleton } from "@shared/ui/atoms/feedback";
import { useDocumentMeta } from "@shared/hooks";
import { fetchElements } from "@features/elements/api";
import type { ElementType } from "@features/elements/elements.types";
import { ElementCard } from "@features/elements/components/element-card";
import { ElementsSearchBar } from "@features/elements/components/elements-search-bar";
import {
  ElementsTypeTabs,
  type TabKey,
} from "@features/elements/components/elements-type-tabs";
import { FavoritesIcon } from "@shared/ui/icons/favorite-icon";

const TYPE_BY_TAB: Record<TabKey, ElementType | null> = {
  all: null,
  atom: "ATOM",
  molecule: "MOLECULE",
  organism: "ORGANISM",
};

function isTabKey(value: string): value is TabKey {
  return value in TYPE_BY_TAB;
}

function GridSkeleton() {
  return (
    <ul className="grid gap-5 md:grid-cols-2" aria-hidden>
      {[0, 1, 2, 3].map((index) => (
        <li
          key={index}
          className="rounded-2xl border border-border-subtle bg-bg-surface p-3"
        >
          <Skeleton className="h-44 w-full rounded-xl" />
          <Skeleton className="mt-4 h-5 w-1/2" variant="text" />
          <Skeleton className="mt-3 h-4 w-3/4" variant="text" />
        </li>
      ))}
    </ul>
  );
}

export function ElementsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [params, setParams] = useSearchParams();
  const { user } = useAuth();
  const { data: isAdmin } = useAdminAccess(Boolean(user));

  useDocumentMeta({
    title: "Elements | Kodebin",
    description:
      "Explore reusable UI components, patterns, and ready-to-use source code.",
  });

  const q = params.get("q") ?? "";
  const rawTab = params.get("type") ?? "all";
  const tab: TabKey = isTabKey(rawTab) ? rawTab : "all";
  const page = Math.max(1, Number(params.get("page") ?? 1) || 1);

  const updateParams = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      if (value === null || value === "") next.delete(key);
      else next.set(key, value);
    });
    setParams(next, { replace: true });
  };

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["elements", "list", { q, tab, page }],
    queryFn: () => fetchElements({ q, type: TYPE_BY_TAB[tab], page }),
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });

  const total = data?.total ?? 0;
  const totalPages = data
    ? Math.max(1, Math.ceil(data.total / data.pageSize))
    : 1;

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
      isSoon={false}
      containerClassName="bg-bg-muted min-h-svh h-full"
    >
      <div className="mx-auto max-w-[1440px] sm:px-8">
        <header className="mb-8">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-4xl font-bold text-text-primary">
              Build interfaces <p>With atomic design</p>
            </h1>
            <div className="flex shrink-0 gap-2">
              {isAdmin ? (
                <Link
                  to="/elements/admin"
                  className="rounded-xl border border-border-subtle px-4 py-2 text-sm text-action-primary hover:text-action-primary-hover"
                >
                  Manage
                </Link>
              ) : null}
              <Link
                to="/elements/favorites"
                className="rounded-xl border border-border-subtle px-4 py-2 text-sm text-text-secondary hover:text-text-primary"
              >
                Favorites
              </Link>
            </div>
          </div>
          <p className="mt-3 text-lg text-text-secondary">
            Explore reusable UI components, patterns, and ready-to-use source
            code.
          </p>

          <div className="mt-6 space-y-4">
            <ElementsSearchBar
              value={q}
              onChange={(value) => updateParams({ q: value, page: null })}
            />
            <ElementsTypeTabs
              value={tab}
              onChange={(key) =>
                updateParams({ type: key === "all" ? null : key, page: null })
              }
            />
          </div>
        </header>

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-text-primary">
            Explore Elements
          </h2>
          <span className="text-text-secondary">
            {total} {total === 1 ? "component" : "components"}
          </span>
        </div>

        {isLoading ? (
          <GridSkeleton />
        ) : isError ? (
          <div className="py-10 text-text-secondary">
            <p>We couldn&apos;t load the elements right now.</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-3 rounded-xl bg-action-primary px-4 py-2 text-white"
            >
              Try again
            </button>
          </div>
        ) : !data || data.elements.length === 0 ? (
          <p className="py-10 text-text-secondary">
            {q ? `No components found for "${q}".` : "No components found."}
          </p>
        ) : (
          <>
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {data.elements.map((item) => (
                <ElementCard key={item.slug} item={item} />
              ))}
            </ul>

            {totalPages > 1 ? (
              <nav
                className="mt-8 flex items-center justify-center gap-3"
                aria-label="Pagination"
              >
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => updateParams({ page: String(page - 1) })}
                  className="rounded-xl border border-border-subtle px-4 py-2 text-text-primary disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-text-secondary">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => updateParams({ page: String(page + 1) })}
                  className="rounded-xl border border-border-subtle px-4 py-2 text-text-primary disabled:opacity-40"
                >
                  Next
                </button>
              </nav>
            ) : null}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
