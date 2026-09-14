const API_BASE_URL = import.meta.env.VITE_API_URL ?? "";
const CONSULTATION_PATH = "/api/v1/consultations";

export const CONSULTATION_OBJECTIVES = [
    { key: "performance", label: "Maximize Website Speed & Performance" },
    { key: "seo", label: "Improve Google Rankings & Traffic" },
    { key: "conversion", label: "Boost Sales & Lead Conversions" },
    { key: "redesign", label: "Fix Bugs / Complete Website Redesign" },
] as const;

export type ConsultationObjectiveKey = (typeof CONSULTATION_OBJECTIVES)[number]["key"];

export type ConsultationRequest = {
    fullName: string;
    websiteUrl: string;
    objective: ConsultationObjectiveKey;
    whatsapp: string;
    email: string;
};

type ErrorResponse = {
    error?: { message?: string };
};

export async function submitConsultation(request: ConsultationRequest) {
    const response = await fetch(`${API_BASE_URL}${CONSULTATION_PATH}`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
    });

    if (!response.ok) {
        const fallback = "Unable to submit your request. Please try again.";
        try {
            const body = (await response.json()) as ErrorResponse;
            throw new Error(body.error?.message ?? fallback);
        } catch (error) {
            if (error instanceof Error && error.message !== "Unexpected end of JSON input") {
                throw error;
            }
            throw new Error(fallback);
        }
    }

    return (await response.json()) as {
        data: { id: string; emailSent: boolean; message: string };
    };
}