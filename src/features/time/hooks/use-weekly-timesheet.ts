"use client";

import { useQuery } from "@tanstack/react-query";

import { getWeeklyTimesheet } from "../../../server/services/time/get-weekly-timesheet";

interface Props {
  userId: string;
}

export function useWeeklyTimesheet({ userId }: Props) {
  return useQuery({
    queryKey: ["weekly-timesheet", userId],
    queryFn: () => getWeeklyTimesheet({ userId }),
  });
}
