"use client";

import { cn } from "@/app/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItemProps = {
  href: string;
  label: string;
};

export const NavItem = ({ label, href }: NavItemProps) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        " px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-1.5 text-slate-400 hover:text-white hover:bg-white/5",
        isActive &&
          "text-white bg-white/10 font-semibold shadow-sm border border-white/10"
      )}
    >
      {label}
    </Link>
  );
};
