"use client";

import { Input }
from "@/components/ui/input";

import type {
  UserFilters,
} from "../types/user-filter.type";

interface Props {
  filters: UserFilters;

  onChange: (
    filters: UserFilters,
  ) => void;
}

export function UserFilters({
  filters,
  onChange,
}: Props) {
  return (
    <div
      className="
      flex
      gap-4
      mb-4
      "
    >
      <Input
        placeholder="Search users..."
        value={
          filters.search ?? ""
        }
        onChange={(e) =>
          onChange({
            ...filters,
            search:
              e.target.value,
            page: 1,
          })
        }
      />
    </div>
  );
}