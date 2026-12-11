"use client";

import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useExportTimesheet } from "../hooks/use-export-timesheet";

interface Props {
  startDate?: string;
  endDate?: string;
}

export function ExportTimesheetButton({ startDate, endDate }: Props) {
  const mutation = useExportTimesheet();

  return (
    <Button
      variant="outline"
      onClick={() =>
        mutation.mutate({
          startDate,
          endDate,
        })
      }
      disabled={mutation.isPending}
    >
      <Download className="mr-2 h-4 w-4" />

      {mutation.isPending ? "Exporting..." : "Export CSV"}
    </Button>
  );
}
