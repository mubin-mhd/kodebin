import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@shared/ui/atoms/button";
import { cn } from "@design-system/utils";
import { createEpisode, updateEpisode, type DeepDiveEpisode } from "../api";

type EpisodeFormProps =
  | {
      mode: "create";
      seriesSlug: string;
      nextEpisodeNumber: number;
      onClose: () => void;
      onSaved: () => void;
    }
  | {
      mode: "edit";
      seriesSlug: string;
      episode: DeepDiveEpisode;
      onClose: () => void;
      onSaved: () => void;
    };

const STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;

const inputClass =
  "w-full rounded-lg bg-bg-canvas px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:bg-bg-muted";

export function EpisodeForm(props: EpisodeFormProps) {
  const queryClient = useQueryClient();
  const editing = props.mode === "edit";

  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState(editing ? props.episode.title : "");
  const [episodeNumber, setEpisodeNumber] = useState(
    editing ? props.episode.episodeNumber : props.nextEpisodeNumber,
  );
  const [description, setDescription] = useState(
    editing ? (props.episode.description ?? "") : "",
  );
  const [videoUrl, setVideoUrl] = useState(
    editing ? (props.episode.videoUrl ?? "") : "",
  );
  const [status, setStatus] = useState<(typeof STATUSES)[number]>(
    editing ? (props.episode.status as (typeof STATUSES)[number]) : "DRAFT",
  );

  const mutation = useMutation({
    mutationFn: () => {
      if (editing) {
        return updateEpisode(props.episode.slug, {
          title: title.trim(),
          episodeNumber,
          description: description.trim() || null,
          videoUrl: videoUrl.trim() || null,
          status,
        });
      }

      return createEpisode(props.seriesSlug, {
        slug: slug.trim(),
        title: title.trim(),
        episodeNumber,
        description: description.trim() || null,
        videoUrl: videoUrl.trim() || null,
        status,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin", "series", props.seriesSlug],
      });
      queryClient.invalidateQueries({ queryKey: ["admin", "series-list"] });
      if (editing) {
        queryClient.invalidateQueries({
          queryKey: ["admin", "episode", props.episode.slug],
        });
      }
      props.onSaved();
    },
  });

  return (
    <div className="mt-2 space-y-3 rounded-xl bg-bg-surface p-4">
      {!editing ? (
        <input
          type="text"
          value={slug}
          onChange={(event) => setSlug(event.target.value)}
          placeholder="Slug (e.g. what-is-the-event-loop)"
          className={inputClass}
        />
      ) : null}
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Title"
        className={inputClass}
      />
      <input
        type="number"
        min={1}
        value={episodeNumber}
        onChange={(event) => setEpisodeNumber(Number(event.target.value))}
        placeholder="Episode number"
        className={inputClass}
      />
      <textarea
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Description (optional)"
        rows={2}
        className={inputClass}
      />
      <input
        type="url"
        value={videoUrl}
        onChange={(event) => setVideoUrl(event.target.value)}
        placeholder="Video URL (optional)"
        className={inputClass}
      />

      <div className="flex flex-wrap gap-2">
        {STATUSES.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setStatus(value)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-semibold capitalize transition-colors",
              status === value
                ? "bg-action-primary text-white"
                : "bg-bg-canvas text-text-secondary hover:text-text-primary",
            )}
          >
            {value.toLowerCase()}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="primary"
          size="sm"
          onClick={() => mutation.mutate()}
          disabled={
            mutation.isPending || !title.trim() || (!editing && !slug.trim())
          }
        >
          {mutation.isPending
            ? "Saving…"
            : editing
              ? "Save changes"
              : "Add episode"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={props.onClose}>
          Cancel
        </Button>
        {mutation.isError ? (
          <span className="text-sm text-danger-700">
            {mutation.error instanceof Error
              ? mutation.error.message
              : "Failed to save"}
          </span>
        ) : null}
      </div>
    </div>
  );
}
