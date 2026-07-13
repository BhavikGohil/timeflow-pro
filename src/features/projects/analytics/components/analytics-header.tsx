interface AnalyticsHeaderProps {
  title: string;
  description?: string;
}

export function AnalyticsHeader({ title, description }: AnalyticsHeaderProps) {
  return (
    <div className="space-y-1">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>

      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
