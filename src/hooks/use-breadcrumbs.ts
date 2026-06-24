"use client";

import { usePathname } from "next/navigation";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export function useBreadcrumbs(
  overrides?: Record<string, string>,
) {
  const pathname = usePathname();

  return pathname
    .split("/")
    .filter(Boolean)
    .map((segment, index, arr) => ({
      label:
        overrides?.[segment] ??
        segment,

      href:
        "/" +
        arr.slice(0, index + 1).join("/"),
    }));
}