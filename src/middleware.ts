import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const { token } = req.nextauth;
    const { pathname } = req.nextUrl;

    // Redirect authenticated users away from auth pages
    if (token && (pathname === "/login" || pathname === "/forgot-password")) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;

        // Public paths always allowed
        const publicPaths = ["/login", "/forgot-password", "/reset-password", "/unauthorized", "/forbidden"];
        if (publicPaths.includes(pathname)) return true;

        // Everything else requires a valid JWT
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
    /*
     * Match all paths except:
     *  - _next/static / _next/image (static assets)
     *  - favicon.ico
     *  - /api/auth/* (handled by NextAuth itself)
     */
    "/((?!_next/static|_next/image|favicon.ico|api/auth).*)",
  ],
};