"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { Task } from "../types/task.type";
import TaskRowActions from "./task-row-actions";
import Link from "next/link";

interface UserOption {
  id: string;
  firstName: string;
  lastName: string;
}

interface Props {
  projectId: string;
  users: UserOption[];
}

export function getTaskColumns({ projectId, users }: Props): ColumnDef<Task>[] {
  return [
    {
      accessorKey: "name",
      header: "Task",
      cell: ({ row }) => (
        <Link
          href={`/projects/${projectId}/tasks/${row.original.id}`}
          className="font-medium text-primary hover:underline"
        >
          {row.original.name}
        </Link>
      ),
    },

    {
      accessorKey: "priority",
      header: "Priority",
    },

    {
      accessorKey: "status",
      header: "Status",
    },

    {
      accessorKey: "progress",
      header: "Progress",

      cell: ({ row }) => `${row.original.progress}%`,
    },

    {
      accessorKey: "estimatedHours",
      header: "Est. Hours",
    },

    {
      accessorKey: "actualHours",
      header: "Actual Hours",
    },

    {
      accessorKey: "assignedTo",
      header: "Assigned To",

      cell: ({ row }) => {
        const user = row.original.assignedTo;

        if (!user) {
          return "-";
        }

        return `${user.firstName} ${user.lastName}`;
      },
    },

    {
      id: "actions",

      enableHiding: false,

      cell: ({ row }) => (
        <TaskRowActions
          projectId={projectId}
          users={users}
          task={row.original}
        />
      ),
    },
  ];
}
