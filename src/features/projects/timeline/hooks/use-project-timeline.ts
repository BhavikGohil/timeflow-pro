"use client";

import { useQuery } from "@tanstack/react-query";

import { getProjectTimeline } from "../services/get-project-timeline";

export function useProjectTimeline() {
  return useQuery({
    queryKey: ["project-timeline"],

    queryFn: getProjectTimeline,
  });
}
