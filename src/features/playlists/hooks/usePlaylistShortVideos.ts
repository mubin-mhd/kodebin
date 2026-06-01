import { useQuery } from "@tanstack/react-query";
import { getPlaylistShortVideos } from "../api/playlists.queries";

export function usePlaylistShortVideos(playlistId: string | undefined) {
  return useQuery({
    enabled: Boolean(playlistId),
    gcTime: 1000 * 60 * 15,
    queryFn: async () => getPlaylistShortVideos(playlistId as string),
    queryKey: ["playlist-short-videos", playlistId],
    staleTime: 1000 * 60 * 2,
  });
}
