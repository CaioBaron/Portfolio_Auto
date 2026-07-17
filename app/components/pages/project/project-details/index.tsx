"use client";

import { Button } from "@/app/components/button";
import { Link } from "@/app/components/link";
import { SectionTitle } from "@/app/components/section-title";
import { TechBadge } from "@/app/components/tech-badge";
import { HiArrowNarrowLeft } from "react-icons/hi";
import { motion } from "framer-motion";
import { Projects } from "@/app/types/projects";
import { RichText } from "@/app/components/rich-text";
import { TbBrandGithub } from "react-icons/tb";
import { FiGlobe } from "react-icons/fi";
import { fadeUpAnimation, techBadgeAnimation } from "@/app/lib/animations";
import { useThemeLang } from "@/app/components/theme-lang-provider";
import {
  translateRichTextNode,
  translateText,
} from "@/app/lib/translate-hygraph";

type ProjectDetailsProps = {
  project: Projects;
};

export const ProjectDetails = ({ project }: ProjectDetailsProps) => {
  const { lang, t } = useThemeLang();
  const bgImage = project.pageThumbnail?.url || project.thumbnail?.url;

  const translatedTitle = translateText(project.title, lang);
  const translatedDesc = translateRichTextNode(project.description?.raw, lang);

  return (
    <section className="w-full min-h-[75vh] flex flex-col items-center justify-end relative pt-36 pb-16 px-6 overflow-hidden">
      {bgImage && (
        <motion.div
          className="absolute inset-0 z-[-2]"
          style={{
            background: `url(${bgImage}) no-repeat center/cover`,
          }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.25, scale: 1 }}
          transition={{ duration: 0.6 }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)] via-[var(--bg-base)]/80 to-transparent z-[-1]" />

      <SectionTitle
        subtitle={t.projects.subtitle}
        title={translatedTitle}
        className="text-center items-center"
      />

      <motion.div
        className="text-[var(--text-secondary)] text-center max-w-[720px] my-6 text-sm sm:text-base leading-relaxed glass-panel p-6 rounded-2xl"
        {...fadeUpAnimation}
      >
        <RichText content={translatedDesc} />
      </motion.div>

      <div className="w-full max-w-[500px] flex flex-wrap gap-2 items-center justify-center my-4">
        {project.technologies?.map((tech, i) => (
          <TechBadge
            name={tech.name}
            key={tech.name}
            {...techBadgeAnimation}
            transition={{ duration: 0.3, delay: i * 0.08 }}
          />
        ))}
      </div>

      <motion.div
        className="my-8 flex items-center gap-4 flex-wrap justify-center"
        {...fadeUpAnimation}
      >
        {project?.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noreferrer">
            <Button className="min-w-[180px]">
              <TbBrandGithub size={20} />
              {t.projects.github}
            </Button>
          </a>
        )}
        {project?.liveProjectUrl && (
          <a href={project.liveProjectUrl} target="_blank" rel="noreferrer">
            <Button className="min-w-[180px]">
              <FiGlobe size={20} />
              {t.projects.liveDemo}
            </Button>
          </a>
        )}
      </motion.div>

      <Link href="/projects" className="mt-4">
        <HiArrowNarrowLeft size={20} />
        <span>
          {lang === "PT" ? "Voltar para projetos" : "Back to projects"}
        </span>
      </Link>
    </section>
  );
};
