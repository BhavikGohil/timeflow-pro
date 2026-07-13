interface AnalyticsEmptyProps {
  message?: string;
}

export function AnalyticsEmpty({
  message = "No analytics data available.",
}: AnalyticsEmptyProps) {
  return (
    <div className="flex h-[350px] items-center justify-center rounded-lg border">
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  );
}
