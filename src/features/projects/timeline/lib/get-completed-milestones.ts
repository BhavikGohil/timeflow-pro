import type { Milestone } from "../types/milestone.type";

export function getCompletedMilestones(milestones: Milestone[]): Milestone[] {
  return milestones.filter((milestone) => milestone.status === "COMPLETED");
}
