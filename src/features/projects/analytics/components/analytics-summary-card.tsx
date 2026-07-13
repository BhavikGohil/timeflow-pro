import { ReactNode } from "react";

import { Card, CardContent } from "@/components/ui/card";

interface AnalyticsSummaryCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
}

export function AnalyticsSummaryCard({
  title,
  value,
  icon,
}: AnalyticsSummaryCardProps) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-6">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>

          <p className="mt-1 text-2xl font-bold">{value}</p>
        </div>

        {icon}
      </CardContent>
    </Card>
  );
}
