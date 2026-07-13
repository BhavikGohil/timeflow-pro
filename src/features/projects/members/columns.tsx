import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import type { ProjectMember } from "./types/member.type";

import { MemberRowActions } from "./components/member-row-actions";

interface Props {
  onEdit: (member: ProjectMember) => void;

  onDelete: (member: ProjectMember) => void;
}

export const columns = ({
  onEdit,
  onDelete,
}: Props): ColumnDef<ProjectMember>[] => [
  {
    id: "select",

    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
      />
    ),

    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
      />
    ),

    enableSorting: false,
  },

  {
    accessorFn: (row) => `${row.user.firstName} ${row.user.lastName}`,

    id: "member",

    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Member
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },

  {
    accessorFn: (row) => row.user.email,

    id: "email",

    header: "Email",
  },

  {
    accessorFn: (row) => row.user.designation,

    id: "designation",

    header: "Designation",
  },

  {
    accessorKey: "allocationPercentage",

    header: "Allocation",

    cell: ({ row }) => `${row.original.allocationPercentage ?? 0}%`,
  },

  {
    id: "actions",

    cell: ({ row }) => (
      <MemberRowActions
        member={row.original}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    ),
  },
];
