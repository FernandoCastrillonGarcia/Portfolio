"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import DotGrid from "./DotGrid";
import Section from "@/components/ui/Section";

export default function Hero() {
  const t = useTranslations("hero");

  const handleViewProjects = () => {
    if (typeof window !== "undefined") {
      document
        .getElementById("projects")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Section
      id="hero"
      tone="neutral"
      glow="red"
      className="min-h-screen flex items-center px-6 pt-24 pb-16"
    >
      <DotGrid />
      <div className="mx-auto max-w-6xl w-full grid md:grid-cols-5 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="md:col-span-3 space-y-6"
        >
          <h1 className="font-sans font-semibold text-5xl md:text-7xl text-offwhite tracking-tight leading-none">
            {/* TODO: i18n */}
            Fernando Castrillón
          </h1>

          <p className="font-sans font-light text-xl md:text-2xl text-offwhite/75 leading-relaxed">
            {/* TODO: i18n */}
            I see problems from every angle.
            <br />
            {/* TODO: i18n */}
            Curiosity is a hard habit to break.
          </p>

          <p className="font-mono font-normal text-xs md:text-sm text-muted tracking-widest uppercase mt-6">
            {/* TODO: i18n */}
            Educator · Data Scientist · Engineer
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={handleViewProjects}
              className="inline-flex items-center gap-2 bg-accent text-offwhite font-medium px-6 py-3 rounded-full hover:bg-accent/90 transition-colors"
            >
              {t("ctaProjects")} <ArrowRight size={16} />
            </button>
            {/* Replace href with actual CV file once /public/cv.pdf is added */}
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 border border-offwhite/60 text-offwhite font-medium px-6 py-3 rounded-full hover:border-offwhite hover:bg-offwhite/5 transition-colors"
            >
              <Download size={16} /> {t("ctaCV")}
            </a>
          </div>

          <p className="font-mono font-normal text-xs text-muted/70">
            {/* TODO: i18n */}
            Available for remote roles — US & international
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="md:col-span-2 flex justify-center md:justify-end"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full ring-2 ring-accent/40 blur-[2px]" />
            <div className="relative w-[220px] h-[220px] sm:w-[260px] sm:h-[260px] md:w-[280px] md:h-[280px] rounded-full ring-2 ring-accent/60 overflow-hidden bg-surface flex items-center justify-center">
              {/* Replace with: <Image src="/photo.jpg" alt="Fernando Castrillón" fill className="object-cover" /> */}
              <span className="font-mono text-sm text-muted">
                {t("photoAlt")}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
