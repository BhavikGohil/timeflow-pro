"use client";

import { Textarea } from "@/components/ui/textarea";

import type { TaskDescriptionEditorProps } from "../types/task-sheet-types";

export function TaskDescriptionEditor({
  value,
  onChange,
  disabled,
}: TaskDescriptionEditorProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Description</label>

      <Textarea
        value={value}
        disabled={disabled}
        rows={5}
        placeholder="Describe this task..."
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
