"use client";

import { Switch } from "@/components/ui/switch";

interface Props {
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
}

export function BillableSwitch({ checked, onCheckedChange }: Props) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-3">
      <div>
        <p className="font-medium">Billable</p>

        <p className="text-sm text-muted-foreground">
          Include this entry in billing
        </p>
      </div>

      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
