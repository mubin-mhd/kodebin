export const dashboardLayoutSlots = {
    root: "grid min-h-screen grid-cols-[260px_1fr] bg-transparent",
    sidebar: "border-r border-border-default bg-bg-surface",
    main: "min-w-0",
    header: "sticky top-0 z-sticky border-b border-border-default bg-bg-surface",
    content: "mx-auto w-full max-w-[1440px] px-4 py-6 md:px-6"
} as const;
