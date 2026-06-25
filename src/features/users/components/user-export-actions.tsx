"use client";

import { Button } from "@/components/ui/button";

interface Props {
  onCsv: () => void;
  onExcel: () => void;
}

export function UserExportActions({
  onCsv,
  onExcel,
}: Props) {
  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        onClick={onCsv}
      >
        Export CSV
      </Button>

      <Button
        variant="outline"
        onClick={onExcel}
      >
        Export Excel
      </Button>
    </div>
  );
}