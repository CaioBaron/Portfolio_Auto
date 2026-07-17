import { cn } from "@/app/lib/utils";
import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({ children, className, ...props }: ButtonProps) => {
  return (
    <button
      className={cn(
        "bg-[var(--accent-primary)] py-3 px-6 rounded-xl text-black font-bold flex justify-center items-center gap-2 hover:opacity-90 hover:shadow-[0_0_25px_var(--accent-glow)] transition-all duration-300 disabled:opacity-50 cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
