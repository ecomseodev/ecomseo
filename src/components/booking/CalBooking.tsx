"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { BRAND_COLOR, CAL_LINK, CAL_NAMESPACE } from "@/lib/booking";

export default function CalBooking({ minHeight = 620 }: { minHeight?: number }) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: { light: { "cal-brand": BRAND_COLOR }, dark: { "cal-brand": BRAND_COLOR } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <div className="w-full flex flex-col">
      <Cal
        namespace={CAL_NAMESPACE}
        calLink={CAL_LINK}
        style={{ width: "100%", height: "100%", minHeight, overflow: "auto" }}
        config={{
          layout: "month_view",
          theme: "light",
        }}
      />
      <a className="self-center py-3 text-sm underline" href={`https://cal.com/${CAL_LINK}`} target="_blank" rel="noopener noreferrer">Cal.com ↗</a>
    </div>
  );
}
