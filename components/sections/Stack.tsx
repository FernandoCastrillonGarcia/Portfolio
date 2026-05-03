"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import TechBadge from "@/components/ui/TechBadge";
import Section from "@/components/ui/Section";

const groups: { key: string; items: string[] }[] = [
  {
    key: "backend",
    items: [
      "Python",
      "FastAPI",
      "Docker",
      "GCP Cloud Run",
      "Azure Functions",
      "REST APIs",
    ],
  },
  {
    key: "data",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Qdrant",
      "Ollama",
      "ZenML",
      "NetworkX",
    ],
  },
  {
    key: "cloud",
    items: [
      "GCP",
      "Azure",
      "Cosmos DB",
      "Azure Data Explorer",
      "Cloud Build",
      "Secret Manager",
    ],
  },
  {
    key: "databases",
    items: ["SQL", "Snowflake", "MongoDB", "PostgreSQL"],
  },
  {
    key: "scraping",
    items: ["Scrapy", "Playwright", "aiohttp", "Selectolax", "BeautifulSoup"],
  },
  {
    key: "research",
    items: ["graph-tool", "Gephi", "Stata", "R", "ArcGIS"],
  },
];

export default function Stack() {
  const t = useTranslations("stack");

  return (
    <Section id="stack" tone="cool" glow="cool" className="px-6 py-24 md:py-32">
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

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          {groups.map((g, i) => (
            <motion.div
              key={g.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.04 }}
              className="space-y-3"
            >
              <h3 className="font-mono text-xs text-muted tracking-wider">
                {t(`groups.${g.key}` as never)}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <TechBadge key={item}>{item}</TechBadge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
