import { Flag } from "lucide-react";

interface MilestoneMarkerProps {
  completed?: boolean;
}

export function MilestoneMarker({ completed = false }: MilestoneMarkerProps) {
  return (
    <div
      className={`flex h-8 w-8 items-center justify-center rounded-full border ${
        completed
          ? "border-green-600 bg-green-100 text-green-600"
          : "border-primary bg-primary/10 text-primary"
      }`}
    >
      <Flag className="h-4 w-4" />
    </div>
  );
}
