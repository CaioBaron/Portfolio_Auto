"use client";

import { z } from "zod";
import { SectionTitle } from "../section-title";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../button";
import { HiArrowNarrowRight } from "react-icons/hi";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-hot-toast";
import { fadeUpAnimation } from "@/app/lib/animations";
import { useThemeLang } from "@/app/components/theme-lang-provider";

const contactFormSchema = z.object({
  name: z.string().min(3).max(100),
  email: z.string().email(),
  message: z.string().min(1).max(500),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export const ContactForm = () => {
  const { t } = useThemeLang();

  const {
    handleSubmit,
    register,
    reset,
    formState: { isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await axios.post("/api/contact", data);
      toast.success("Mensagem enviada com sucesso!");
      reset();
    } catch (error) {
      toast.error("Ocorreu um erro ao enviar a mensagem. Tente novamente.");
    }
  };

  return (
    <section
      className="py-20 px-6 md:py-32 flex items-center justify-center relative border-t border-[var(--border-color)]"
      id="contact"
    >
      <div className="w-full max-w-[500px] mx-auto relative z-10">
        <SectionTitle
          subtitle={t.contact.subtitle}
          title={t.contact.title}
          className="items-center text-center"
        />

        <motion.form
          className="mt-10 w-full flex flex-col gap-4 p-6 sm:p-8 rounded-2xl glass-panel shadow-2xl"
          onSubmit={handleSubmit(onSubmit)}
          {...fadeUpAnimation}
        >
          <input
            placeholder={t.contact.namePlaceholder}
            className="w-full h-12 bg-white text-gray-950 border border-gray-300 rounded-xl placeholder:text-gray-500 px-4 font-medium focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/30 transition-all shadow-inner"
            {...register("name")}
          />
          <input
            placeholder={t.contact.emailPlaceholder}
            type="email"
            className="w-full h-12 bg-white text-gray-950 border border-gray-300 rounded-xl placeholder:text-gray-500 px-4 font-medium focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/30 transition-all shadow-inner"
            {...register("email")}
          />
          <textarea
            placeholder={t.contact.messagePlaceholder}
            className="resize-none w-full h-[140px] bg-white text-gray-950 border border-gray-300 rounded-xl placeholder:text-gray-500 p-4 font-medium focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/30 transition-all shadow-inner"
            {...register("message")}
            maxLength={500}
          />

          <div className="relative w-max mx-auto mt-6">
            <Button
              className="z-[2] relative px-8 py-3.5 shadow-button font-bold text-base transition-all hover:scale-105 active:scale-95"
              disabled={isSubmitting}
            >
              {t.contact.submit}
              <HiArrowNarrowRight size={20} />
            </Button>
            <div className="absolute -inset-2 bg-[var(--accent-primary)] blur-2xl opacity-30 -z-10 animate-pulse" />
          </div>
        </motion.form>
      </div>
    </section>
  );
};
