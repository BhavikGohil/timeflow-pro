"use client";

import type { ReactNode } from "react";

interface Props {
  filters: ReactNode;
  zoom: ReactNode;
}

export function TimelineToolbar({ filters, zoom }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      {filters}

      {zoom}
    </div>
  );
}
