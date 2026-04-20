export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export const buttonVariantClasses: Record<ButtonVariant, string> = {
    primary:
        "bg-action-primary text-text-inverse hover:bg-action-primary-hover active:bg-action-primary-active",
    secondary:
        "bg-bg-muted text-text-primary border border-border-default hover:bg-bg-canvas",
    ghost: "bg-transparent text-text-secondary hover:bg-bg-muted active:bg-bg-canvas",
    danger: "bg-danger-500 text-white hover:bg-danger-700 active:bg-danger-700"
};

export const buttonSizeClasses: Record<ButtonSize, string> = {
    sm: "h-8 px-3 text-sm rounded-sm",
    md: "h-10 px-4 text-sm rounded-md",
    lg: "h-12 px-5 text-base rounded-lg"
};

export const buttonStateClasses = {
    focus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2",
    disabled: "disabled:opacity-60 disabled:cursor-not-allowed",
    loading: "cursor-wait"
} as const;
