import React, { useEffect, useRef, useState } from 'react';
import {
  HAEBOL_FAMILY_SITES,
  HAEBOL_OFFICIAL_CHANNELS,
  HaebolSiteId,
} from './HaebolFamilyFooter';
import { playCutePop } from '../utils/audio';

interface HaebolFamilyMenuProps {
  currentSiteId: HaebolSiteId;
  lang: string;
  menuLabel?: string;
  homeLabel?: string;
}

export const HaebolFamilyMenu: React.FC<HaebolFamilyMenuProps> = ({
  currentSiteId,
  lang,
  menuLabel = 'HAEBOL 패밀리 앱',
  homeLabel = '홈',
}) => {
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

  const homeSite = HAEBOL_FAMILY_SITES.find((site) => site.id === 'hub');
  const siblingSites = HAEBOL_FAMILY_SITES.filter(
    (site) => site.id !== 'hub' && site.id !== currentSiteId
  );

  const buildHref = (href: string, supportedLangs: readonly string[]) => {
    const targetLang = supportedLangs.includes(lang) ? lang : 'en';
    return `${href}?lang=${encodeURIComponent(targetLang)}`;
  };

  return (
    <div ref={wrapRef} className="relative inline-flex items-center shrink-0">
      <button
        type="button"
        onClick={() => {
          playCutePop();
          setOpen((prev) => !prev);
        }}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={menuLabel}
        title={menuLabel}
        className={`w-7 h-7 sm:w-8 sm:h-8 inline-flex items-center justify-center transition-colors cursor-pointer touch-manipulation ${
          open ? 'bg-rose-50 text-[#DC2626]' : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          className="w-5 h-5 sm:w-[22px] sm:h-[22px]"
          aria-hidden="true"
        >
          <line x1="4" y1="6.5" x2="20" y2="6.5" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17.5" x2="20" y2="17.5" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          aria-label={menuLabel}
          className="absolute left-0 top-full mt-2 z-50 min-w-[232px] sm:min-w-[252px] bg-white border border-slate-300 shadow-lg p-1.5 flex flex-col gap-0.5"
        >
          {homeSite && homeSite.id !== currentSiteId && (
            <>
              <a
                role="menuitem"
                href={buildHref(homeSite.href, homeSite.supportedLangs)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playCutePop()}
                className="w-full px-2.5 py-2 text-xs font-bold flex items-center justify-between gap-3 text-slate-900 hover:bg-slate-100 transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: homeSite.accentColor }}
                    aria-hidden="true"
                  />
                  <span>{homeSite.name}</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400">{homeLabel}</span>
              </a>
              <div className="my-0.5 border-t border-slate-200" aria-hidden="true" />
            </>
          )}

          {siblingSites.map((site) => (
            <a
              key={site.id}
              role="menuitem"
              href={buildHref(site.href, site.supportedLangs)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playCutePop()}
              className="w-full px-2.5 py-2 text-xs font-bold flex items-center justify-between gap-3 text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: site.accentColor }}
                  aria-hidden="true"
                />
                <span>{site.name}</span>
              </span>
              <span className="text-[10px] font-medium text-slate-400">
                {site.href.replace('https://', '')}
              </span>
            </a>
          ))}

          <div className="my-0.5 border-t border-slate-200" aria-hidden="true" />

          {HAEBOL_OFFICIAL_CHANNELS.map((ch) => (
            <a
              key={ch.id}
              role="menuitem"
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playCutePop()}
              className="w-full px-2.5 py-2 text-xs font-medium flex items-center justify-between gap-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <span className="truncate">{ch.name}</span>
              <span className="text-[10px] font-normal text-slate-400 shrink-0">
                {ch.subLabel}
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
