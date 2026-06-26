import { getActivityLogs } from "@/server/services/activity/get-activity-logs";

import { ActivityTimeline } from "@/features/activity/components/ActivityTimeline";

interface Props {
  searchParams: Promise<{
    search?: string;
    action?: string;
    page?: string;
  }>;
}

export default async function ActivityPage({ searchParams }: Props) {
  const params = await searchParams;

  const data = await getActivityLogs({
    page: Number(params.page ?? 1),
    search: params.search,
    action: params.action,
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Activity Logs</h1>

      <ActivityTimeline
        items={data.items.map((item) => ({
          ...item,
          description: item.description ?? "",
          createdAt: item.createdAt.toISOString(),
        }))}
      />
    </div>
  );
}
