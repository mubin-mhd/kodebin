export type ModalSize = "sm" | "md" | "lg" | "xl";

export const modalSizeClasses: Record<ModalSize, string> = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl"
};

export const modalSlots = {
    overlay: "fixed inset-0 z-overlay bg-neutral-950/50",
    content:
        "fixed left-1/2 top-1/2 z-modal w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border-default bg-bg-surface shadow-xl",
    header: "border-b border-border-subtle px-5 py-4",
    body: "px-5 py-4",
    footer: "flex justify-end gap-2 border-t border-border-subtle px-5 py-4"
} as const;
