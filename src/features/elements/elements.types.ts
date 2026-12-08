export type ElementType = "ATOM" | "MOLECULE" | "ORGANISM";
export type ElementSort = "popular" | "newest" | "downloads";
export type ElementEventKind = "view" | "copy" | "download";

export interface ElementItem {
    slug: string;
    title: string;
    description: string | null;
    type: ElementType;
    category: string;
    htmlCode: string;
    cssCode: string;
    viewCount: number;
    copyCount: number;
    downloadCount: number;
    createdAt: string;
}

export interface ElementDetail extends ElementItem {
    isFavorited: boolean;
    related: ElementItem[];
}

export interface ElementListResult {
    elements: ElementItem[];
    total: number;
    page: number;
    pageSize: number;
}