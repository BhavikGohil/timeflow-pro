import { DefaultSession, DefaultUser } from "next-auth";
import { UserRole } from "@prisma/client";

declare module "next-auth" {
  interface User extends DefaultUser {
    id: string;
    employeeCode: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string | null;
    role: UserRole;
  }

  interface Session {
    user: {
      id: string;
      employeeCode: string;
      firstName: string;
      lastName: string;
      avatarUrl?: string | null;
      role: UserRole;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    employeeCode: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string | null;
    role: UserRole;
  }
}