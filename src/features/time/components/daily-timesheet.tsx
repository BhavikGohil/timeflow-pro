// "use client";

// import { DataTable } from "@/components/data-table";

// import { columns } from "../components/columns";
// import { TimeToolbar } from "../components/toolbar";
// import { useTimeTable } from "../hooks/use-time-table";

// interface Props {
//   userId: string;
// }

// export function DailyTimesheet({ userId }: Props) {
//   const { entries, search, setSearch, isLoading } = useTimeTable(userId);

//   return (
//     <div className="space-y-4">
//       <TimeToolbar search={search} onSearch={setSearch} />

//       <DataTable columns={columns} data={entries} loading={isLoading} />
//     </div>
//   );
// }
