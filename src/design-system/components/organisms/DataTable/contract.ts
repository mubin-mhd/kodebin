export const dataTableSlots = {
    root: "overflow-hidden rounded-lg border border-border-default bg-bg-surface",
    toolbar: "flex items-center justify-between gap-2 border-b border-border-subtle px-4 py-3",
    table: "min-w-full text-sm",
    th: "bg-bg-muted px-4 py-3 text-left font-medium text-text-secondary",
    td: "border-t border-border-subtle px-4 py-3 text-text-primary",
    rowHover: "hover:bg-bg-muted/50",
    emptyState: "px-6 py-12 text-center text-sm text-text-tertiary"
} as const;
