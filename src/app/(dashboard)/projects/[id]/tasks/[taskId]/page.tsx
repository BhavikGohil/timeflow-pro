import TaskOverview from "@/features/tasks/components/task-overview";

interface Props {
  params: Promise<{
    id: string;
    taskId: string;
  }>;
}

export default async function Page({ params }: Props) {
  const { id, taskId } = await params;

  return (
    <div className="container mx-auto space-y-6 py-6">
      <TaskOverview projectId={id} taskId={taskId} />
    </div>
  );
}
