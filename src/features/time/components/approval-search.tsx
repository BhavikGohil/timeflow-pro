"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function ApprovalSearch({ value, onChange }: Props) {
  return (
    <div className="relative w-full max-w-sm">
      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

      <Input
        value={value}
        placeholder="Search employee or project..."
        className="pl-9"
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
