interface TimelineHeaderProps {
  totalEvents: number;
}

export function TimelineHeader({ totalEvents }: TimelineHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-semibold">Project Timeline</h2>

        <p className="text-sm text-muted-foreground">
          {totalEvents} timeline event{totalEvents === 1 ? "" : "s"}
        </p>
      </div>
    </div>
  );
}
