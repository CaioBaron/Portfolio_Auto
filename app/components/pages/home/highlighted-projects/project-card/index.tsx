"use client";

import { TechBadge } from "@/app/components/tech-badge";
import Image from "next/image";
import { Link } from "@/app/components/link";
import {
  HiArrowNarrowRight,
  HiCode,
  HiExternalLink,
  HiSparkles,
} from "react-icons/hi";
import { motion } from "framer-motion";
import { Projects } from "@/app/types/projects";
import { fadeUpAnimation, techBadgeAnimation } from "@/app/lib/animations";
import { useThemeLang } from "@/app/components/theme-lang-provider";
import { translateText } from "@/app/lib/translate-hygraph";

type ProjectCardProps = {
  project: Projects;
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const { lang, t } = useThemeLang();

  const translatedTitle = translateText(project.title, lang);
  const translatedDesc = translateText(project.shortDescription, lang);

  return (
    <motion.div
      className="flex gap-8 lg:gap-12 flex-col lg:flex-row glass-panel p-6 sm:p-8 lg:p-10 rounded-3xl border border-[var(--border-color)] transition-all duration-300 hover:border-[var(--accent-primary)] hover:shadow-2xl group"
      {...fadeUpAnimation}
      transition={{ duration: 0.5 }}
    >
      <div className="w-full lg:w-1/2 min-h-[260px] sm:min-h-[340px] relative rounded-2xl overflow-hidden border border-[var(--border-color)]">
        {project.thumbnail?.url && (
          <Image
            width={700}
            height={460}
            src={project.thumbnail.url}
            alt={`Thumbnail do projeto ${project.title}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            unoptimized
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)] via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity" />
      </div>

      <div className="w-full lg:w-1/2 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[var(--accent-primary)]">
            <HiSparkles size={16} />
            <span>
              {lang === "PT" ? "Destaque / Highlight" : "Featured Project"}
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
            {translatedTitle}
          </h3>

          <p className="text-[var(--text-secondary)] my-4 text-sm sm:text-base leading-relaxed line-clamp-4">
            {translatedDesc}
          </p>

          <div className="flex gap-2 flex-wrap mb-8">
            {project.technologies?.map((tech, i) => (
              <TechBadge
                name={tech.name}
                key={`${project.title}-tech-${tech.name}`}
                {...techBadgeAnimation}
                transition={{ duration: 0.2, delay: i * 0.1 }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-4 pt-4 border-t border-[var(--border-color)]">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 font-bold text-base text-[var(--accent-primary)] hover:underline"
          >
            <span>{t.projects.viewProject}</span>
            <HiArrowNarrowRight size={20} />
          </Link>

          <div className="flex items-center gap-3">
            {project?.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                title={t.projects.github}
                className="px-4 py-2 rounded-xl glass-panel text-sm font-mono flex items-center gap-2 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-all"
              >
                <HiCode size={18} />
                <span>GitHub</span>
              </a>
            )}
            {project?.liveProjectUrl && (
              <a
                href={project.liveProjectUrl}
                target="_blank"
                rel="noreferrer"
                title={t.projects.liveDemo}
                className="px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-black font-bold text-sm font-mono flex items-center gap-2 hover:opacity-90 shadow-md transition-all"
              >
                <HiExternalLink size={18} />
                <span>Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
