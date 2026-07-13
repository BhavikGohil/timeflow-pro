import { ProjectActivityType, TaskActivityType } from "@prisma/client";

export interface RecentActivityItem {
  id: string;

  type: "PROJECT" | "TASK";

  activityType: ProjectActivityType | TaskActivityType;

  title: string;

  projectId: string;

  projectName: string;

  userId: string;

  userName: string;

  userAvatarUrl: string | null;

  createdAt: Date;
}

export interface RecentActivityResponse {
  activities: RecentActivityItem[];
}
