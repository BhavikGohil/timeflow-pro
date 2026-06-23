"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";

import { MoreHorizontal } from "lucide-react";

import { User } from "../types/user.type";

interface Props {
  user: User;

  onView: (user: User) => void;

  onEdit: (user: User) => void;

  onDelete: (user: User) => void;
}

export function UserRowActions({ user, onView, onEdit, onDelete }: Props) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="icon" variant="ghost">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => onView(user)}>View</DropdownMenuItem>

        <DropdownMenuItem onClick={() => onEdit(user)}>Edit</DropdownMenuItem>

        <DropdownMenuItem onClick={() => onDelete(user)}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
