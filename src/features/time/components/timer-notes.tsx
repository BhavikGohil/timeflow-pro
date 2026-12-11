"use client";

import { Textarea } from "@/components/ui/textarea";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function TimerNotes({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Notes</label>

      <Textarea
        rows={4}
        value={value}
        placeholder="What are you working on?"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
