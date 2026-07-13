import type { CompletionTrend } from "@/features/projects/analytics/types/analytics.type";

export function calculateSummary(completionTrend: CompletionTrend[]) {
  const createdTasks = completionTrend.reduce(
    (sum, item) => sum + item.createdTasks,
    0,
  );

  const completedTasks = completionTrend.reduce(
    (sum, item) => sum + item.completedTasks,
    0,
  );

  return {
    createdTasks,
    completedTasks,
    completionRate:
      createdTasks === 0
        ? 0
        : Math.round((completedTasks / createdTasks) * 100),
    averageCompletedPerDay:
      completionTrend.length === 0
        ? 0
        : Math.round(completedTasks / completionTrend.length),
  };
}
