import { promises as fs } from "fs";

export async function deleteFile(filePath: string) {
  try {
    await fs.unlink(filePath);
  } catch {
    // Ignore if file does not exist
  }
}