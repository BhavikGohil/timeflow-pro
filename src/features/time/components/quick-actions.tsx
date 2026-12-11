"use client";

import Link from "next/link";

import { Clock, FileText, Play, BarChart3 } from "lucide-react";

import { Button } from "@/components/ui/button";

export function QuickActions() {
  return (
    <div className="flex flex-wrap gap-2 justify-start lg:justify-end">
      <Button asChild>
        <Link href="/time">
          <Play className="mr-2 h-4 w-4" />
          Start Timer
        </Link>
      </Button>

      <Button asChild variant="outline">
        <Link href="/time/entries">
          <Clock className="mr-2 h-4 w-4" />
          Time Entries
        </Link>
      </Button>

      <Button asChild variant="outline">
        <Link href="/time/approvals">
          <FileText className="mr-2 h-4 w-4" />
          Approvals
        </Link>
      </Button>

      <Button asChild variant="outline">
        <Link href="/time/reports">
          <BarChart3 className="mr-2 h-4 w-4" />
          Reports
        </Link>
      </Button>
    </div>
  );
}
