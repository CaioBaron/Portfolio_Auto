"use client";

import { SectionTitle } from "@/app/components/section-title";
import { KnownTech } from "./known-tech";
import { KnownTech as IKnownTech } from "@/app/types/projects";
import { motion } from "framer-motion";
import { useThemeLang } from "@/app/components/theme-lang-provider";

type KnownTechsProps = {
  techs: IKnownTech[];
};

export const KnownTechs = ({ techs }: KnownTechsProps) => {
  const { t } = useThemeLang();

  return (
    <section className="container py-16 sm:py-24 relative">
      <SectionTitle subtitle={t.techs.subtitle} title={t.techs.title} />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 mt-[60px]">
        {techs?.map((tech, i) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <KnownTech tech={tech} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};
