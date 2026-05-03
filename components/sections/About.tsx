"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import Section from "@/components/ui/Section";

export default function About() {
  const t = useTranslations("about");

  const stats = [
    { number: t("stat1Number"), label: t("stat1Label") },
    { number: t("stat2Number"), label: t("stat2Label") },
    { number: t("stat3Number"), label: t("stat3Label") },
  ];

  return (
    <Section id="about" tone="warm" glow="warm" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <SectionLabel>{t("label")}</SectionLabel>
          <SectionHeading>{t("heading")}</SectionHeading>

          <div className="space-y-5 text-offwhite/80 text-base md:text-lg leading-relaxed pt-2">
            <p>{t("p1")}</p>
            <p>{t("p2")}</p>
            <p>{t("p3")}</p>
            <p>{t("p4")}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6"
        >
          <pre className="font-mono text-[11px] md:text-xs text-muted bg-surface border border-border rounded-xl p-5 overflow-x-auto leading-snug">
{`┌──────────────────────────────────────────┐
│  fernando@bogota:~/career $ ./summary    │
├──────────────────────────────────────────┤
│  role     :: backend_engineer            │
│  also     :: data_scientist              │
│  base     :: Bogotá, CO  (UTC-5)         │
│  remote   :: yes / hybrid_ok             │
│  zones    :: ET · CT · LATAM             │
│  stack    :: python · fastapi · gcp      │
│  teaches  :: Universidad de los Andes    │
│  status   :: open_to_offers ✱            │
└──────────────────────────────────────────┘`}
          </pre>

          <div className="grid grid-cols-3 gap-3 md:gap-4 pt-2">
            {stats.map((s, i) => (
              <div
                key={i}
                className="bg-surface border border-border rounded-xl p-4 md:p-5 text-center hover:border-accent/40 transition-colors"
              >
                <div className="font-serif text-3xl md:text-4xl text-accent">
                  {s.number}
                </div>
                <div className="text-[11px] md:text-xs text-muted leading-snug pt-1.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
