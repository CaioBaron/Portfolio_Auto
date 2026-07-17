"use client";

import { Projects } from "@/app/types/projects";
import Image from "next/image";
import { useThemeLang } from "@/app/components/theme-lang-provider";
import { translateText } from "@/app/lib/translate-hygraph";

type ProjectCardProps = {
  project: Projects;
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const { lang } = useThemeLang();
  const imageUrl = project.thumbnail?.url;

  const translatedTitle = translateText(project.title, lang);
  const translatedDesc = translateText(project.shortDescription, lang);

  return (
    <div className="rounded-2xl h-full min-h-[420px] flex flex-col glass-panel overflow-hidden group transition-all duration-300 hover:border-[var(--accent-primary)] hover:shadow-[0_0_25px_var(--accent-glow)] hover:-translate-y-1.5">
      <div className="w-full h-52 overflow-hidden relative border-b border-[var(--border-color)]">
        {imageUrl ? (
          <Image
            width={400}
            height={250}
            className="w-full h-full object-cover group-hover:scale-110 duration-700 transition-transform"
            alt={`Thumbnail do projeto ${project.title}`}
            src={imageUrl}
            unoptimized
          />
        ) : (
          <div className="w-full h-full bg-slate-900 flex items-center justify-center text-gray-500 font-mono text-sm">
            <span>{lang === "PT" ? "Sem imagem" : "No image"}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/80 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity" />
      </div>

      <div className="flex-1 flex flex-col justify-between p-6">
        <div>
          <strong className="font-bold text-xl text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
            {translatedTitle}
          </strong>
          <p className="mt-3 text-[var(--text-secondary)] text-sm line-clamp-3 leading-relaxed">
            {translatedDesc}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t border-[var(--border-color)]">
          {project.technologies?.slice(0, 4).map((tech) => (
            <span
              key={tech.name}
              className="px-2.5 py-1 rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 font-mono text-xs"
            >
              {tech.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
