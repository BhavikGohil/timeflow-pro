import { Progress } from "@/components/ui/progress";

interface TaskProgressProps {
  progress: number;
}

export function TaskProgress({ progress }: TaskProgressProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span>Progress</span>

        <span>{progress}%</span>
      </div>

      <Progress value={progress} />
    </div>
  );
}
