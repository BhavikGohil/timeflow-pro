"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import type { User } from "../types/user.type";
import { UserAvatarUpload } from "./user-avatar-upload";
import UserStatusActions from "./user-status-actions";

interface Props {
  user: User;
}

export default function UserProfileHeader({ user }: Props) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-6 py-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <UserAvatarUpload
            userId={user.id}
            avatarUrl={user.avatarUrl}
          />

          <div>
            <h2 className="text-2xl font-bold">
              {user.firstName} {user.lastName}
            </h2>

            <p className="text-muted-foreground">
              {user.email}
            </p>

            {user.designation && (
              <p className="text-sm text-muted-foreground">
                {user.designation}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-end gap-3">
          <div className="flex gap-2">
            <Badge>{user.role}</Badge>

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

          <UserStatusActions
            userId={user.id}
            status={user.status}
          />
        </div>
      </CardContent>
    </Card>
  );
}