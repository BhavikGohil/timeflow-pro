
"use client";

import type { ColumnDef } from "@tanstack/react-table";

import { Badge } from "@/components/ui/badge";

import { formatDuration } from "../lib/duration";
import type { MonthlyTimesheet } from "../types/monthly-timesheet";

export const monthlyTimesheetColumns: ColumnDef<MonthlyTimesheet>[] = [
  {
    accessorKey: "date",
    header: "Date",
  },
  {
    accessorKey: "projectName",
    header: "Project",
  },
  {
    accessorKey: "taskName",
    header: "Task",
  },
  {
    accessorKey: "durationSeconds",
    header: "Duration",
    cell: ({ row }) => formatDuration(row.original.durationSeconds),
  },
  {
    accessorKey: "billable",
    header: "Billable",
    cell: ({ row }) =>
      row.original.billable ? (
        <Badge>Yes</Badge>
      ) : (
        <Badge variant="secondary">No</Badge>
      ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <Badge variant="outline">{row.original.status}</Badge>,
  },
];
