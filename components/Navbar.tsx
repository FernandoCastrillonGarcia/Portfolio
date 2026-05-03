"use client";

import { useState, useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const sections = ["about", "stack", "projects", "experience", "contact"] as const;

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const otherLocale = locale === "en" ? "es" : "en";
  const switchLocale = () => {
    router.replace(pathname, { locale: otherLocale });
  };

  const closeAndScroll = (id: string) => {
    setOpen(false);
    if (typeof window !== "undefined") {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-xl backdrop-saturate-150 border-b ${
        scrolled
          ? "bg-white/[0.04] border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
          : "bg-white/[0.02] border-white/5"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => closeAndScroll("hero")}
          className="font-serif text-2xl text-accent tracking-tight"
          aria-label="Fernando Castrillón"
        >
          FC
        </button>

        <ul className="hidden md:flex items-center gap-8 text-sm text-offwhite/85">
          {sections.map((s) => (
            <li key={s}>
              <button
                onClick={() => closeAndScroll(s)}
                className="link-underline hover:text-offwhite transition-colors"
              >
                {t(s)}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={switchLocale}
              aria-label={t("switchLanguage")}
              className="font-mono text-xs px-3 py-1.5 border border-border rounded-full hover:border-accent hover:text-accent transition-colors"
            >
              {locale === "en" ? "EN / ES" : "ES / EN"}
            </button>
          </li>
        </ul>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-offwhite p-2"
          aria-label={open ? t("menuClose") : t("menuOpen")}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden border-t border-border bg-bg/95 backdrop-blur"
          >
            <ul className="px-6 py-4 flex flex-col gap-4 text-offwhite/90">
              {sections.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => closeAndScroll(s)}
                    className="text-base"
                  >
                    {t(s)}
                  </button>
                </li>
              ))}
              <li className="pt-2 border-t border-border">
                <button
                  onClick={switchLocale}
                  aria-label={t("switchLanguage")}
                  className="font-mono text-xs px-3 py-1.5 border border-border rounded-full hover:border-accent hover:text-accent transition-colors"
                >
                  {locale === "en" ? "EN / ES" : "ES / EN"}
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
