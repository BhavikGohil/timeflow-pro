import type { Milestone, MilestoneSummary } from "../types/milestone.type";

import { calculateMilestoneProgress } from "./calculate-milestone-progress";
import { getCompletedMilestones } from "./get-completed-milestones";
import { getOverdueMilestones } from "./get-overdue-milestones";
import { getPendingMilestones } from "./get-pending-milestones";

export function buildMilestoneSummary(
  milestones: Milestone[],
): MilestoneSummary {
  return {
    total: milestones.length,

    completed: getCompletedMilestones(milestones).length,

    pending: getPendingMilestones(milestones).length,

    overdue: getOverdueMilestones(milestones).length,

    progress: calculateMilestoneProgress(milestones),
  };
}
