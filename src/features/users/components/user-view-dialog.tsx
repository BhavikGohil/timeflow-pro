"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useUser } from "../hooks/use-user";

interface Props {
  id?: string;

  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;
}

export default function UserViewDialog({
  id,
  open,
  onOpenChange,
}: Props) {
  const { data, isLoading } =
    useUser(id);

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            User Details
          </DialogTitle>
        </DialogHeader>

        {isLoading && (
          <p>Loading...</p>
        )}

        {data && (
          <div className="space-y-2">
            <p>
              <strong>Code:</strong>{" "}
              {data.employeeCode}
            </p>

            <p>
              <strong>Name:</strong>{" "}
              {data.firstName}{" "}
              {data.lastName}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {data.email}
            </p>

            <p>
              <strong>Role:</strong>{" "}
              {data.role}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {data.status}
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}