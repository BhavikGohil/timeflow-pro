"use client";

import { Upload } from "lucide-react";

import { Button } from "@/components/ui/button";

interface Props {
  onSelect: (file: File) => void;
  disabled?: boolean;
}

export function UploadButton({ onSelect, disabled }: Props) {
  return (
    <>
      <input
        id="project-document-upload"
        hidden
        type="file"
        onChange={(event) => {
          const file = event.target.files?.[0];

          if (file) {
            onSelect(file);
          }

          event.currentTarget.value = "";
        }}
      />

      <Button
        disabled={disabled}
        onClick={() =>
          document.getElementById("project-document-upload")?.click()
        }
      >
        <Upload className="mr-2 h-4 w-4" />
        Upload Document
      </Button>
    </>
  );
}
