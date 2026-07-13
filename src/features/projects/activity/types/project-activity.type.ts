import { ProjectActivityType, TaskActivityType } from "@prisma/client";

export interface ProjectActivityItem {
  id: string;

  type: "PROJECT" | "TASK";

  action: ProjectActivityType | TaskActivityType;

  title: string;

  description: string | null;

  projectId: string;

  projectName: string;

  userId: string;

  userName: string;

  userAvatarUrl: string | null;

  createdAt: Date;
}

export interface ProjectActivityResponse {
  activities: ProjectActivityItem[];

  total: number;
}
