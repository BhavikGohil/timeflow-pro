"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ApprovalStatusBadge } from "./approval-status-badge";
import { PendingTimesheet } from "../types/pending-timesheet.type";
import { TimesheetActions } from "./timesheet-actions";

export function getTimesheetColumns(): ColumnDef<PendingTimesheet>[] {
  return [
    {
      accessorKey: "user",

      header: "Employee",

      cell: ({ row }) => {
        const user = row.original.user;

        return `${user.firstName} ${user.lastName}`;
      },
    },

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

      cell: ({ row }) => {
        const seconds = row.original.durationSeconds;

        return `${Math.floor(seconds / 3600)}h`;
      },
    },

    {
      accessorKey: "approvalStatus",

      header: "Status",

      cell: ({ row }) => (
        <ApprovalStatusBadge status={row.original.approvalStatus} />
      ),
    },
    {
      id: "actions",

      header: "",

      cell: ({ row }) => <TimesheetActions entry={row.original} />,
    },
  ];
}
