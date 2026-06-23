"use client";

import { MoreHorizontal } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";

import { useDeleteUser }
  from "../hooks/use-delete-user";

import type { User }
  from "../types/user.type";

interface Props {
  user: User;
}

export function UserRowActions({
  user,
}: Props) {
  const deleteUser =
    useDeleteUser();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        asChild
      >
        <Button
          variant="ghost"
          size="icon"
        >
          <MoreHorizontal
            className="h-4 w-4"
          />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuItem>
          View
        </DropdownMenuItem>

        <DropdownMenuItem>
          Edit
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() =>
            deleteUser.mutate(
              user.id,
            )
          }
        >
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}