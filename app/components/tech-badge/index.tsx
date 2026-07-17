"use client";

import { motion } from "framer-motion";
import { ComponentProps } from "react";

type TechBadgeProps = ComponentProps<typeof motion.span> & {
  name: string;
};

export const TechBadge = ({ name, ...props }: TechBadgeProps) => {
  return (
    <motion.span
      className="bg-[var(--accent-primary)]/15 border border-[var(--accent-primary)]/30 text-[var(--accent-primary)] text-xs sm:text-sm font-mono font-medium py-1 px-3 rounded-full hover:bg-[var(--accent-primary)] hover:text-black transition-all duration-300 shadow-sm cursor-default"
      {...props}
    >
      {name}
    </motion.span>
  );
};
