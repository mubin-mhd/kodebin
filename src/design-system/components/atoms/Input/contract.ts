export type InputSize = "sm" | "md" | "lg";

export const inputSizeClasses: Record<InputSize, string> = {
    sm: "h-8 px-3 text-sm rounded-sm",
    md: "h-10 px-3 text-sm rounded-md",
    lg: "h-12 px-4 text-base rounded-lg"
};

export const inputStateClasses = {
    base: "w-full border border-border-default bg-bg-surface text-text-primary placeholder:text-text-tertiary",
    hover: "hover:border-border-strong",
    focus:
        "focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-focus focus-visible:ring-offset focus-visible:border-action-primary",
    error: "border-danger-500 focus-visible:ring-danger-500",
    disabled: "disabled:bg-bg-muted disabled:text-text-tertiary disabled:cursor-not-allowed"
} as const;
