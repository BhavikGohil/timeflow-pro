import { ReactNode } from "react";

import { Card, CardContent } from "@/components/ui/card";

interface AnalyticsMetricCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
}

export function AnalyticsMetricCard({
  title,
  value,
  icon,
}: AnalyticsMetricCardProps) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-6">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>

          <p className="mt-2 text-3xl font-bold">{value}</p>
        </div>

        {icon}
      </CardContent>
    </Card>
  );
}
