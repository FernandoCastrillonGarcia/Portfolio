"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";
import Section from "@/components/ui/Section";

export default function Contact() {
  const t = useTranslations("contact");

  return (
    <Section id="contact" tone="neutral" glow="red" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="font-serif text-4xl md:text-6xl text-offwhite tracking-tight">
            {t("heading")}
          </h2>

          <p className="text-offwhite/80 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            {t("subtext")}
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 pt-6">
            <a
              href="mailto:fernandocastrillon500@gmail.com"
              className="link-underline inline-flex items-center gap-2 text-offwhite hover:text-accent transition-colors"
            >
              <Mail size={18} /> {t("email")}
            </a>
            {/* TODO: replace href with actual LinkedIn profile URL */}
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer noopener"
              className="link-underline inline-flex items-center gap-2 text-offwhite hover:text-accent transition-colors"
            >
              <Linkedin size={18} /> {t("linkedin")}
            </a>
            <a
              href="https://github.com/FernandoCastrillonGarcia"
              target="_blank"
              rel="noreferrer noopener"
              className="link-underline inline-flex items-center gap-2 text-offwhite hover:text-accent transition-colors"
            >
              <Github size={18} /> {t("github")}
            </a>
          </div>

          <div className="pt-12 border-t border-border mt-12">
            <p className="font-mono text-xs text-muted">{t("footer")}</p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
