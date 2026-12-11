"use client";

import { Loader2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";

interface Props {
  disabled?: boolean;
  loading?: boolean;
  onSubmit: () => void | Promise<void>;
}

export function TimeEntrySubmitButton({
  disabled = false,
  loading = false,
  onSubmit,
}: Props) {
  return (
    <Button onClick={onSubmit} disabled={disabled || loading}>
      {loading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Send className="mr-2 h-4 w-4" />
      )}
      Submit for Approval
    </Button>
  );
}
