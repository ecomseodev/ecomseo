"use client";

import { useCallback, useEffect, useState } from "react";
import CalBooking from "@/components/booking/CalBooking";
import { useLocale } from "@/lib/i18n/useTranslations";
import { bookingT } from "@/lib/i18n/translations/booking";

interface BookCallButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "large" | "small";
  className?: string;
  ariaLabel?: string;
}

export default function BookCallButton({
  children,
  variant = "primary",
  size = "large",
  className = "",
  ariaLabel = "Book a 30-minute discovery call",
}: BookCallButtonProps) {
  const locale = useLocale();
  const t = bookingT[locale] || bookingT.en;
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const isLarge = size === "large";
  const iconSize = isLarge ? 18 : 14;
  const baseStyles = `inline-flex items-center font-medium transition-all duration-300 cursor-pointer ${
    isLarge
      ? "gap-[10px] px-[18px] py-[12px] rounded-[12px] text-sm"
      : "gap-[8px] px-[13px] py-[9px] rounded-[10px] text-xs"
  }`;
  const variants = {
    primary: isLarge
      ? "bg-primary hover:bg-primary-hover text-white"
      : "bg-accent hover:bg-primary-hover text-white",
    secondary: "bg-bg border border-border text-white hover:bg-white/5",
  };

  return (
    <>
      <button
        type="button"
        className={`${baseStyles} ${variants[variant]} ${className}`}
        aria-label={ariaLabel}
        onClick={() => setOpen(true)}
      >
        {children}
        <svg width={iconSize} height={iconSize} viewBox="0 0 256 256" fill="none" aria-hidden="true">
          <path
            d="M221.66 133.66l-72 72a8 8 0 01-11.32-11.32L196.69 136H40a8 8 0 010-16h156.69l-58.35-58.34a8 8 0 0111.32-11.32l72 72a8 8 0 010 11.32z"
            fill="currentColor"
          />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="EcomSEO | Discovery"
          className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-6"
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm cursor-pointer"
            onClick={close}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-[960px] max-h-[calc(100vh-32px)] bg-white border border-border rounded-[14px] shadow-2xl overflow-auto">
            <button
              type="button"
              onClick={close}
              aria-label={t.close}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 border border-border text-white text-xl leading-none flex items-center justify-center transition"
            >
              ×
            </button>
            <CalBooking minHeight={640} />
          </div>
        </div>
      )}
    </>
  );
}
