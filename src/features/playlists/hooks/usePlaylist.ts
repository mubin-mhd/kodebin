import { useQuery } from "@tanstack/react-query";
import { getPlaylistById } from "../api/playlists.queries";

export function usePlaylist(playlistId: string | undefined) {
  return useQuery({
    enabled: Boolean(playlistId),
    gcTime: 1000 * 60 * 15,
    queryFn: async () => getPlaylistById(playlistId as string),
    queryKey: ["playlist", playlistId],
    staleTime: 1000 * 60 * 5,
  });
}
