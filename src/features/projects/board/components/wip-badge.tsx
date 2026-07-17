"use client";

interface Props {
  current: number;
  limit: number;
}

export function WipBadge({ current, limit }: Props) {
  const ratio = current / limit;

  const className =
    ratio >= 1
      ? "bg-red-100 text-red-700 border-red-200"
      : ratio >= 0.8
        ? "bg-yellow-100 text-yellow-700 border-yellow-200"
        : "bg-muted text-muted-foreground border-transparent";

  return (
    <span
      className={[
        "rounded-full border px-2 py-1 text-xs font-medium",
        className,
      ].join(" ")}
    >
      {current}/{limit}
    </span>
  );
}
