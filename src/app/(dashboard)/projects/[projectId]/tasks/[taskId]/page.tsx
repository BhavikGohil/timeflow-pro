import TaskOverview from "@/features/tasks/components/task-overview";
import { getCurrentUser } from "@/lib/auth/get-current-user";

interface Props {
  params: Promise<{
    projectId: string;
    taskId: string;
  }>;
}

export default async function Page({ params }: Props) {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return null; // or redirect("/login")
  }

  const { projectId, taskId } = await params;

  return (
    <div className="container mx-auto space-y-6 py-6">
      <TaskOverview
        projectId={projectId}
        taskId={taskId}
        userId={currentUser.id}
      />
    </div>
  );
}
