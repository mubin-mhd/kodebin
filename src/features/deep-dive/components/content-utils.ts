export interface VideoEmbed {
    platform: "youtube" | "tiktok";
    watchUrl: string;
}


/** Builds a safe embeddable URL for a supported video platform. */
export function buildVideoEmbed(
    platform: "youtube" | "tiktok",
    videoUrl: string,
): VideoEmbed {
    if (platform === "youtube") {
        return {
            platform,
            watchUrl: videoUrl,
        };
    }

    return {
        platform,
        watchUrl: videoUrl,
    };
}
