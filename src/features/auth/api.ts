import { apiClient } from "@lib/apiClient";

export interface AuthUser {
    id: string;
    email: string;
    name: string | null;
    createdAt: string;
}

export interface LoginResponse {
    status: string;
    message: string;
    user: AuthUser;
    accessToken: string;
}

export interface RegisterResponse {
    status: string;
    message: string;
    user: AuthUser;
}

export interface RefreshResponse {
    accessToken: string;
}

export function registerRequest(input: {
    email: string;
    password: string;
    name?: string | null;
}): Promise<RegisterResponse> {
    return apiClient.post("/auth/register", input, { auth: false });
}

export function loginRequest(input: { email: string; password: string }): Promise<LoginResponse> {
    return apiClient.post("/auth/login", input, { auth: false });
}

export function refreshTokenRequest(): Promise<RefreshResponse> {
    return apiClient.post("/auth/refresh_token", undefined, { auth: false });
}
