"use client";

import { useRef, useState } from "react";

import Image from "next/image";
import { Camera, Loader2, Trash2, User } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { useUploadAvatar } from "../hooks/use-upload-avatar";
import { useDeleteAvatar } from "../hooks/use-delete-avatar";

interface UserAvatarUploadProps {
  userId: string;
  avatarUrl?: string | null;
  disabled?: boolean;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/jpg", "image/webp"];

export function UserAvatarUpload({
  userId,
  avatarUrl,
  disabled,
}: UserAvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState<string | null>(avatarUrl ?? null);

  const uploadAvatar = useUploadAvatar();

  const deleteAvatar = useDeleteAvatar();

  function validate(file: File) {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      toast.error("Only PNG, JPG and WEBP images are allowed.");

      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      toast.error("Maximum image size is 5 MB.");

      return false;
    }

    return true;
  }

  function handleSelect() {
    inputRef.current?.click();
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!validate(file)) {
      event.target.value = "";
      return;
    }

    const objectUrl = URL.createObjectURL(file);

    setPreview(objectUrl);

    uploadAvatar.mutate({
      userId,
      file,
    });
  }

  function handleDelete() {
    deleteAvatar.mutate(userId, {
      onSuccess() {
        setPreview(null);
      },
    });
  }

  const loading = uploadAvatar.isPending || deleteAvatar.isPending;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border bg-muted">
          {preview ? (
            <Image
              src={preview}
              alt="Avatar"
              width={144}
              height={144}
              unoptimized
              className="h-full w-full object-cover"
            />
          ) : (
            <User className="h-12 w-12 text-muted-foreground" />
          )}
        </div>

        <Button
          size="icon"
          type="button"
          variant="secondary"
          className="absolute bottom-0 right-0 rounded-full"
          disabled={loading || disabled}
          onClick={handleSelect}
        >
          {uploadAvatar.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Camera className="h-4 w-4" />
          )}
        </Button>
      </div>

      <input
        ref={inputRef}
        hidden
        type="file"
        accept="image/*"
        onChange={handleChange}
      />

      {preview && (
        <Button
          type="button"
          variant="destructive"
          disabled={loading || disabled}
          onClick={handleDelete}
        >
          {deleteAvatar.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Removing...
            </>
          ) : (
            <>
              <Trash2 className="mr-2 h-4 w-4" />
              Remove Avatar
            </>
          )}
        </Button>
      )}
    </div>
  );
}
