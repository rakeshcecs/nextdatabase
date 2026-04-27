import Link from "next/link";
import { SidebarLink } from "@/components/dashboard/SidebarLink";

const primaryLinks = [
  { href: "/dashboard", label: "Overview", icon: "▦" },
  { href: "/dashboard/posts", label: "Posts", icon: "✎" },
  { href: "/dashboard/users", label: "Users", icon: "◉" },
];

const accountLinks = [
  { href: "/dashboard/profile", label: "Profile", icon: "○" },
  { href: "/dashboard/settings", label: "Settings", icon: "⚙" },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto grid min-h-screen w-full max-w-[1400px] lg:grid-cols-[260px_1fr]">
        <aside className="hidden border-r border-zinc-900 lg:flex lg:flex-col">
          <div className="border-b border-zinc-900 px-5 py-5">
            <Link href="/" className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-md bg-white text-sm font-bold text-zinc-900">
                DB
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-semibold">DataLearn</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  Admin
                </span>
              </span>
            </Link>
          </div>

          <nav className="flex flex-1 flex-col gap-6 px-4 py-6 text-sm">
            <div className="space-y-1">
              <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Workspace
              </p>
              <div className="space-y-1">
                {primaryLinks.map((link) => (
                  <SidebarLink key={link.href} {...link} />
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Account
              </p>
              <div className="space-y-1">
                {accountLinks.map((link) => (
                  <SidebarLink key={link.href} {...link} />
                ))}
              </div>
            </div>
          </nav>

          <div className="border-t border-zinc-900 p-4">
            <div className="flex items-center gap-3 rounded-md bg-zinc-900 p-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-zinc-700 text-sm font-semibold">
                R
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">Rakesh</p>
                <p className="truncate text-xs text-zinc-400">admin@datalearn.test</p>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-400">
                Admin
              </span>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-col">
          <header className="sticky top-0 z-20 flex items-center justify-between border-b border-zinc-900 bg-zinc-950/90 px-6 py-4 backdrop-blur">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Open menu"
                className="grid h-9 w-9 place-items-center rounded-md border border-zinc-800 text-zinc-300 lg:hidden"
              >
                ☰
              </button>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Dashboard
                </p>
                <h1 className="text-base font-semibold text-zinc-100">
                  Welcome back, Rakesh
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-400 md:flex">
                <span aria-hidden>⌕</span>
                <input
                  type="search"
                  placeholder="Search…"
                  className="w-48 bg-transparent outline-none placeholder:text-zinc-500"
                />
                <kbd className="rounded border border-zinc-700 px-1.5 py-0.5 text-[10px] text-zinc-500">
                  ⌘K
                </kbd>
              </div>
              <button
                type="button"
                aria-label="Notifications"
                className="grid h-9 w-9 place-items-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
              >
                ♪
              </button>
              <Link
                href="/"
                className="hidden rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 sm:inline-block"
              >
                View site
              </Link>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-zinc-700 text-sm font-semibold">
                R
              </span>
            </div>
          </header>

          <main className="flex-1 px-6 py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
