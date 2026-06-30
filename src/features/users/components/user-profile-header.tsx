"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import type { User } from "../types/user.type";

interface Props {
  user: User;
}

export default function UserProfileHeader({
  user,
}: Props) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between py-6">
        <div>
          <h2 className="text-2xl font-bold">
            {user.firstName} {user.lastName}
          </h2>

          <p className="text-muted-foreground">
            {user.email}
          </p>

          <p className="text-sm text-muted-foreground">
            {user.designation}
          </p>
        </div>

        <div className="space-y-2 text-right">
          <Badge>{user.role}</Badge>

          <div>
            <Badge
              variant={
                user.status === "ACTIVE"
                  ? "default"
                  : "secondary"
              }
            >
              {user.status}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}