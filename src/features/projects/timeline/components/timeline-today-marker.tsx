"use client";

interface TimelineTodayMarkerProps {
  position: number;
}

export function TimelineTodayMarker({ position }: TimelineTodayMarkerProps) {
  return (
    <div
      className="pointer-events-none absolute top-0 bottom-0 z-20"
      style={{
        left: `${position}px`,
      }}
    >
      <div className="h-full w-0.5 bg-red-500" />

      <div className="-ml-2 mt-2 h-4 w-4 rounded-full border-2 border-white bg-red-500 shadow-md" />
    </div>
  );
}
