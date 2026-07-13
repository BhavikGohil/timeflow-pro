import { z } from "zod";

export const uploadProjectDocumentSchema = z.object({
  file: z.instanceof(File).refine((file) => file.size > 0, {
    message: "Please select a document.",
  }),
});

export type UploadProjectDocumentSchema = z.infer<
  typeof uploadProjectDocumentSchema
>;
