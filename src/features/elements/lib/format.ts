import type { ElementType } from "../elements.types";

export function formatCount(value: number): string {
    if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
    if (value >= 1_000) return `${(value / 1_000).toFixed(1).replace(/\.0$/, "")}k`;
    return String(value);
}

const TYPE_LABELS: Record<ElementType, string> = {
    ATOM: "Atom",
    MOLECULE: "Molecule",
    ORGANISM: "Organism",
};

export function typeLabel(type: ElementType): string {
    return TYPE_LABELS[type];
}