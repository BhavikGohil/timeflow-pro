"use client";

import ProjectOverview from "../details/project-overview";

import type { Project } from "../../types/project.type";

interface Props {
  project: Project;
}

export default function OverviewTab({ project }: Props) {
  return <ProjectOverview project={project} />;
}
