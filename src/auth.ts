import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { UserRole, UserStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/features/auth/schemas/login.schema";
import { recordLogin } from "@/server/services/auth/record-login";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",

      credentials: {
        email: {
          label: "Email",
          type: "email",
        },

        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        const parsed =
          loginSchema.safeParse(credentials);

        if (!parsed.success) {
          return null;
        }

        const user =
          await prisma.user.findFirst({
            where: {
              email: parsed.data.email,
              deletedAt: null,
            },
            select: {
              id: true,
              email: true,
              passwordHash: true,
              firstName: true,
              lastName: true,
              role: true,
              status: true,
            },
          });

        if (
          !user ||
          user.status !== UserStatus.ACTIVE
        ) {
          return null;
        }

        const isValid =
          await bcrypt.compare(
            parsed.data.password,
            user.passwordHash,
          );

        if (!isValid) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          role: user.role,
          firstName: user.firstName,
          lastName: user.lastName,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (
          user as {
            role: UserRole;
          }
        ).role;

        token.firstName = (
          user as {
            firstName: string;
          }
        ).firstName;

        token.lastName = (
          user as {
            lastName: string;
          }
        ).lastName;
      }

      return token;
    },

    session({ session, token }) {
      session.user.id = token.id;
      session.user.role = token.role;
      session.user.firstName =
        token.firstName;
      session.user.lastName =
        token.lastName;

      return session;
    },
  },

  events: {
    async signIn({ user }) {
      await recordLogin({
        userId: user.id,
        ipAddress: null,
        browser: null,
        device: null,
        country: null,
      });
    },
  },
};