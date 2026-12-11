"use client";

import { formatDuration } from "../lib/duration";

interface Props {
  entry: {
    id: string;
    project?: { name: string } | null;
    task?: { name: string } | null;
    durationSeconds: number;
    billable: boolean;
    status: string;
  };
}

export function TimeEntryRow({ entry }: Props) {
  return (
    <tr>
      <td>{entry.project?.name}</td>

      <td>{entry.task?.name}</td>

      <td>{formatDuration(entry.durationSeconds)}</td>

      <td>{entry.billable ? "Yes" : "No"}</td>

      <td>{entry.status}</td>
    </tr>
  );
}
