"use client";

import { TechBadge } from "@/app/components/tech-badge";
import { differenceInMonths, differenceInYears, format } from "date-fns";
import { ptBR, enUS } from "date-fns/locale";
import Image from "next/image";
import { motion } from "framer-motion";
import { WorkExperience } from "@/app/types/work-experience";
import { RichText } from "@/app/components/rich-text";
import { fadeUpAnimation, techBadgeAnimation } from "@/app/lib/animations";
import { useThemeLang } from "@/app/components/theme-lang-provider";
import {
  translateRichTextNode,
  translateText,
} from "@/app/lib/translate-hygraph";

type ExperienceItemProps = {
  experience: WorkExperience;
};

export const ExperienceItem = ({ experience }: ExperienceItemProps) => {
  const { lang, t } = useThemeLang();
  const locale = lang === "PT" ? ptBR : enUS;

  const {
    endDate,
    companyName,
    companyLogo,
    companyUrl,
    description,
    role,
    technologies,
  } = experience;

  const startDate = new Date(experience.startDate);
  const formattedStartDate = format(startDate, "MMM yyyy", { locale });
  const formattedEndDate = endDate
    ? format(new Date(endDate), "MMM yyyy", { locale })
    : t.experience.present;

  const end = endDate ? new Date(endDate) : new Date();
  const months = differenceInMonths(end, startDate);
  const years = differenceInYears(end, startDate);
  const monthsRemaining = months % 12;

  let formattedDuration = "";
  if (lang === "PT") {
    formattedDuration =
      years > 0
        ? `${years} ano${years > 1 ? "s" : ""}${
            monthsRemaining > 0
              ? ` e ${monthsRemaining} mes${monthsRemaining > 1 ? "es" : ""}`
              : ""
          }`
        : `${months} mes${months > 1 ? "es" : ""}`;
  } else {
    formattedDuration =
      years > 0
        ? `${years} yr${years > 1 ? "s" : ""}${
            monthsRemaining > 0
              ? ` and ${monthsRemaining} mo${monthsRemaining > 1 ? "s" : ""}`
              : ""
          }`
        : `${months} mo${months > 1 ? "s" : ""}`;
  }

  const translatedRole = translateText(role, lang);
  const translatedDesc = translateRichTextNode(description.raw, lang);

  return (
    <motion.div
      className="grid grid-cols-[48px,1fr] sm:grid-cols-[64px,1fr] gap-4 sm:gap-8 group relative"
      {...fadeUpAnimation}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center flex-col relative">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl glass-panel border border-[var(--accent-primary)]/40 p-2 flex items-center justify-center shadow-md group-hover:scale-110 group-hover:border-[var(--accent-primary)] group-hover:shadow-[0_0_20px_var(--accent-glow)] transition-all duration-300 z-10 bg-[var(--bg-base)]">
          {companyLogo?.url && (
            <Image
              src={companyLogo.url}
              width={40}
              height={40}
              className="rounded-xl object-contain w-full h-full"
              alt={`Logo da empresa ${companyName}`}
            />
          )}
        </div>

        <div className="flex-1 w-0.5 bg-gradient-to-b from-[var(--accent-primary)]/50 via-[var(--border-color)] to-transparent my-2 group-hover:bg-[var(--accent-primary)] transition-colors duration-500" />
      </div>

      <div className="pb-12">
        <div className="p-6 sm:p-8 rounded-2xl glass-panel border-l-4 border-l-[var(--accent-primary)] transition-all duration-300 hover:shadow-xl group-hover:border-[var(--accent-primary)]/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <h4 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
              {translatedRole}
            </h4>
            <span className="text-xs sm:text-sm font-mono px-3 py-1 rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 w-max">
              {formattedStartDate} — {formattedEndDate} ({formattedDuration})
            </span>
          </div>

          <a
            href={companyUrl}
            target="_blank"
            className="font-mono text-sm sm:text-base text-[var(--accent-secondary)] hover:underline inline-block mb-4"
            rel="noreferrer"
          >
            @ {companyName}
          </a>

          <div className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed my-4">
            <RichText content={translatedDesc} />
          </div>

          <p className="text-[var(--text-primary)] text-xs uppercase tracking-wider font-mono font-bold mt-6 mb-3">
            {t.experience.competency}
          </p>
          <div className="flex gap-2 flex-wrap">
            {technologies?.map((tech, i) => (
              <TechBadge
                name={tech.name}
                key={`experience-${companyName}-tech-${tech.name}`}
                {...techBadgeAnimation}
                transition={{ duration: 0.2, delay: i * 0.05 }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
