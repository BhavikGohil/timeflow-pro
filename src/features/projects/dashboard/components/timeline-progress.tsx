import { Progress } from "@/components/ui/progress";

interface Props {
  value: number;
}

export function TimelineProgress({ value }: Props) {
  return (
    <div className="space-y-2">
      <Progress value={value} />

      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Progress</span>

        <span>{value}%</span>
      </div>
    </div>
  );
}
