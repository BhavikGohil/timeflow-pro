import { Progress } from "@/components/ui/progress";

interface Props {
  value: number;
}

export function MilestoneProgress({ value }: Props) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span>Progress</span>

        <span>{value}%</span>
      </div>

      <Progress value={value} />
    </div>
  );
}
