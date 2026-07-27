"use client";

import { format } from "date-fns";

interface Props {
  approvedAt?: Date | null;
  approvedBy?: string | null;

  rejectedAt?: Date | null;
  rejectionReason?: string | null;
}

export function ApprovalHistoryCard({
  approvedAt,
  approvedBy,
  rejectedAt,
  rejectionReason,
}: Props) {
  return (
    <div className="rounded-lg border p-4 space-y-3">
      {approvedAt && (
        <div>
          <p className="text-sm font-medium">Approved</p>

          <p className="text-sm text-muted-foreground">
            {format(approvedAt, "PPp")}
          </p>

          {approvedBy && (
            <p className="text-sm text-muted-foreground">By {approvedBy}</p>
          )}
        </div>
      )}

      {rejectedAt && (
        <div>
          <p className="text-sm font-medium">Rejected</p>

          <p className="text-sm text-muted-foreground">
            {format(rejectedAt, "PPp")}
          </p>

          {rejectionReason && (
            <p className="mt-2 rounded border bg-muted p-2 text-sm">
              {rejectionReason}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
