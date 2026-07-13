"use client";

import { Dispatch, SetStateAction } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type ProgressChartFilter = "30d" | "90d" | "6m" | "12m";

interface Props {
  value: ProgressChartFilter;

  onChange: Dispatch<SetStateAction<ProgressChartFilter>>;
}

export function ProgressChartFilter({ value, onChange }: Props) {
  return (
    <Select
      value={value}
      onValueChange={(value) => onChange(value as ProgressChartFilter)}
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="30d">Last 30 Days</SelectItem>

        <SelectItem value="90d">Last 90 Days</SelectItem>

        <SelectItem value="6m">Last 6 Months</SelectItem>

        <SelectItem value="12m">Last 12 Months</SelectItem>
      </SelectContent>
    </Select>
  );
}
