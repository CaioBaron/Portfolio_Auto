"use client";

import { SectionTitle } from "@/app/components/section-title";
import { ExperienceItem } from "./experience-item";
import { WorkExperience as IWorkExperience } from "@/app/types/work-experience";
import { useThemeLang } from "@/app/components/theme-lang-provider";

type WorkExperienceProps = {
  experiences: IWorkExperience[];
};

export const WorkExperience = ({ experiences }: WorkExperienceProps) => {
  const { t } = useThemeLang();

  return (
    <section className="container py-16 sm:py-24 flex gap-12 lg:gap-16 flex-col lg:flex-row relative">
      <div className="w-full lg:max-w-[380px] lg:sticky lg:top-32 h-max">
        <SectionTitle
          subtitle={t.experience.subtitle}
          title={t.experience.title}
        />
        <p className="text-[var(--text-secondary)] mt-6 text-sm sm:text-base leading-relaxed font-mono">
          {t.experience.intro}
        </p>
      </div>

      <div className="flex-1 flex flex-col pt-2">
        {experiences?.map((experience) => (
          <ExperienceItem
            key={experience.companyName}
            experience={experience}
          />
        ))}
      </div>
    </section>
  );
};
