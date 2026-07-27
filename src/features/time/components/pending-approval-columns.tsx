"use client";

import { ColumnDef } from "@tanstack/react-table";

import { Badge } from "@/components/ui/badge";
import { ApprovalActions } from "./approval-actions";

import type { PendingApproval } from "../types/pending-approval";

export const pendingApprovalColumns: ColumnDef<PendingApproval>[] = [
  {
    accessorKey: "userName",
    header: "Employee",
  },
  {
    accessorKey: "taskName",
    header: "Task",
  },
  {
    accessorKey: "date",
    header: "Date",
  },
  {
    accessorKey: "duration",
    header: "Duration",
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
    id: "actions",
    cell: ({ row }) => <ApprovalActions entry={row.original} />,
  },
];
