import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

const PUBLIC_ROUTES = [
  "/login",
  "/forgot-password",
  "/reset-password",
  "/unauthorized",
  "/forbidden",
];

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const { pathname } = req.nextUrl;

    // Already logged in → don't allow auth pages
    if (token && PUBLIC_ROUTES.includes(pathname)) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    
    if (pathname.startsWith("/users") && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/forbidden", req.url));
    }
    
    if (pathname.startsWith("/departments")) {
      if (
        token?.role !== "ADMIN" &&
        token?.role !== "PROJECT_MANAGER"
      ) {
        return NextResponse.redirect(new URL("/forbidden", req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;

        if (PUBLIC_ROUTES.includes(pathname)) {
          return true;
        }

        return !!token;
      },
    },

    pages: {
      signIn: "/login",
    },
  },
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/users/:path*",
    "/departments/:path*",
    "/clients/:path*",
    "/projects/:path*",
    "/settings/:path*",

    // Protect API except NextAuth
    "/api/((?!auth).*)",
  ],
};
