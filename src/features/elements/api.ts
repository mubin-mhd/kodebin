import { apiClient } from "@lib/apiClient";
import type {
    ElementDetail,
    ElementEventKind,
    ElementItem,
    ElementListResult,
    ElementSort,
    ElementType,
} from "./elements.types";

const BASE = "/api/v1/elements";

export interface ListParams {
    q?: string;
    type?: ElementType | null;
    page?: number;
    sort?: ElementSort;
}

/** GET /api/v1/elements — public list with search, type tab and pagination. */
export async function fetchElements(params: ListParams = {}): Promise<ElementListResult> {
    const search = new URLSearchParams();
    if (params.q) search.set("q", params.q);
    if (params.type) search.set("type", params.type.toLowerCase());
    if (params.page && params.page > 1) search.set("page", String(params.page));
    if (params.sort) search.set("sort", params.sort);

    const qs = search.toString();
    const data = await apiClient.get(`${BASE}${qs ? `?${qs}` : ""}`, { auth: false });

    return {
        elements: data.elements,
        total: data.total,
        page: data.page,
        pageSize: data.pageSize,
    };
}

/** GET /api/v1/elements/:slug — sends the token (if any) so isFavorited is correct. */
export async function fetchElement(slug: string): Promise<ElementDetail> {
    const data = await apiClient.get(`${BASE}/${encodeURIComponent(slug)}`);
    return data.element;
}

/** POST /api/v1/elements/:slug/(view|copy|download) — counters, deduped server-side. */
export async function recordElementEvent(
    slug: string,
    kind: ElementEventKind,
    format?: string,
): Promise<void> {
    await apiClient.post(
        `${BASE}/${encodeURIComponent(slug)}/${kind}`,
        format ? { format } : undefined,
        { auth: false },
    );
}

export async function fetchFavorites(): Promise<ElementItem[]> {
    const data = await apiClient.get(`${BASE}/favorites`);
    return data.elements;
}

export async function addFavorite(slug: string): Promise<void> {
    await apiClient.put(`${BASE}/favorites/${encodeURIComponent(slug)}`);
}

export async function removeFavorite(slug: string): Promise<void> {
    await apiClient.delete(`${BASE}/favorites/${encodeURIComponent(slug)}`);
}