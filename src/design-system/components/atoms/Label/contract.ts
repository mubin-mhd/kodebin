export type LabelVariant = "default" | "muted" | "required";

export const labelVariantClasses: Record<LabelVariant, string> = {
    default: "text-sm font-medium text-text-secondary",
    muted: "text-sm font-medium text-text-tertiary",
    required: "text-sm font-medium text-text-secondary after:ml-1 after:text-danger-500 after:content-['*']"
};
