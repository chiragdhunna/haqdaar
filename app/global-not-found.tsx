import LanguageGrid from "@/components/LanguageGrid";
import SiteLayout, { siteMetadata } from "@/app/SiteLayout";
import { HERO, VERIFIED_LABEL } from "@/content/landing";

const LANG_CODE = "en-IN";

export const metadata = siteMetadata(LANG_CODE);

/** A wrong address. It cannot tell which language the person reads, so it offers all of them. */
export default function NotFound() {
  return (
    <SiteLayout langCode={LANG_CODE}>
      <div className="frame w-full px-5 py-14 sm:px-8">
        <p className="font-display text-xl font-bold text-text-muted">404</p>
        <h1 className="font-display mt-3 text-3xl font-extrabold leading-tight text-text">
          <span lang="hi-IN" className="block">
            {HERO.cta.hi}
          </span>
          <span className="mt-2 block text-[0.56em] font-normal text-text-muted">{HERO.cta.en}</span>
        </h1>
        <LanguageGrid
          verifiedLabel={`${VERIFIED_LABEL.hi} — ${VERIFIED_LABEL.en}`}
          className="mt-8"
        />
      </div>
    </SiteLayout>
  );
}
