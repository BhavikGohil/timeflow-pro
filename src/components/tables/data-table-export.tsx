"use client";

import { Button } from "@/components/ui/button";

interface Props<TData> {
  data: TData[];
}

export function DataTableExport<TData>({
  data,
}: Props<TData>) {
  const exportCsv = () => {
    const csv =
      [
        Object.keys(data[0] ?? {}).join(","),
        ...data.map((row) =>
          Object.values(row as object).join(",")
        ),
      ].join("\n");

    const blob = new Blob([csv]);

    const url =
      URL.createObjectURL(blob);

    const a =
      document.createElement("a");

    a.href = url;

    a.download = "export.csv";

    a.click();
  };

  return (
    <Button
      variant="outline"
      onClick={exportCsv}
    >
      Export CSV
    </Button>
  );
}