"use client";

import Image from "next/image";
import { NavItem } from "./nav-item";
import Link from "next/link";
import { motion } from "framer-motion";
import { useThemeLang } from "@/app/components/theme-lang-provider";
import { HiGlobeAlt } from "react-icons/hi";

export const Header = () => {
  const { lang, setLang, t } = useThemeLang();

  const NAV_ITEMS = [
    {
      label: t.header.home,
      href: "/",
    },
    {
      label: t.header.projects,
      href: "/projects",
    },
  ];

  const toggleLanguage = () => {
    setLang(lang === "PT" ? "EN" : "PT");
  };

  return (
    <motion.header
      className="fixed top-4 z-50 w-full px-4 flex items-center justify-center pointer-events-none"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="w-full max-w-[860px] bg-[#09111e]/90 backdrop-blur-xl rounded-full py-2 px-4 sm:px-6 flex items-center justify-between shadow-[0_8px_32px_rgba(0,0,0,0.6)] pointer-events-auto border border-white/10 transition-all">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-full overflow-hidden border border-white/15 shadow-sm group-hover:scale-105 transition-transform flex-shrink-0">
            <Image
              width={36}
              height={36}
              src="/favicon.jpg"
              alt="Caio Baron Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm sm:text-base text-slate-100 tracking-tight group-hover:text-[var(--accent-primary)] transition-colors leading-tight">
              Caio Baron
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {NAV_ITEMS.map((item) => (
            <NavItem {...item} key={item.href} />
          ))}
        </nav>

        <div className="flex items-center">
          <button
            onClick={toggleLanguage}
            title="Alterar idioma / Change language"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition-all active:scale-95 cursor-pointer"
          >
            <HiGlobeAlt className="text-[var(--accent-primary)]" size={15} />
            <span className="font-mono tracking-wider">{lang}</span>
          </button>
        </div>
      </div>
    </motion.header>
  );
};
