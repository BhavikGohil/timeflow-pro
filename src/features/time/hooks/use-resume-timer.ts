"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { resumeTimer } from "../services/resume-timer";

export function useResumeTimer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: resumeTimer,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["active-timer"],
      });
    },
  });
}
