import { useQuery } from "@tanstack/react-query";
import { getCourses } from "../services/getCourses";

export const coursesQueryKey = ["courses"] as const;

export function useCourses() {
  return useQuery({
    gcTime: 1000 * 60 * 15,
    queryFn: getCourses,
    queryKey: coursesQueryKey,
    staleTime: 1000 * 60 * 5,
  });
}