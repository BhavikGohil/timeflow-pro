"use client";

import { Archive } from "lucide-react";

import { Button } from "@/components/ui/button";

interface Props {
  selectedCount: number;

  onArchive: () => void;
}

export function ProjectBulkActions({ selectedCount, onArchive }: Props) {
  if (selectedCount === 0) {
    return null;
  }

  return (
    <div className="mb-4 flex items-center justify-between rounded-md border bg-muted p-3">
      <span className="text-sm">
        {selectedCount} project
        {selectedCount > 1 ? "s" : ""} selected
      </span>

      <Button variant="destructive" size="sm" onClick={onArchive}>
        <Archive className="mr-2 h-4 w-4" />
        Archive Selected
      </Button>
    </div>
  );
}
