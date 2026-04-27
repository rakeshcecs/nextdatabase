import Link from "next/link";

const frontendLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/login", label: "Login" },
  { href: "/about", label: "About" },
  { href: "/dashboard", label: "Dashboard" },
];

export default function FrontendLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-sm font-medium text-zinc-500">Frontend</p>
            <h1 className="text-xl font-semibold">Database Learning App</h1>
          </div>
          <nav className="flex flex-wrap gap-3 text-sm">
            {frontendLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md border border-zinc-300 px-3 py-2 hover:bg-zinc-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 px-6 py-10">
        {children}
      </main>
    </div>
  );
}
