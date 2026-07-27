"use client";

import { Input } from "@/components/ui/input";

interface Props {
  search: string;
  onSearch(value: string): void;
}

export function TimeFilterBar({ search, onSearch }: Props) {
  return (
    <div className="flex items-center gap-4">
      <Input
        placeholder="Search project or task..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        className="max-w-sm"
      />
    </div>
  );
}
