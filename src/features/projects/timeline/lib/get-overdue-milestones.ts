import type { Milestone } from "../types/milestone.type";

export function getOverdueMilestones(milestones: Milestone[]): Milestone[] {
  const today = new Date();

  return milestones.filter((milestone) => {
    if (!milestone.dueDate) {
      return false;
    }

    if (milestone.status === "COMPLETED") {
      return false;
    }

    return new Date(milestone.dueDate) < today;
  });
}
