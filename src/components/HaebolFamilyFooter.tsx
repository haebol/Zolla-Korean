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

export interface HaebolOfficialChannel {
  id: 'youtube' | 'blog';
  name: string;
  shortName: string;
  subLabel: string;
  href: string;
}

export const HAEBOL_OFFICIAL_CHANNELS: readonly HaebolOfficialChannel[] = [
  {
    id: 'youtube',
    name: '해볼클래스 (유튜브)',
    shortName: '유튜브',
    subLabel: '영상으로 배우기',
    href: 'https://www.youtube.com/@haebolclass',
  },
  {
    id: 'blog',
    name: '해볼의 기록생활 (블로그)',
    shortName: '블로그(합본 PDF)',
    subLabel: '합본 PDF · 자료',
    href: 'https://blog.naver.com/do_mandu',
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
      className="bg-white md:-mt-6"
    >
      <div className="print:hidden">
        {resolvedMobile && (
          <div className="md:hidden border-t border-slate-200 max-w-[1200px] mx-auto px-3 sm:px-6 py-3 font-body flex items-center justify-center gap-2">
            <span className="text-[11px] text-slate-500 truncate min-w-0">
              {resolvedMobile}
            </span>
            <span className="h-2.5 w-px bg-slate-200 shrink-0" aria-hidden="true" />
            <div className="inline-flex items-center gap-1 shrink-0">
              {HAEBOL_OFFICIAL_CHANNELS.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={ch.name}
                  title={ch.name}
                  className="w-5 h-5 inline-flex items-center justify-center text-slate-400 hover:text-slate-800 transition-colors"
                >
                  {ch.id === 'youtube' ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
                      <rect x="2.5" y="5.5" width="19" height="13" rx="3" />
                      <polygon points="10 9.5 15.5 12 10 14.5 10 9.5" fill="currentColor" stroke="none" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
                      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
                      <path d="M8 7h8" />
                      <path d="M8 11h6" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="hidden md:block font-body">
          <div className="max-w-[1200px] mx-auto px-6 py-5 text-center">
            <p className="text-[13px] font-medium tracking-[0.03em] text-slate-500">
              {tagline}
            </p>
          </div>

          <div className="border-t border-slate-200">
            <nav
              aria-label="haebol family sites"
              className="max-w-[1200px] mx-auto px-6 py-6 flex flex-wrap items-center justify-center gap-x-8 lg:gap-x-12 gap-y-2 text-xs tracking-[0.06em]"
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
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-slate-900 font-medium whitespace-nowrap pb-0.5 border-b-2 border-transparent hover:border-slate-300 transition-colors"
                  >
                    {label}
                  </a>
                );
              })}

              <span className="h-3 w-px bg-slate-200 shrink-0" aria-hidden="true" />

              {HAEBOL_OFFICIAL_CHANNELS.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-slate-900 font-medium whitespace-nowrap pb-0.5 border-b-2 border-transparent hover:border-slate-300 transition-colors"
                >
                  {ch.shortName}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Unified Print / PDF Footer */}
      <div className="hidden print:block max-w-[1200px] mx-auto px-6 pt-3 mt-4 border-t border-slate-300 text-center text-[10px] text-slate-500 font-body">
        © J-man한글 (haebol.com) | 한글 나라 고생 배틀
      </div>
    </footer>
  );
};
