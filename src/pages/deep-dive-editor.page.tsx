import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import type { Block } from "@blocknote/core";
import { Button } from "@shared/ui/atoms/button";
import { Spinner } from "@shared/ui/atoms/feedback";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { useDocumentMeta } from "@shared/hooks";
import { BlockNoteEditor } from "@features/deep-dive/components/BlockNoteEditor";
import {
  fetchSection,
  updateSection,
  type AdminSection,
  type BlockNoteBlock,
} from "@features/deep-dive/api";

export function DeepDiveEditorPage() {
  const { sectionId = "" } = useParams();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [title, setTitle] = useState("");
  const [document, setDocument] = useState<Block[] | null>(null);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useDocumentMeta({ title: "Edit section | Kodebin", noindex: true });

  const sectionQuery = useQuery<AdminSection>({
    queryKey: ["deep-dive", "section", sectionId],
    queryFn: () => fetchSection(sectionId),
    enabled: sectionId.length > 0,
    staleTime: 0,
  });

  useEffect(() => {
    if (sectionQuery.data) {
      setTitle(sectionQuery.data.title ?? "");
    }
  }, [sectionQuery.data]);

  const saveMutation = useMutation({
    mutationFn: () =>
      updateSection(sectionId, {
        title: title.trim().length > 0 ? title.trim() : null,
        blocksJson: (document ?? []) as unknown as BlockNoteBlock[],
      }),
    onSuccess: () => setSavedAt(new Date().toLocaleTimeString()),
  });

  const handleChange = useCallback((doc: Block[]) => {
    setDocument(doc);
    setSavedAt(null);
  }, []);

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
      isSoon={false}
      containerClassName="bg-bg-muted h-screen min-h-svh h-full"
    >
      {sectionQuery.isLoading ? (
        <div className="flex min-h-[60vh] items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : sectionQuery.isError || !sectionQuery.data ? (
        <div className="rounded-xl border border-border-default bg-bg-surface p-10 text-center">
          <h1 className="text-2xl font-bold text-text-primary">
            Section not found
          </h1>
          <p className="mt-2 text-text-secondary">
            This section doesn&apos;t exist or you don&apos;t have access.
          </p>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl space-y-6">
          <div>
            <label
              htmlFor="section-title"
              className="mb-2 block text-xs font-semibold uppercase tracking-wide text-text-tertiary"
            >
              Section title
            </label>
            <input
              id="section-title"
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                setSavedAt(null);
              }}
              placeholder="Untitled section"
              className="w-full rounded-lg border border-border-default bg-bg-surface px-4 py-2 text-text-primary outline-none focus:border-border-strong"
            />
          </div>

          <div className="rounded-xl border border-border-default">
            <BlockNoteEditor
              initialContent={
                (sectionQuery.data.contentJson ?? undefined) as never
              }
              onChange={handleChange}
              className=""
            />
          </div>

          <div className="flex items-center gap-4">
            <Button
              type="button"
              variant="primary"
              onClick={() => saveMutation.mutate()}
              disabled={saveMutation.isPending}
            >
              {saveMutation.isPending ? "Saving…" : "Save"}
            </Button>

            {saveMutation.isError ? (
              <span className="text-sm text-danger-700">
                {saveMutation.error instanceof Error
                  ? saveMutation.error.message
                  : "Failed to save"}
              </span>
            ) : savedAt ? (
              <span className="text-sm text-text-tertiary">
                Saved at {savedAt}
              </span>
            ) : null}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
