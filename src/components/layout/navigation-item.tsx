"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

interface Props {
  href: string;
  icon?: React.ElementType;
  title: string;
}

export function NavigationItem({
  href,
  icon: Icon,
  title,
}: Props) {
  const pathname = usePathname();

  const active =
    pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",

        active
          ? "bg-primary text-primary-foreground"
          : "hover:bg-muted"
      )}
    >
      {Icon && (
        <Icon className="h-4 w-4" />
      )}

      {title}
    </Link>
  );
}