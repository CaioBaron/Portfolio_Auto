import { cn } from "@/app/lib/utils";
import NextLink from "next/link";
import { ComponentProps } from "react";

type LinkProps = ComponentProps<typeof NextLink>;

export const Link = ({ className, children, ...props }: LinkProps) => {
  return (
    <NextLink
      className={cn(
        "flex items-center gap-2 text-[var(--text-secondary)] text-sm hover:text-[var(--accent-primary)] transition-colors",
        className
      )}
      {...props}
    >
      {children}
    </NextLink>
  );
};
