export type CardVariant = "default" | "interactive" | "elevated";

export const cardVariantClasses: Record<CardVariant, string> = {
    default: "rounded-lg border border-border-default bg-bg-surface",
    interactive: "rounded-lg border border-border-default bg-bg-surface hover:border-border-strong",
    elevated: "rounded-lg border border-border-default bg-bg-surface shadow-md"
};

export const cardSlots = {
    header: "px-4 py-3 border-b border-border-subtle",
    content: "px-4 py-4",
    footer: "px-4 py-3 border-t border-border-subtle"
} as const;
