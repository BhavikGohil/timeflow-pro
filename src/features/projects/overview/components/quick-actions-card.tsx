"use client";

import { useRouter } from "next/navigation";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

interface QuickActionsCardProps {
  projectId: string;
}

export function QuickActionsCard({ projectId }: QuickActionsCardProps) {
  const router = useRouter();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>

      <CardContent className="grid gap-3">
        <Button onClick={() => router.push(`/projects/${projectId}/tasks`)}>
          View Tasks
        </Button>

        <Button
          variant="outline"
          onClick={() => router.push(`/projects/${projectId}/members`)}
        >
          Manage Members
        </Button>

        <Button
          variant="outline"
          onClick={() => router.push(`/projects/${projectId}/documents`)}
        >
          Documents
        </Button>
      </CardContent>
    </Card>
  );
}
