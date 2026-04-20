export const dropdownSlots = {
    trigger: "inline-flex items-center gap-2",
    content: "z-dropdown min-w-48 rounded-md border border-border-default bg-bg-surface p-1 shadow-md",
    item:
        "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-text-secondary hover:bg-bg-muted hover:text-text-primary focus-visible:outline-none",
    separator: "my-1 h-px bg-border-subtle"
} as const;
