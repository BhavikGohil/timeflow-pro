"use client";

import type {
  ColumnDef,
} from "@tanstack/react-table";

import type { User } from "./types/user.type";

import { UserRowActions } from "./components/user-row-actions";

export const columns:
  ColumnDef<User>[] = [
  {
    accessorKey: "firstName",
    header: "First Name",
  },

  {
    accessorKey: "lastName",
    header: "Last Name",
  },

  {
    accessorKey: "email",
    header: "Email",
  },

  {
    accessorKey: "role",
    header: "Role",
  },

  {
    accessorKey: "status",
    header: "Status",
  },

  {
    id: "actions",

    cell: ({ row }) => (
      <UserRowActions
        user={row.original}
      />
    ),
  },
];