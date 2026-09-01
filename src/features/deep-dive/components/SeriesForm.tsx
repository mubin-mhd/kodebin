import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@shared/ui/atoms/button";
import { createSeries, updateSeries, type AdminSeriesListItem } from "../api";

type SeriesFormProps =
  | {
      mode: "create";
      onClose: () => void;
      onSaved: () => void;
    }
  | {
      mode: "edit";
      series: AdminSeriesListItem;
      onClose: () => void;
      onSaved: () => void;
    };

const inputClass =
  "w-full rounded-lg bg-bg-canvas px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:bg-bg-muted";

export function SeriesForm(props: SeriesFormProps) {
  const queryClient = useQueryClient();
  const editing = props.mode === "edit";

  const [slug, setSlug] = useState(editing ? props.series.slug : "");
  const [title, setTitle] = useState(editing ? props.series.title : "");
  const [description, setDescription] = useState(
    editing ? (props.series.description ?? "") : "",
  );
  const [imageUrl, setImageUrl] = useState(
    editing ? (props.series.imageUrl ?? "") : "",
  );

  const mutation = useMutation({
    mutationFn: () => {
      if (editing) {
        return updateSeries(props.series.slug, {
          title: title.trim(),
          description: description.trim() || null,
          imageUrl: imageUrl.trim() || null,
        });
      }

      return createSeries({
        slug: slug.trim(),
        title: title.trim(),
        description: description.trim() || null,
        imageUrl: imageUrl.trim() || null,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "series-list"] });
      if (editing) {
        queryClient.invalidateQueries({
          queryKey: ["admin", "series", props.series.slug],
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
          placeholder="Slug (e.g. understanding-the-event-loop)"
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
      <textarea
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Description (optional)"
        rows={2}
        className={inputClass}
      />
      <input
        type="url"
        value={imageUrl}
        onChange={(event) => setImageUrl(event.target.value)}
        placeholder="Image URL (optional)"
        className={inputClass}
      />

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
              : "Create series"}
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
