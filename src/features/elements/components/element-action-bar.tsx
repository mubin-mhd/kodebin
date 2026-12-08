import { useEffect, useRef, useState } from "react";
import { BookmarkIcon, DownloadArrowIcon } from "./element-icons";

interface Props {
  isFavorited: boolean;
  favoritePending: boolean;
  onToggleFavorite: () => void;
  exporting: boolean;
  onExportReact: () => void;
}

export function ElementActionBar({
  isFavorited,
  favoritePending,
  onToggleFavorite,
  exporting,
  onExportReact,
}: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [menuOpen]);

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border-subtle bg-bg-surface px-3 py-2">
      <button
        type="button"
        onClick={onToggleFavorite}
        disabled={favoritePending}
        aria-pressed={isFavorited}
        className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-text-primary hover:bg-bg-muted disabled:opacity-60"
      >
        <BookmarkIcon filled={isFavorited} />
        {isFavorited ? "Saved" : "Save to favorites"}
      </button>

      <span className="hidden h-8 w-px bg-border-subtle sm:block" />

      <button
        type="button"
        disabled
        title="Coming soon"
        className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-text-tertiary"
      >
        Copy to Figma
        <span className="rounded bg-bg-muted px-1.5 py-0.5 text-xs">soon</span>
      </button>

      <div ref={menuRef} className="relative">
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          disabled={exporting}
          className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-text-primary hover:bg-bg-muted disabled:opacity-60"
        >
          <DownloadArrowIcon />
          {exporting ? "Exporting..." : "Export"}
          <span className="text-text-secondary">React ▾</span>
        </button>

        {menuOpen ? (
          <div
            role="menu"
            className="absolute bottom-full left-0 z-10 mb-2 w-56 rounded-xl border border-border-subtle bg-bg-surface p-1 shadow-lg"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                onExportReact();
              }}
              className="block w-full rounded-lg px-3 py-2 text-left text-text-primary hover:bg-bg-muted"
            >
              React (.jsx + .css)
            </button>
            {["Vue", "Svelte"].map((label) => (
              <span
                key={label}
                role="menuitem"
                aria-disabled="true"
                className="block px-3 py-2 text-text-tertiary"
              >
                {label} · soon
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
