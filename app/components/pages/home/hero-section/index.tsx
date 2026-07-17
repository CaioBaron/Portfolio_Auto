"use client";

import { Button } from "@/app/components/button";
import { TechBadge } from "@/app/components/tech-badge";
import Image from "next/image";
import { HiArrowNarrowRight, HiSparkles } from "react-icons/hi";
import { motion } from "framer-motion";
import { HomePageInfo } from "@/app/types/page-info";
import { CMSIcon } from "@/app/components/cms-icon";
import { RichText } from "@/app/components/rich-text";
import { techBadgeAnimation } from "@/app/lib/animations";
import { useThemeLang } from "@/app/components/theme-lang-provider";
import { translateRichTextNode } from "@/app/lib/translate-hygraph";

type HeroSectionProps = {
  homeInfo: HomePageInfo;
};

export const HeroSection = ({ homeInfo }: HeroSectionProps) => {
  const { lang, t } = useThemeLang();

  const handleContact = () => {
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const translatedContent = translateRichTextNode(
    homeInfo.introduction.raw,
    lang
  );

  return (
    <section className="w-full min-h-[90vh] flex flex-col justify-center pt-36 pb-16 lg:py-36 relative">
      <div className="container flex items-center justify-between flex-col-reverse lg:flex-row gap-12 lg:gap-8">
        <motion.div
          className="w-full lg:max-w-[580px] flex flex-col items-start"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.6 }}
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-[var(--accent-primary)]/40 text-xs sm:text-sm font-mono text-[var(--accent-primary)] mb-6 shadow-[0_0_15px_var(--accent-glow)] animate-pulse">
            <HiSparkles size={16} />
            <span>{t.hero.available}</span>
          </div>

          <p className="font-mono text-[var(--accent-primary)] font-semibold text-base sm:text-lg">
            {t.hero.greeting}
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold mt-2 tracking-tight text-[var(--text-primary)]">
            Caio Baron
          </h1>

          <div className="text-[var(--text-secondary)] my-6 text-sm sm:text-base leading-relaxed max-w-[540px]">
            <RichText content={translatedContent} />
          </div>

          <div className="flex flex-wrap gap-2 my-2">
            {homeInfo.introTechnologies?.map((tech, i) => (
              <TechBadge
                name={tech.name}
                key={tech.name}
                {...techBadgeAnimation}
                transition={{ duration: 0.2, delay: i * 0.1 }}
              />
            ))}
          </div>

          <div className="mt-8 sm:mt-10 flex items-center gap-6 flex-wrap">
            <Button
              className="w-max shadow-button px-6 py-3 font-semibold text-base transition-all hover:scale-105 active:scale-95"
              onClick={handleContact}
            >
              {t.hero.contactBtn}
              <HiArrowNarrowRight size={20} />
            </Button>

            <div className="flex items-center gap-3">
              {homeInfo.socials?.map((contact, i) => (
                <a
                  href={contact.url}
                  key={`contact-${i}`}
                  target="_blank"
                  className="w-12 h-12 rounded-xl glass-panel flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-all hover:-translate-y-1 shadow-md"
                  rel="noreferrer"
                >
                  <div className="w-5 h-5 flex items-center justify-center">
                    <CMSIcon icon={contact.iconSvg} />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8 }}
          transition={{ duration: 0.7 }}
          className="relative flex items-center justify-center"
        >
          {/* Glowing Backlight Orb */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[var(--accent-primary)] to-[var(--accent-secondary)] opacity-30 blur-3xl -z-10 animate-pulse" />

          <div className="relative p-2 rounded-2xl glass-panel border-2 border-[var(--accent-primary)]/30 shadow-2xl overflow-hidden group">
            {homeInfo.profilePicture?.url && (
              <Image
                className="w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[420px] lg:h-[420px] rounded-xl object-cover transition-transform duration-700 group-hover:scale-105"
                width={420}
                height={420}
                src={homeInfo.profilePicture.url}
                alt="Foto de perfil do Caio Baron"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)] via-transparent to-transparent opacity-40 group-hover:opacity-10 transition-opacity" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
