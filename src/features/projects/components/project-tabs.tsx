"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import type { Project } from "../types/project.type";

import OverviewTab from "./tabs/overview-tab";
import TasksTab from "./tabs/tasks-tab";
import DocumentsTab from "@/features/projects/documents/components/documents-tab";
import BudgetTab from "./tabs/budget-tab";

import ProjectMembersTab from "@/features/projects/members/components/project-members-tab";
import ActivityTab from "./tabs/activity-tab";

interface Props {
  project: Project;
}

export default function ProjectTabs({ project }: Props) {
  return (
    <Tabs defaultValue="overview" className="space-y-6">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="tasks">Tasks</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="documents">Documents</TabsTrigger>
        <TabsTrigger value="activity">Project Activity</TabsTrigger>
        <TabsTrigger value="budget">Budget</TabsTrigger>
      </TabsList>

      <TabsContent value="overview">
        <OverviewTab project={project} />
      </TabsContent>

      <TabsContent value="members">
        <ProjectMembersTab projectId={project.id} />
      </TabsContent>

      <TabsContent value="tasks">
        <TasksTab projectId={project.id} />
      </TabsContent>

      {/* <TabsContent value="activity">
        <ActivityTab />
      </TabsContent> */}

      <TabsContent value="activity">
        <ActivityTab projectId={project.id} />
      </TabsContent>

      <TabsContent value="documents">
        <DocumentsTab projectId={project.id} />
      </TabsContent>

      <TabsContent value="budget">
        <BudgetTab project={project} />
      </TabsContent>
    </Tabs>
  );
}
