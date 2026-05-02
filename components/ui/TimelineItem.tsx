"use client";

import { motion } from "framer-motion";

type Props = {
  range: string;
  company: string;
  role: string;
  desc: string;
};

export default function TimelineItem({ range, company, role, desc }: Props) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="relative pl-8 pb-10 last:pb-0"
    >
      <span className="absolute left-0 top-2 w-2.5 h-2.5 rounded-full bg-accent" />
      <span className="absolute left-[5px] top-5 bottom-0 w-px bg-border" />

      <div className="space-y-1">
        <div className="font-mono text-xs text-muted">{range}</div>
        <div className="font-serif text-xl md:text-2xl text-offwhite">
          {company}
        </div>
        <div className="font-mono text-xs text-accent uppercase tracking-wider">
          {role}
        </div>
        <p className="text-muted text-sm md:text-base pt-1 leading-relaxed">
          {desc}
        </p>
      </div>
    </motion.li>
  );
}
