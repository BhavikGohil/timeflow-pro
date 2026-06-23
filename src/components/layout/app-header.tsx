"use client";

import { Input } from "@/components/ui/input";

import { AppBreadcrumb } from "./breadcrumb";

import { ThemeToggle } from "./theme-toggle";

import { UserMenu } from "./user-menu";

import { NotificationMenu } from "./notification-menu";

import { MobileSidebar } from "./mobile-sidebar";

export function AppHeader() {
  return (
    <header
      className="
      h-16
      border-b
      px-6
      flex
      items-center
      justify-between
      "
    >
      <div className="flex items-center gap-4">
        <MobileSidebar />

        <AppBreadcrumb />
      </div>

      <div className="flex items-center gap-3">
        <Input
          placeholder="Search..."
          className="hidden lg:flex w-64"
        />

        <ThemeToggle />

        <NotificationMenu />

        <UserMenu />
      </div>
    </header>
  );
}