"use client";

import { Input } from "@/components/ui/input";
import type { TaskTitleEditorProps } from "../types/task-sheet-types";

export function TaskTitleEditor({
  value,
  onChange,
  disabled,
}: TaskTitleEditorProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Title</label>

      <Input
        value={value}
        disabled={disabled}
        placeholder="Task title"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
