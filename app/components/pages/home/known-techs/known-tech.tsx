"use client";

import { CMSIcon } from "@/app/components/cms-icon";
import { KnownTech as IKnownTech } from "@/app/types/projects";
import { getRelativeTimeString } from "@/app/utils/get-relative-time";
import { useThemeLang } from "@/app/components/theme-lang-provider";

type KnownTechProps = {
  tech: IKnownTech;
};

export const KnownTech = ({ tech }: KnownTechProps) => {
  const { lang, t } = useThemeLang();
  const locale = lang === "PT" ? "pt-BR" : "en-US";

  const relativeTime = getRelativeTimeString(
    new Date(tech.startDate),
    locale
  ).replace("há ", "");

  return (
    <div className="p-6 rounded-2xl glass-panel flex flex-col gap-3 hover:border-[var(--accent-primary)] hover:shadow-[0_0_20px_var(--accent-glow)] transition-all duration-300 hover:-translate-y-1.5 group">
      <div className="flex items-center justify-between">
        <p className="font-bold text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
          {tech.name}
        </p>
        <div className="w-8 h-8 flex items-center justify-center text-[var(--accent-primary)] group-hover:scale-110 transition-transform">
          <CMSIcon icon={tech.iconSvg} />
        </div>
      </div>

      <span className="text-xs sm:text-sm text-[var(--text-secondary)] font-mono">
        {relativeTime} {t.techs.experience}
      </span>
    </div>
  );
};
