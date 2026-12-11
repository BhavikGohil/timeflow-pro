"use client";

import { useState } from "react";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { TimeEntry } from "../types/time-entry";
import { useDeleteTimeEntry } from "../hooks/use-delete-time-entry";

import { EditTimeEntryDialog } from "./edit-time-entry-dialog";
import { DeleteTimeEntryDialog } from "./delete-time-entry-dialog";

interface Props {
  entry: TimeEntry;
  onSuccess?: () => void;
}

export function TimeEntryActions({ entry, onSuccess }: Props) {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { mutateAsync, isPending } = useDeleteTimeEntry();

  const handleDelete = async () => {
    await mutateAsync(entry.id);

    setDeleteOpen(false);

    onSuccess?.();
  };

  return (
    <>
      <EditTimeEntryDialog
        open={editOpen}
        entry={entry}
        onOpenChange={setEditOpen}
        onSuccess={() => {
          setEditOpen(false);
          onSuccess?.();
        }}
      />

      <DeleteTimeEntryDialog
        open={deleteOpen}
        loading={isPending}
        onOpenChange={setDeleteOpen}
        onDelete={handleDelete}
      />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              setEditOpen(true);
            }}
          >
            <Pencil className="mr-2 h-4 w-4" />
            Edit
          </DropdownMenuItem>

          <DropdownMenuItem
            variant="destructive"
            onSelect={(e) => {
              e.preventDefault();
              setDeleteOpen(true);
            }}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
