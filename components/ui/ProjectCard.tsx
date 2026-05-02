"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Lock } from "lucide-react";
import TechBadge from "./TechBadge";
import StatusPill from "./StatusPill";

type ProjectLink = {
  label: string;
  href: string;
  icon: "external" | "github";
};

type Props = {
  title: string;
  subtitle: string;
  status: { variant: "live" | "research" | "production"; label: string };
  bullets: string[];
  techs: string[];
  links?: ProjectLink[];
  noLinksLabel?: string;
  diagram?: React.ReactNode;
  featured?: boolean;
};

export default function ProjectCard({
  title,
  subtitle,
  status,
  bullets,
  techs,
  links,
  noLinksLabel,
  diagram,
  featured = false,
}: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className={`group relative bg-surface border border-border rounded-2xl ${
        featured ? "p-8 md:p-10" : "p-7 md:p-8"
      } transition-colors hover:border-accent/40`}
    >
      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 flex-wrap">
              <h3
                className={`font-serif text-offwhite ${
                  featured ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"
                }`}
              >
                {title}
              </h3>
              <StatusPill variant={status.variant}>{status.label}</StatusPill>
            </div>
            <p className="text-muted text-sm md:text-base">{subtitle}</p>
          </div>

          <ul className="space-y-3 text-offwhite/80 text-sm md:text-base leading-relaxed">
            {bullets.map((b, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-accent mt-2 shrink-0 inline-block w-1 h-1 rounded-full bg-accent" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-2">
            {techs.map((t) => (
              <TechBadge key={t}>{t}</TechBadge>
            ))}
          </div>

          <div className="flex flex-wrap gap-5 pt-2">
            {links && links.length > 0 ? (
              links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-underline inline-flex items-center gap-2 text-sm text-offwhite hover:text-accent transition-colors"
                >
                  {l.icon === "github" ? (
                    <Github size={16} />
                  ) : (
                    <ExternalLink size={16} />
                  )}
                  {l.label} ↗
                </a>
              ))
            ) : noLinksLabel ? (
              <span className="inline-flex items-center gap-2 text-sm text-muted">
                <Lock size={14} /> {noLinksLabel}
              </span>
            ) : null}
          </div>
        </div>

        <div className="md:col-span-2 flex items-center justify-center">
          {diagram ?? null}
        </div>
      </div>
    </motion.article>
  );
}
