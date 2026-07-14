import type { Milestone } from "../types/milestone.type";

export function getPendingMilestones(milestones: Milestone[]): Milestone[] {
  return milestones.filter(
    (milestone) =>
      milestone.status !== "COMPLETED" && milestone.status !== "CANCELLED",
  );
}
