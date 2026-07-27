"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Props {
  pending: number;
  approved: number;
  rejected: number;
}

export default function ApprovalSummaryCards({
  pending,
  approved,
  rejected,
}: Props) {
  const cards = [
    {
      title: "Pending",
      value: pending,
    },
    {
      title: "Approved",
      value: approved,
    },
    {
      title: "Rejected",
      value: rejected,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">{card.title}</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="text-3xl font-bold">{card.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
