import { Activity } from "lucide-react";

export function ProjectActivityEmpty() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <Activity className="mb-4 size-10 text-muted-foreground" />

      <h3 className="font-semibold">No activity found</h3>

      <p className="mt-2 text-sm text-muted-foreground">
        Project and task activities will appear here.
      </p>
    </div>
  );
}
