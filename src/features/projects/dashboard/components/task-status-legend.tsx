interface Item {
  status: string;
  count: number;
  percentage: number;
}

interface Props {
  items: Item[];
}

export function TaskStatusLegend({ items }: Props) {
  const total = items.reduce((sum, item) => sum + item.count, 0);
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.status}
          className="flex items-center justify-between rounded-md border px-4 py-3"
        >
          <div className="flex items-center gap-3">
            <div className="size-3 rounded-full bg-primary" />

            <span className="font-medium">
              {item.status.replaceAll("_", " ")}
            </span>
          </div>

          <div className="text-right">
            <div className="font-semibold">{item.count}</div>

            <div className="text-xs text-muted-foreground">
              {total === 0 ? 0 : Math.round((item.count / total) * 100)}%
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
