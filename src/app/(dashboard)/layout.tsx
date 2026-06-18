import { redirect }        from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions }      from "@/auth";
import { NAV_ITEMS }        from "@/lib/auth/roles";
import Link                 from "next/link";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const { role, firstName, lastName } = session.user;
  const visibleNav = NAV_ITEMS.filter((item) => item.roles.includes(role));

  return (
    <div className="flex h-screen overflow-hidden">
      {/* ── Sidebar ──────────────────────────────────────────────── */}
      <aside className="hidden md:flex w-60 flex-col border-r bg-card">
        {/* Brand */}
        <div className="flex h-14 items-center border-b px-4 font-semibold text-sm">
          {process.env.NEXT_PUBLIC_APP_NAME ?? "TimeFlow Pro"}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {visibleNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* User footer */}
        <div className="border-t px-4 py-3 text-sm">
          <p className="font-medium truncate">{firstName} {lastName}</p>
          <p className="text-xs text-muted-foreground truncate">{session.user.email}</p>
        </div>
      </aside>

      {/* ── Main ─────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-14 items-center border-b bg-card px-4 md:px-6 gap-4">
          <span className="flex-1 text-sm font-medium md:hidden">
            {process.env.NEXT_PUBLIC_APP_NAME ?? "TimeFlow Pro"}
          </span>
          <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
            <span className="hidden sm:inline">{firstName} {lastName}</span>
            <Link
              href="/api/auth/signout"
              className="rounded-md px-3 py-1 text-xs border hover:bg-accent transition-colors"
            >
              Sign out
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
