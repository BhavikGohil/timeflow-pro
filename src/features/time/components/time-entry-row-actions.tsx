
"use client";

import { useState } from "react";
import { Edit, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { DeleteTimeEntryDialog } from "./delete-time-entry-dialog";
import { EditTimeEntryDialog } from "./edit-time-entry-dialog";

import type { TimeEntry } from "../types/time-entry";

interface Props {
  entry: TimeEntry;
  locked: boolean;
  onDelete: () => Promise<void>;
}

export function TimeEntryRowActions({
  entry,
  locked,
  onDelete,
}: Props) {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <>
      <div className="flex items-center gap-2">
        <Button
          size="icon"
          variant="ghost"
          disabled={locked}
          onClick={() => setEditOpen(true)}
        >
          <Edit className="h-4 w-4" />
        </Button>

        <Button
          size="icon"
          variant="ghost"
          disabled={locked}
          onClick={() => setDeleteOpen(true)}
        >
          <Trash2 className="h-4 w-4 text-destructive" />
        </Button>
      </div>

      <EditTimeEntryDialog
        open={editOpen}
        entry={entry}
        onOpenChange={setEditOpen}
      />

      <DeleteTimeEntryDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onDelete={onDelete}
      />
    </>
  );
}
