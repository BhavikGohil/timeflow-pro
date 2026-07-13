import { ReactNode } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TeamPerformanceCardProps {
  title: string;
  children: ReactNode;
}

export function TeamPerformanceCard({
  title,
  children,
}: TeamPerformanceCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  );
}
