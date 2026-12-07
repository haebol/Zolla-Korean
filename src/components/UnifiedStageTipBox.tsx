import React from 'react';
import type { UiLang } from '../context/I18nContext';

export interface UnifiedTipContent {
  badge: string;
  target?: string;
  desc: string;
  accentColorClass?: string;
}

export const toSafeTipLang = (lang: UiLang | string | undefined): UiLang =>
  lang === 'en' || lang === 'vi' || lang === 'bn' ? lang : 'ko';

function renderFormattedTipDesc(desc: string): React.ReactNode {
  if (!desc.includes('[')) return desc;
  const parts = desc.split(/(\[[^\]\n]+\],?)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('[') && (part.endsWith(']') || part.endsWith('],'))) {
      return (
        <span key={idx} className="inline-block whitespace-nowrap font-bold text-[#0F172A]">
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const UnifiedStageTipBox: React.FC<UnifiedTipContent> = ({
  badge,
  target,
  desc,
  accentColorClass = 'text-indigo-700',
}) => (
  <div className="flex flex-col gap-1 text-left">
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 leading-snug">
      <span className={`text-xs sm:text-[13.5px] font-black ${accentColorClass}`}>
        💡 {badge}
      </span>
      {target && (
        <span className="text-xs sm:text-[13.5px] font-black text-[#0F172A] tracking-tight break-keep">
          {target}
        </span>
      )}
    </div>
    <p className="pl-5 text-[11.5px] sm:text-[13px] font-semibold text-slate-700 leading-relaxed break-keep">
      {renderFormattedTipDesc(desc)}
    </p>
  </div>
);
