"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { startTimer } from "../services/start-timer";
import { pauseTimer } from "../services/pause-timer";
import { resumeTimer } from "../services/resume-timer";
import { stopTimer } from "../services/stop-timer";

export function useTimeActions() {
  const queryClient = useQueryClient();

  const invalidate = async () => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: ["running-timer"],
      }),

      queryClient.invalidateQueries({
        queryKey: ["active-timer"],
      }),

      queryClient.invalidateQueries({
        queryKey: ["time-entries"],
      }),

      queryClient.invalidateQueries({
        queryKey: ["time-summary"],
      }),

      queryClient.invalidateQueries({
        queryKey: ["today-time"],
      }),

      queryClient.invalidateQueries({
        queryKey: ["week-time"],
      }),

      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      }),

      queryClient.invalidateQueries({
        queryKey: ["projects"],
      }),

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      }),
    ]);
  };

  const start = useMutation({
    mutationFn: startTimer,
    onSuccess: invalidate,
  });

  const pause = useMutation({
    mutationFn: pauseTimer,
    onSuccess: invalidate,
  });

  const resume = useMutation({
    mutationFn: resumeTimer,
    onSuccess: invalidate,
  });

  const stop = useMutation({
    mutationFn: stopTimer,
    onSuccess: invalidate,
  });

  return {
    start,
    pause,
    resume,
    stop,
  };
}
