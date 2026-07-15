"use client";

interface BoardHeaderProps {
  title: string;
  taskCount: number;
}

export function BoardHeader({ title, taskCount }: BoardHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b p-4">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>

        <p className="text-sm text-muted-foreground">{taskCount} Tasks</p>
      </div>
    </div>
  );
}
