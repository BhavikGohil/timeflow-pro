"use client";

import { BillableSummary } from "./billable-summary";

interface Props {
  userId: string;
}

export function MonthlySummary({ userId }: Props) {
  return (
    <div className="space-y-4">
      <BillableSummary userId={userId} />
    </div>
  );
}
