"use client";

import Link from "next/link";
import { Download, MoreHorizontal, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import type { ProjectDocument } from "../types/project-document.type";

interface Props {
  document: ProjectDocument;
  onDelete: (document: ProjectDocument) => void;
}

export function DocumentRowActions({ document, onDelete }: Props) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="icon" variant="ghost">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem asChild>
          <Link href={document.fileUrl} target="_blank">
            <Download className="mr-2 h-4 w-4" />
            Download
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem
          className="text-destructive"
          onClick={() => onDelete(document)}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
