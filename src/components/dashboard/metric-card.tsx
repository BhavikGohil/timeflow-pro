import { Card } from "@/components/ui/card";

interface Props {
  title: string;
  value: string;
  icon?: React.ElementType;
  trend?: string;
}

export function MetricCard({
  title,
  value,
  icon: Icon,
  trend,
}: Props) {
  return (
    <Card className="p-6">
      <div className="flex justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>

          {trend && (
            <p className="text-green-500 mt-2">
              {trend}
            </p>
          )}
        </div>

        {Icon && (
          <Icon className="h-8 w-8 text-muted-foreground" />
        )}
      </div>
    </Card>
  );
}