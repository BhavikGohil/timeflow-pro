"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usePendingApprovals } from "../hooks/use-pending-approvals";
import { PendingApprovalsTable } from "./pending-approvals-data-table";

export default function PendingApprovalsCard() {
  const { data, isLoading } = usePendingApprovals();

  if (isLoading) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Approvals</CardTitle>
      </CardHeader>

      <CardContent>
        <PendingApprovalsTable data={data ?? []} />
      </CardContent>
    </Card>
  );
}
