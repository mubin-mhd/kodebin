import { apiClient } from "@lib/apiClient";
import type {
    AdminElement,
    AdminListResult,
    ElementDetail,
    ElementEventKind,
    ElementFormValues,
    ElementItem,
    ElementListResult,
    ElementSort,
    ElementStatus,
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

/* ---------- admin ---------- */

export async function fetchAdminMe(): Promise<boolean> {
    const data = await apiClient.get(`${BASE}/admin/me`);
    return Boolean(data.isAdmin);
}

export interface AdminListParams {
    q?: string;
    status?: ElementStatus | "ALL";
    page?: number;
}

export async function fetchAdminElements(params: AdminListParams = {}): Promise<AdminListResult> {
    const search = new URLSearchParams();
    if (params.q) search.set("q", params.q);
    if (params.status && params.status !== "ALL") search.set("status", params.status);
    if (params.page && params.page > 1) search.set("page", String(params.page));

    const qs = search.toString();
    const data = await apiClient.get(`${BASE}/admin/list${qs ? `?${qs}` : ""}`);

    return {
        elements: data.elements,
        total: data.total,
        page: data.page,
        pageSize: data.pageSize,
    };
}

export async function fetchAdminElement(slug: string): Promise<AdminElement> {
    const data = await apiClient.get(`${BASE}/admin/${encodeURIComponent(slug)}`);
    return data.element;
}

function toPayload(values: ElementFormValues) {
    return {
        title: values.title.trim(),
        description: values.description.trim() || null,
        type: values.type,
        category: values.category.trim(),
        status: values.status,
        htmlCode: values.htmlCode,
        cssCode: values.cssCode,
    };
}

export async function createElementRequest(values: ElementFormValues): Promise<void> {
    await apiClient.post(BASE, { slug: values.slug.trim(), ...toPayload(values) });
}

export async function updateElementRequest(
    slug: string,
    values: ElementFormValues,
): Promise<void> {
    await apiClient.put(`${BASE}/${encodeURIComponent(slug)}`, toPayload(values));
}

export async function updateElementStatus(slug: string, status: ElementStatus): Promise<void> {
    await apiClient.put(`${BASE}/${encodeURIComponent(slug)}`, { status });
}

export async function deleteElementRequest(slug: string): Promise<void> {
    await apiClient.delete(`${BASE}/${encodeURIComponent(slug)}`);
}