import * as XLSX from "xlsx";
import { ActivityLog } from "../types/activity";

export function exportExcel(data: ActivityLog[]) {
  const sheet = XLSX.utils.json_to_sheet(data);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, sheet, "Activity");

  XLSX.writeFile(workbook, "activity-logs.xlsx");
}
