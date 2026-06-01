import { useQuery } from "@tanstack/react-query";
import { getPlaylists } from "../api/playlists.queries";

export const playlistsQueryKey = ["playlists"] as const;

export function usePlaylists() {
  return useQuery({
    gcTime: 1000 * 60 * 15,
    queryFn: getPlaylists,
    queryKey: playlistsQueryKey,
    staleTime: 1000 * 60 * 5,
  });
}
