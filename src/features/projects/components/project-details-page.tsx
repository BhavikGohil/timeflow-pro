"use client";

import { useProject } from "../hooks/use-project";
import ProjectHeader from "./details/project-header";
import ProjectStats from "./details/project-stats";
import ProjectTabs from "./project-tabs";

interface Props {
  projectId: string;
}

export default function ProjectDetailsPage({ projectId }: Props) {
  const { data: project, isLoading, isError } = useProject(projectId);

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        Loading project...
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="flex h-96 items-center justify-center">
        Failed to load project.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ProjectHeader project={project} />

      <ProjectStats
        estimatedHours={project.estimatedHours}
        budget={project.budget}
        isBillable={project.isBillable}
      />

      <ProjectTabs project={project} />
    </div>
  );
}
