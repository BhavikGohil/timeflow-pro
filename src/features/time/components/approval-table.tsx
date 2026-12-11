// "use client";

// import { useMemo, useState } from "react";

// import { DataTable } from "@/components/tables/data-table";

// import { getApprovalColumns } from "./approval-columns";
// import { ApproveTimeEntryDialog } from "./approve-time-entry-dialog";
// import { RejectTimeEntryDialog } from "./reject-time-entry-dialog";

// import { usePendingApprovals } from "../hooks/use-pending-approvals";
// import type { TimeEntry } from "../types/time-entry";

// export function ApprovalTable() {
//   const { data = [], refetch, isLoading } = usePendingApprovals();

//   const [selected, setSelected] = useState<TimeEntry | null>(null);
//   const [approveOpen, setApproveOpen] = useState(false);
//   const [rejectOpen, setRejectOpen] = useState(false);

//   const columns = useMemo(
//     () =>
//       getApprovalColumns({
//         onApprove(entry) {
//           setSelected(entry);
//           setApproveOpen(true);
//         },
//         onReject(entry) {
//           setSelected(entry);
//           setRejectOpen(true);
//         },
//       }),
//     [],
//   );

//   return (
//     <>
//       <ApproveTimeEntryDialog
//         open={approveOpen}
//         entry={selected}
//         onSuccess={() => {
//           setApproveOpen(false);
//           refetch();
//         }}
//         onOpenChange={setApproveOpen}
//       />

//       <RejectTimeEntryDialog
//         open={rejectOpen}
//         entry={selected}
//         onSuccess={() => {
//           setRejectOpen(false);
//           refetch();
//         }}
//         onOpenChange={setRejectOpen}
//       />

//       <DataTable columns={columns} data={data} loading={isLoading} />
//     </>
//   );
// }
