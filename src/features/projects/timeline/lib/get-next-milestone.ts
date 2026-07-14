import type { Milestone } from "../types/milestone.type";

export function getNextMilestone(milestones: Milestone[]): Milestone | null {
  const today = new Date();

  return (
    milestones
      .filter(
        (milestone) => milestone.status !== "COMPLETED" && milestone.dueDate,
      )
      .sort((a, b) => a.dueDate!.localeCompare(b.dueDate!))
      .find((milestone) => new Date(milestone.dueDate!) >= today) ?? null
  );
}
