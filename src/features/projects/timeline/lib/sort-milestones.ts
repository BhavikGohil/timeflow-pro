import type { Milestone } from "../types/milestone.type";

export function sortMilestones(milestones: Milestone[]): Milestone[] {
  return [...milestones].sort((a, b) => {
    if (a.milestoneOrder != null && b.milestoneOrder != null) {
      return a.milestoneOrder - b.milestoneOrder;
    }

    if (a.dueDate && b.dueDate) {
      return a.dueDate.localeCompare(b.dueDate);
    }

    return a.title.localeCompare(b.title);
  });
}
