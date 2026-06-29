"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import CreateClientDialog from "./components/create-client-dialog";
import { ClientTable } from "./components/client-table";

export default function ClientsPage() {
  const [openCreate, setOpenCreate] =
    useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Clients
          </h1>

          <p className="text-muted-foreground">
            Manage your organization clients.
          </p>
        </div>

        <Button
          onClick={() =>
            setOpenCreate(true)
          }
        >
          Create Client
        </Button>
      </div>

      <ClientTable />

      <CreateClientDialog
        open={openCreate}
        onOpenChange={setOpenCreate}
      />
    </div>
  );
}