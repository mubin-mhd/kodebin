import { MoonIcon, SunIcon } from "./element-icons";

interface Props {
  background: string;
  onBackgroundChange: (value: string) => void;
  dark: boolean;
  onToggleDark: () => void;
}

export function ElementPreviewToolbar({
  background,
  onBackgroundChange,
  dark,
  onToggleDark,
}: Props) {
  const valid = /^#[0-9a-fA-F]{6}$/.test(background);

  return (
    <div className="flex items-center justify-end gap-3 border-b border-border-subtle bg-bg-surface px-4 py-3">
      <input
        aria-label="Preview background color (hex)"
        value={background}
        onChange={(event) => onBackgroundChange(event.target.value)}
        maxLength={7}
        spellCheck={false}
        className="w-24 rounded-md bg-bg-muted px-2 py-1 text-right font-mono text-sm text-text-primary outline-none focus:ring-2 focus:ring-action-primary"
      />
      <button
        type="button"
        role="switch"
        aria-checked={dark}
        aria-label="Toggle dark preview canvas"
        onClick={onToggleDark}
        className="inline-flex h-9 items-center gap-2 rounded-full bg-bg-muted px-3 text-text-secondary hover:text-text-primary"
      >
        {dark ? <MoonIcon /> : <SunIcon />}
      </button>
      <input
        type="color"
        aria-label="Pick preview background"
        value={valid ? background : "#e8e8e8"}
        onChange={(event) => onBackgroundChange(event.target.value)}
        className="h-9 w-9 cursor-pointer rounded-md border border-border-subtle bg-transparent p-0.5"
      />
    </div>
  );
}
