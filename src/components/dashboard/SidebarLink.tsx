"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type SidebarLinkProps = {
  href: string;
  label: string;
  icon: ReactNode;
};

export function SidebarLink({ href, label, icon }: SidebarLinkProps) {
  const pathname = usePathname();
  const isActive =
    href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <Link
      href={href}
      className={
        "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors " +
        (isActive
          ? "bg-zinc-800 text-white"
          : "text-zinc-400 hover:bg-zinc-900 hover:text-white")
      }
    >
      <span
        className={
          "grid h-5 w-5 place-items-center text-[15px] " +
          (isActive ? "text-white" : "text-zinc-500")
        }
        aria-hidden
      >
        {icon}
      </span>
      <span>{label}</span>
    </Link>
  );
}
