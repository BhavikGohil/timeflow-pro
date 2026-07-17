"use client";

import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

import type { TaskProgressEditorProps } from "../types/task-sheet-types";

export function TaskProgressEditor({
  value,
  disabled,
  onChange,
}: TaskProgressEditorProps) {
  function clamp(value: number) {
    if (Number.isNaN(value)) return 0;

    return Math.min(100, Math.max(0, value));
  }

  function update(value: number) {
    onChange(clamp(value));
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium">
          Progress
        </label>

        <span className="text-sm text-muted-foreground">
          {value}%
        </span>
      </div>

      <Slider
        value={[value]}
        min={0}
        max={100}
        step={1}
        disabled={disabled}
        onValueChange={([next]) => update(next ?? 0)}
      />

      <div className="flex items-center gap-2">
        <Input
          type="number"
          min={0}
          max={100}
          disabled={disabled}
          value={value}
          onChange={(e) => update(Number(e.target.value))}
        />

        <span className="text-sm text-muted-foreground">
          %
        </span>
      </div>

      <div className="flex justify-between text-xs text-muted-foreground">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}