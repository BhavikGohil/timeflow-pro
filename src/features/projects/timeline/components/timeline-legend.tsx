export function TimelineLegend() {
  return (
    <div className="flex flex-wrap gap-4 text-sm">
      <div className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-blue-500" />
        Project
      </div>

      <div className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-amber-500" />
        Milestone
      </div>

      <div className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-emerald-500" />
        Task
      </div>
    </div>
  );
}
