"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Comment {
  id: string;
  comment: string;
  createdAt: string;

  user: {
    id: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string | null;
  };
}

interface Props {
  comments: Comment[];
}

export default function TaskComments({ comments }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Comments</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-sm text-muted-foreground">No comments yet.</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="rounded-md border p-4">
              <div className="mb-2 flex items-center justify-between">
                <div className="font-medium">
                  {comment.user.firstName} {comment.user.lastName}
                </div>

                <div className="text-xs text-muted-foreground">
                  {new Date(comment.createdAt).toLocaleString()}
                </div>
              </div>

              <p className="whitespace-pre-wrap text-sm">{comment.comment}</p>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
