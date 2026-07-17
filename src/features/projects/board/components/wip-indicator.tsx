"use client";

interface Props {
  current: number;
  limit: number;
}

export function WipIndicator({ current, limit }: Props) {
  const exceeded = current > limit;

  return (
    <span
      className={[
        "rounded-full px-2 py-1 text-xs font-medium",
        exceeded
          ? "bg-destructive text-destructive-foreground"
          : "bg-green-100 text-green-700",
      ].join(" ")}
    >
      {current}/{limit}
    </span>
  );
}
