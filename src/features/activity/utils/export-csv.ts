import Papa from "papaparse";
import { ActivityLog } from "../types/activity";

export function exportCSV(data: ActivityLog[]) {
  const csv = Papa.unparse(data);

  const blob = new Blob([csv], {
    type: "text/csv",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "activity-logs.csv";

  link.click();
}
