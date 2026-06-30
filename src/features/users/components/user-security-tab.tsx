"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import type { User } from "../types/user.type";

interface Props {
  user: User;
}

export default function UserSecurityTab({ user }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Security</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <div>
          <p className="text-xs text-muted-foreground">Account Status</p>

          <p>{user.status}</p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">Role</p>

          <p>{user.role}</p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">
            Two Factor Authentication
          </p>

          <p>Coming Soon</p>
        </div>
      </CardContent>
    </Card>
  );
}
