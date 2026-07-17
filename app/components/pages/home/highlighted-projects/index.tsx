"use client";

import { HorizontalDivider } from "@/app/components/divider/horizontal";
import { SectionTitle } from "@/app/components/section-title";
import { ProjectCard } from "./project-card";
import { Link } from "@/app/components/link";
import { HiArrowNarrowRight } from "react-icons/hi";
import { Projects } from "@/app/types/projects";
import { useThemeLang } from "@/app/components/theme-lang-provider";

type HighlightedProjectsProps = {
  projects: Projects[];
};

export const HighlightedProjects = ({ projects }: HighlightedProjectsProps) => {
  const { t } = useThemeLang();

  return (
    <section className="container py-16 sm:py-24 relative">
      <HorizontalDivider className="mb-16" />
      <SectionTitle subtitle={t.projects.subtitle} title={t.projects.title} />

      <div className="flex flex-col gap-12 mt-12 sm:mt-16">
        {projects?.map((project) => (
          <div key={project.slug}>
            <ProjectCard project={project} />
          </div>
        ))}

        <div className="mt-8 flex items-center justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl glass-panel text-[var(--accent-primary)] font-bold text-base hover:bg-[var(--accent-primary)] hover:text-black transition-all shadow-lg hover:scale-105"
          >
            <span>{t.projects.viewAll}</span>
            <HiArrowNarrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};
