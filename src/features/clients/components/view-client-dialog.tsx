"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { useClient } from "../hooks/useClient";

interface Props {
  clientId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ViewClientDialog({
  clientId,
  open,
  onOpenChange,
}: Props) {
  const { data: client, isLoading } = useClient(clientId);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Client Details</DialogTitle>

          <DialogDescription>View client information.</DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <p>Loading...</p>
        ) : client ? (
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium">Client Name</h4>
              <p>{client.name}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium">Contact Person</h4>
              <p>{client.contactPerson || "-"}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium">Email</h4>
              <p>{client.email || "-"}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium">Phone</h4>
              <p>{client.phone || "-"}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium">Projects</h4>
              <p>{client._count.projects}</p>
            </div>
          </div>
        ) : (
          <p>Client not found.</p>
        )}
      </DialogContent>
    </Dialog>
  );
}
