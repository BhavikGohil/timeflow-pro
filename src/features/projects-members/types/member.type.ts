import type { z } from "zod";

import { memberSchema } from "../schemas/member-schema";

export interface ProjectMember {
  id: string;

  projectId: string;

  userId: string;

  allocationPercentage: number | null;

  createdAt: string;

  user: {
    id: string;

    firstName: string;

    lastName: string;

    email: string;

    designation: string | null;

    avatarUrl: string | null;
  };
}

export type MemberFormData = z.infer<typeof memberSchema>;

export interface MemberListResponse {
  items: ProjectMember[];
}
