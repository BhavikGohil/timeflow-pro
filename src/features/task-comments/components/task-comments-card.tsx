"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import CommentForm from "./comment-form";
import CommentsList from "./comments-list";

interface Props {
  taskId: string;
}

export default function TaskCommentsCard({ taskId }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Comments</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <CommentForm taskId={taskId} />

        <CommentsList taskId={taskId} />
      </CardContent>
    </Card>
  );
}
