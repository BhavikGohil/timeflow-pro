"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { timelineZoomOptions } from "../lib/get-timeline-zoom-options";

import type { TimelineZoom } from "../types/timeline-zoom.type";

interface Props {
  value: TimelineZoom;

  onChange: (value: TimelineZoom) => void;
}

export function TimelineZoomSelector({ value, onChange }: Props) {
  return (
    <Select
      value={value}
      onValueChange={(value) => onChange(value as TimelineZoom)}
    >
      <SelectTrigger className="w-40">
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        {timelineZoomOptions.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
