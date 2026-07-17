"use client";

import { Link } from "@/app/components/link";
import { SectionTitle } from "@/app/components/section-title";
import { HiArrowNarrowLeft } from "react-icons/hi";
import { motion } from "framer-motion";
import { useThemeLang } from "@/app/components/theme-lang-provider";

export const PageIntroduction = () => {
  const { lang, t } = useThemeLang();

  return (
    <section className="w-full min-h-[45vh] pt-32 pb-16 flex flex-col items-center justify-center px-4 relative">
      <SectionTitle
        subtitle={t.projects.allSubtitle}
        title={t.projects.allTitle}
        className="text-center items-center"
      />
      <motion.div
        className="flex flex-col items-center max-w-[680px]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-[var(--text-secondary)] text-center my-6 text-sm sm:text-base leading-relaxed">
          {lang === "PT"
            ? "Aqui você poderá ver todos os trabalhos que desenvolvi. Explore os projetos para conferir as tecnologias utilizadas e as funcionalidades implementadas."
            : "Here you can view all the applications I have built. Explore the projects to see the technologies used and features implemented."}
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-panel hover:border-[var(--accent-primary)] transition-all font-mono text-sm text-[var(--accent-primary)]"
        >
          <HiArrowNarrowLeft size={18} />
          <span>{lang === "PT" ? "Voltar para Home" : "Back to Home"}</span>
        </Link>
      </motion.div>
    </section>
  );
};
