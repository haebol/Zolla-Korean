import React, { useEffect, useId, useRef, useState } from 'react';
import { UI_LANGUAGES, UiLang, useI18n } from '../context/I18nContext';
import { playCutePop } from '../utils/audio';

const FlagCircleSvg: React.FC<{ lang: UiLang; className?: string }> = ({
  lang,
  className = 'w-4 h-4',
}) => {
  const rawId = useId();
  const clipId = `flag-clip-${lang}-${rawId.replace(/:/g, '')}`;

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {lang === 'ko' && (
          <>
            <rect width="24" height="24" fill="#FFFFFF" />
            {/* Taegeuk */}
            <circle cx="12" cy="12" r="5.2" fill="#0047A0" />
            <path d="M6.8 12 A5.2 5.2 0 0 1 17.2 12 A2.6 2.6 0 0 1 12 12 A2.6 2.6 0 0 0 6.8 12 Z" fill="#CD2E3A" />
            <circle cx="9.4" cy="12" r="2.6" fill="#CD2E3A" />
            <circle cx="14.6" cy="12" r="2.6" fill="#0047A0" />
            {/* 4 Trigrams */}
            <g stroke="#0F172A" strokeWidth="1.05" strokeLinecap="butt">
              {/* Top-left (Geon) */}
              <line x1="4.2" y1="7.2" x2="7.2" y2="4.2" />
              <line x1="5.2" y1="8.2" x2="8.2" y2="5.2" />
              {/* Bottom-right (Gon) */}
              <line x1="15.8" y1="18.8" x2="18.8" y2="15.8" />
              <line x1="16.8" y1="19.8" x2="19.8" y2="16.8" />
              {/* Top-right (Gam) */}
              <line x1="16.8" y1="4.2" x2="19.8" y2="7.2" />
              <line x1="15.8" y1="5.2" x2="18.8" y2="8.2" />
              {/* Bottom-left (Ri) */}
              <line x1="4.2" y1="16.8" x2="7.2" y2="19.8" />
              <line x1="5.2" y1="15.8" x2="8.2" y2="18.8" />
            </g>
          </>
        )}

        {lang === 'en' && (
          <>
            {/* Union Jack circular flag for crisp readability at 16px */}
            <rect width="24" height="24" fill="#012169" />
            <path d="M0 0 L24 24 M24 0 L0 24" stroke="#FFFFFF" strokeWidth="4.2" />
            <path d="M0 0 L24 24 M24 0 L0 24" stroke="#C8102E" strokeWidth="2.1" />
            <path d="M12 0 V24 M0 12 H24" stroke="#FFFFFF" strokeWidth="6.2" />
            <path d="M12 0 V24 M0 12 H24" stroke="#C8102E" strokeWidth="3.6" />
          </>
        )}

        {lang === 'vi' && (
          <>
            <rect width="24" height="24" fill="#DA251D" />
            <polygon
              points="12,5.4 13.7,10.1 18.7,10.2 14.7,13.2 16.2,18 12,15.1 7.8,18 9.3,13.2 5.3,10.2 10.3,10.1"
              fill="#FFFF00"
            />
          </>
        )}

        {lang === 'bn' && (
          <>
            <rect width="24" height="24" fill="#006A4E" />
            <circle cx="10.8" cy="12" r="5.4" fill="#F42A41" />
          </>
        )}
      </g>
    </svg>
  );
};

const GlobeSvg: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5 text-slate-500 shrink-0' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </svg>
);

const CheckSvg: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5 text-[#DC2626] shrink-0' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const LanguageDropdown: React.FC = () => {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const currentMeta = UI_LANGUAGES.find((item) => item.code === lang) ?? UI_LANGUAGES[0];

  return (
    <div ref={wrapRef} className="relative inline-flex shrink-0">
      <button
        type="button"
        onClick={() => {
          playCutePop();
          setOpen((v) => !v);
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.selectLanguage}
        title={t.nav.selectLanguage}
        className="h-8 px-1 sm:px-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-bold inline-flex items-center gap-1 sm:gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <GlobeSvg className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <FlagCircleSvg
          lang={lang}
          className="w-[15px] h-[15px] rounded-full border border-slate-300 shrink-0"
        />
        <span className="hidden sm:inline">{currentMeta.label}</span>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.nav.selectLanguage}
          className="absolute right-0 top-full mt-1.5 z-50 min-w-[148px] bg-white border border-slate-300 shadow-lg p-1 flex flex-col gap-0.5"
        >
          {UI_LANGUAGES.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  playCutePop();
                  setLang(item.code);
                  setOpen(false);
                }}
                className={`w-full px-2.5 py-1.5 text-xs font-bold flex items-center justify-between gap-2 text-left cursor-pointer transition-colors ${
                  active
                    ? 'bg-rose-50 text-[#DC2626]'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <FlagCircleSvg
                    lang={item.code}
                    className="w-[15px] h-[15px] rounded-full border border-slate-300 shrink-0"
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {active && <CheckSvg />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
