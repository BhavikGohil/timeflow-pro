"use client";

import type { TimelineZoomLevel } from "../types/timeline.type";

interface TimelineZoomProps {
  value: TimelineZoomLevel;
  onChange: (value: TimelineZoomLevel) => void;
}

const levels: TimelineZoomLevel[] = ["DAY", "WEEK", "MONTH", "QUARTER", "YEAR"];

export function TimelineZoom({ value, onChange }: TimelineZoomProps) {
  return (
    <div className="flex gap-2">
      {levels.map((level) => (
        <button
          key={level}
          type="button"
          className={`rounded-md border px-3 py-1 text-sm ${
            value === level ? "bg-primary text-primary-foreground" : ""
          }`}
          onClick={() => onChange(level)}
        >
          {level}
        </button>
      ))}
    </div>
  );
}
