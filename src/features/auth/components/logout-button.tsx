"use client";

import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";

import { logout } from "../services/logout";

export default function LogoutButton() {
  async function handleLogout() {
    await logout();
  }

  return (
    <Button
      variant="ghost"
      onClick={handleLogout}
    >
      <LogOut className="mr-2 h-4 w-4" />
      Logout
    </Button>
  );
}