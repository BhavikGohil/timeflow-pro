"use client";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface Props {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export function BillableToggle({ checked, onCheckedChange }: Props) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-3">
      <div>
        <Label>Billable</Label>

        <p className="text-sm text-muted-foreground">
          Count this time as billable.
        </p>
      </div>

      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
