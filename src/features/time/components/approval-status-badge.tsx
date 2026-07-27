"use client";

import { Badge } from "@/components/ui/badge";

interface Props {
  status: "PENDING" | "APPROVED" | "REJECTED";
}

export function ApprovalStatusBadge({ status }: Props) {
  switch (status) {
    case "APPROVED":
      return <Badge>Approved</Badge>;

    case "REJECTED":
      return <Badge variant="destructive">Rejected</Badge>;

    default:
      return <Badge variant="secondary">Pending</Badge>;
  }
}
