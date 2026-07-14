"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";

import type { ProjectNavItem } from "../types/project-nav.type";

interface Props {
  item: ProjectNavItem;

  active: boolean;
}

export function ProjectNavItem({ item, active }: Props) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className={cn(
        "inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <Icon className="h-4 w-4" />

      {item.title}
    </Link>
  );
}
