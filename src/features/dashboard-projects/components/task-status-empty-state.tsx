import { ClipboardList } from "lucide-react";

export function TaskStatusEmptyState() {
  return (
    <div className="flex h-[320px] flex-col items-center justify-center rounded-lg border">
      <ClipboardList className="mb-4 size-12 text-muted-foreground" />

      <h3 className="font-semibold">No Task Data</h3>

      <p className="mt-1 text-sm text-muted-foreground">
        Create tasks to view status analytics.
      </p>
    </div>
  );
}
