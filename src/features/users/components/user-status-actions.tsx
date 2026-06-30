"use client";

import { Button } from "@/components/ui/button";

import {
  UserStatus,
} from "../services/change-user-status";
import { useChangeUserStatus } from "../hooks/use-change-user-status";

interface Props {
  userId: string;
  status: UserStatus;
}

export default function UserStatusActions({
  userId,
  status,
}: Props) {
  const mutation = useChangeUserStatus();

  function updateStatus(value: UserStatus) {
    mutation.mutate({
      id: userId,
      status: value,
    });
  }

  return (
    <div className="flex flex-wrap justify-end gap-2">
      {status !== "ACTIVE" && (
        <Button
          size="sm"
          disabled={mutation.isPending}
          onClick={() => updateStatus("ACTIVE")}
        >
          Activate
        </Button>
      )}

      {status !== "SUSPENDED" && (
        <Button
          size="sm"
          variant="outline"
          disabled={mutation.isPending}
          onClick={() => updateStatus("SUSPENDED")}
        >
          Suspend
        </Button>
      )}

      {status !== "INACTIVE" && (
        <Button
          size="sm"
          variant="destructive"
          disabled={mutation.isPending}
          onClick={() => updateStatus("INACTIVE")}
        >
          Deactivate
        </Button>
      )}
    </div>
  );
}