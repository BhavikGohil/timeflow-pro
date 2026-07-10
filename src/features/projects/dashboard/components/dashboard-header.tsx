import { FolderKanban } from "lucide-react";

export function DashboardHeader() {
  return (
    <div className="flex flex-col gap-2 border-b pb-6 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-primary/10 p-3">
          <FolderKanban className="size-6 text-primary" />
        </div>

        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Project Dashboard
          </h1>

          <p className="text-sm text-muted-foreground">
            View project statistics, progress, team performance and overall
            health.
          </p>
        </div>
      </div>
    </div>
  );
}
