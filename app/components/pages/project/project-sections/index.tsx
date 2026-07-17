"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ProjectSection } from "@/app/types/projects";
import { fadeUpAnimation } from "@/app/lib/animations";
import { useThemeLang } from "@/app/components/theme-lang-provider";
import { translateText } from "@/app/lib/translate-hygraph";

type ProjectSectionsProps = {
  sections: ProjectSection[];
};

export const ProjectSections = ({ sections }: ProjectSectionsProps) => {
  const { lang } = useThemeLang();

  if (!sections || sections.length === 0) return null;

  return (
    <section className="container my-16 flex flex-col gap-16">
      {sections.map((section) => (
        <motion.div
          key={section.title}
          className="flex flex-col items-center gap-6 glass-panel p-6 sm:p-10 rounded-2xl border border-[var(--border-color)] shadow-xl"
          {...fadeUpAnimation}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            {translateText(section.title, lang)}
          </h2>

          {section.image?.url && (
            <div className="w-full rounded-xl overflow-hidden border border-[var(--border-color)]">
              <Image
                width={1080}
                height={672}
                className="w-full aspect-auto object-cover"
                alt={`Imagem da sessão ${section.title}`}
                src={section.image.url}
                unoptimized
              />
            </div>
          )}
        </motion.div>
      ))}
    </section>
  );
};
