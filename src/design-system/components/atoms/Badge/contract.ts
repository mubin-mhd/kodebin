export type BadgeVariant = "neutral" | "success" | "warning" | "danger" | "info";
export type BadgeSize = "sm" | "md";

export const badgeVariantClasses: Record<BadgeVariant, string> = {
    neutral: "bg-neutral-100 text-neutral-700",
    success: "bg-success-100 text-success-700",
    warning: "bg-warning-100 text-warning-700",
    danger: "bg-danger-100 text-danger-700",
    info: "bg-info-100 text-info-700"
};

export const badgeSizeClasses: Record<BadgeSize, string> = {
    sm: "h-5 px-2 text-xs rounded-full",
    md: "h-6 px-2.5 text-xs rounded-full"
};
