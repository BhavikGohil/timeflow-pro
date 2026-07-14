"use client";

import { Input } from "@/components/ui/input";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
}

export function TaskTimelineFilters({ search, onSearchChange }: Props) {
  return (
    <Input
      placeholder="Search tasks..."
      value={search}
      onChange={(event) => onSearchChange(event.target.value)}
    />
  );
}
