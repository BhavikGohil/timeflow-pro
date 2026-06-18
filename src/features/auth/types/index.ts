import type { Session } from "next-auth";
import type { UserRole } from "@prisma/client";

export type AuthSession = Session & {
  user: {
    id:        string;
    email:     string;
    role:      UserRole;
    firstName: string;
    lastName:  string;
  };
};

export type AuthUser = AuthSession["user"];

export interface LoginFormValues {
  email:    string;
  password: string;
}
