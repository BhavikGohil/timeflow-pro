"use client";

interface Props {
  current: number;
  limit: number;
}

export function WipWarning({ current, limit }: Props) {
  if (current < limit) {
    return null;
  }

  return (
    <div className="border-t bg-red-50 px-3 py-2 text-xs text-red-700">
      WIP limit exceeded ({current}/{limit})
    </div>
  );
}
