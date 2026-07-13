import { calculateSummary } from "./calculate-summary";
import { getCompletionTrends } from "./get-completion-trends";
import { getHoursTracking } from "./get-hours-tracking";
import { getTaskVelocity } from "./get-task-velocity";
import { getTeamPerformance } from "./get-team-performance";
import { getWorkloadDistribution } from "./get-workload-distribution";

export async function getProjectAnalytics() {
  const completionTrend = await getCompletionTrends();
  const velocity = await getTaskVelocity();
  const teamPerformance = await getTeamPerformance();
  const workloadDistribution = await getWorkloadDistribution();
  const hoursTracking = await getHoursTracking();

  return {
    summary: calculateSummary(completionTrend),
    completionTrend,
    velocity,
    teamPerformance,
    workloadDistribution,
    hoursTracking,
  };
}
