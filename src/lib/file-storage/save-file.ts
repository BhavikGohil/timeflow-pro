import { promises as fs } from "fs";
import path from "path";

import { generateFileName } from "./generate-file-name";

export interface SaveFileOptions {
  file: File;
  directory: string;
}

export async function saveFile({
  file,
  directory,
}: SaveFileOptions): Promise<string> {
  await fs.mkdir(directory, {
    recursive: true,
  });

  const fileName = generateFileName(file.name);

  const filePath = path.join(directory, fileName);

  const buffer = Buffer.from(await file.arrayBuffer());

  await fs.writeFile(filePath, buffer);

  return fileName;
}
