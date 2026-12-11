"use client";

import { Badge } from "@/components/ui/badge";

type Status = "PENDING" | "APPROVED" | "REJECTED";

interface Props {
  status: Status;
}

export function TimeApprovalBadge({ status }: Props) {
  switch (status) {
    case "APPROVED":
      return <Badge>Approved</Badge>;

    case "REJECTED":
      return <Badge variant="destructive">Rejected</Badge>;

    default:
      return <Badge variant="secondary">Pending</Badge>;
  }
}
