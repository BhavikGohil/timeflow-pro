"use client";

import { Input } from "@/components/ui/input";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function ReportFilter({ value, onChange }: Props) {
  return (
    <Input
      placeholder="Search reports..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
