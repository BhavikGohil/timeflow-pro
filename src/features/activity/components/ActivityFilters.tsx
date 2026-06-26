"use client";

interface Props {
  search: string;

  action: string;

  setSearch: (v: string) => void;

  setAction: (v: string) => void;
}

export function ActivityFilters({
  search,
  action,
  setSearch,
  setAction,
}: Props) {
  return (
    <div className="flex gap-3">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search activity..."
        className="border p-2 rounded"
      />

      <select
        value={action}
        onChange={(e) => setAction(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">All Actions</option>

        <option value="USER_CREATED">Created</option>

        <option value="USER_UPDATED">Updated</option>

        <option value="USER_DELETED">Deleted</option>

        <option value="ROLE_CHANGED">Role Changed</option>

        <option value="STATUS_CHANGED">Status Changed</option>
      </select>
    </div>
  );
}
