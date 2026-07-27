"use client";

import { useQuery } from "@tanstack/react-query";

import { getMonthlyTimesheet } from "../services/get-monthly-timesheet";

interface Props {
  month: number;
  year: number;
}

export function useMonthlyTimesheet({ month, year }: Props) {
  return useQuery({
    queryKey: ["monthly-timesheet", month, year],
    queryFn: () =>
      getMonthlyTimesheet({
        month,
        year,
      }),
  });
}
