"use client";

import { MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import type { ProjectMember } from "../types/member.type";

interface Props {
  member: ProjectMember;

  onEdit: (member: ProjectMember) => void;

  onDelete: (member: ProjectMember) => void;
}

export function MemberRowActions({ member, onEdit, onDelete }: Props) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onEdit(member)}>
          Edit Allocation
        </DropdownMenuItem>

        <DropdownMenuItem
          className="text-red-600"
          onClick={() => onDelete(member)}
        >
          Remove Member
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
