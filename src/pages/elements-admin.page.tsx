import { useState } from "react";
import { Link } from "react-router-dom";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { Button } from "@shared/ui/atoms/button";
import { Skeleton, Spinner } from "@shared/ui/atoms/feedback";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { useDocumentMeta } from "@shared/hooks";
import { cn } from "@design-system/utils";
import {
  deleteElementRequest,
  fetchAdminElements,
  updateElementStatus,
} from "@features/elements/api";
import type { ElementStatus } from "@features/elements/elements.types";
import { typeLabel } from "@features/elements/lib/format";
import { useAdminAccess } from "@features/elements/hooks/use-admin-access";
import { useDebounce } from "@features/elements/hooks/use-debounce";

const statusColor: Record<ElementStatus, string> = {
  PUBLISHED: "text-success-500",
  DRAFT: "text-warning-500",
  ARCHIVED: "text-text-tertiary",
};

const inputClass =
  "rounded-lg bg-bg-surface px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:bg-bg-canvas";

export function ElementsAdminPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<ElementStatus | "ALL">("ALL");
  const [page, setPage] = useState(1);
  const debouncedQ = useDebounce(q, 300);
  const queryClient = useQueryClient();

  useDocumentMeta({ title: "Elements Admin | Kodebin", noindex: true });

  const access = useAdminAccess();
  const isAdmin = access.data === true;

  const list = useQuery({
    queryKey: ["elements", "admin", "list", { q: debouncedQ, status, page }],
    queryFn: () => fetchAdminElements({ q: debouncedQ, status, page }),
    enabled: isAdmin,
    placeholderData: keepPreviousData,
  });

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: ["elements"] });

  const removeMutation = useMutation({
    mutationFn: (slug: string) => deleteElementRequest(slug),
    onSuccess: refresh,
  });

  const statusMutation = useMutation({
    mutationFn: (input: { slug: string; status: ElementStatus }) =>
      updateElementStatus(input.slug, input.status),
    onSuccess: refresh,
  });

  const total = list.data?.total ?? 0;
  const totalPages = list.data
    ? Math.max(1, Math.ceil(list.data.total / list.data.pageSize))
    : 1;

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
      isSoon={false}
      containerClassName="bg-bg-muted h-screen min-h-svh h-full"
    >
      <div className="mx-auto max-w-4xl">
        {access.isLoading ? (
          <div className="flex min-h-[40vh] items-center justify-center">
            <Spinner size="lg" />
          </div>
        ) : !isAdmin ? (
          <div className="py-10 text-text-secondary">
            <h1 className="text-2xl font-bold text-text-primary">
              Admin access required
            </h1>
            <p className="mt-3">
              Your account isn&apos;t allowed to manage elements.
            </p>
            <Link
              to="/elements"
              className="mt-4 inline-block text-action-primary"
            >
              Back to elements
            </Link>
          </div>
        ) : (
          <>
            <header className="mb-8 flex items-start justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-action-primary">
                  Admin
                </p>
                <h1 className="mt-3 text-3xl font-bold text-text-primary">
                  Elements
                </h1>
                <p className="mt-3 text-text-secondary">
                  Create, edit, publish and remove the components shown in the
                  library.
                </p>
              </div>
              <Link to="/elements/admin/new" className="shrink-0">
                <Button type="button" variant="primary" size="sm">
                  + New element
                </Button>
              </Link>
            </header>

            <div className="mb-4 flex flex-wrap items-center gap-3">
              <input
                type="search"
                value={q}
                onChange={(event) => {
                  setQ(event.target.value);
                  setPage(1);
                }}
                placeholder="Search title, slug or category"
                className={cn(inputClass, "min-w-[220px] flex-1")}
              />
              <select
                value={status}
                onChange={(event) => {
                  setStatus(event.target.value as ElementStatus | "ALL");
                  setPage(1);
                }}
                className={inputClass}
                aria-label="Filter by status"
              >
                <option value="ALL">All statuses</option>
                <option value="PUBLISHED">Published</option>
                <option value="DRAFT">Draft</option>
                <option value="ARCHIVED">Archived</option>
              </select>
              <span className="text-sm text-text-secondary">
                {total} {total === 1 ? "element" : "elements"}
              </span>
            </div>

            {list.isLoading ? (
              <div className="space-y-4" aria-hidden>
                {[0, 1, 2].map((index) => (
                  <Skeleton key={index} className="h-14 w-full rounded-xl" />
                ))}
              </div>
            ) : list.isError ? (
              <p className="py-10 text-text-secondary">
                We couldn&apos;t load the elements. Please try again.
              </p>
            ) : !list.data || list.data.elements.length === 0 ? (
              <p className="py-10 text-text-secondary">No elements match.</p>
            ) : (
              <ul className="divide-y divide-border-subtle rounded-xl bg-bg-surface">
                {list.data.elements.map((element) => (
                  <li
                    key={element.slug}
                    className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-text-primary">
                        {element.title}
                      </p>
                      <p className="truncate text-xs text-text-tertiary">
                        {element.slug} · {typeLabel(element.type)} ·{" "}
                        {element.category} · {element.viewCount} views ·{" "}
                        {element.downloadCount} downloads
                      </p>
                    </div>

                    <span
                      className={cn(
                        "text-[10px] font-bold uppercase tracking-wide",
                        statusColor[element.status],
                      )}
                    >
                      {element.status}
                    </span>

                    <div className="flex items-center gap-3 text-sm font-semibold">
                      <Link
                        to={`/elements/admin/${element.slug}/edit`}
                        className="text-action-primary hover:text-action-primary-hover"
                      >
                        Edit
                      </Link>
                      {element.status === "PUBLISHED" ? (
                        <>
                          <Link
                            to={`/elements/${element.slug}`}
                            className="text-text-secondary hover:text-text-primary"
                          >
                            View
                          </Link>
                          <button
                            type="button"
                            disabled={statusMutation.isPending}
                            onClick={() =>
                              statusMutation.mutate({
                                slug: element.slug,
                                status: "DRAFT",
                              })
                            }
                            className="text-text-secondary hover:text-text-primary disabled:opacity-50"
                          >
                            Unpublish
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          disabled={statusMutation.isPending}
                          onClick={() =>
                            statusMutation.mutate({
                              slug: element.slug,
                              status: "PUBLISHED",
                            })
                          }
                          className="text-success-500 hover:opacity-80 disabled:opacity-50"
                        >
                          Publish
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={removeMutation.isPending}
                        onClick={() => {
                          if (
                            window.confirm(
                              `Delete "${element.title}"? Its favorites and stats are removed too.`,
                            )
                          ) {
                            removeMutation.mutate(element.slug);
                          }
                        }}
                        className="text-danger-700 hover:text-danger-500 disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {totalPages > 1 ? (
              <nav
                className="mt-6 flex items-center justify-center gap-3"
                aria-label="Pagination"
              >
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((value) => value - 1)}
                >
                  Previous
                </Button>
                <span className="text-sm text-text-secondary">
                  Page {page} of {totalPages}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage((value) => value + 1)}
                >
                  Next
                </Button>
              </nav>
            ) : null}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
