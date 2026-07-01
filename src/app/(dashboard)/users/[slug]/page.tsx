import { notFound } from "next/navigation";
import NextLink from "next/link";

import { prisma } from "@/lib/prisma";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { getUserActivity } from "@/server/services/activity/get-user-activity";

import UserProfileHeader from "@/features/users/components/user-profile-header";
import UserProfileTab from "@/features/users/components/user-profile-tab";
import UserActivityTab from "@/features/users/components/user-activity-tab";
import UserProjectsTab from "@/features/users/components/user-projects-tab";
import UserTasksTab from "@/features/users/components/user-tasks-tab";
import UserAuditTab from "@/features/users/components/user-audit-tab";
import { getUserProjects } from "@/server/services/users/get-user-projects";
import { getUserTasks } from "@/server/services/users/get-user-tasks";
import { getUserSummary } from "@/server/services/users/get-user-summary";
import UserLoginHistoryTab from "@/features/users/components/user-login-history-tab";
import UserResetPasswordForm from "@/features/users/components/user-reset-password-form";

interface Props {
  params: Promise<{
    slug: string;
  }>;

  searchParams: Promise<{
    tab?: string;
  }>;
}

export default async function UserPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { tab } = await searchParams;

  const activeTab = tab ?? "profile";

  const employeeCode = slug.split("-").slice(0, 2).join("-").toUpperCase();

  const user = await prisma.user.findUnique({
    where: {
      employeeCode,
    },
    include: {
      department: true,
    },
  });

  if (!user) {
    notFound();
  }
  const [activities, projects, tasks, summary] = await Promise.all([
    getUserActivity(user.id),
    getUserProjects(user.id),
    getUserTasks(user.id),
    getUserSummary(user.id),
    // getUserLoginHistory(user.id),
  ]);
  const projectList = projects.map((membership) => ({
    ...membership.project,
    budget: membership.project.budget
      ? Number(membership.project.budget)
      : null,
  }));
  return (
    <div className="space-y-6">
      <Button asChild variant="outline">
        <NextLink href="/users">Back to Users</NextLink>
      </Button>

      <UserProfileHeader user={user} />

      <Tabs defaultValue={activeTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>

          <TabsTrigger value="activity">Activity</TabsTrigger>

          <TabsTrigger value="projects">Projects</TabsTrigger>

          <TabsTrigger value="tasks">Tasks</TabsTrigger>

          <TabsTrigger value="audit">Audit</TabsTrigger>
          <TabsTrigger value="login-history">Login History</TabsTrigger>

          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <UserProfileTab user={user} summary={summary} />
        </TabsContent>

        <TabsContent value="projects">
          <UserProjectsTab projects={projectList} />
        </TabsContent>

        <TabsContent value="tasks">
          <UserTasksTab tasks={tasks} />
        </TabsContent>

        <TabsContent value="activity">
          <UserActivityTab activities={activities} />
        </TabsContent>

        <TabsContent value="audit">
          <UserAuditTab activities={activities} />
        </TabsContent>

        <TabsContent value="security">
          <UserResetPasswordForm userId={user.id} />
        </TabsContent>
        <TabsContent value="login-history">
          <UserLoginHistoryTab userId={user.id} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
