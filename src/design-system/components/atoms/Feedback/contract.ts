export const spinnerClasses = {
    sm: "h-4 w-4 border-2",
    md: "h-5 w-5 border-2",
    lg: "h-6 w-6 border-[3px]"
} as const;

export const skeletonClasses = {
    base: "animate-pulse rounded-md bg-bg-muted",
    text: "h-4 w-full",
    block: "h-24 w-full",
    avatar: "h-10 w-10 rounded-full"
} as const;
