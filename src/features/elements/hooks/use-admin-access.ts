import { useQuery } from "@tanstack/react-query";
import { fetchAdminMe } from "../api";

/** Asks the backend whether the signed-in user is an elements admin. */
export function useAdminAccess(enabled = true) {
    return useQuery({
        queryKey: ["elements", "admin", "me"],
        queryFn: fetchAdminMe,
        enabled,
        retry: false,
        staleTime: 5 * 60 * 1000,
    });
}