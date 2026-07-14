import type { Milestone } from "../types/milestone.type";

export function getMilestones(milestones: Milestone[]): Milestone[] {
  return milestones.filter((milestone) => milestone.status !== "CANCELLED");
}
