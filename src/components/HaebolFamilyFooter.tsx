import React from 'react';

export type HaebolSiteId = 'hub' | 'ko' | 'math' | 'jk' | 'jm';

export interface HaebolFamilySite {
  id: HaebolSiteId;
  name: string;
  href: string;
  accentColor: string;
  activeTextColor: string;
  supportedLangs: readonly string[];
}

export const HAEBOL_FAMILY_SITES: readonly HaebolFamilySite[] = [
  {
    id: 'hub',
    name: 'HAEBOL',
    href: 'https://haebol.com',
    accentColor: '#E4BD4C',
    activeTextColor: '#9A7414',
    supportedLangs: ['ko', 'en', 'vi', 'bn', 'zh', 'ru', 'ja', 'mn'],
  },
  {
    id: 'ko',
    name: '해볼한국어',
    href: 'https://ko.haebol.com',
    accentColor: '#237A57',
    activeTextColor: '#237A57',
    supportedLangs: ['ko', 'en', 'vi', 'bn', 'zh', 'ru', 'ja', 'mn'],
  },
  {
    id: 'math',
    name: '해볼수학',
    href: 'https://math.haebol.com',
    accentColor: '#142D52',
    activeTextColor: '#142D52',
    supportedLangs: ['ko', 'en', 'vi', 'bn'],
  },
  {
    id: 'jk',
    name: 'J-man한글',
    href: 'https://jk.haebol.com',
    accentColor: '#DC2626',
    activeTextColor: '#DC2626',
    supportedLangs: ['ko', 'en', 'vi', 'bn'],
  },
  {
    id: 'jm',
    name: 'J-man수학',
    href: 'https://jm.haebol.com',
    accentColor: '#7C3AED',
    activeTextColor: '#7C3AED',
    supportedLangs: ['ko', 'en', 'vi', 'bn'],
  },
] as const;

const ACTIVE_SITE_TEXT_CLASS: Record<HaebolSiteId, string> = {
  hub: 'text-amber-600',
  ko: 'text-emerald-700',
  math: 'text-slate-900',
  jk: 'text-red-600',
  jm: 'text-violet-600',
};

interface HaebolFamilyFooterProps {
  currentSiteId: HaebolSiteId;
  lang: string;
  tagline: string;
  mobileContent?: React.ReactNode;
  homeLabel?: string;
  onDoubleClick?: () => void;
}

export const HaebolFamilyFooter: React.FC<HaebolFamilyFooterProps> = ({
  currentSiteId,
  lang,
  tagline,
  mobileContent,
  homeLabel = '홈',
  onDoubleClick,
}) => {
  const resolvedMobile = mobileContent ?? tagline;

  return (
    <footer
      onDoubleClick={onDoubleClick}
      className="print:hidden bg-[#EFF4FA] md:-mt-4"
    >
      {resolvedMobile && (
        <div className="md:hidden border-t border-slate-200 max-w-[min(100%,968px,calc(72dvh*16/9+88px))] mx-auto px-3 sm:px-6 py-3.5 text-center text-[11px] text-slate-500 font-body">
          {resolvedMobile}
        </div>
      )}

      <div className="hidden md:block font-body">
        <div className="max-w-[min(100%,968px,calc(72dvh*16/9+88px))] mx-auto px-6 py-4 text-center">
          <p className="text-xs font-medium tracking-[0.03em] text-slate-500">
            {tagline}
          </p>
        </div>

        <div className="border-t border-slate-200">
          <nav
            aria-label="haebol family sites"
            className="max-w-[min(100%,968px,calc(72dvh*16/9+88px))] mx-auto px-6 py-5 flex items-center justify-center gap-x-8 lg:gap-x-12 text-[11px] tracking-[0.06em]"
          >
            {HAEBOL_FAMILY_SITES.map((site) => {
              const label = site.id === 'hub' ? homeLabel : site.name;
              if (site.id === currentSiteId) {
                return (
                  <span
                    key={site.id}
                    aria-current="page"
                    className={`font-bold whitespace-nowrap pb-0.5 border-b-2 border-current ${ACTIVE_SITE_TEXT_CLASS[site.id]}`}
                  >
                    {label}
                  </span>
                );
              }

              const targetLang = site.supportedLangs.includes(lang) ? lang : 'en';
              return (
                <a
                  key={site.id}
                  href={`${site.href}?lang=${encodeURIComponent(targetLang)}`}
                  className="text-slate-500 hover:text-slate-900 font-medium whitespace-nowrap pb-0.5 border-b-2 border-transparent hover:border-slate-300 transition-colors"
                >
                  {label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </footer>
  );
};
