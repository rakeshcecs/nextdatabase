import Link from "next/link";
import { NavLink } from "@/components/frontend/NavLink";

const frontendLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/login", label: "Login" },
];

export default function FrontendLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-950">
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-zinc-900 text-white text-sm font-bold">
              DB
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-base font-semibold">DataLearn</span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                MySQL · Next.js
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {frontendLinks.map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-md border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="hidden rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800 sm:inline-block"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-10">
        {children}
      </main>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold">DataLearn</p>
            <p className="text-xs text-zinc-500">
              © {new Date().getFullYear()} — A Next.js + MySQL learning project.
            </p>
          </div>
          <nav className="flex flex-wrap gap-4 text-sm text-zinc-600">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-zinc-900">
                {link.label}
              </Link>
            ))}
            <Link href="/dashboard" className="hover:text-zinc-900">
              Dashboard
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
