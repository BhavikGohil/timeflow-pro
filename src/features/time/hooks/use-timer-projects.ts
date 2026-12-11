"use client";

import { useQuery } from "@tanstack/react-query";

import { getTimerProjects } from "../services/get-timer-projects";

export function useTimerProjects() {
  return useQuery({
    queryKey: ["timer-projects"],
    queryFn: getTimerProjects,
  });
}
