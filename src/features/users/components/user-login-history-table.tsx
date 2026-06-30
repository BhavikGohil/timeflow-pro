"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";

import type { UserLoginHistory } from "../types/user-login-history";

interface Props {
  history: UserLoginHistory[];
}

export default function UserLoginHistoryTable({
  history,
}: Props) {
  if (history.length === 0) {
    return (
      <div className="rounded-md border py-10 text-center text-sm text-muted-foreground">
        No login history found.
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Login</TableHead>
          <TableHead>Logout</TableHead>
          <TableHead>IP Address</TableHead>
          <TableHead>Browser</TableHead>
          <TableHead>Device</TableHead>
          <TableHead>Country</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {history.map((item) => (
          <TableRow key={item.id}>
            <TableCell>
              {new Date(item.loginAt).toLocaleString()}
            </TableCell>

            <TableCell>
              {item.logoutAt
                ? new Date(item.logoutAt).toLocaleString()
                : "-"}
            </TableCell>

            <TableCell>
              {item.ipAddress ?? "-"}
            </TableCell>

            <TableCell>
              {item.browser ?? "-"}
            </TableCell>

            <TableCell>
              {item.device ?? "-"}
            </TableCell>

            <TableCell>
              {item.country ?? "-"}
            </TableCell>

            <TableCell>
              {item.logoutAt ? (
                <Badge variant="secondary">
                  Logged Out
                </Badge>
              ) : (
                <Badge>
                  Active Session
                </Badge>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}