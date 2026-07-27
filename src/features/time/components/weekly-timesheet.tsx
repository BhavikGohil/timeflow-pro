"use client";

import { useWeekEntries } from "../hooks/use-week-entries";

import { TimeEntriesTable } from "./time-entries-table";

export function WeeklyTimesheet() {
  const { data, isLoading } = useWeekEntries();

  if (isLoading) {
    return null;
  }

  return <TimeEntriesTable data={data ?? []} />;
}
