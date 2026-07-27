"use client";

import { useQuery } from "@tanstack/react-query";

import { getTimeEntry } from "../services/get-time-entry";

interface Props {
  id: string;
}

export function useTimeEntry({ id }: Props) {
  return useQuery({
    queryKey: ["time-entry", id],
    queryFn: () => getTimeEntry(id),
    enabled: !!id,
  });
}
