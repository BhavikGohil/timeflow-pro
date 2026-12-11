"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function WeeklyHoursChart() {
  const data = [
    { day: "Mon", hours: 6 },
    { day: "Tue", hours: 8 },
    { day: "Wed", hours: 5 },
    { day: "Thu", hours: 7 },
    { day: "Fri", hours: 4 },
  ];

  const max = Math.max(...data.map((d) => d.hours));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Hours</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {data.map((item) => (
          <div key={item.day}>
            <div className="mb-1 flex justify-between text-sm">
              <span>{item.day}</span>
              <span>{item.hours}h</span>
            </div>

            <div className="h-2 rounded bg-muted">
              <div
                className="h-2 rounded bg-primary"
                style={{
                  width: `${(item.hours / max) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
