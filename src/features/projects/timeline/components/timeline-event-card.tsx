"use client";

import { CalendarDays } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import type { TimelineEvent } from "../types/timeline.type";

interface TimelineEventCardProps {
  event: TimelineEvent;
}

export function TimelineEventCard({ event }: TimelineEventCardProps) {
  return (
    <Card>
      <CardContent className="space-y-3 p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-medium">{event.title}</h3>

            <p className="text-sm text-muted-foreground">{event.projectName}</p>
          </div>

          <Badge variant="secondary">{event.type}</Badge>
        </div>

        {event.description && (
          <p className="text-sm text-muted-foreground">{event.description}</p>
        )}

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarDays className="h-4 w-4" />

          {event.startDate}
        </div>
      </CardContent>
    </Card>
  );
}
