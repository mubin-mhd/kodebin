export interface VideoEmbed {
    platform: "youtube" | "tiktok";
    embedUrl: string | null;
    watchUrl: string;
}

function extractYouTubeId(url: string): string | null {
    const patterns = [
        /[?&]v=([\w-]{11})/,
        /youtu\.be\/([\w-]{11})/,
        /youtube\.com\/embed\/([\w-]{11})/,
        /youtube\.com\/shorts\/([\w-]{11})/,
    ];
    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match?.[1]) return match[1];
    }
    return null;
}

function extractTikTokId(url: string): string | null {
    const match = url.match(/\/video\/(\d+)/);
    return match?.[1] ?? null;
}

/** Builds a safe embeddable URL for a supported video platform. */
export function buildVideoEmbed(
    platform: "youtube" | "tiktok",
    videoUrl: string,
    startSeconds?: number,
): VideoEmbed {
    if (platform === "youtube") {
        const id = extractYouTubeId(videoUrl);
        const start = startSeconds ? `?start=${Math.floor(startSeconds)}` : "";
        return {
            platform,
            embedUrl: id ? `https://www.youtube.com/embed/${id}${start}` : null,
            watchUrl: videoUrl,
        };
    }

    const id = extractTikTokId(videoUrl);
    return {
        platform,
        embedUrl: id ? `https://www.tiktok.com/embed/v2/${id}` : null,
        watchUrl: videoUrl,
    };
}
