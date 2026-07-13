import { activityConfig } from "@/features/projects/activities/config/activity-config";


export function getProjectActivityBadge(type: string) {
  return activityConfig[type]?.badge ?? type.replaceAll("_", " ");
}