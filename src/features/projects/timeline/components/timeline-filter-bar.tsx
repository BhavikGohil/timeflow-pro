"use client";

import { Input } from "@/components/ui/input";

interface Props {
  search: string;

  onSearchChange: (value: string) => void;
}

export function TimelineFilterBar({ search, onSearchChange }: Props) {
  return (
    <Input
      placeholder="Search timeline..."
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
    />
  );
}
