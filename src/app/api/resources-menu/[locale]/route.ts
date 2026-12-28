import { NextResponse } from "next/server";
import { locales, type Locale } from "@/lib/i18n/config";
import { buildResourceGroups } from "@/lib/navigation/resourcesData";

/* Titles for the Resources menu, built once per language at deploy time. */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return NextResponse.json(buildResourceGroups(locale as Locale));
}
