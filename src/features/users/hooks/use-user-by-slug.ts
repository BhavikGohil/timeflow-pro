import { useQuery } from "@tanstack/react-query";
import { getUserBySlug } from "../services/get-user-by-slug";

export function useUserBySlug(
  slug: string,
) {
  return useQuery({
    queryKey: ["user-profile", slug],

    queryFn: () =>
      getUserBySlug(slug),

    enabled: !!slug,
  });
}