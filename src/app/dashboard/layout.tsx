import Link from "next/link";

const dashboardLinks = [
  { href: "/dashboard", label: "Overview" },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="mx-auto grid min-h-screen w-full max-w-7xl lg:grid-cols-[260px_1fr]">
        <aside className="border-r border-zinc-800 px-6 py-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
            Dashboard
          </p>
          <h2 className="mt-3 text-2xl font-semibold">Role-Based Access</h2>
          <nav className="mt-8 flex flex-col gap-3 text-sm">
            {dashboardLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md border border-zinc-800 px-4 py-3 hover:bg-zinc-900"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="px-6 py-8">{children}</main>
      </div>
    </div>
  );
}
