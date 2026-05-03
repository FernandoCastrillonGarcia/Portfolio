"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectDiagram from "./ProjectDiagram";
import Section from "@/components/ui/Section";

export default function Projects() {
  const t = useTranslations("projects");

  return (
    <Section id="projects" tone="neutral" glow="red" className="px-6 py-24 md:py-32">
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

        <div className="space-y-8">
          <ProjectCard
            featured
            title={t("p1.title")}
            subtitle={t("p1.subtitle")}
            status={{ variant: "live", label: t("statusLive") }}
            bullets={[t("p1.b1"), t("p1.b2"), t("p1.b3")]}
            techs={[
              "FastAPI",
              "Streamlit",
              "Qdrant",
              "Docker",
              "GCP Cloud Run",
              "Ollama",
              "Cloud Build",
            ]}
            links={[
              {
                label: t("linkLive"),
                href: "https://streamlit-app-1082606545185.us-east1.run.app",
                icon: "external",
              },
              {
                label: t("linkGithub"),
                href: "https://github.com/FernandoCastrillonGarcia/InmueblesApp",
                icon: "github",
              },
            ]}
            diagram={<ProjectDiagram />}
          />

          <ProjectCard
            title={t("p2.title")}
            subtitle={t("p2.subtitle")}
            status={{ variant: "research", label: t("statusResearch") }}
            bullets={[t("p2.b1"), t("p2.b2"), t("p2.b3")]}
            techs={[
              "Python",
              "NetworkX",
              "graph-tool",
              "GCP VM",
              "Twitter API",
              "Jupyter",
              "LaTeX",
            ]}
            links={[
              {
                label: t("linkGithub"),
                href: "https://github.com/lgomezt/Analysis-of-Tweets-During-the-2021-Social-Unrest",
                icon: "github",
              },
            ]}
          />

          <ProjectCard
            title={t("p3.title")}
            subtitle={t("p3.subtitle")}
            status={{ variant: "production", label: t("statusProduction") }}
            bullets={[t("p3.b1"), t("p3.b2"), t("p3.b3")]}
            techs={["Python", "Azure", "Pandas", "Scikit-learn", "SQL"]}
            noLinksLabel={t("noLinks")}
          />
        </div>
      </div>
    </Section>
  );
}
