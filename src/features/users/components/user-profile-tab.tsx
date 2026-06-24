import { Department, User } from "@prisma/client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface Props {
  user: User & {
    department?: Department | null;
  };
}

export function UserProfileTab({
  user,
}: Props) {
  const fullName =
    `${user.firstName} ${user.lastName}`;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>
            Personal Information
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <Info
            label="Full Name"
            value={fullName}
          />

          <Info
            label="Email"
            value={user.email}
          />

          <Info
            label="Employee Code"
            value={user.employeeCode}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            Employment Information
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <Info
            label="Role"
            value={user.role}
          />

          <Info
            label="Status"
            value={user.status}
          />

          <Info
            label="Designation"
            value={
              user.designation ?? "-"
            }
          />

          <Info
            label="Department"
            value={
              user.department?.name ?? "-"
            }
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            Audit Information
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <Info
            label="Created By"
            value={
              user.createdBy ?? "-"
            }
          />

          <Info
            label="Updated By"
            value={
              user.updatedBy ?? "-"
            }
          />

          <Info
            label="Created At"
            value={new Date(
              user.createdAt,
            ).toLocaleString()}
          />

          <Info
            label="Updated At"
            value={new Date(
              user.updatedAt,
            ).toLocaleString()}
          />
        </CardContent>
      </Card>
    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">
        {label}
      </p>

      <p className="font-medium">
        {value}
      </p>
    </div>
  );
}