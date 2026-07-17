"use client";

import { cn } from "@/app/lib/utils";
import { motion } from "framer-motion";

type SectionTitleProps = {
  title: string;
  subtitle: string;
  className?: string;
};

export const SectionTitle = ({
  subtitle,
  title,
  className,
}: SectionTitleProps) => {
  const animProps = {
    initial: { opacity: 0, x: -30 },
    whileInView: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -30 },
  };

  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      <motion.span
        className="font-mono text-sm sm:text-base text-[var(--accent-primary)] font-semibold tracking-wider"
        {...animProps}
        transition={{ duration: 0.5 }}
      >
        {`../${subtitle}`}
      </motion.span>
      <motion.h3
        className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]"
        {...animProps}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {title}
      </motion.h3>
    </div>
  );
};
