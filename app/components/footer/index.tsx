"use client";

import { IoMdHeart } from "react-icons/io";
import { useThemeLang } from "@/app/components/theme-lang-provider";

export const Footer = () => {
  const { t } = useThemeLang();

  return (
    <footer className="py-8 w-full flex flex-col sm:flex-row items-center justify-between px-8 border-t border-[var(--border-color)] text-[var(--text-secondary)]">
      <span className="flex items-center gap-1.5 text-xs sm:text-sm font-mono">
        {t.footer.madeWith}
        <IoMdHeart
          size={16}
          className="text-[var(--accent-primary)] animate-pulse"
        />
        <strong className="font-bold text-[var(--text-primary)]">
          Caio Baron
        </strong>
      </span>
      <span className="text-xs font-mono mt-2 sm:mt-0 opacity-70">
        © {new Date().getFullYear()} Caio Baron.
      </span>
    </footer>
  );
};
