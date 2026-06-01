import { supabase } from "@integrations/supabase/client";
import type { PlaylistRecord, VideoRecord } from "../model/playlist.types";

export async function getPlaylists(): Promise<PlaylistRecord[]> {
  const { data, error } = await supabase
    .from("playlists")
    .select("id, youtube_playlist_id, title, thumbnail_url, video_count, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getPlaylistById(playlistId: string): Promise<PlaylistRecord | null> {
  const { data, error } = await supabase
    .from("playlists")
    .select("id, youtube_playlist_id, title, thumbnail_url, video_count, created_at")
    .eq("id", playlistId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getPlaylistShortVideos(playlistId: string): Promise<VideoRecord[]> {
  const { data, error } = await supabase
    .from("videos")
    .select(
      "id, youtube_video_id, playlist_id, title, thumbnail_url, is_short, published_at, created_at",
    )
    .eq("playlist_id", playlistId)
    .eq("is_short", true)
    .order("published_at", { ascending: false, nullsFirst: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
