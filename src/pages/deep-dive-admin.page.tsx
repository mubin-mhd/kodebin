import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@shared/ui/atoms/button";
import { Skeleton, Spinner } from "@shared/ui/atoms/feedback";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { useDocumentMeta } from "@shared/hooks";
import { ArrowRightIcon } from "@shared/ui/icons";
import { cn } from "@design-system/utils";
import {
  deleteEpisode,
  deleteSection,
  deleteSeries,
  fetchAdminSeries,
  fetchAdminSeriesList,
  fetchEpisode,
  type AdminSeriesListItem,
} from "@features/deep-dive/api";
import { EpisodeForm } from "@features/deep-dive/components/EpisodeForm";
import { SeriesForm } from "@features/deep-dive/components/SeriesForm";

const AddSectionForm = lazy(() =>
  import("@features/deep-dive/components/AddSectionForm").then((m) => ({
    default: m.AddSectionForm,
  })),
);

const statusColor: Record<string, string> = {
  PUBLISHED: "text-success-500",
  DRAFT: "text-warning-500",
  ARCHIVED: "text-text-tertiary",
};

function Chevron({ open }: { open: boolean }) {
  return (
    <ArrowRightIcon
      className={cn(
        "h-4 w-4 shrink-0 text-text-tertiary transition-transform",
        open ? "rotate-90" : "",
      )}
    />
  );
}

function EpisodeRow({
  seriesSlug,
  episodeSlug,
  title,
  episodeNumber,
  status,
}: {
  seriesSlug: string;
  episodeSlug: string;
  title: string;
  episodeNumber: number;
  status: string;
}) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [adding, setAdding] = useState(false);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "episode", episodeSlug],
    queryFn: () => fetchEpisode(episodeSlug),
    enabled: open || editing,
    staleTime: 60 * 1000,
  });

  const sections = data
    ? [...data.sections].sort((a, b) => a.position - b.position)
    : [];

  const nextPosition =
    sections.length > 0 ? sections[sections.length - 1].position + 1 : 1;

  const removeSectionMutation = useMutation({
    mutationFn: (id: string) => deleteSection(id),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["admin", "episode", episodeSlug],
      }),
  });

  const removeEpisodeMutation = useMutation({
    mutationFn: () => deleteEpisode(episodeSlug),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin", "series", seriesSlug],
      });
      queryClient.invalidateQueries({ queryKey: ["admin", "series-list"] });
    },
  });

  return (
    <div>
      <div className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-bg-muted">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <Chevron open={open} />
          <span className="text-sm text-text-tertiary">Ep {episodeNumber}</span>
          <span className="flex-1 truncate font-medium text-text-primary">
            {title}
          </span>
          <span
            className={cn(
              "text-[10px] font-bold uppercase tracking-wide",
              statusColor[status] ?? "text-text-tertiary",
            )}
          >
            {status}
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setEditing(true);
          }}
          className="shrink-0 text-sm font-semibold text-action-primary transition-colors hover:text-action-primary-hover"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => {
            if (
              window.confirm(
                `Delete episode "${title}"? This removes all its sections.`,
              )
            ) {
              removeEpisodeMutation.mutate();
            }
          }}
          disabled={removeEpisodeMutation.isPending}
          className="shrink-0 text-sm font-semibold text-danger-700 transition-colors hover:text-danger-500 disabled:opacity-50"
        >
          Delete
        </button>
      </div>

      {editing ? (
        isLoading || !data ? (
          <div className="ml-7 px-3 py-3">
            <Spinner size="sm" />
          </div>
        ) : (
          <EpisodeForm
            mode="edit"
            seriesSlug={seriesSlug}
            episode={data}
            onClose={() => setEditing(false)}
            onSaved={() => setEditing(false)}
          />
        )
      ) : null}

      {open ? (
        <div className="ml-7 mb-2">
          {isLoading ? (
            <div className="px-3 py-3">
              <Spinner size="sm" />
            </div>
          ) : (
            <>
              {sections.length === 0 ? (
                <p className="px-3 py-3 text-sm text-text-tertiary">
                  No sections yet.
                </p>
              ) : (
                <ul>
                  {sections.map((section) => (
                    <li
                      key={section.id}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-bg-muted"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wide text-action-primary">
                        {section.type.replace("_", " ")}
                      </span>
                      <span className="flex-1 truncate text-sm text-text-secondary">
                        {section.title ?? "Untitled section"}
                      </span>
                      <Link
                        to={`/deep-dive/admin/sections/${section.id}`}
                        className="text-sm font-semibold text-action-primary transition-colors hover:text-action-primary-hover"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm("Delete this section?")) {
                            removeSectionMutation.mutate(section.id);
                          }
                        }}
                        disabled={removeSectionMutation.isPending}
                        className="text-sm font-semibold text-danger-700 transition-colors hover:text-danger-500 disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {adding ? (
                <Suspense
                  fallback={
                    <div className="px-3 py-3">
                      <Spinner size="sm" />
                    </div>
                  }
                >
                  <AddSectionForm
                    episodeSlug={episodeSlug}
                    nextPosition={nextPosition}
                    onClose={() => setAdding(false)}
                    onCreated={() => setAdding(false)}
                  />
                </Suspense>
              ) : (
                <button
                  type="button"
                  onClick={() => setAdding(true)}
                  className="mt-1 rounded-lg px-3 py-2 text-sm font-semibold text-action-primary transition-colors hover:text-action-primary-hover"
                >
                  + Add content
                </button>
              )}
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}

function SeriesRow({
  id,
  slug,
  title,
  description,
  imageUrl,
  episodesCount,
}: AdminSeriesListItem) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [addingEpisode, setAddingEpisode] = useState(false);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "series", slug],
    queryFn: () => fetchAdminSeries(slug),
    enabled: open,
    staleTime: 60 * 1000,
  });

  const episodes = data
    ? [...data.episodes].sort((a, b) => a.episodeNumber - b.episodeNumber)
    : [];

  const nextEpisodeNumber =
    episodes.length > 0
      ? Math.max(...episodes.map((episode) => episode.episodeNumber)) + 1
      : 1;

  const removeSeriesMutation = useMutation({
    mutationFn: () => deleteSeries(slug),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin", "series-list"] }),
  });

  return (
    <div className="py-2">
      <div className="group flex w-full items-start gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-bg-surface">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="mt-1 shrink-0"
        >
          <Chevron open={open} />
        </button>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt=""
            className="mt-0.5 h-12 w-12 shrink-0 rounded-lg object-cover"
          />
        ) : null}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="min-w-0 flex-1 text-left"
        >
          <span className="block text-lg font-semibold text-text-primary transition-colors group-hover:text-white">
            {title}
          </span>
          {description ? (
            <span className="mt-0.5 block truncate text-sm text-text-secondary">
              {description}
            </span>
          ) : null}
          <span className="mt-0.5 block text-xs text-text-tertiary">
            {episodesCount} {episodesCount === 1 ? "episode" : "episodes"}
          </span>
        </button>
        <div className="mt-1 flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setEditing((value) => !value)}
            className="text-sm font-semibold text-action-primary transition-colors hover:text-action-primary-hover"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  `Delete series "${title}"? This removes all its episodes and content.`,
                )
              ) {
                removeSeriesMutation.mutate();
              }
            }}
            disabled={removeSeriesMutation.isPending}
            className="text-sm font-semibold text-danger-700 transition-colors hover:text-danger-500 disabled:opacity-50"
          >
            Delete
          </button>
        </div>
      </div>

      {editing ? (
        <SeriesForm
          mode="edit"
          series={{ id, slug, title, description, imageUrl, episodesCount }}
          onClose={() => setEditing(false)}
          onSaved={() => setEditing(false)}
        />
      ) : null}

      {open ? (
        <div className="ml-7 mt-1 space-y-0.5">
          {isLoading ? (
            <div className="px-3 py-3">
              <Spinner size="sm" />
            </div>
          ) : episodes.length === 0 ? (
            <p className="px-3 py-3 text-sm text-text-tertiary">
              No episodes yet.
            </p>
          ) : (
            episodes.map((episode) => (
              <EpisodeRow
                key={episode.slug}
                seriesSlug={slug}
                episodeSlug={episode.slug}
                title={episode.title}
                episodeNumber={episode.episodeNumber}
                status={episode.status}
              />
            ))
          )}

          {addingEpisode ? (
            <EpisodeForm
              mode="create"
              seriesSlug={slug}
              nextEpisodeNumber={nextEpisodeNumber}
              onClose={() => setAddingEpisode(false)}
              onSaved={() => setAddingEpisode(false)}
            />
          ) : (
            <button
              type="button"
              onClick={() => setAddingEpisode(true)}
              className="mt-1 rounded-lg px-3 py-2 text-sm font-semibold text-action-primary transition-colors hover:text-action-primary-hover"
            >
              + Add episode
            </button>
          )}
        </div>
      ) : null}
    </div>
  );
}

function SeriesSkeleton() {
  return (
    <div className="space-y-4" aria-hidden>
      {[0, 1, 2].map((index) => (
        <div key={index} className="px-3 py-3">
          <Skeleton className="h-5 w-1/3" variant="text" />
          <Skeleton className="mt-3 h-4 w-2/3" variant="text" />
        </div>
      ))}
    </div>
  );
}

export function DeepDiveAdminPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [creatingSeries, setCreatingSeries] = useState(false);

  useDocumentMeta({ title: "Deep Dive Admin | Kodebin", noindex: true });

  const { data, isLoading, isError } = useQuery<AdminSeriesListItem[]>({
    queryKey: ["admin", "series-list"],
    queryFn: fetchAdminSeriesList,
    staleTime: 30 * 1000,
  });

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
      isSoon={false}
      containerClassName="bg-bg-muted h-screen min-h-svh h-full"
    >
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 flex items-start justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-action-primary">
              Admin
            </p>
            <h1 className="mt-3 text-3xl font-bold text-text-primary">
              Deep Dive content
            </h1>
            <p className="mt-3 text-text-secondary">
              Expand a series to reach its episodes and sections, then edit the
              rich content with the BlockNote editor.
            </p>
          </div>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => setCreatingSeries((value) => !value)}
            className="shrink-0"
          >
            + New series
          </Button>
        </header>

        {creatingSeries ? (
          <SeriesForm
            mode="create"
            onClose={() => setCreatingSeries(false)}
            onSaved={() => setCreatingSeries(false)}
          />
        ) : null}

        {isLoading ? (
          <SeriesSkeleton />
        ) : isError ? (
          <p className="px-3 py-10 text-text-secondary">
            We couldn&apos;t load the content. Please try again.
          </p>
        ) : !data || data.length === 0 ? (
          <p className="px-3 py-10 text-text-secondary">No series exist yet.</p>
        ) : (
          <div className="mt-4">
            {data.map((series) => (
              <SeriesRow
                key={series.slug}
                id={series.id}
                slug={series.slug}
                title={series.title}
                description={series.description}
                imageUrl={series.imageUrl}
                episodesCount={series.episodesCount}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
