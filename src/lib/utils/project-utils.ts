import { ProjectStatus } from "@prisma/client";

export function isProjectArchived(status: ProjectStatus) {
  return status === ProjectStatus.ARCHIVED;
}

export function normalizeProjectSearch(value?: string) {
  return value?.trim() ?? "";
}

export function buildProjectSlug(projectCode: string, name: string) {
  return `${projectCode}-${name}`
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");
}
