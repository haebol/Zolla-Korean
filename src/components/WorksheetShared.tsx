import React from 'react';
import { getSeriesCornerIcon } from './JollamanFlashcardIcons';
import {
  ComicImpactBurstSvg,
  DizzyStarOrbitSvg,
  JollamanCharacterSvg,
  JollamanFaceMode,
  SparkleBurstSvg,
} from './JollamanSprites';
import { RedShoesJollamanLogoSvg } from './RedShoesJollamanLogoSvg';
import { playCutePop } from '../utils/audio';

export const WorksheetTopControls: React.FC<{
  title: string;
  pageBadge: string;
  subtitle?: string;
  showRomanization: boolean;
  onToggleRomanization: () => void;
  showAnswers: boolean;
  onToggleAnswers: () => void;
  onClose: () => void;
  extraTabs?: React.ReactNode;
}> = ({
  title,
  pageBadge,
  subtitle = '글자·단어를 누르면 발음이 재생돼요!',
  showRomanization,
  onToggleRomanization,
  showAnswers,
  onToggleAnswers,
  onClose,
  extraTabs,
}) => (
  <div className="sticky top-0 z-40 bg-white border-b-2 border-slate-900 px-2.5 sm:px-6 py-2 print:hidden">
    <div className="max-w-[920px] mx-auto flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
      <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
        <button
          type="button"
          onClick={() => {
            playCutePop();
            onClose();
          }}
          className="px-2.5 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs font-bold border-2 border-slate-900 bg-white hover:bg-slate-50 text-slate-900 cursor-pointer shrink-0"
        >
          ← 돌아가기
        </button>
        <div className="flex items-center gap-1.5 min-w-0">
          <RedShoesJollamanLogoSvg className="w-5 h-6 sm:w-6 sm:h-7 shrink-0" />
          <div className="min-w-0">
            <h1 className="font-game text-sm sm:text-lg leading-none text-slate-900 font-normal truncate">
              {title} <span className="hidden sm:inline">({pageBadge})</span>
            </h1>
            <p className="hidden sm:block text-[10.5px] font-bold text-slate-500">{subtitle}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-1.5 w-full sm:w-auto flex-wrap">
        {extraTabs}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              playCutePop();
              onToggleRomanization();
            }}
            className={`px-2 py-1 sm:px-2.5 sm:py-1.5 text-[11px] sm:text-xs font-bold border-2 cursor-pointer transition-colors whitespace-nowrap ${
              showRomanization
                ? 'border-sky-600 bg-sky-50 text-sky-900'
                : 'border-slate-300 bg-white text-slate-500'
            }`}
          >
            {showRomanization ? '☑' : '☐'} 로마자
            <span className="hidden sm:inline"> (Roman)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playCutePop();
              onToggleAnswers();
            }}
            className={`px-2 py-1 sm:px-2.5 sm:py-1.5 text-[11px] sm:text-xs font-bold border-2 cursor-pointer transition-colors whitespace-nowrap ${
              showAnswers
                ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                : 'border-slate-300 bg-white text-slate-500'
            }`}
          >
            {showAnswers ? '☑' : '☐'} 정답지
            <span className="hidden sm:inline"> (Key)</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            playCutePop();
            window.print();
          }}
          className="px-3 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs font-black bg-[#DC2626] hover:bg-[#B91C1C] text-white border-2 border-slate-900 cursor-pointer transition-colors whitespace-nowrap shrink-0"
        >
          🖨️ 인쇄·PDF
        </button>
      </div>
    </div>
  </div>
);

export const WorksheetFooter: React.FC<{ pageNum: number; totalPages: number }> = ({
  pageNum,
  totalPages,
}) => (
  <footer className="mt-auto pt-2 border-t-2 border-slate-200 flex items-center justify-between text-[10px] font-bold text-slate-500">
    <span>© J-man한글 (haebol.com) | 한글 나라 고생 배틀</span>
    <span className="font-mono-num px-2 py-0.5 bg-slate-100 text-slate-700 rounded">
      PAGE {pageNum} / {totalPages}
    </span>
  </footer>
);

export const WorksheetCoverHeader: React.FC<{
  title: string;
  subtitle: string;
  gradientClass?: string;
  hpLabel?: string;
  hpIcons?: string;
  mascot?: React.ReactNode;
}> = ({
  title,
  subtitle,
  gradientClass = 'from-rose-50 via-amber-50 to-sky-50',
  hpLabel = 'J-man HP:',
  hpIcons = '♥ ♥ ♥ ♥ ♥',
  mascot,
}) => (
  <div
    className={`rounded-2xl border-2 border-slate-900 bg-gradient-to-r ${gradientClass} p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2`}
  >
    <div className="flex items-center gap-2.5 min-w-0">
      <div className="w-11 h-12 bg-white border-2 border-slate-900 rounded-xl flex items-center justify-center shrink-0">
        {mascot ?? <RedShoesJollamanLogoSvg className="w-9 h-10" />}
      </div>
      <div className="min-w-0">
        <h2 className="font-game text-lg sm:text-2xl text-slate-900 leading-tight font-normal break-keep">
          {title}
        </h2>
        <p className="text-[10.5px] font-bold text-slate-600 break-keep">{subtitle}</p>
      </div>
    </div>

    <div className="flex flex-col gap-0.5 text-[10px] font-bold bg-white border-2 border-slate-900 rounded-xl px-2.5 py-1.5 w-full sm:w-auto sm:min-w-[180px]">
      <div className="flex items-center justify-between gap-2">
        <span className="text-slate-500">Name:</span>
        <span className="flex-1 border-b border-slate-400 h-3" />
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-slate-500">Date:</span>
        <span className="flex-1 border-b border-slate-400 h-3" />
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-slate-500">{hpLabel}</span>
        <span className="text-rose-500 tracking-wider">{hpIcons}</span>
      </div>
    </div>
  </div>
);

export const WorksheetMasthead: React.FC<{
  badge: string;
  badgeColorClass?: string;
  title: string;
  scoreTotal: number;
  gradientClass?: string;
}> = ({
  badge,
  badgeColorClass = 'bg-emerald-600',
  title,
  scoreTotal,
  gradientClass = 'from-emerald-50 via-cyan-50 to-violet-50',
}) => (
  <div
    className={`rounded-xl border-2 border-slate-900 bg-gradient-to-r ${gradientClass} px-3 sm:px-4 py-2 flex items-center justify-between gap-2`}
  >
    <div className="min-w-0">
      <span
        className={`px-2 py-0.5 rounded-full ${badgeColorClass} text-white text-[10px] font-black mr-2 whitespace-nowrap`}
      >
        {badge}
      </span>
      <span className="font-game text-base sm:text-xl text-slate-900 break-keep">{title}</span>
    </div>
    <span className="text-[11px] sm:text-xs font-extrabold text-slate-600 whitespace-nowrap shrink-0">
      Score: ____ / {scoreTotal}
    </span>
  </div>
);

export const WorksheetMasterHeader: React.FC<{
  badge: string;
  title: string;
  audienceTag?: string;
  gradientClass?: string;
}> = ({
  badge,
  title,
  audienceTag = 'Kids to Adults · One-Glance Reference',
  gradientClass = 'from-amber-50 via-rose-50 to-indigo-50',
}) => (
  <div
    className={`rounded-2xl border-2 border-slate-900 bg-gradient-to-r ${gradientClass} px-3 py-2 print:py-1.5 flex flex-wrap items-center justify-between gap-2`}
  >
    <div className="flex items-center gap-2">
      <div className="w-9 h-10 bg-white border-2 border-slate-900 rounded-xl flex items-center justify-center shrink-0">
        <RedShoesJollamanLogoSvg className="w-7 h-9" />
      </div>
      <div>
        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[9px] font-black mb-0.5">
          <span>ULTIMATE 1-PAGE MASTER SHEET</span>
          <span>·</span>
          <span>{badge}</span>
        </div>
        <h2 className="font-game text-base sm:text-xl text-slate-900 leading-tight font-normal">
          {title}
        </h2>
      </div>
    </div>
    <div className="text-[9.5px] font-bold text-slate-700 bg-white border-2 border-slate-900 rounded-xl px-2.5 py-1 text-right">
      <div>🔊 Tap any card to listen!</div>
      <div className="text-[#DC2626] font-black">{audienceTag}</div>
    </div>
  </div>
);

export const WorksheetCertificate: React.FC<{
  badge: string;
  title: string;
  subtitle: string;
  gradientClass?: string;
  accentTextClass?: string;
  activeChar?: string;
}> = ({
  badge,
  title,
  subtitle,
  gradientClass = 'from-yellow-50 via-rose-50 to-emerald-50',
  accentTextClass = 'text-amber-700',
  activeChar = 'ㅎ',
}) => (
  <div
    className={`rounded-2xl border-2 border-slate-900 bg-gradient-to-r ${gradientClass} p-2.5 flex items-center justify-between gap-2`}
  >
    <div className="flex items-center gap-2">
      <svg viewBox="-34 -64 68 122" className="w-9 h-12 shrink-0" aria-hidden="true">
        <JollamanCharacterSvg
          faceMode="happy"
          isWalking={false}
          legSwing={0}
          armSwing={0}
          walkTime={0.2}
          activeChar={activeChar}
        />
      </svg>
      <div>
        <div className={`text-[10px] font-black ${accentTextClass}`}>{badge}</div>
        <div className="font-game text-base text-slate-900 leading-tight">{title}</div>
        <div className="text-[10px] font-bold text-slate-600">{subtitle}</div>
      </div>
    </div>
    <div className="px-2.5 py-1 rounded-xl border-2 border-slate-900 bg-white text-[9.5px] font-black text-slate-900 shrink-0 text-center">
      <div>🏅 CERTIFIED</div>
      <div className="text-[8px] text-slate-500">J-man한글</div>
    </div>
  </div>
);

export const WorksheetAnswerKey: React.FC<{
  mission1: string;
  mission2: string;
  mission3: string;
}> = ({ mission1, mission2, mission3 }) => (
  <div className="rounded-xl border-2 border-emerald-700 bg-emerald-50/70 p-2.5 text-[9.5px] font-bold text-slate-800 space-y-1">
    <div className="font-black text-emerald-900 text-[10.5px]">
      ✅ 정답지 (Answer Key — Uncheck &ldquo;정답지&rdquo; at the top before printing a test!)
    </div>
    <div>
      <strong>Mission 1:</strong> {mission1}
    </div>
    <div>
      <strong>Mission 2:</strong> {mission2}
    </div>
    <div>
      <strong>Mission 3:</strong> {mission3}
    </div>
  </div>
);

export interface ComicConceptSceneProps {
  seriesNum: number;
  itemKey: string;
  color: string;
  pastelBg: string;
  sfx: string;
  faceMode?: JollamanFaceMode;
  jollaRotate?: number;
  showStars?: boolean;
  showImpact?: boolean;
  showSparkle?: boolean;
  ruleArrow?: { from: string; to: string };
  size?: 'normal' | 'compact' | 'mini';
}

export const ComicConceptScene: React.FC<ComicConceptSceneProps> = ({
  seriesNum,
  itemKey,
  color,
  pastelBg,
  sfx,
  faceMode = 'dizzy',
  jollaRotate = 0,
  showStars = true,
  showImpact = true,
  showSparkle = false,
  ruleArrow,
  size = 'normal',
}) => {
  const icon = getSeriesCornerIcon(seriesNum, itemKey, 0.25);
  const heightClass =
    size === 'mini'
      ? 'h-[50px] print:h-[40px]'
      : size === 'compact'
      ? 'h-20 print:h-[58px]'
      : 'h-[80px] print:h-[56px]';

  return (
    <svg
      viewBox="0 0 220 112"
      className={`w-full ${heightClass} rounded-lg border-2 select-none overflow-hidden`}
      style={{ borderColor: color, backgroundColor: pastelBg }}
      aria-hidden="true"
    >
      <circle cx="190" cy="20" r="14" fill="#FEF08A" opacity="0.85" />
      <path d="M22 24 Q34 14 46 22 Q54 16 62 24 Z" fill="#FFFFFF" opacity="0.9" />
      <rect x="0" y="84" width="220" height="28" fill="#BBF7D0" />
      <line x1="0" y1="84" x2="220" y2="84" stroke="#4ADE80" strokeWidth="2" />

      {/* J-man character on left */}
      <g transform={`translate(56, 62) rotate(${jollaRotate}) scale(0.76)`}>
        <JollamanCharacterSvg
          faceMode={faceMode}
          isWalking={false}
          legSwing={0}
          armSwing={0}
          walkTime={0.25}
          activeChar={itemKey.slice(0, 1)}
        />
      </g>

      {showStars && faceMode === 'dizzy' && (
        <g transform="translate(56, 22) scale(0.65)">
          <DizzyStarOrbitSvg walkTime={0.4} />
        </g>
      )}

      {showImpact && (
        <g transform="translate(104, 52) scale(0.42)">
          <ComicImpactBurstSvg />
        </g>
      )}

      {showSparkle && (
        <g transform="translate(106, 40) scale(0.55)">
          <SparkleBurstSvg progress={0.6} />
        </g>
      )}

      {/* Right side prop icon OR transformation badge */}
      {icon ? (
        <g transform="translate(154, 58) scale(0.56)">{icon.svg}</g>
      ) : ruleArrow ? (
        <g transform="translate(150, 56)">
          <rect
            x="-54"
            y="-22"
            width="108"
            height="44"
            rx="10"
            fill="#FFFFFF"
            stroke={color}
            strokeWidth="2.4"
          />
          <text x="0" y="-4" textAnchor="middle" fontSize="13" fontWeight="900" fill="#475569">
            {ruleArrow.from}
          </text>
          <text x="0" y="15" textAnchor="middle" fontSize="14" fontWeight="900" fill={color}>
            ➔ {ruleArrow.to}
          </text>
        </g>
      ) : (
        <g transform="translate(152, 56)">
          <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke={color} strokeWidth="2.5" />
          <text x="0" y="7" textAnchor="middle" fontSize="19" fontWeight="900" fill={color}>
            {itemKey.slice(0, 3)}
          </text>
        </g>
      )}

      {/* SFX Top-Left Badge */}
      <g transform="translate(6, 6)">
        <rect
          x="0"
          y="0"
          width="88"
          height="17"
          rx="4"
          fill="#FFFFFF"
          stroke={color}
          strokeWidth="1.6"
        />
        <text x="44" y="12" textAnchor="middle" fontSize="9" fontWeight="900" fill={color}>
          {sfx}
        </text>
      </g>
    </svg>
  );
};
