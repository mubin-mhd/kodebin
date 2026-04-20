export type SidebarMode = "expanded" | "collapsed";

export const sidebarModeClasses: Record<SidebarMode, string> = {
    expanded: "w-[260px]",
    collapsed: "w-[72px]"
};

export const sidebarSlots = {
    root: "h-screen border-r border-border-default bg-bg-surface",
    content: "flex h-full flex-col gap-1 p-2",
    sectionTitle: "px-2 py-2 text-xs font-semibold uppercase tracking-wide text-text-tertiary",
    item:
        "group flex items-center gap-3 rounded-md px-3 py-2 text-sm text-text-secondary hover:bg-bg-muted hover:text-text-primary"
} as const;
