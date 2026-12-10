import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { Skeleton } from "@shared/ui/atoms/feedback";
import { useDocumentMeta } from "@shared/hooks";
import { useAuth } from "@hooks/useAuth";
import {
  addFavorite,
  fetchElement,
  recordElementEvent,
  removeFavorite,
} from "@features/elements/api";
import type { ElementDetail } from "@features/elements/elements.types";
import { typeLabel } from "@features/elements/lib/format";
import { downloadReactExport } from "@features/elements/lib/export-react";
import { useDebounce } from "@features/elements/hooks/use-debounce";
import { useCopy } from "@features/elements/hooks/use-copy";
import { ElementPreview } from "@features/elements/components/element-preview";
import { ElementPreviewToolbar } from "@features/elements/components/element-preview-toolbar";
import {
  ElementCodePanel,
  type CodeTab,
} from "@features/elements/components/element-code-panel";
import { ElementActionBar } from "@features/elements/components/element-action-bar";
import { ElementCard } from "@features/elements/components/element-card";
import { ElementStat } from "@features/elements/components/element-stat";
import {
  CopyIcon,
  DownloadArrowIcon,
  EyeIcon,
} from "@features/elements/components/element-icons";

function DetailView({ item }: { item: ElementDetail }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const { copied, copy } = useCopy();

  const [html, setHtml] = useState(item.htmlCode);
  const [css, setCss] = useState(item.cssCode);
  const [tab, setTab] = useState<CodeTab>("html");
  const [background, setBackground] = useState("#e8e8e8");
  const [dark, setDark] = useState(false);
  const [exporting, setExporting] = useState(false);

  const debouncedHtml = useDebounce(html, 300);
  const debouncedCss = useDebounce(css, 300);
  const dirty = html !== item.htmlCode || css !== item.cssCode;

  // Count a view once per page open (the server also dedupes per 24h).
  useEffect(() => {
    void recordElementEvent(item.slug, "view").catch(() => undefined);
  }, [item.slug]);

  const favorite = useMutation({
    mutationFn: (next: boolean) =>
      next ? addFavorite(item.slug) : removeFavorite(item.slug),
    onSuccess: (_data, next) => {
      queryClient.setQueryData<ElementDetail>(
        ["elements", "detail", item.slug],
        (old) => (old ? { ...old, isFavorited: next } : old),
      );
      void queryClient.invalidateQueries({
        queryKey: ["elements", "favorites"],
      });
    },
  });

  const handleToggleFavorite = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    favorite.mutate(!item.isFavorited);
  };

  const handleCopy = async () => {
    const ok = await copy(tab === "html" ? html : css);
    if (ok)
      void recordElementEvent(item.slug, "copy", tab).catch(() => undefined);
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      await downloadReactExport({ title: item.title, html, css });
      void recordElementEvent(item.slug, "download", "react").catch(
        () => undefined,
      );
    } finally {
      setExporting(false);
    }
  };

  const handleToggleDark = () => {
    const next = !dark;
    setDark(next);
    setBackground(next ? "#111111" : "#e8e8e8");
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <Link
          to="/elements"
          className="text-sm text-text-secondary hover:text-text-primary"
        >
          ← All elements
        </Link>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">
              {item.title}
            </h1>
            {item.description ? (
              <p className="mt-2 max-w-2xl text-text-secondary">
                {item.description}
              </p>
            ) : null}
            <p className="mt-2 text-sm text-text-secondary">
              {typeLabel(item.type)} · {item.category}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <ElementStat
              icon={<EyeIcon />}
              value={item.viewCount}
              label="views"
            />
            <ElementStat
              icon={<CopyIcon />}
              value={item.copyCount}
              label="copies"
            />
            <ElementStat
              icon={<DownloadArrowIcon />}
              value={item.downloadCount}
              label="downloads"
            />
          </div>
        </div>
      </div>

      <div className="grid overflow-hidden rounded-2xl border border-border-subtle lg:grid-cols-2">
        <div className="flex min-h-[420px] w-full flex-col">
          <ElementPreviewToolbar
            background={background}
            onBackgroundChange={setBackground}
            dark={dark}
            onToggleDark={handleToggleDark}
          />
          <div className="min-h-[360px] flex-1">
            <ElementPreview
              html={debouncedHtml}
              css={debouncedCss}
              background={background}
              dark={dark}
              interactive
              title={item.title}
            />
          </div>
        </div>

        <ElementCodePanel
          tab={tab}
          onTabChange={setTab}
          html={html}
          css={css}
          onHtmlChange={setHtml}
          onCssChange={setCss}
          dirty={dirty}
          onReset={() => {
            setHtml(item.htmlCode);
            setCss(item.cssCode);
          }}
          copied={copied}
          onCopy={handleCopy}
        />
      </div>

      <ElementActionBar
        isFavorited={item.isFavorited}
        favoritePending={favorite.isPending}
        onToggleFavorite={handleToggleFavorite}
        exporting={exporting}
        onExportReact={handleExport}
      />

      {item.related.length > 0 ? (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-text-primary">
            Related components
          </h2>
          <ul className="grid gap-5 md:grid-cols-2">
            {item.related.map((related) => (
              <ElementCard key={related.slug} item={related} />
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

export function ElementDetailPage() {
  const { slug = "" } = useParams();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["elements", "detail", slug],
    queryFn: () => fetchElement(slug),
    enabled: slug !== "",
    staleTime: 60 * 1000,
  });

  useDocumentMeta({
    title: data ? `${data.title} | Kodebin Elements` : "Elements | Kodebin",
    description:
      data?.description ??
      "Ready-to-use UI component with HTML and CSS source.",
  });

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
      isSoon={false}
      containerClassName="bg-bg-muted min-h-svh h-full"
    >
      {isLoading ? (
        <div className="mx-auto max-w-6xl space-y-4" aria-hidden>
          <Skeleton className="h-8 w-1/3" variant="text" />
          <Skeleton className="h-[420px] w-full rounded-2xl" />
        </div>
      ) : isError || !data ? (
        <div className="mx-auto max-w-3xl py-10 text-text-secondary">
          <p>We couldn&apos;t find that element.</p>
          <Link
            to="/elements"
            className="mt-3 inline-block text-action-primary"
          >
            Back to elements
          </Link>
        </div>
      ) : (
        <DetailView key={data.slug} item={data} />
      )}
    </DashboardLayout>
  );
}
