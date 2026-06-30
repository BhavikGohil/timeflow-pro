"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";

import { useUser } from "../hooks/use-user";

interface Props {
  id?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UserViewDialog({
  id,
  open,
  onOpenChange,
}: Props) {
  const { data: user, isLoading } = useUser(id);

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>User Details</DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="py-8 text-center">
            Loading...
          </div>
        ) : !user ? (
          <div className="py-8 text-center text-muted-foreground">
            User not found.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-medium text-muted-foreground">
                Employee Code
              </p>

              <p>{user.employeeCode}</p>
            </div>

            <div>
              <p className="font-medium text-muted-foreground">
                Full Name
              </p>

              <p>
                {user.firstName} {user.lastName}
              </p>
            </div>

            <div>
              <p className="font-medium text-muted-foreground">
                Email
              </p>

              <p>{user.email}</p>
            </div>

            <div>
              <p className="font-medium text-muted-foreground">
                Designation
              </p>

              <p>{user.designation || "-"}</p>
            </div>

            <div>
              <p className="font-medium text-muted-foreground">
                Department
              </p>

              <p>{user.department?.name ?? "-"}</p>
            </div>

            <div>
              <p className="font-medium text-muted-foreground">
                Role
              </p>

              <Badge variant="secondary">
                {user.role}
              </Badge>
            </div>

            <div>
              <p className="font-medium text-muted-foreground">
                Status
              </p>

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

            <div>
              <p className="font-medium text-muted-foreground">
                Created
              </p>

              <p>
                {new Date(
                  user.createdAt,
                ).toLocaleString()}
              </p>
            </div>

            <div>
              <p className="font-medium text-muted-foreground">
                Updated
              </p>

              <p>
                {new Date(
                  user.updatedAt,
                ).toLocaleString()}
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}