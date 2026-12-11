"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function ApprovalStatusFilter({ value, onChange }: Props) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Approval Status" />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="ALL">All</SelectItem>

        <SelectItem value="PENDING">Pending</SelectItem>

        <SelectItem value="APPROVED">Approved</SelectItem>

        <SelectItem value="REJECTED">Rejected</SelectItem>
      </SelectContent>
    </Select>
  );
}
