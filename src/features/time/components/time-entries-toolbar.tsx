"use client";

import { TimeEntryDateFilter } from "./time-entry-date-filter";
import { TimeEntryProjectFilter } from "./time-entry-project-filter";
import { TimeEntrySearch } from "./time-entry-search";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;

  projectId?: string;
  onProjectChange: (value: string | undefined) => void;

  date?: Date;
  onDateChange: (date: Date | undefined) => void;

  children?: React.ReactNode;
}

export function TimeEntriesToolbar({
  search,
  onSearchChange,
  projectId,
  onProjectChange,
  date,
  onDateChange,
  children,
}: Props) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-wrap items-center gap-3">
        <TimeEntrySearch value={search} onChange={onSearchChange} />

        <TimeEntryProjectFilter value={projectId} onChange={onProjectChange} />

        <TimeEntryDateFilter value={date} onChange={onDateChange} />
      </div>

      {children}
    </div>
  );
}
