import { UserRole } from "@prisma/client";
import { LucideIcon } from "lucide-react";

export interface NavigationChild {
  title: string;
  href: string;
  icon?: LucideIcon;
  allowedRoles?: UserRole[];
}

export interface NavigationGroup {
  title: string;
  href?: string;
  icon?: LucideIcon;
  allowedRoles?: UserRole[];
  children?: NavigationChild[];
}