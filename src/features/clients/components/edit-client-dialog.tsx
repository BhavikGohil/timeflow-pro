"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import ClientForm from "./client-form";

import { useClient } from "../hooks/useClient";

interface Props {
  clientId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EditClientDialog({
  clientId,
  open,
  onOpenChange,
}: Props) {
  const { data: client, isLoading } =
    useClient(clientId);

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            Edit Client
          </DialogTitle>

          <DialogDescription>
            Update client information.
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <p>Loading...</p>
        ) : client ? (
          <ClientForm
            clientId={client.id}
            defaultValues={{
              name: client.name,
              contactPerson:
                client.contactPerson ?? "",
              email: client.email ?? "",
              phone: client.phone ?? "",
            }}
            onSuccess={() =>
              onOpenChange(false)
            }
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}