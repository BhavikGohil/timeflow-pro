"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import { DepartmentTable } from "@/features/departments/components/DepartmentTable";
import DepartmentCreateDialog from "@/features/departments/components/CreateDepartmentDialog";


export default function DepartmentsPage() {
  const [openCreate, setOpenCreate] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Departments
          </h1>

          <p className="text-muted-foreground">
            Manage organization departments.
          </p>
        </div>

        <Button onClick={() => setOpenCreate(true)}>
          Create Department
        </Button>
      </div>

      <DepartmentTable />

      <DepartmentCreateDialog
        open={openCreate}
        onOpenChange={setOpenCreate}
      />
    </div>
  );
}