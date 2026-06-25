import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import type { User } from "../types/user.type";

function mapUsers(users: User[]) {
  return users.map((user) => ({
    "Employee Code": user.employeeCode,
    "First Name": user.firstName,
    "Last Name": user.lastName,
    Email: user.email,
    Designation: user.designation,
    Role: user.role,
    Status: user.status,
    Department: user.department?.name ?? "",
    CreatedAt: user.createdAt,
  }));
}

export function exportUsersCsv(
  users: User[],
) {
  const worksheet = XLSX.utils.json_to_sheet(
    mapUsers(users),
  );

  const workbook =
    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Users",
  );

  const buffer =
    XLSX.write(workbook, {
      type: "array",
      bookType: "csv",
    });

  saveAs(
    new Blob([buffer]),
    `users-${Date.now()}.csv`,
  );
}

export function exportUsersExcel(
  users: User[],
) {
  const worksheet = XLSX.utils.json_to_sheet(
    mapUsers(users),
  );

  const workbook =
    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Users",
  );

  const buffer =
    XLSX.write(workbook, {
      type: "array",
      bookType: "xlsx",
    });

  saveAs(
    new Blob([buffer]),
    `users-${Date.now()}.xlsx`,
  );
}