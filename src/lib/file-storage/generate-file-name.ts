import { randomUUID } from "crypto";
import path from "path";

export function generateFileName(originalName: string): string {
  const extension = path.extname(originalName).toLowerCase();

  return `${randomUUID()}${extension}`;
}