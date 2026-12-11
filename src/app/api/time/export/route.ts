import { NextRequest } from "next/server";

import { getCurrentUser } from "@/lib/auth/get-current-user";

import { exportTimesheet } from "@/server/services/time/export-timesheet";

export async function GET(request: NextRequest) {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return new Response("Unauthorized", {
      status: 401,
    });
  }

  const { searchParams } = new URL(request.url);

  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  const entries = await exportTimesheet({
    userId: currentUser.id,
    startDate: startDate ? new Date(startDate) : undefined,
    endDate: endDate ? new Date(endDate) : undefined,
  });

  const rows = [
    ["Project", "Task", "Start", "End", "Duration (Seconds)", "Billable"].join(
      ",",
    ),
    ...entries.map((entry) =>
      [
        entry.project.name,
        entry.task?.name ?? "",
        entry.startTime.toISOString(),
        entry.endTime?.toISOString() ?? "",
        entry.durationSeconds,
        entry.billable ? "Yes" : "No",
      ].join(","),
    ),
  ];

  return new Response(rows.join("\n"), {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": 'attachment; filename="timesheet.csv"',
    },
  });
}
