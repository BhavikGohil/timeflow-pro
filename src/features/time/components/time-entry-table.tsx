"use client";

import { TimeEntry } from "../types/time-entry";
import { TimeEntryRow } from "./time-entry-row";

interface Props {
  entries: TimeEntry[];
}
export function TimeEntryTable({ entries }: Props) {
  return (
    <table className="w-full">
      <thead>
        <tr>
          <th>Project</th>
          <th>Task</th>
          <th>Duration</th>
          <th>Billable</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {entries.map((entry) => (
          <TimeEntryRow key={entry.id} entry={entry} />
        ))}
      </tbody>
    </table>
  );
}
