"use client";

import { ColumnDef } from "@tanstack/react-table";

import { Badge } from "@/components/ui/badge";

import { formatDuration } from "../lib/duration";
import { TimeEntry } from "../types/time-entry";

export const columns: ColumnDef<TimeEntry>[] = [
  {
    accessorKey: "project.name",
    header: "Project",
  },

  {
    accessorKey: "task.name",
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
