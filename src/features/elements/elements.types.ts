export type ElementType = "ATOM" | "MOLECULE" | "ORGANISM";
export type ElementSort = "popular" | "newest" | "downloads";
export type ElementEventKind = "view" | "copy" | "download";
export type ElementStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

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

export interface AdminElementItem {
    slug: string;
    title: string;
    description: string | null;
    type: ElementType;
    category: string;
    status: ElementStatus;
    viewCount: number;
    copyCount: number;
    downloadCount: number;
    createdAt: string;
    updatedAt: string;
}

export interface AdminElement extends ElementItem {
    status: ElementStatus;
    updatedAt: string;
}

export interface AdminListResult {
    elements: AdminElementItem[];
    total: number;
    page: number;
    pageSize: number;
}

export interface ElementFormValues {
    slug: string;
    title: string;
    description: string;
    type: ElementType;
    category: string;
    status: ElementStatus;
    htmlCode: string;
    cssCode: string;
}