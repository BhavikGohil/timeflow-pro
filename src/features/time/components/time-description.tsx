"use client";

import { Textarea } from "@/components/ui/textarea";

interface Props {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
}

export function TimeDescription({ value, onChange, maxLength = 500 }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Description</label>

      <Textarea
        value={value}
        maxLength={maxLength}
        placeholder="What did you work on?"
        onChange={(e) => onChange(e.target.value)}
      />

      <div className="text-right text-xs text-muted-foreground">
        {value.length}/{maxLength}
      </div>
    </div>
  );
}
