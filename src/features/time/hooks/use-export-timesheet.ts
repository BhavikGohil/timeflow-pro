"use client";


import { useMutation } from "@tanstack/react-query";
import { exportTimesheet } from "../services/export-timesheet";

export function useExportTimesheet() {
  return useMutation({
    mutationFn: exportTimesheet,
  });
}
