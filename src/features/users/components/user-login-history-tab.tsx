"use client";

import { Loader2 } from "lucide-react";

import { useLoginHistory } from "../hooks/use-login-history";
import UserLoginHistoryTable from "./user-login-history-table";

interface Props {
  userId: string;
}

export default function UserLoginHistoryTab({
  userId,
}: Props) {
  const {
    data: history = [],
    isLoading,
    isError,
  } = useLoginHistory(userId);

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-md border border-destructive p-6 text-center text-sm text-destructive">
        Failed to load login history.
      </div>
    );
  }

  return (
    <UserLoginHistoryTable
      history={history}
    />
  );
}