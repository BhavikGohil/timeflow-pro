import { CompletionTrendChart } from "@/features/projects/analytics/components/completion-trend-chart";

export default function ProjectAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Project Analytics</h1>

        <p className="text-muted-foreground">
          Analyze project progress and team productivity.
        </p>
      </div>

      <CompletionTrendChart />
    </div>
  );
}
