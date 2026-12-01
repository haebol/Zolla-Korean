import React from 'react';
import { playCutePop } from '../utils/audio';

const ExternalLinkIcon: React.FC = () => (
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
);

export const HaebolPromoBanner: React.FC = () => {
  return (
    <div className="mt-5 sm:mt-6 w-[min(100%,880px,calc(72dvh*16/9))] mx-auto flex flex-wrap items-center justify-end gap-2 print:hidden">
      <a
        href="https://blog.naver.com/do_mandu/224463079045"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playCutePop()}
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 bg-white hover:bg-slate-50 text-slate-900 border border-slate-900 text-xs font-bold whitespace-nowrap shrink-0 transition-colors"
      >
        <span>한글 학습지 PDF</span>
        <span className="font-normal text-slate-500 text-[10px] sm:text-[11px]">(블로그)</span>
        <ExternalLinkIcon />
      </a>
    </div>
  );
};
