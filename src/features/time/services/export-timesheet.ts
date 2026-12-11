import { api } from "@/lib/api";

interface ExportInput {
  startDate?: string;
  endDate?: string;
}

export async function exportTimesheet(params?: ExportInput) {
  const response = await api.get("/time/export", {
    params,
    responseType: "blob",
  });

  const url = window.URL.createObjectURL(response.data);

  const link = document.createElement("a");

  link.href = url;
  link.download = "timesheet.csv";

  document.body.appendChild(link);

  link.click();

  link.remove();

  window.URL.revokeObjectURL(url);
}
