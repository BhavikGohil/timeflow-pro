"use client";

import { Input } from "@/components/ui/input";

interface Props {
  value: string;
  onChange(value: string): void;
}

export function TimeToolbar({ value, onChange }: Props) {
  return (
    <div className="flex items-center gap-4">
      <Input
        placeholder="Search..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
