import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
] as const;

export const uploadAvatarSchema = z.object({
  file: z
    .instanceof(File)
    .refine((file) => file.size > 0, {
      message: "Avatar file is required.",
    })
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "Avatar must be smaller than 5MB.",
    })
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file.type as (typeof ACCEPTED_IMAGE_TYPES)[number]),
      {
        message: "Only JPG, JPEG, PNG and WEBP images are allowed.",
      },
    ),
});

export type UploadAvatarInput = z.infer<typeof uploadAvatarSchema>;