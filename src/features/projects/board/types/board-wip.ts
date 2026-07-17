export interface BoardWipLimit {
  status: string;
  limit: number;
}

export const DEFAULT_WIP_LIMITS: BoardWipLimit[] = [
  { status: "TODO", limit: 20 },
  { status: "IN_PROGRESS", limit: 5 },
  { status: "IN_REVIEW", limit: 3 },
  { status: "BLOCKED", limit: 999 },
  { status: "COMPLETED", limit: 999 },
  { status: "CANCELLED", limit: 999 },
];
