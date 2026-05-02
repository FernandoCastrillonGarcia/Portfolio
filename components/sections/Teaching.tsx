"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";

const courses = ["principal", "ta_python", "ta_thinking", "ta_econ"] as const;

export default function Teaching() {
  const t = useTranslations("teaching");

  return (
    <section id="teaching" className="anchor-offset px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="space-y-4 mb-12 max-w-3xl"
        >
          <SectionLabel>{t("label")}</SectionLabel>
          <SectionHeading>{t("heading")}</SectionHeading>
          <p className="text-offwhite/80 text-base md:text-lg leading-relaxed pt-1">
            {t("intro")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-accent">
              <GraduationCap size={18} />
              <h3 className="font-mono text-xs uppercase tracking-wider">
                {t("teachingTitle")}
              </h3>
            </div>

            <ul className="space-y-3">
              {courses.map((c) => (
                <li
                  key={c}
                  className="bg-surface border border-border rounded-xl p-4 md:p-5 hover:border-accent/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="text-offwhite font-medium">
                      {t(`courses.${c}.role` as never)}
                    </div>
                    <div className="font-mono text-xs text-muted shrink-0">
                      {t(`courses.${c}.years` as never)}
                    </div>
                  </div>
                  <div className="text-muted text-xs md:text-sm pt-1.5">
                    {t(`courses.${c}.uni` as never)}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-accent">
              <BookOpen size={18} />
              <h3 className="font-mono text-xs uppercase tracking-wider">
                {t("researchTitle")}
              </h3>
            </div>

            <article className="bg-surface border border-border rounded-xl p-6 md:p-7 space-y-4 hover:border-accent/40 transition-colors h-full">
              <div className="space-y-2">
                <h4 className="font-serif text-2xl text-offwhite">
                  {t("research.title")}
                </h4>
                <span className="inline-block font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30">
                  {t("research.status")}
                </span>
              </div>

              <div className="space-y-3 text-offwhite/80 text-sm md:text-base leading-relaxed">
                <p>{t("research.summary1")}</p>
                <p>{t("research.summary2")}</p>
                <p>{t("research.summary3")}</p>
              </div>

              <div className="pt-2 border-t border-border">
                <p className="font-mono text-xs text-muted">
                  {t("research.advisor")}
                </p>
              </div>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
