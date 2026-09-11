
export function extractTikTokVideoId(url: string): string | null {
    try {
        const parsed = new URL(url);
        const host = parsed.hostname.replace(/^www\./, "");

        if (!host.endsWith("tiktok.com")) {
            return null;
        }

        const match = parsed.pathname.match(/\/video\/(\d+)/);
        return match?.[1] ?? null;
    } catch {
        return null;
    }
}
