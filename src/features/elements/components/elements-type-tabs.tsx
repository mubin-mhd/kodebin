export const TABS = [
  { key: "all", label: "All" },
  { key: "atom", label: "Atoms" },
  { key: "molecule", label: "Molecules" },
  { key: "organism", label: "Organisms" },
] as const;

export type TabKey = (typeof TABS)[number]["key"];

export function ElementsTypeTabs({
  value,
  onChange,
}: {
  value: TabKey;
  onChange: (key: TabKey) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Element type"
      className="flex flex-wrap gap-2"
    >
      {TABS.map((tab) => {
        const active = tab.key === value;

        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.key)}
            className={`rounded-xl px-5 py-3 text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-action-primary ${
              active
                ? "bg-action-primary text-white"
                : "bg-bg-surface text-text-primary hover:bg-bg-muted/70"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
