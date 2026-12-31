import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteLayout, { siteMetadata } from "@/app/SiteLayout";
import { t } from "@/content/i18n";
import { LANGUAGES } from "@/lib/languages";

type Params = { params: Promise<{ lang: string }> };

/** One set of pages per language is built ahead of time. Any other address is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGUAGES.map(({ code }) => ({ lang: code }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return siteMetadata((await params).lang);
}

export default async function LanguageLayout({
  children,
  params,
}: Params & { children: ReactNode }) {
  const { lang } = await params;
  return (
    <SiteLayout langCode={lang}>
      <noscript>
        <style>{`noscript ~ * { display: none; }`}</style>
        <div
          role="note"
          className="measure mt-4 px-2 sm:px-5"
        >
          <p className="rounded-[var(--radius-md)] border border-pending-rail bg-pending-soft px-4 py-3 text-lg leading-relaxed text-pending wrap-anywhere">
            {t(lang, "error.noScript")}
          </p>
        </div>
      </noscript>
      {children}
    </SiteLayout>
  );
}
