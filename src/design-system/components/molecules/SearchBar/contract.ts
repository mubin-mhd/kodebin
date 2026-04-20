export type SearchBarSize = "sm" | "md";

export const searchBarSizeClasses: Record<SearchBarSize, string> = {
    sm: "h-9",
    md: "h-10"
};

export const searchBarSlots = {
    root: "relative",
    icon: "absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary",
    input: "pl-9 pr-8",
    clear: "absolute right-2 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-secondary"
} as const;
