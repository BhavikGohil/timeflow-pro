import type { Milestone } from "../types/milestone.type";

export interface MilestoneGroup {
  projectId: string;

  milestones: Milestone[];
}

export function groupMilestones(milestones: Milestone[]): MilestoneGroup[] {
  const map = new Map<string, Milestone[]>();

  for (const milestone of milestones) {
    const items = map.get(milestone.projectId) ?? [];

    items.push(milestone);

    map.set(milestone.projectId, items);
  }

  return [...map.entries()].map(([projectId, milestones]) => ({
    projectId,
    milestones,
  }));
}
