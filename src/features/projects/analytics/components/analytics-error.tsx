interface AnalyticsErrorProps {
  message?: string;
}

export function AnalyticsError({
  message = "Failed to load analytics.",
}: AnalyticsErrorProps) {
  return (
    <div className="flex h-[350px] items-center justify-center rounded-lg border">
      <p className="text-sm text-destructive">{message}</p>
    </div>
  );
}
