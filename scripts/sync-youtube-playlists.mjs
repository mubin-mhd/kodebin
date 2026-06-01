import { createClient } from "@supabase/supabase-js";

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;
const YOUTUBE_CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (
  !YOUTUBE_API_KEY ||
  !YOUTUBE_CHANNEL_ID ||
  !SUPABASE_URL ||
  !SUPABASE_SERVICE_ROLE_KEY
) {
  throw new Error(
    "Missing env vars. Required: YOUTUBE_API_KEY, YOUTUBE_CHANNEL_ID, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY",
  );
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

function toSeconds(duration) {
  const match =
    /^P(?:\d+Y)?(?:\d+M)?(?:\d+W)?(?:\d+D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(
      duration,
    );

  if (!match) {
    return 0;
  }

  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const seconds = Number(match[3] || 0);

  return hours * 3600 + minutes * 60 + seconds;
}

async function youtubeRequest(path, params) {
  const search = new URLSearchParams({ ...params, key: YOUTUBE_API_KEY });
  const url = `https://www.googleapis.com/youtube/v3/${path}?${search.toString()}`;
  const response = await fetch(url);

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`YouTube API failed (${response.status}): ${body}`);
  }

  return response.json();
}

function pickThumbnail(thumbnails) {
  if (!thumbnails) {
    return null;
  }

  return (
    thumbnails.maxres?.url ||
    thumbnails.standard?.url ||
    thumbnails.high?.url ||
    thumbnails.medium?.url ||
    thumbnails.default?.url ||
    null
  );
}

async function fetchPlaylists(channelId) {
  const all = [];
  let nextPageToken;

  do {
    const payload = await youtubeRequest("playlists", {
      channelId,
      maxResults: "50",
      pageToken: nextPageToken || "",
      part: "snippet,contentDetails",
    });

    for (const item of payload.items || []) {
      all.push({
        thumbnail_url: pickThumbnail(item.snippet?.thumbnails),
        title: item.snippet?.title || "Untitled Playlist",
        video_count: Number(item.contentDetails?.itemCount || 0),
        youtube_playlist_id: item.id,
      });
    }

    nextPageToken = payload.nextPageToken;
  } while (nextPageToken);

  return all;
}

async function fetchPlaylistVideos(youtubePlaylistId) {
  const all = [];
  let nextPageToken;

  do {
    const payload = await youtubeRequest("playlistItems", {
      maxResults: "50",
      pageToken: nextPageToken || "",
      part: "snippet,contentDetails",
      playlistId: youtubePlaylistId,
    });

    for (const item of payload.items || []) {
      const videoId = item.contentDetails?.videoId;

      if (!videoId) {
        continue;
      }

      all.push({
        published_at:
          item.contentDetails?.videoPublishedAt ||
          item.snippet?.publishedAt ||
          null,
        thumbnail_url: pickThumbnail(item.snippet?.thumbnails),
        title: item.snippet?.title || "Untitled Video",
        youtube_video_id: videoId,
      });
    }

    nextPageToken = payload.nextPageToken;
  } while (nextPageToken);

  return all;
}

async function fetchVideoDurations(videoIds) {
  const durationMap = new Map();

  for (let i = 0; i < videoIds.length; i += 50) {
    const chunk = videoIds.slice(i, i + 50);

    if (!chunk.length) {
      continue;
    }

    const payload = await youtubeRequest("videos", {
      id: chunk.join(","),
      maxResults: "50",
      part: "contentDetails",
    });

    for (const item of payload.items || []) {
      const seconds = toSeconds(item.contentDetails?.duration || "PT0S");
      durationMap.set(item.id, seconds);
    }
  }

  return durationMap;
}

async function upsertPlaylists(playlists) {
  if (!playlists.length) {
    return new Map();
  }

  const { error: upsertError } = await supabase
    .from("playlists")
    .upsert(playlists, { onConflict: "youtube_playlist_id" });

  if (upsertError) {
    throw new Error(`Failed to upsert playlists: ${upsertError.message}`);
  }

  const playlistIds = playlists.map((playlist) => playlist.youtube_playlist_id);

  const { data, error } = await supabase
    .from("playlists")
    .select("id, youtube_playlist_id")
    .in("youtube_playlist_id", playlistIds);

  if (error) {
    throw new Error(`Failed to map playlist ids: ${error.message}`);
  }

  return new Map(data.map((row) => [row.youtube_playlist_id, row.id]));
}

async function upsertVideos(videos) {
  if (!videos.length) {
    return;
  }

  const uniqueVideos = Array.from(
    new Map(videos.map((video) => [video.youtube_video_id, video])).values(),
  );

  const { error } = await supabase
    .from("videos")
    .upsert(uniqueVideos, { onConflict: "youtube_video_id" });

  if (error) {
    throw new Error(`Failed to upsert videos: ${error.message}`);
  }
}

async function main() {
  console.log("Starting YouTube sync...");

  const playlists = await fetchPlaylists(YOUTUBE_CHANNEL_ID);
  console.log(`Fetched playlists: ${playlists.length}`);

  const playlistIdMap = await upsertPlaylists(playlists);

  let totalVideos = 0;
  let totalShorts = 0;

  for (const playlist of playlists) {
    const dbPlaylistId = playlistIdMap.get(playlist.youtube_playlist_id);

    if (!dbPlaylistId) {
      continue;
    }

    const videos = await fetchPlaylistVideos(playlist.youtube_playlist_id);
    const videoIds = videos.map((video) => video.youtube_video_id);
    const durationMap = await fetchVideoDurations(videoIds);

    const videoRows = videos.map((video) => {
      const seconds = durationMap.get(video.youtube_video_id) || 0;
      const isShort = seconds > 0 && seconds < 60;

      if (isShort) {
        totalShorts += 1;
      }

      return {
        is_short: isShort,
        playlist_id: dbPlaylistId,
        published_at: video.published_at,
        thumbnail_url: video.thumbnail_url,
        title: video.title,
        youtube_video_id: video.youtube_video_id,
      };
    });

    totalVideos += videoRows.length;
    await upsertVideos(videoRows);

    console.log(
      `Synced ${videoRows.length} videos for playlist ${playlist.title} (${playlist.youtube_playlist_id})`,
    );
  }

  console.log(
    `Sync complete. Total videos: ${totalVideos}. Total shorts: ${totalShorts}.`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
