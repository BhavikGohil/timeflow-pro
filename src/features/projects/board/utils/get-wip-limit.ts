import { DEFAULT_WIP_LIMITS } from "../types/board-wip";

export function getWipLimit(status: string) {
  return (
    DEFAULT_WIP_LIMITS.find((item) => item.status === status)?.limit ??
    Number.MAX_SAFE_INTEGER
  );
}
