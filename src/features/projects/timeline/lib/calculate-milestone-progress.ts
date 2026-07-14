import type { Milestone } from "../types/milestone.type";

export function calculateMilestoneProgress(milestones: Milestone[]): number {
  if (milestones.length === 0) {
    return 0;
  }

  const completed = milestones.filter(
    (milestone) => milestone.status === "COMPLETED",
  ).length;

  return Math.round((completed / milestones.length) * 100);
}
