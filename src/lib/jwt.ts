/** Decodes a JWT payload without verifying the signature (client-side display use only). */
export function decodeJwt<T = Record<string, unknown>>(token: string): T | null {
    try {
        const payload = token.split(".")[1];
        const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
        const decoded = decodeURIComponent(
            atob(normalized)
                .split("")
                .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, "0")}`)
                .join(""),
        );

        return JSON.parse(decoded) as T;
    } catch {
        return null;
    }
}
