"use client";

import { motion } from "framer-motion";
import LocaleLink from "@/components/ui/LocaleLink";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { useLocale } from "@/lib/i18n/useTranslations";
import { resultsT } from "@/lib/i18n/translations/home";

/* Case studies banner. Keeps id="projects" so older /#projects links still land here,
   and gives /cases a crawlable homepage link with descriptive anchor text. */
export default function Results() {
  const locale = useLocale();
  const t = resultsT[locale];

  return (
    <SectionWrapper id="projects" className="py-10 scroll-mt-24">
      <motion.div
        className="relative rounded-3xl border border-border overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="absolute inset-0 bg-bg-card" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 50%, rgba(123, 45, 233, 0.25) 0%, transparent 50%), radial-gradient(ellipse at 70% 50%, rgba(80, 80, 255, 0.15) 0%, transparent 50%)",
          }}
        />
        <div className="relative z-10 py-10 md:py-14 px-8 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12">
          <div className="flex flex-col gap-2 text-center md:text-left max-w-[620px]">
            <h2 className="text-[24px] md:text-[30px] font-medium text-heading leading-tight tracking-[-0.01em]">
              {t.heading}
            </h2>
            <p className="text-body text-sm md:text-base">{t.subtext}</p>
          </div>
          <LocaleLink
            href="/cases"
            className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-heading text-bg font-medium text-sm hover:opacity-90 transition-opacity"
          >
            {t.cta}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </LocaleLink>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
