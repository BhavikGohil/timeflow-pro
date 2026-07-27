import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { UserStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/features/auth/schemas/login.schema";
import { recordLogin } from "@/server/services/auth/record-login";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,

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
        const parsed = loginSchema.safeParse(credentials);

        if (!parsed.success) {
          return null;
        }

        const user = await prisma.user.findFirst({
          where: {
            email: parsed.data.email,
            deletedAt: null,
          },
          select: {
            id: true,
            employeeCode: true,
            email: true,
            passwordHash: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
            role: true,
            status: true,
          },
        });

        if (!user || user.status !== UserStatus.ACTIVE) {
          return null;
        }

        const isValid = await bcrypt.compare(
          parsed.data.password,
          user.passwordHash,
        );

        if (!isValid) {
          return null;
        }

        return {
          id: user.id,
          employeeCode: user.employeeCode,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          avatarUrl: user.avatarUrl,
          role: user.role,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  jwt: {
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.employeeCode = user.employeeCode;
        token.role = user.role;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.avatarUrl = user.avatarUrl;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.employeeCode = token.employeeCode as string;
        session.user.role = token.role;
        session.user.firstName = token.firstName as string;
        session.user.lastName = token.lastName as string;
        session.user.avatarUrl = token.avatarUrl as string | null;
      }

      return session;
    },
  },

  events: {
    async signIn({ user }) {
      try {
        await recordLogin({
          userId: user.id,
          ipAddress: null,
          browser: null,
          device: null,
          country: null,
        });
      } catch (error) {
        console.error("Failed to record login:", error);
      }
    },
  },

  debug: process.env.NODE_ENV === "development",
};