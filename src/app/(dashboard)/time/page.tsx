import { redirect } from "next/navigation";
import { TimeSummaryCards } from "@/features/time/components/time-summary-cards";
import TimeTable from "@/features/time/components/time-table";
import { getTimeEntries } from "@/server/services/time/get-time-entries";
import { requireAdminPage } from "@/lib/auth/require-admin-page";

export default async function TimePage() {
const currentUser = await requireAdminPage();

  if (!currentUser) {
    redirect("/login");
  }

  const result = await getTimeEntries({
    userId: currentUser.id,
    page: 1,
    limit: 10,
  });

  return (
    <div className="space-y-6">
      <TimeSummaryCards userId={currentUser.id} />

      <TimeTable entries={result.data} />
    </div>
  );
}
