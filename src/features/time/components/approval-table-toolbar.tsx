"use client";

import { ApprovalSearch } from "./approval-search";
import { ApprovalFilter, ApprovalStatusFilter } from "./approval-status-filter";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;

  status: ApprovalFilter;
  onStatusChange: (value: ApprovalFilter) => void;

  children?: React.ReactNode;
}

export function ApprovalTableToolbar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  children,
}: Props) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row">
        <ApprovalSearch value={search} onChange={onSearchChange} />

        <ApprovalStatusFilter value={status} onChange={onStatusChange} />
      </div>

      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
