const API_BASE_URL = import.meta.env.VITE_API_URL ?? "";
const ANALYZER_PATH = "/api/v1/performance-analyzer";

export type PerformanceMetric = {
    value: number;
    displayValue: string;
};

export type PerformanceAnalysis = {
    url: string;
    imagePreview: string | null;
    score: number;
    metrics: {
        lcp: PerformanceMetric;
        fcp: PerformanceMetric;
        cls: PerformanceMetric;
        tbt: PerformanceMetric;
    };
    conclusion: string;
    problems: Array<{
        type: string;
        title: string;
        description: string;
    }>;
    recommendations: Array<{
        title: string;
        description: string;
    }>;
};

type ErrorResponse = {
    error?: { message?: string };
    message?: string;
};

async function getErrorMessage(response: Response, fallback: string) {
    try {
        const body = (await response.json()) as ErrorResponse;
        return body.error?.message ?? body.message ?? fallback;
    } catch {
        return fallback;
    }
}

export function normalizeWebsiteUrl(input: string): string | null {
    const trimmed = input.trim();
    if (!trimmed) return null;

    try {
        const url = new URL(
            /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`,
        );
        if (!['http:', 'https:'].includes(url.protocol) || !url.hostname) return null;
        url.hash = "";
        return url.toString();
    } catch {
        return null;
    }
}

export async function requestWebsiteAnalysis(url: string): Promise<PerformanceAnalysis> {
    const response = await fetch(`${API_BASE_URL}${ANALYZER_PATH}/analyze`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
    });

    if (!response.ok) {
        throw new Error(await getErrorMessage(response, "Unable to analyze this website."));
    }

    const body = (await response.json()) as { data: PerformanceAnalysis };
    return body.data;
}