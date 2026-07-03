"use client";

import { Card, CardContent } from "@/components/ui/card";

interface Props {
  estimatedHours: number | null;

  budget: number | null;

  isBillable: boolean;
}

export default function ProjectStats({
  estimatedHours,
  budget,
  isBillable,
}: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground">
            Estimated Hours
          </p>

          <p className="mt-2 text-2xl font-bold">
            {estimatedHours ?? 0}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground">
            Budget
          </p>

          <p className="mt-2 text-2xl font-bold">
            ₹
            {budget?.toLocaleString() ??
              0}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground">
            Billable
          </p>

          <p className="mt-2 text-2xl font-bold">
            {isBillable
              ? "Yes"
              : "No"}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}