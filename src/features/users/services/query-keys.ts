import type { UserFilters } from "../types/user-filter.type";

export const userKeys = {
  all: ["users"] as const,

  list: (filters?: UserFilters) =>
    [...userKeys.all, "list", filters] as const,

  detail: (id: string) =>
    [...userKeys.all, "detail", id] as const,
};