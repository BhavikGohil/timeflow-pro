import type { ColumnDef } from "@tanstack/react-table";

import type { ProjectDocument } from "../types/project-document.type";

import { DocumentRowActions } from "./document-row-actions";

interface Props {
  onDelete: (document: ProjectDocument) => void;
}

export function columns({ onDelete }: Props): ColumnDef<ProjectDocument>[] {
  return [
    {
      accessorKey: "originalName",
      header: "File Name",
    },
    {
      accessorKey: "fileSize",
      header: "Size",
      cell: ({ row }) => {
        const size = row.original.fileSize;

        if (size < 1024) {
          return `${size} B`;
        }

        if (size < 1024 * 1024) {
          return `${(size / 1024).toFixed(1)} KB`;
        }

        return `${(size / (1024 * 1024)).toFixed(2)} MB`;
      },
    },
    {
      id: "uploadedBy",
      header: "Uploaded By",
      cell: ({ row }) => (
        <>
          {row.original.user.firstName} {row.original.user.lastName}
        </>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Uploaded On",
      cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString(),
    },
    {
      id: "actions",
      enableSorting: false,
      cell: ({ row }) => (
        <DocumentRowActions document={row.original} onDelete={onDelete} />
      ),
    },
  ];
}
