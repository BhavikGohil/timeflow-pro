"use client";

import { Input } from "@/components/ui/input";

interface TimelineFiltersProps {
  value: string;
  onChange: (value: string) => void;
}

export function TimelineFilters({ value, onChange }: TimelineFiltersProps) {
  return (
    <Input
      placeholder="Search timeline..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
