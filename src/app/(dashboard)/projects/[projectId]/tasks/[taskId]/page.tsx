import TaskOverview from "@/features/tasks/components/task-overview";

interface Props {
  params: Promise<{
    projectId: string;
    taskId: string;
  }>;
}

export default async function Page({ params }: Props) {
  const { projectId, taskId } = await params;

  return (
    <div className="container mx-auto space-y-6 py-6">
      <TaskOverview projectId={projectId} taskId={taskId} />
    </div>
  );
}
