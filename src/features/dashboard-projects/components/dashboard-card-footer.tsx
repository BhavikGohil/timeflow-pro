import Link from "next/link";

import { ArrowRight } from "lucide-react";

interface Props {
  href: string;

  label?: string;
}

export function DashboardCardFooter({ href, label = "View All" }: Props) {
  return (
    <div className="flex justify-end border-t pt-4">
      <Link
        href={href}
        className="flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:underline"
      >
        {label}

        <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}
