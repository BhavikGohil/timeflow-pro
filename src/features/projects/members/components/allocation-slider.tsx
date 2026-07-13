"use client";

import { Slider } from "@/components/ui/slider";

interface Props {
  value: number;

  onChange: (value: number) => void;
}

export default function AllocationSlider({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <Slider
        value={[value]}
        max={100}
        step={5}
        onValueChange={(v) => onChange(v[0])}
      />

      <p className="text-sm text-muted-foreground">{value}% Allocation</p>
    </div>
  );
}
