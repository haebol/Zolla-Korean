import React from 'react';
import { playCutePop } from '../utils/audio';

interface HaebolPromoBannerProps {
  ctaLabel: string;
  lang: string;
}

export const HaebolPromoBanner: React.FC<HaebolPromoBannerProps> = ({
  ctaLabel,
  lang,
}) => {
  const href = `https://ko.haebol.com?lang=${encodeURIComponent(lang)}`;

  return (
    <div className="mt-4 sm:mt-5 w-full flex justify-end print:hidden">
      <a
        href={href}
        onClick={() => playCutePop()}
        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-4.5 sm:py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0 transition-colors"
      >
        <span>{ctaLabel}</span>
        <span className="font-normal opacity-85 text-[10px] sm:text-[11px]">(ko.haebol.com)</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-3 h-3 shrink-0 opacity-90"
          aria-hidden="true"
        >
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        </svg>
      </a>
    </div>
  );
};
