"use client";

import { Projects } from "@/app/types/projects";
import { ProjectCard } from "./project-card";
import { motion } from "framer-motion";
import Link from "next/link";
import { fadeUpAnimation } from "@/app/lib/animations";

type ProjectsListProps = {
  projects: Projects[];
};

export const ProjectsList = ({ projects }: ProjectsListProps) => {
  return (
    <section className="container py-20 grid grid-cols-1 sm:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 sm:gap-8">
      {projects?.map((project, i) => (
        <motion.div
          key={project.slug || i}
          {...fadeUpAnimation}
          transition={{ duration: 0.4, delay: i * 0.08 }}
        >
          <Link href={`/projects/${project.slug}`}>
            <ProjectCard project={project} />
          </Link>
        </motion.div>
      ))}
    </section>
  );
};
