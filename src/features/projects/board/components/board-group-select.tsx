"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { BoardGrouping } from "../types/board-grouping";

interface BoardGroupSelectProps {
  value: BoardGrouping;
  onChange(value: BoardGrouping): void;
}

export function BoardGroupSelect({ value, onChange }: BoardGroupSelectProps) {
  return (
    <Select
      value={value}
      onValueChange={(value) => onChange(value as BoardGrouping)}
    >
      <SelectTrigger className="w-48">
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="none">No Grouping</SelectItem>

        <SelectItem value="assignee">Assignee</SelectItem>

        <SelectItem value="priority">Priority</SelectItem>
      </SelectContent>
    </Select>
  );
}
