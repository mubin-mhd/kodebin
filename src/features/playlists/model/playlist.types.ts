export type PlaylistRecord = {
  created_at: string;
  id: string;
  thumbnail_url: string | null;
  title: string;
  video_count: number;
  youtube_playlist_id: string;
};

export type VideoRecord = {
  created_at: string;
  id: string;
  is_short: boolean;
  playlist_id: string;
  published_at: string | null;
  thumbnail_url: string | null;
  title: string;
  youtube_video_id: string;
};
