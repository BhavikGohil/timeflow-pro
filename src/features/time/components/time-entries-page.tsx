"use client";

import { useCurrentUser } from "@/features/users/hooks/use-current-user";

import { useTimeEntries } from "../hooks/use-time-entries";
import { TimeEntriesHeader } from "./time-entries-header";
import { TimeSummaryCards } from "./time-summary-cards";
import TimeTable from "./time-table";

export function TimeEntriesPage() {
  const currentUser = useCurrentUser();

  const { data, isLoading } = useTimeEntries({
    page: 1,
    limit: 10,
    userId: currentUser?.id ?? undefined,
  });

  if (!currentUser?.id) {
    return null;
  }

  if (isLoading) {
    return <div>Loading time entries...</div>;
  }

  return (
    <div className="space-y-6">
      <TimeEntriesHeader />

      <TimeSummaryCards userId={currentUser.id} />

      <TimeTable entries={data?.data ?? []} />
    </div>
  );
}
