import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Block } from "@blocknote/core";
import { Button } from "@shared/ui/atoms/button";
import { cn } from "@design-system/utils";
import { BlockNoteEditor } from "./BlockNoteEditor";
import {
  createSection,
  type BlockNoteBlock,
  type DeepDiveSectionType,
} from "../api";

type AddSectionFormProps = {
  episodeSlug: string;
  nextPosition: number;
  onClose: () => void;
  onCreated: () => void;
};

const TYPES: { value: DeepDiveSectionType; label: string }[] = [
  { value: "WATCH", label: "Watch" },
  { value: "CONTENT", label: "Complete Material" },
  { value: "KEY_LESSONS", label: "Key Lessons" },
];

const inputClass =
  "w-full rounded-lg bg-bg-canvas px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:bg-bg-muted";

const linesToArray = (value: string) =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

export function AddSectionForm({
  episodeSlug,
  nextPosition,
  onClose,
  onCreated,
}: AddSectionFormProps) {
  const queryClient = useQueryClient();
  const [type, setType] = useState<DeepDiveSectionType>("CONTENT");
  const [title, setTitle] = useState("");

  const [platform, setPlatform] = useState<"youtube" | "tiktok">("youtube");
  const [videoUrl, setVideoUrl] = useState("");
  const [caption, setCaption] = useState("");

  const [document, setDocument] = useState<Block[] | null>(null);
  const [keyPoints, setKeyPoints] = useState("");

  const [points, setPoints] = useState("");
  const [summary, setSummary] = useState("");

  const mutation = useMutation({
    mutationFn: () => {
      let content: unknown = {};
      let blocksJson: BlockNoteBlock[] | undefined;

      if (type === "WATCH") {
        content = {
          platform,
          videoUrl: videoUrl.trim(),
          caption: caption.trim() || undefined,
        };
      } else if (type === "CONTENT") {
        content = { keyPoints: linesToArray(keyPoints) };
        blocksJson = (document ?? []) as unknown as BlockNoteBlock[];
      } else {
        content = {
          points: linesToArray(points),
          summary: summary.trim() || undefined,
        };
      }

      return createSection(episodeSlug, {
        type,
        title: title.trim() || null,
        position: nextPosition,
        content,
        blocksJson,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin", "episode", episodeSlug],
      });
      onCreated();
    },
  });

  return (
    <div className="mt-2 space-y-4 rounded-xl bg-bg-surface p-4">
      <div className="flex flex-wrap gap-2">
        {TYPES.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setType(option.value)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors",
              type === option.value
                ? "bg-action-primary text-white"
                : "bg-bg-canvas text-text-secondary hover:text-text-primary",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Section title"
        className={inputClass}
      />

      {type === "WATCH" ? (
        <div className="space-y-3">
          <div className="flex gap-2">
            {(["youtube", "tiktok"] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setPlatform(value)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm font-semibold capitalize transition-colors",
                  platform === value
                    ? "bg-action-primary text-white"
                    : "bg-bg-canvas text-text-secondary hover:text-text-primary",
                )}
              >
                {value}
              </button>
            ))}
          </div>
          <input
            type="url"
            value={videoUrl}
            onChange={(event) => setVideoUrl(event.target.value)}
            placeholder="Video URL"
            className={inputClass}
          />
          <input
            type="text"
            value={caption}
            onChange={(event) => setCaption(event.target.value)}
            placeholder="Caption (optional)"
            className={inputClass}
          />
        </div>
      ) : null}

      {type === "CONTENT" ? (
        <div className="space-y-3">
          <div className="overflow-hidden rounded-xl bg-bg-canvas">
            <BlockNoteEditor onChange={setDocument} className="py-3" />
          </div>
          <textarea
            value={keyPoints}
            onChange={(event) => setKeyPoints(event.target.value)}
            placeholder="Key points — one per line (optional)"
            rows={3}
            className={inputClass}
          />
        </div>
      ) : null}

      {type === "KEY_LESSONS" ? (
        <div className="space-y-3">
          <textarea
            value={points}
            onChange={(event) => setPoints(event.target.value)}
            placeholder="Lessons — one per line"
            rows={4}
            className={inputClass}
          />
          <textarea
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            placeholder="Summary (optional)"
            rows={2}
            className={inputClass}
          />
        </div>
      ) : null}

      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="primary"
          size="sm"
          onClick={() => mutation.mutate()}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Adding…" : "Add content"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={onClose}>
          Cancel
        </Button>
        {mutation.isError ? (
          <span className="text-sm text-danger-700">
            {mutation.error instanceof Error
              ? mutation.error.message
              : "Failed to add"}
          </span>
        ) : null}
      </div>
    </div>
  );
}
