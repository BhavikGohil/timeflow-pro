import { Department, User } from "@prisma/client";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";

interface UserProfileHeaderProps {
  user: User & {
    department?: Department | null;
  };
}

export function UserProfileHeader({
  user,
}: UserProfileHeaderProps) {
  const fullName =
    `${user.firstName} ${user.lastName}`;

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          <Avatar className="h-24 w-24">
            <AvatarImage
              src={user.avatarUrl ?? ""}
              alt={fullName}
            />

            <AvatarFallback className="text-lg">
              {user.firstName[0]}
              {user.lastName[0]}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-3">
            <div>
              <h1 className="text-3xl font-bold">
                {fullName}
              </h1>

              <p className="text-muted-foreground">
                {user.email}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge>
                {user.role}
              </Badge>

              <Badge
                variant={
                  user.status === "ACTIVE"
                    ? "default"
                    : "secondary"
                }
              >
                {user.status}
              </Badge>

              {user.department && (
                <Badge variant="outline">
                  {user.department.name}
                </Badge>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 text-sm lg:text-right">
            <div>
              <p className="text-muted-foreground">
                Employee Code
              </p>

              <p className="font-medium">
                {user.employeeCode}
              </p>
            </div>

            <div>
              <p className="text-muted-foreground">
                Designation
              </p>

              <p className="font-medium">
                {user.designation ?? "-"}
              </p>
            </div>

            <div>
              <p className="text-muted-foreground">
                Created
              </p>

              <p className="font-medium">
                {new Date(
                  user.createdAt,
                ).toLocaleDateString()}
              </p>
            </div>

            <div>
              <p className="text-muted-foreground">
                Updated
              </p>

              <p className="font-medium">
                {new Date(
                  user.updatedAt,
                ).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}