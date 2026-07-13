"use client";

import { UploadButton } from "./upload-button";

interface Props {
  disabled?: boolean;
  onUpload: (file: File) => void;
}

export function CreateDocumentDialog({ disabled, onUpload }: Props) {
  return <UploadButton disabled={disabled} onSelect={onUpload} />;
}
