"use client";

import { useState } from "react";

import { Calendar } from "@/components/ui/calendar";

interface Props {
  value?: Date;
  onChange: (date: Date | undefined) => void;
}

export function MonthPicker({ value, onChange }: Props) {
  const [month, setMonth] = useState(value);

  return (
    <Calendar
      mode="single"
      selected={month}
      onSelect={(date) => {
        setMonth(date);
        onChange(date);
      }}
    />
  );
}
