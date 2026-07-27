"use client";

import { Input } from "@/components/ui/input";

interface Props {
  search: string;
  onSearch(value: string): void;
}

export function TimeToolbar({ search, onSearch }: Props) {
  return (
    <div className="flex items-center gap-4">
      <Input
        placeholder="Search project..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}
