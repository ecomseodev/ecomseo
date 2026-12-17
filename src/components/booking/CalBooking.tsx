"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cal, { getCalApi } from "@calcom/embed-react";
import { useLocale } from "@/lib/i18n/useTranslations";
import { bookingT } from "@/lib/i18n/translations/booking";
import {
  BRAND_COLOR,
  CAL_LINK,
  CAL_NAMESPACE,
  CAL_REVENUE_FIELD,
  REVENUE_TIERS,
  getTier,
  notAFitHref,
  type RevenueTierId,
} from "@/lib/booking";

const STORAGE_KEY = "ecomseo:revenue-tier";

interface CalBookingProps {
  minHeight?: number;
}

export default function CalBooking({ minHeight = 620 }: CalBookingProps) {
  const locale = useLocale();
  const t = bookingT[locale] || bookingT.en;
  const router = useRouter();
  const [tierId, setTierId] = useState<RevenueTierId | null>(null);

  useEffect(() => {
    try {
      const saved = getTier(sessionStorage.getItem(STORAGE_KEY));
      if (saved?.qualifies) setTierId(saved.id);
    } catch {}
  }, []);

  useEffect(() => {
    if (!tierId) return;
    (async () => {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: { light: { "cal-brand": BRAND_COLOR }, dark: { "cal-brand": BRAND_COLOR } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, [tierId]);

  const choose = (id: RevenueTierId) => {
    const tier = getTier(id);
    if (!tier) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, id);
    } catch {}
    if (!tier.qualifies) {
      router.push(notAFitHref(locale));
      return;
    }
    setTierId(id);
  };

  const reset = () => {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {}
    setTierId(null);
  };

  if (!tierId) {
    return (
      <div
        className="w-full flex flex-col items-center justify-center gap-6 px-5 py-10 md:px-10 text-center bg-white rounded-[inherit]"
        style={{ minHeight: Math.min(minHeight, 460) }}
      >
        <div className="flex flex-col gap-2 max-w-[460px]">
          <h3 className="text-[20px] md:text-[24px] font-medium leading-tight tracking-[-0.01em] text-neutral-900">
            {t.question}
          </h3>
          <p className="text-neutral-500 text-[14px] leading-relaxed">{t.hint}</p>
        </div>
        <div className="w-full max-w-[460px] grid gap-2.5">
          {REVENUE_TIERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => choose(tier.id)}
              className="group w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-[12px] border border-neutral-200 bg-white text-left text-[14.5px] text-neutral-900 font-medium transition-all duration-200 hover:border-primary hover:bg-primary/5 cursor-pointer"
            >
              <span>{t.tiers[tier.id]}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
                className="text-primary opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
              >
                <path
                  d="M221.66 133.66l-72 72a8 8 0 01-11.32-11.32L196.69 136H40a8 8 0 010-16h156.69l-58.35-58.34a8 8 0 0111.32-11.32l72 72a8 8 0 010 11.32z"
                  fill="currentColor"
                />
              </svg>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const tier = getTier(tierId)!;

  return (
    <div className="w-full flex flex-col">
      <Cal
        namespace={CAL_NAMESPACE}
        calLink={CAL_LINK}
        style={{ width: "100%", height: "100%", minHeight, overflow: "auto" }}
        config={{
          layout: "month_view",
          theme: "light",
          [CAL_REVENUE_FIELD]: tier.label,
        }}
      />
      <button
        type="button"
        onClick={reset}
        className="self-center my-2 text-[12px] text-neutral-500 hover:text-neutral-800 underline underline-offset-2 transition-colors cursor-pointer"
      >
        {t.changeAnswer}
      </button>
    </div>
  );
}
