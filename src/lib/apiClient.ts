const API_BASE_URL = import.meta.env.VITE_API_URL ?? "";

let accessToken: string | null = null;

export function getAccessToken(): string | null {
    return accessToken;
}

export function setAccessToken(token: string | null): void {
    accessToken = token;
}

let unauthorizedHandler: (() => Promise<string | null>) | null = null;

export function setUnauthorizedHandler(handler: (() => Promise<string | null>) | null): void {
    unauthorizedHandler = handler;
}

export class ApiError extends Error {
    status: number;
    body: unknown;

    constructor(message: string, status: number, body: unknown) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.body = body;
    }
}

type RequestOptions = Omit<RequestInit, "body"> & {
    auth?: boolean;
    body?: unknown;
    /** Internal flag to prevent infinite retry loops after a refresh attempt. */
    _retried?: boolean;
};

async function parseBody(response: Response): Promise<unknown> {
    const contentType = response.headers.get("content-type") ?? "";

    if (!contentType.includes("application/json")) {
        return null;
    }

    try {
        return await response.json();
    } catch {
        return null;
    }
}

async function request(path: string, options: RequestOptions = {}): Promise<any> {
    const { auth = true, body, _retried, ...rest } = options;
    const headers = new Headers(rest.headers);

    let serializedBody: BodyInit | undefined;

    if (body !== undefined) {
        headers.set("Content-Type", "application/json");
        serializedBody = JSON.stringify(body);
    }

    if (auth && accessToken) {
        headers.set("Authorization", `Bearer ${accessToken}`);
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...rest,
        body: serializedBody,
        credentials: "include",
        headers,
    });

    if (response.status === 401 && auth && !_retried && unauthorizedHandler) {
        const refreshedToken = await unauthorizedHandler();

        if (refreshedToken) {
            return request(path, { ...options, _retried: true });
        }
    }

    const data = await parseBody(response);

    if (!response.ok) {
        const message =
            (data as { message?: string } | null)?.message ?? `Request failed with status ${response.status}`;
        throw new ApiError(message, response.status, data);
    }

    return data;
}

export const apiClient = {
    get: (path: string, options?: RequestOptions) => request(path, { ...options, method: "GET" }),
    post: (path: string, body?: unknown, options?: RequestOptions) =>
        request(path, { ...options, body, method: "POST" }),
    put: (path: string, body?: unknown, options?: RequestOptions) =>
        request(path, { ...options, body, method: "PUT" }),
    delete: (path: string, options?: RequestOptions) =>
        request(path, { ...options, method: "DELETE" }),
};
