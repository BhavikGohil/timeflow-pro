"use client";

import { CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

interface Props {
  value?: Date;
  onChange: (date: Date | undefined) => void;
}

export function TimeEntryDateFilter({ value, onChange }: Props) {
  return (
    <Button variant="outline" onClick={() => onChange(undefined)}>
      <CalendarIcon className="mr-2 h-4 w-4" />

      {value ? value.toLocaleDateString() : "All Dates"}
    </Button>
  );
}
