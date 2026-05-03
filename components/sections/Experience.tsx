"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import TimelineItem from "@/components/ui/TimelineItem";
import Section from "@/components/ui/Section";

const items = ["hdi", "quantil", "cede", "selia", "caf"] as const;

export default function Experience() {
  const t = useTranslations("experience");

  return (
    <Section id="experience" tone="cool" glow="cool" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="space-y-3 mb-12"
        >
          <SectionLabel>{t("label")}</SectionLabel>
          <SectionHeading>{t("heading")}</SectionHeading>
        </motion.div>

        <ul className="relative max-w-3xl">
          {items.map((key) => (
            <TimelineItem
              key={key}
              range={t(`items.${key}.range` as never)}
              company={t(`items.${key}.company` as never)}
              role={t(`items.${key}.role` as never)}
              desc={t(`items.${key}.desc` as never)}
            />
          ))}
        </ul>
      </div>
    </Section>
  );
}
