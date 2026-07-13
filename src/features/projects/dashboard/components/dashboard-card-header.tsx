import Link from "next/link";

import { ChevronRight, LucideIcon } from "lucide-react";

import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface Props {
  title: string;

  description?: string;

  icon?: LucideIcon;

  href?: string;
}

export function DashboardCardHeader({
  title,
  description,
  icon: Icon,
  href,
}: Props) {
  return (
    <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
      <div className="space-y-1">
        <CardTitle className="flex items-center gap-2 text-lg">
          {Icon && <Icon className="size-5 text-primary" />}

          {title}
        </CardTitle>

        {description && <CardDescription>{description}</CardDescription>}
      </div>

      {href && (
        <Link
          href={href}
          className="flex items-center gap-1 text-sm text-primary transition-colors hover:underline"
        >
          View All
          <ChevronRight className="size-4" />
        </Link>
      )}
    </CardHeader>
  );
}
