"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import type { ProjectStatus } from "@prisma/client";

interface ProjectStatusCardProps {
  status: ProjectStatus;
}

export function ProjectStatusCard({ status }: ProjectStatusCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Status</CardTitle>
      </CardHeader>

      <CardContent>
        <Badge>{status.replaceAll("_", " ")}</Badge>
      </CardContent>
    </Card>
  );
}
