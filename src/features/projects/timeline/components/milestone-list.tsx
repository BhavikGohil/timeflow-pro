import type { Milestone } from "../types/milestone.type";

import { MilestoneCard } from "./milestone-card";

interface Props {
  milestones: Milestone[];
}

export function MilestoneList({ milestones }: Props) {
  if (milestones.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
        No milestones found.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {milestones.map((milestone) => (
        <MilestoneCard key={milestone.id} milestone={milestone} />
      ))}
    </div>
  );
}
