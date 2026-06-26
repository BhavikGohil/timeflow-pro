import type { ActivityLog } from "../types/activity";

export function ActivityTimeline({
  items,
}: {
  items: ActivityLog[];
}) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-lg border p-4"
        >
          <div className="font-semibold">
            {item.action}
          </div>

          <div>{item.description}</div>

          <div className="text-sm text-muted-foreground">
            By{" "}
            {item.user
              ? `${item.user.firstName} ${item.user.lastName}`
              : "System"}
          </div>

          <div className="text-xs text-muted-foreground">
            {new Date(item.createdAt).toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
}