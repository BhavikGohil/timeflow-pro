import { ProjectActivityType } from "@prisma/client";

export interface ProjectActivityItem {
  id: string;

  type: ProjectActivityType;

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

