"use client";

import { useQuery } from "@tanstack/react-query";

import { Loader2 } from "lucide-react";


import { ProjectActivityList } from "@/features/projects/activities/components/project-activity-list";
import { getProjectActivities } from "@/features/projects/activities/services/get-project-activities";

interface Props {
  projectId: string;
}

export default function ActivityTab({ projectId }: Props) {
  const { data, isPending } = useQuery({
    queryKey: ["project-activities", projectId],
    queryFn: () => getProjectActivities(projectId),
  });

  if (isPending) {
    return (
      <div className="flex items-center justify-center py-10">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  return <ProjectActivityList activities={data ?? []} />;
}
