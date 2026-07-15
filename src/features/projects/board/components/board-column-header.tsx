"use client";

interface BoardColumnHeaderProps {
  title: string;
  taskCount: number;
}

export function BoardColumnHeader({
  title,
  taskCount,
}: BoardColumnHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b px-4 py-3">
      <h3 className="font-semibold">{title}</h3>

      <span className="rounded-full bg-background px-2 py-1 text-xs">
        {taskCount}
      </span>
    </div>
  );
}
