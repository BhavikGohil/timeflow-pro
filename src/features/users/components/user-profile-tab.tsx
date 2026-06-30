"use client";

import type { User } from "../types/user.type";
import UserOverviewTab from "./user-overview-tab";

interface Summary {
  projects: number;
  tasks: number;
  completedTasks: number;
}

interface Props {
  user: User;
  summary: Summary;
}

export default function UserProfileTab({
  user,
  summary,
}: Props) {
  return (
    <UserOverviewTab
      user={user}
      summary={summary}
    />
  );
}