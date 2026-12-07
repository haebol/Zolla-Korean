import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BGM_TRACK_LABELS,
  cancelKoreanSpeech,
  isKoreanSpeechActive,
  isKoreanSpeechEnabled,
  playCartoonImpact,
  playCartoonSplat,
  playCutePop,
  playIrregularSfx,
  playIrregularStepSfx,
  playSuccessChime,
  speakKorean,
  speakKoreanQueue,
  startBgm,
} from '../utils/audio';
import { getBgmTrackForSeries } from '../constants/seriesCatalog';
import { useJollamanStageEngine } from '../hooks/useJollamanStageEngine';
import { getLeftBubbleWidth, JollamanStageShell, StageTabGroup } from './JollamanStageShell';
import { tRevealSubtitle, tWordMeaning } from '../utils/i18nSlot';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { useShortsStudio } from '../context/ShortsStudioContext';
import { useI18n } from '../context/I18nContext';
import { UnifiedStageTipBox } from './UnifiedStageTipBox';
import { getExpressionTip } from '../utils/seriesGrammarTips';
import {
  DEFAULT_EXPRESSION_PREDICATE,
  EXPRESSION_ITEMS,
  EXPRESSION_PREDICATES,
  ExpressionGroup,
  ExpressionItem,
  ExpressionKey,
  ExpressionPredicateId,
  ExpressionPredicateSpec,
  ExprSlotId,
  getPredicateById,
} from '../constants/expressionPredicates';
import {
  GiantHangulSvg,
  JollamanCharacterSvg,
  JollamanFaceMode,
  SparkleBurstSvg,
} from './JollamanSprites';
import { BuddyJollamanSvg } from './JollamanSprites3';
import { BlinkHighlightRingSvg, StepProgressHudSvg } from './JollamanSprites10';
import {
  getBuddyCalloutText,
  getPoliteHostConfig,
  getPredicateCornerIcon,
  getPredicateShortEn,
  getWishWhisperText,
  JollamanProudSaluteSvg,
  PoliteHostJollamanSvg,
  PredicateSituationPropSvg,
  ShyWishJollamanSvg,
} from './ExpressionPredicateScenes';

export { EXPRESSION_ITEMS };
export type { ExpressionGroup, ExpressionItem, ExpressionKey };

const DOJANG_ACCENT_MAP: Record<
  ExpressionGroup,
  { winTint: string; matTop: string; matMain: string; matBand: string }
> = {
  tense: { winTint: '#E0F2FE', matTop: '#1D4ED8', matMain: '#2563EB', matBand: '#60A5FA' },
  mood: { winTint: '#FCE7F3', matTop: '#1E40AF', matMain: '#2563EB', matBand: '#60A5FA' },
  link: { winTint: '#D1FAE5', matTop: '#1D4ED8', matMain: '#1E40AF', matBand: '#3B82F6' },
};

const ExpressionStaticDojang = React.memo<{ group: ExpressionGroup }>(({ group }) => {
  const p = DOJANG_ACCENT_MAP[group];
  return (
    <>
      <defs>
        <linearGradient id={`p18DojangWall-${group}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="65%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <linearGradient id={`p18DojangMat-${group}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={p.matMain} />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>

      {/* Clean bright white Korean Taekwondo Dojang interior walls */}
      <rect x="-80" y="-80" width="1160" height="445" fill={`url(#p18DojangWall-${group})`} />

      {/* Top Dojang ceiling cornice & bright recessed gym lights */}
      <rect x="-80" y="-80" width="1160" height="44" fill="#E2E8F0" />
      <line x1="-80" y1="-36" x2="1080" y2="-36" stroke="#CBD5E1" strokeWidth="3" />
      {[300, 570, 840].map((lx) => (
        <g key={lx} transform={`translate(${lx}, -46)`}>
          <rect x="-48" y="-5" width="96" height="10" rx="5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="-42" y="-2" width="84" height="4" rx="2" fill="#FEF9C3" opacity="0.95" />
        </g>
      ))}

      {/* Subtle architectural white building wall columns & daylight frosted windows */}
      {[235, 375, 765, 925].map((wx) => (
        <g key={wx}>
          <line x1={wx} y1="-36" x2={wx} y2="352" stroke="#E2E8F0" strokeWidth="2.5" />
        </g>
      ))}
      {[
        { x: 265, w: 86 },
        { x: 805, w: 96 },
      ].map((win, idx) => (
        <g key={idx} transform={`translate(${win.x}, 28)`}>
          <rect x="0" y="0" width={win.w} height="225" rx="6" fill={p.winTint} stroke="#CBD5E1" strokeWidth="3" />
          <line x1={win.w / 2} y1="0" x2={win.w / 2} y2="225" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="0" y1="76" x2={win.w} y2="76" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="0" y1="152" x2={win.w} y2="152" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="6" y="168" width={win.w - 12} height="52" fill="#FFFFFF" opacity="0.45" />
        </g>
      ))}

      {/* Clean white wainscotting & wood wall baseboard along Dojang wall */}
      <rect x="-80" y="290" width="1160" height="62" fill="#F1F5F9" />
      <line x1="-80" y1="290" x2="1080" y2="290" stroke="#CBD5E1" strokeWidth="2.5" />
      <rect x="-80" y="344" width="1160" height="10" fill="#CBD5E1" />

      {/* Korean Taegeukgi (태극기) framed proudly at the center of the Dojang wall */}
      <g transform="translate(570, 146)">
        <rect x="-87" y="-56" width="178" height="118" rx="4" fill="#0F172A" opacity="0.1" />
        <rect x="-89" y="-59" width="178" height="118" rx="4" fill="#92400E" stroke="#451A03" strokeWidth="2" />
        <rect x="-83" y="-53" width="166" height="106" rx="1.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />

        <g transform="rotate(33)">
          <circle cx="0" cy="0" r="24" fill="#CD2E3A" />
          <path
            d="M -24 0 A 12 12 0 0 0 0 0 A 12 12 0 0 1 24 0 A 24 24 0 0 1 -24 0 Z"
            fill="#0047A0"
          />
        </g>

        <g transform="translate(-44, -27) rotate(-56)" fill="#0F172A">
          <rect x="-11" y="-7.5" width="22" height="3.2" />
          <rect x="-11" y="-1.6" width="22" height="3.2" />
          <rect x="-11" y="4.3" width="22" height="3.2" />
        </g>
        <g transform="translate(44, -27) rotate(56)" fill="#0F172A">
          <rect x="-11" y="-7.5" width="9.5" height="3.2" />
          <rect x="1.5" y="-7.5" width="9.5" height="3.2" />
          <rect x="-11" y="-1.6" width="22" height="3.2" />
          <rect x="-11" y="4.3" width="9.5" height="3.2" />
          <rect x="1.5" y="4.3" width="9.5" height="3.2" />
        </g>
        <g transform="translate(-44, 27) rotate(56)" fill="#0F172A">
          <rect x="-11" y="-7.5" width="22" height="3.2" />
          <rect x="-11" y="-1.6" width="9.5" height="3.2" />
          <rect x="1.5" y="-1.6" width="9.5" height="3.2" />
          <rect x="-11" y="4.3" width="22" height="3.2" />
        </g>
        <g transform="translate(44, 27) rotate(-56)" fill="#0F172A">
          <rect x="-11" y="-7.5" width="9.5" height="3.2" />
          <rect x="1.5" y="-7.5" width="9.5" height="3.2" />
          <rect x="-11" y="-1.6" width="9.5" height="3.2" />
          <rect x="1.5" y="-1.6" width="9.5" height="3.2" />
          <rect x="-11" y="4.3" width="9.5" height="3.2" />
          <rect x="1.5" y="4.3" width="9.5" height="3.2" />
        </g>
      </g>

      {/* Small Dojang Taekwondo Spirit Plaques flanking Taegeukgi */}
      {[
        { x: 422, txt: '예의' },
        { x: 718, txt: '태권' },
      ].map((plaque) => (
        <g key={plaque.x} transform={`translate(${plaque.x}, 122)`}>
          <rect x="-22" y="-34" width="44" height="68" rx="3" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.5" />
          <text x="0" y="-6" textAnchor="middle" fontSize="13" fontWeight="900" fill="#78350F">
            {plaque.txt[0]}
          </text>
          <text x="0" y="16" textAnchor="middle" fontSize="13" fontWeight="900" fill="#78350F">
            {plaque.txt[1]}
          </text>
        </g>
      ))}

      {/* Blue Taekwondo Foam Training Mat (푸른 매트) across the floor */}
      <rect x="-80" y="352" width="1160" height="200" fill={`url(#p18DojangMat-${group})`} />
      <rect x="-80" y="366" width="1160" height="52" fill={p.matBand} opacity="0.32" />
      <line x1="-80" y1="352" x2="1080" y2="352" stroke="#1E3A8A" strokeWidth="3" />
      <line x1="-80" y1="366" x2="1080" y2="366" stroke="#93C5FD" strokeWidth="2" opacity="0.7" />
      <line x1="-80" y1="418" x2="1080" y2="418" stroke="#93C5FD" strokeWidth="2" opacity="0.5" />
    </>
  );
});

const DOJANG_MAT_INDICES = Array.from({ length: 12 }, (_, idx) => idx);

export const ExpressionBackdrop: React.FC<{
  group: ExpressionGroup;
  walkTime: number;
  scrollOffset: number;
}> = React.memo(({ group, scrollOffset }) => {
  return (
    <g>
      <ExpressionStaticDojang group={group} />

      {/* Scrolling interlocking Taekwondo puzzle-mat tile seams */}
      <g transform={`translate(${-(scrollOffset * 0.55) % 120}, 0)`} stroke="#1E3A8A" strokeWidth="1.6" opacity="0.32">
        {DOJANG_MAT_INDICES.map((idx) => {
          const sx = idx * 120;
          return (
            <g key={idx}>
              <line x1={sx} y1="352" x2={sx - 24} y2="418" />
              <line x1={sx - 24} y1="418" x2={sx - 54} y2="545" />
            </g>
          );
        })}
      </g>
    </g>
  );
});

export const IntroClickableButtonSvg: React.FC<{
  baseForm: string;
  englishBase?: string;
  themeColor: string;
  walkTime: number;
  onTrigger: () => void;
  itemCount?: number;
  durationSecLabel?: string;
  shortsAspect?: boolean;
}> = ({
  baseForm,
  englishBase,
  themeColor,
  walkTime,
  onTrigger,
  itemCount = 10,
  durationSecLabel = '3초',
  shortsAspect = false,
}) => {
  const pulse = 1 + Math.sin(walkTime * 6.5) * 0.052;
  const tilt = Math.sin(walkTime * 4.2) * 1.6;
  const fingerBob = Math.sin(walkTime * 9.5) * 8;
  const ringPulse = (walkTime * 1.4) % 1;
  const titleText = `${baseForm} · ${englishBase || ''}`;
  const btnW = Math.max(296, Math.min(360, titleText.length * 14 + 80));
  const btnHalfW = btnW / 2;
  const titleFontSize = titleText.length >= 16 ? 20 : titleText.length >= 13 ? 22 : 24;
  const secShort = durationSecLabel.replace('초', 's');
  const btnX = shortsAspect ? 332 : 565;
  const btnY = shortsAspect ? 188 : 198;
  const btnScale = shortsAspect ? pulse * 0.68 : pulse;

  return (
    <g
      transform={`translate(${btnX}, ${btnY}) rotate(${tilt}) scale(${btnScale})`}
      onClick={(e) => {
        e.stopPropagation();
        onTrigger();
      }}
      className="cursor-pointer"
      role="button"
      aria-label={`${baseForm} ${itemCount}종 한방 정복 시작하기`}
    >
      <defs>
        <linearGradient id="exprCtaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FF577F" />
          <stop offset="55%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
      </defs>

      {/* Expanding sonar click-bait halo */}
      <rect
        x={-btnHalfW - 6 - ringPulse * 28}
        y={-46 - ringPulse * 14}
        width={btnW + 12 + ringPulse * 56}
        height={92 + ringPulse * 28}
        rx={48 + ringPulse * 14}
        fill="none"
        stroke="#FACC15"
        strokeWidth="4"
        opacity={(1 - ringPulse) * 0.72}
      />
      <rect
        x={-btnHalfW - 8}
        y="-48"
        width={btnW + 16}
        height="96"
        rx="48"
        fill="#FDE047"
        opacity={0.3 + Math.sin(walkTime * 7) * 0.14}
      />

      {/* Radiating comic rays */}
      {[0, 30, 60, 120, 150, 180, 210, 240, 300, 330].map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const r1 = btnHalfW + 10;
        const r2 = btnHalfW + 28 + Math.sin(walkTime * 8 + idx) * 6;
        return (
          <line
            key={deg}
            x1={Math.cos(rad) * r1 * 0.98}
            y1={Math.sin(rad) * 52}
            x2={Math.cos(rad) * r2 * 0.98}
            y2={Math.sin(rad) * 64}
            stroke={idx % 2 === 0 ? '#F59E0B' : themeColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.82"
          />
        );
      })}

      {/* 3D Arcade button extruded base */}
      <rect x={-btnHalfW} y="-34" width={btnW} height="86" rx="43" fill="#881337" stroke="#0F172A" strokeWidth="4" />

      {/* Main glossy candy button face */}
      <rect
        x={-btnHalfW}
        y="-44"
        width={btnW}
        height="86"
        rx="43"
        fill="url(#exprCtaGrad)"
        stroke="#0F172A"
        strokeWidth="4"
      />
      {/* Top glossy highlight */}
      <rect x={-btnHalfW + 26} y="-36" width={btnW - 52} height="22" rx="11" fill="#FFFFFF" opacity="0.28" />

      {/* Top mini teaser badge */}
      <g transform="translate(0, -48)">
        <rect
          x="-104"
          y="-13"
          width="208"
          height="24"
          rx="12"
          fill="#FEF08A"
          stroke="#0F172A"
          strokeWidth="2.8"
        />
        <text x="0" y="3" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#B91C1C">
          🔥 Tap! {durationSecLabel} {itemCount}종 한방 정복!
        </text>
      </g>

      {/* Main bold bilingual label */}
      <g>
        <text
          x="-10"
          y="-1"
          textAnchor="middle"
          fontSize={titleFontSize}
          fontWeight="900"
          fill="#FFFFFF"
          stroke="#881337"
          strokeWidth="4"
          style={{ paintOrder: 'stroke fill' }}
        >
          {titleText}
        </text>
        <text x="-10" y="22" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#FEF08A">
          {itemCount}종 한방! · {itemCount} Forms in {secShort}
        </text>
      </g>

      {/* Twinkling 4-point sparkles */}
      {[
        { x: -btnHalfW + 14, y: -26, s: 1 },
        { x: btnHalfW - 18, y: -32, s: 0.85 },
        { x: -btnHalfW + 20, y: 24, s: 0.75 },
      ].map((sp, i) => {
        const sc = sp.s * (0.7 + Math.abs(Math.sin(walkTime * 6 + i * 2)) * 0.45);
        return (
          <polygon
            key={i}
            transform={`translate(${sp.x}, ${sp.y}) scale(${sc})`}
            points="0,-9 2.4,-2.4 9,0 2.4,2.4 0,9 -2.4,2.4 -9,0 -2.4,-2.4"
            fill="#FEF08A"
            stroke="#0F172A"
            strokeWidth="1.2"
          />
        );
      })}

      {/* Giant animated pointing finger urging user to tap! */}
      <g transform={`translate(${btnHalfW - 20 - fingerBob * 0.5}, ${22 - fingerBob * 0.65}) rotate(-18)`}>
        <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
        <text x="0" y="8" textAnchor="middle" fontSize="24">
          👆
        </text>
      </g>
    </g>
  );
};

export const TaekwondoBoardBreakSvg: React.FC<{
  progress: number;
  scale?: number;
  direction?: 'left' | 'right';
  showTag?: boolean;
}> = ({ progress, scale = 1, direction = 'left', showTag = false }) => {
  const p = Math.max(0, Math.min(1, progress));
  const ease = 1 - Math.pow(1 - p, 2.2);
  const fade = p < 0.7 ? 1 : Math.max(0, 1 - (p - 0.7) / 0.3);
  const spreadX = direction === 'right' ? 16 * ease : 6 * ease;
  const splitY = 14 + ease * 36;
  const topRot = -(18 + ease * 42);
  const botRot = 18 + ease * 44;

  return (
    <g transform={`scale(${scale})`} opacity={fade} className="pointer-events-none">
      {/* Crisp white/yellow impact ring & kinetic rays at break center */}
      {p < 0.55 && (
        <g opacity={1 - p / 0.55}>
          <circle
            cx="0"
            cy="0"
            r={12 + p * 38}
            fill="none"
            stroke="#FEF08A"
            strokeWidth="3.5"
          />
          <polygon
            points="0,-24 5,-7 22,-10 9,2 18,18 2,9 -10,20 -8,4 -22,-3 -6,-8"
            fill="#FEF08A"
            stroke="#DC2626"
            strokeWidth="2"
          />
        </g>
      )}

      {/* Top snapped pine board half */}
      <g transform={`translate(${spreadX}, ${-splitY}) rotate(${topRot})`}>
        <path
          d="M-9,-30 L9,-30 L9,-2 L4,4 L-2,-2 L-9,3 Z"
          fill="#FDE68A"
          stroke="#92400E"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line x1="-4" y1="-25" x2="-4" y2="-5" stroke="#D97706" strokeWidth="1.4" opacity="0.7" />
        <line x1="3" y1="-27" x2="3" y2="-4" stroke="#D97706" strokeWidth="1.4" opacity="0.7" />
        <rect x="-9" y="-12" width="18" height="4.5" fill="#DC2626" opacity="0.88" />
      </g>

      {/* Bottom snapped pine board half */}
      <g transform={`translate(${spreadX * 0.85}, ${splitY}) rotate(${botRot})`}>
        <path
          d="M-9,-3 L-2,2 L4,-4 L9,2 L9,30 L-9,30 Z"
          fill="#FCD34D"
          stroke="#92400E"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line x1="-4" y1="5" x2="-4" y2="25" stroke="#D97706" strokeWidth="1.4" opacity="0.7" />
        <line x1="3" y1="4" x2="3" y2="27" stroke="#D97706" strokeWidth="1.4" opacity="0.7" />
        <rect x="-9" y="7" width="18" height="4.5" fill="#DC2626" opacity="0.88" />
      </g>

      {/* Flying pine wood splinters */}
      {[
        { vx: 22, vy: -32, rot: 140 },
        { vx: 34, vy: -8, rot: 220 },
        { vx: 26, vy: 28, rot: -160 },
        { vx: 10, vy: -44, rot: 95 },
        { vx: 12, vy: 42, rot: -115 },
      ].map((chip, idx) => (
        <polygon
          key={idx}
          transform={`translate(${chip.vx * ease}, ${chip.vy * ease}) rotate(${chip.rot * ease})`}
          points="-5,-2 6,0 -2,3"
          fill={idx % 2 === 0 ? '#FEF3C7' : '#D97706'}
          stroke="#78350F"
          strokeWidth="1.2"
        />
      ))}

      {/* Brief Taekwondo board-break impact callout */}
      {showTag && p < 0.65 && (
        <g transform={`translate(24, ${-42 - ease * 14})`} opacity={1 - p / 0.65}>
          <rect x="-24" y="-12" width="48" height="22" rx="7" fill="#FEF08A" stroke="#0F172A" strokeWidth="2.2" />
          <text x="0" y="3.5" textAnchor="middle" fontSize="12" fontWeight="900" fill="#DC2626">
            격파!
          </text>
        </g>
      )}
    </g>
  );
};

export const JollamanFlyingKickSvg: React.FC<{
  walkTime: number;
  kickPump: number;
  showHitSpark?: boolean;
  accentColor?: string;
  taekwondoDemo?: boolean;
}> = ({ walkTime, kickPump, showHitSpark = false, accentColor = '#EF4444', taekwondoDemo = false }) => {
  const kickExt = (taekwondoDemo ? -52 : -46) - Math.sin(kickPump * Math.PI) * 8;
  const flutter = Math.sin(walkTime * 36) * 5;

  return (
    <g>
      {/* Trailing comic wind speed streaks */}
      <g stroke="#FFFFFF" strokeWidth={taekwondoDemo ? '3.4' : '2.8'} strokeLinecap="round" opacity="0.82">
        <line x1="28" y1="-26" x2={taekwondoDemo ? 74 : 62} y2="-26" />
        <line x1="34" y1="-10" x2={taekwondoDemo ? 86 : 72} y2="-10" />
        <line x1="26" y1="8" x2={taekwondoDemo ? 70 : 58} y2="8" />
      </g>

      {/* Flying body tilted horizontally in side-kick form (kicking LEFT toward speech bubbles!) */}
      <g transform={taekwondoDemo ? 'rotate(22)' : 'rotate(26)'}>
        {/* Chambered back leg (bent sharply + white dobok pants when taekwondoDemo) */}
        <path
          d="M8 10 L26 2 L20 20"
          fill="none"
          stroke="#0F172A"
          strokeWidth={taekwondoDemo ? '10.8' : '5.2'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {taekwondoDemo && (
          <path
            d="M8 10 L26 2 L21 17"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        <ellipse cx="22" cy="23" rx="8" ry="4.5" transform="rotate(25, 22, 23)" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

        {/* Extended flying side-kick leg straight toward the bubble! */}
        <line x1="2" y1="10" x2={kickExt} y2="-2" stroke="#0F172A" strokeWidth={taekwondoDemo ? '11.2' : '5.4'} strokeLinecap="round" />
        {taekwondoDemo && (
          <line x1="2" y1="10" x2={kickExt + 6} y2="-1" stroke="#FFFFFF" strokeWidth="7.4" strokeLinecap="round" />
        )}
        <ellipse
          cx={kickExt - 4}
          cy="-3"
          rx="9.5"
          ry="5.2"
          transform={`rotate(-18, ${kickExt - 4}, -3)`}
          fill="#EF4444"
          stroke="#0F172A"
          strokeWidth="2.4"
        />

        {/* Neck + Torso (+ Clean White Taekwondo Dobok Top & Single Black Belt Stripe, No V-neck) */}
        {taekwondoDemo ? (
          <g>
            <line x1="3" y1="-20" x2="3" y2="-12" stroke="#0F172A" strokeWidth="5.8" strokeLinecap="round" />
            <path d="M-7 -13 L13 -13 L13 14 Q3 16 -7 14 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" strokeLinejoin="round" />
            <rect x="-7.5" y="7" width="21" height="4.4" rx="1.2" fill="#0F172A" />
          </g>
        ) : (
          <line x1="4" y1="-16" x2="4" y2="12" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
        )}

        {/* Guard arms attached cleanly to outer shoulders */}
        <path
          d={taekwondoDemo ? 'M-7 -9 L-21 -2 L-16 -14' : 'M2 -12 L-16 -4 L-12 -16'}
          fill="none"
          stroke="#0F172A"
          strokeWidth={taekwondoDemo ? '8.5' : '4.6'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {taekwondoDemo && (
          <path d="M-7 -9 L-21 -2 L-17 -11" fill="none" stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
        )}
        <circle cx={taekwondoDemo ? -16 : -12} cy={taekwondoDemo ? -15 : -17} r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <path
          d={taekwondoDemo ? 'M13 -9 L27 -17' : 'M6 -10 L24 -18'}
          fill="none"
          stroke="#0F172A"
          strokeWidth={taekwondoDemo ? '8.5' : '4.6'}
          strokeLinecap="round"
        />
        {taekwondoDemo && (
          <path d="M13 -9 L24 -15" fill="none" stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" />
        )}
        <circle cx={taekwondoDemo ? 28 : 25} cy={taekwondoDemo ? -18 : -19} r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

        {/* Head upright-looking left + fluttering red martial arts headband! */}
        <g transform="translate(2, -32) rotate(-22)">
          {/* Headband tails */}
          <path
            d={`M12 -4 Q26 ${-10 + flutter} 38 ${-4 - flutter * 0.6}`}
            fill="none"
            stroke="#EF4444"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d={`M12 0 Q24 ${4 - flutter * 0.7} 34 ${8 + flutter * 0.5}`}
            fill="none"
            stroke="#DC2626"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
          {/* Red headband */}
          <rect x="-15.5" y="-10" width="31" height="5.5" rx="2.5" fill="#EF4444" stroke="#0F172A" strokeWidth="1.5" />
          {/* Fierce confident eyes & wide shout grin */}
          <path d="M-11 -3 L-4 -1 M1 -1 L8 -3" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="-6.5" cy="1.5" r="2.2" fill="#0F172A" />
          <circle cx="3.5" cy="1.5" r="2.2" fill="#0F172A" />
          <path d="M-8 7 Q-2 13 5 7 Z" fill="#EF4444" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      </g>

      {/* Crisp impact star right at the kicking sneaker tip */}
      {showHitSpark && (
        <g transform={`translate(${kickExt - 8}, 14)`}>
          <polygon
            points="0,-14 3.5,-4 14,-6 6,2 12,11 2,6 -5,14 -5,3 -14,-1 -4,-4"
            fill="#FEF08A"
            stroke={accentColor}
            strokeWidth="2.2"
          />
        </g>
      )}
    </g>
  );
};

export const JollamanGentlemanBowSvg: React.FC<{
  bowAmount: number; // 0 (upright) -> 1 (deep graceful bow)
  accentColor: string;
  taekwondoDobok?: boolean;
}> = ({ bowAmount, accentColor, taekwondoDobok = false }) => {
  const bowDeg = bowAmount * 30;
  return (
    <g>
      {/* Ground shadow */}
      <ellipse cx="0" cy="50" rx="22" ry="5.5" fill="#1E293B" opacity="0.25" />

      {/* Neat standing legs with red sneakers (+ White Dobok Pants when enabled) */}
      <line x1="-5" y1="14" x2="-7" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      {taekwondoDobok && (
        <g>
          <line x1="-5" y1="14" x2="-6.5" y2="41" stroke="#0F172A" strokeWidth="11.2" strokeLinecap="round" />
          <line x1="-5" y1="14" x2="-6.5" y2="41" stroke="#FFFFFF" strokeWidth="7.4" strokeLinecap="round" />
        </g>
      )}
      <ellipse cx="-4" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="7" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      {taekwondoDobok && (
        <g>
          <line x1="5" y1="14" x2="6.5" y2="41" stroke="#0F172A" strokeWidth="11.2" strokeLinecap="round" />
          <line x1="5" y1="14" x2="6.5" y2="41" stroke="#FFFFFF" strokeWidth="7.4" strokeLinecap="round" />
        </g>
      )}
      <ellipse cx="10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      {/* Upper body bowing smoothly from waist (y = 14) */}
      <g transform={`translate(0, 14) rotate(${bowDeg}) translate(0, -14)`}>
        {/* Neck + Torso (+ Clean White Dobok & Single Black Belt Stripe when taekwondoDobok) */}
        {taekwondoDobok ? (
          <g>
            <line x1="0" y1="-19" x2="0" y2="-13" stroke="#0F172A" strokeWidth="5.8" strokeLinecap="round" />
            <path d="M-10.5 -13.5 L10.5 -13.5 L11.5 18 Q0 20 -11.5 18 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.6" strokeLinejoin="round" />
            <rect x="-11" y="7" width="22" height="4.4" rx="1.2" fill="#0F172A" />
          </g>
        ) : (
          <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
        )}

        {/* Dapper Gentleman Bowtie (only when not in Dobok) */}
        {!taekwondoDobok && (
          <g transform="translate(0, -14)">
            <polygon points="0,0 -8,-4.5 -8,4.5" fill={accentColor} stroke="#0F172A" strokeWidth="1.5" />
            <polygon points="0,0 8,-4.5 8,4.5" fill={accentColor} stroke="#0F172A" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="2.4" fill="#FEF08A" stroke="#0F172A" strokeWidth="1.2" />
          </g>
        )}

        {/* Left arm tucked respectfully across waist (starting cleanly at outer left shoulder) */}
        <path
          d={taekwondoDobok ? 'M-10.5 -10 L-19 2 L-2 6' : 'M-2 -10 L-14 2 L2 6'}
          fill="none"
          stroke="#0F172A"
          strokeWidth={taekwondoDobok ? '8.8' : '4.6'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {taekwondoDobok && (
          <path d="M-10.5 -10 L-19 2 L-5 5" fill="none" stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
        )}
        <circle cx={taekwondoDobok ? -1 : 3} cy="6" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

        {/* Right arm sweeping out tipping the top hat (starting cleanly at outer right shoulder) */}
        <path
          d={taekwondoDobok ? 'M10.5 -10 L23 -16 L29 -28' : 'M2 -10 L20 -16 L28 -28'}
          fill="none"
          stroke="#0F172A"
          strokeWidth={taekwondoDobok ? '8.8' : '4.6'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {taekwondoDobok && (
          <path d="M10.5 -10 L21 -15 L26 -24" fill="none" stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
        )}
        <circle cx="29" cy="-29" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

        {/* Gentleman Top Hat held in right hand */}
        <g transform={`translate(${28 + bowAmount * 6}, ${-36 + bowAmount * 8}) rotate(${24 + bowAmount * 20})`}>
          <rect x="-16" y="-2" width="32" height="5" rx="2.5" fill="#0F172A" />
          <rect x="-11" y="-18" width="22" height="17" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <rect x="-11" y="-6" width="22" height="4" fill={accentColor} />
        </g>

        {/* Warm smiling head (+ Red Taekwondo Headband) */}
        {taekwondoDobok && (
          <g>
            <path d="M-13 -44 Q-23 -50 -32 -44" fill="none" stroke="#EF4444" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M-13 -40 Q-21 -36 -28 -33" fill="none" stroke="#DC2626" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        )}
        <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        {taekwondoDobok && (
          <rect x="-15.5" y="-45.5" width="31" height="5.2" rx="2.4" fill="#EF4444" stroke="#0F172A" strokeWidth="1.4" />
        )}
        <path d="M-2 -51 Q3 -58 7 -52" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
        {/* Happy curved gentleman eyes + smile */}
        <path d="M-8 -37 Q-5 -41 -2 -37" fill="none" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M2 -37 Q5 -41 8 -37" fill="none" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M-6 -28 Q0 -23 6 -28" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="-9" cy="-31" r="2.2" fill="#FDA4AF" opacity="0.7" />
        <circle cx="9" cy="-31" r="2.2" fill="#FDA4AF" opacity="0.7" />
      </g>

      {/* Polite thank-you speech tag above */}
      <g transform="translate(8, -68)">
        <rect x="-54" y="-15" width="108" height="26" rx="13" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
        <text x="0" y="3" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0F172A">
          🎩 감사해요!
        </text>
      </g>
    </g>
  );
};

interface JollamanExpressionSimulationProps {
  audioEnabled?: boolean;
}

const LEFT_EDGE_X = 250;
const RIGHT_EDGE_X = 875;
const ACTION_SPOT_X = 272;
const GROUND_Y = 368;

const STEP_2_T = 0.16;
const STEP_3_T = 0.34;
const STEP_4_T = 0.54;
const STEP_5_T = 0.84;

const getCurrentStep = (phase: string, t: number): 1 | 2 | 3 | 4 | 5 => {
  if (phase === 'approaching') return 1;
  if (phase === 'aftermath' || phase === 'reveal') return 5;
  if (t < STEP_2_T) return 1;
  if (t < STEP_3_T) return 2;
  if (t < STEP_4_T) return 3;
  if (t < STEP_5_T) return 4;
  return 5;
};

const ExpressionVerbStage: React.FC<{
  predicate: ExpressionPredicateSpec;
  audioEnabled: boolean;
}> = ({ predicate, audioEnabled }) => {
  const { expressionSlowListen, toggleExpressionSlowListen, shortsAspect } = useShortsStudio();
  const slowListenRef = useRef(expressionSlowListen);
  slowListenRef.current = expressionSlowListen;
  const effectiveActionSpotX = shortsAspect ? 330 : ACTION_SPOT_X;

  const stepSfxRef = useRef<{ key: ExpressionKey | null; maxStep: number }>({
    key: null,
    maxStep: 0,
  });

  // 10 fixed vertical expression slots across all 4 Korean expression series
  const stageItems = predicate.items;

  const stageIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    stageItems.forEach((it, idx) => map.set(it.key, idx));
    return map;
  }, [stageItems]);

  const tabGroups = useMemo<StageTabGroup<ExpressionKey>[]>(() => {
    return [
      { prefixLabel: '시제', keys: stageItems.filter((it) => it.group === 'tense').map((it) => it.key) },
      { prefixLabel: '마음·행동', keys: stageItems.filter((it) => it.group === 'mood').map((it) => it.key) },
      { prefixLabel: '연결·이유', keys: stageItems.filter((it) => it.group === 'link').map((it) => it.key) },
    ];
  }, [stageItems]);

  type CascadeStep = 'idle' | 'salute' | 'leapTop' | 'sliding' | 'bow';
  const { lang } = useI18n();
  const [showIntroCta, setShowIntroCta] = useState(true);
  const [cascadeStep, setCascadeStep] = useState<CascadeStep>('idle');
  const [cascadeBubbleIdx, setCascadeBubbleIdx] = useState<number>(-1);
  const [waitingCascade, setWaitingCascade] = useState(false);
  const waitingCascadeRef = useRef(false);
  const onBeforeAutoplayRef = useRef<() => boolean>(() => false);

  const cascadeRef = useRef<{
    step: CascadeStep;
    elapsed: number;
    bubbleIdx: number;
    startX: number;
    startY: number;
    fromX: number;
    fromY: number;
    toX: number;
    toY: number;
    touchTriggered: boolean;
    touchBurstElapsed: number;
    voiceDone: boolean;
    saluteSfxStage: number;
    queueGen: number;
    lastStartIdx: number;
    lastEndIdx: number;
    queueComplete: boolean;
    lastTs: number;
    nextBreakId: number;
    boardBreaks: { id: number; x: number; y: number; elapsed: number; scale: number; showTag: boolean }[];
  }>({
    step: 'idle',
    elapsed: 0,
    bubbleIdx: -1,
    startX: 465,
    startY: GROUND_Y - 52,
    fromX: 465,
    fromY: GROUND_Y - 52,
    toX: 465,
    toY: GROUND_Y - 52,
    touchTriggered: false,
    touchBurstElapsed: 0,
    voiceDone: false,
    saluteSfxStage: 0,
    queueGen: 0,
    lastStartIdx: -1,
    lastEndIdx: -1,
    queueComplete: false,
    lastTs: performance.now(),
    nextBreakId: 1,
    boardBreaks: [],
  });

  const {
    phase,
    selectedItem,
    learnedKeys,
    bgmEnabled,
    setBgmEnabled,
    anim,
    walkCycle,
    shorts,
    toggleJollaPause,
    resetToWalking,
    handleItemClick,
  } = useJollamanStageEngine<ExpressionItem, ExpressionKey>({
    seriesNum: 18,
    seriesTitle: `16. J-표현맨 · 시제·의향 (${predicate.baseForm} ${stageItems.length}종)`,
    items: stageItems,
    audioEnabled,
    bgmTrack: getBgmTrackForSeries('expressions'),
    deferAutoplayStart: waitingCascade,
    onBeforeAutoplayStart: () => onBeforeAutoplayRef.current(),
    speakRate: expressionSlowListen ? 0.76 : 1.04,
    initialWalkX: 285,
    leftEdgeX: LEFT_EDGE_X,
    rightEdgeX: RIGHT_EDGE_X,
    actionSpotX: effectiveActionSpotX,
    approachDuration: 0.75,
    scrollSpeedOnApproach: 300,
    aftermathAnimMaxDur: 1.4,
    alwaysResetWalkX: true,
    playPopOnSelect: true,
    getKey: (item) => item.key,
    getLabel: (item) => item.exampleSentence,
    getBadge: (item) => item.ruleBadge,
    getAccentColor: (item) => item.color,
    getCaption: (item) => `${item.ruleBadge} · ${item.exampleSentence}`,
    getSpeakText: (item) => item.ttsReveal,
    getActionDuration: () => 4.65,
    getTargetStartX: () => effectiveActionSpotX,
    onSelectPreHook: (item) => {
      stepSfxRef.current = { key: item.key, maxStep: 0 };
    },
    onStartAction: (item, audioOn) => {
      stepSfxRef.current = { key: item.key, maxStep: 1 };
      if (audioOn) playIrregularStepSfx('verbEnter');
    },
    onActionProgress: (item, t, { audioEnabled: audioOn }) => {
      const tracker = stepSfxRef.current;
      if (tracker.key !== item.key) tracker.key = item.key;

      if (t >= STEP_2_T && tracker.maxStep < 2) {
        tracker.maxStep = 2;
        if (audioOn) playIrregularStepSfx('endingEnter');
      }
      if (t >= STEP_3_T && tracker.maxStep < 3) {
        tracker.maxStep = 3;
        if (audioOn) {
          playIrregularStepSfx('kickDa');
          playCartoonImpact();
        }
      }
      if (t >= STEP_4_T && tracker.maxStep < 4) {
        tracker.maxStep = 4;
        if (audioOn) playIrregularStepSfx('blink');
      }
      if (t >= STEP_5_T && tracker.maxStep < 5) {
        tracker.maxStep = 5;
        if (audioOn) {
          playIrregularSfx('yeoIrreg');
          playIrregularStepSfx('complete');
        }
      }
    },
    onAftermathStart: (item, audioOn) => {
      if (audioOn && (item.slotId === 'suggest' || item.slotId === 'progressive')) {
        playCartoonSplat();
      }
    },
  });

  const getBubbleY = useCallback(
    (idx: number) => {
      const count = Math.max(1, stageItems.length - 1);
      const topY = shorts.shortsAspect ? 26 : -18;
      const botY = shorts.shortsAspect ? 426 : 476;
      return topY + (idx / count) * (botY - topY);
    },
    [stageItems.length, shorts.shortsAspect]
  );

  const getBubbleKickX = useCallback(
    (idx: number) => {
      const item = stageItems[idx] ?? stageItems[0];
      const subText = getPredicateShortEn(predicate.id, item.slotId);
      const w = getLeftBubbleWidth(item.skyLabel, subText, shortsAspect);
      const skyX = shortsAspect ? 18 : 32;
      const leftPad = shortsAspect ? 10 : 14;
      const scale = shortsAspect ? 1.06 : 1.12;
      const scaledRightEdge = skyX + (w - leftPad) * scale;
      return shortsAspect ? Math.min(235, scaledRightEdge + 26) : scaledRightEdge + 48;
    },
    [stageItems, predicate.id, shortsAspect]
  );

  const audioEnabledRef = useRef(audioEnabled);
  audioEnabledRef.current = audioEnabled;
  const pausedRef = useRef(Boolean(shorts.isPaused));
  pausedRef.current = Boolean(shorts.isPaused);

  const cancelCascade = useCallback(() => {
    cascadeRef.current.queueGen += 1;
    cascadeRef.current.lastStartIdx = -1;
    cascadeRef.current.lastEndIdx = -1;
    cascadeRef.current.queueComplete = false;
    cascadeRef.current.saluteSfxStage = 0;
    if (cascadeRef.current.step !== 'idle') {
      cancelKoreanSpeech();
      cascadeRef.current.step = 'idle';
      cascadeRef.current.bubbleIdx = -1;
      cascadeRef.current.boardBreaks = [];
      setCascadeStep('idle');
      setCascadeBubbleIdx(-1);
    }
  }, []);

  const enterSlideVisual = useCallback(
    (idx: number, fromX: number, fromY: number) => {
      const c = cascadeRef.current;
      const item = stageItems[idx];
      if (!item) return;
      c.step = 'sliding';
      c.elapsed = 0;
      c.bubbleIdx = idx;
      c.fromX = fromX;
      c.fromY = fromY;
      c.toX = getBubbleKickX(idx);
      c.toY = getBubbleY(idx);

      c.boardBreaks.push({
        id: c.nextBreakId++,
        x: c.toX - 36,
        y: c.toY,
        elapsed: 0,
        scale: idx === 0 ? 1.08 : 0.82,
        showTag: idx === 0,
      });

      setCascadeStep('sliding');
      setCascadeBubbleIdx(idx);

      if (audioEnabledRef.current) {
        if (idx === 0) {
          playCartoonImpact();
        }
        playCutePop();
      }
    },
    [stageItems, getBubbleKickX, getBubbleY]
  );

  const beginCascadeQueue = useCallback(() => {
    const c = cascadeRef.current;
    c.queueGen += 1;
    const myGen = c.queueGen;
    c.lastStartIdx = -1;
    c.lastEndIdx = -1;
    c.queueComplete = false;

    const canSpeak = audioEnabledRef.current && isKoreanSpeechEnabled();
    if (!canSpeak) {
      c.queueComplete = true;
      return;
    }

    const isSlow = slowListenRef.current;
    speakKoreanQueue(
      stageItems.map((it, idx) => ({
        text: it.key,
        rate: isSlow ? 0.90 : 1.46,
        pitch: isSlow ? 1.02 : 1.06,
        onStart: () => {
          if (cascadeRef.current.queueGen === myGen) {
            cascadeRef.current.lastStartIdx = Math.max(cascadeRef.current.lastStartIdx, idx);
          }
        },
        onEnd: () => {
          if (cascadeRef.current.queueGen === myGen) {
            cascadeRef.current.lastEndIdx = Math.max(cascadeRef.current.lastEndIdx, idx);
          }
        },
      })),
      () => {
        if (cascadeRef.current.queueGen === myGen) {
          cascadeRef.current.queueComplete = true;
        }
      },
      true
    );
  }, [stageItems]);

  const startCascadeIntro = useCallback(() => {
    if (cascadeRef.current.step !== 'idle') return;
    cancelKoreanSpeech();
    const canSpeak = audioEnabledRef.current && isKoreanSpeechEnabled();
    if (audioEnabledRef.current) {
      playCutePop();
      playIrregularStepSfx('verbEnter');
      if (bgmEnabled) {
        startBgm(getBgmTrackForSeries('expressions'));
      }
    }
    const walkDisplayX = shortsAspect
      ? 230 + ((anim.walkX - LEFT_EDGE_X) / (RIGHT_EDGE_X - LEFT_EDGE_X)) * 185
      : anim.walkX;
    const saluteX = shortsAspect
      ? Math.min(395, Math.max(265, walkDisplayX))
      : Math.min(540, Math.max(360, anim.walkX));
    const c = cascadeRef.current;
    c.queueGen += 1;
    c.lastStartIdx = -1;
    c.lastEndIdx = -1;
    c.queueComplete = false;
    c.saluteSfxStage = 0;
    c.step = 'salute';
    c.elapsed = 0;
    c.bubbleIdx = -1;
    c.startX = saluteX;
    c.startY = GROUND_Y - 52;
    c.fromX = saluteX;
    c.fromY = GROUND_Y - 52;
    c.toX = saluteX;
    c.toY = GROUND_Y - 52;
    c.touchTriggered = true;
    c.touchBurstElapsed = 0;
    c.voiceDone = !canSpeak;
    c.boardBreaks = [];
    c.lastTs = performance.now();
    if (canSpeak) {
      const isSlow = slowListenRef.current;
      speakKorean(
        predicate.baseForm,
        isSlow ? 0.88 : 1.32,
        isSlow ? 1.02 : 1.06,
        () => {
          if (cascadeRef.current.step === 'salute') {
            cascadeRef.current.voiceDone = true;
          }
        },
        true
      );
    }
    setShowIntroCta(false);
    setCascadeStep('salute');
    setCascadeBubbleIdx(-1);
  }, [anim.walkX, bgmEnabled, predicate.baseForm]);

  onBeforeAutoplayRef.current = () => {
    cancelCascade();
    resetToWalking();
    waitingCascadeRef.current = true;
    setWaitingCascade(true);
    setShowIntroCta(false);
    startCascadeIntro();
    return true;
  };

  const handleSelectStageItem = useCallback(
    (item: ExpressionItem) => {
      if (waitingCascadeRef.current) {
        waitingCascadeRef.current = false;
        setWaitingCascade(false);
        shorts.stopFullAutoplay();
      }
      cancelCascade();
      setShowIntroCta(false);
      handleItemClick(item);
    },
    [cancelCascade, handleItemClick, shorts]
  );

  const handleResetStage = useCallback(() => {
    cancelCascade();
    if (waitingCascadeRef.current) {
      waitingCascadeRef.current = false;
      setWaitingCascade(false);
    }
    resetToWalking();
    setShowIntroCta(true);
  }, [cancelCascade, resetToWalking]);

  useEffect(() => {
    if (!shorts.autoplayActive && waitingCascadeRef.current) {
      waitingCascadeRef.current = false;
      setWaitingCascade(false);
      cancelCascade();
      setShowIntroCta(true);
    }
  }, [shorts.autoplayActive, cancelCascade]);

  useEffect(() => {
    if (phase === 'walking' && !shorts.autoplayActive && cascadeStep === 'idle' && !waitingCascade) {
      setShowIntroCta(true);
    }
  }, [phase, shorts.autoplayActive, cascadeStep, waitingCascade]);

  useEffect(() => {
    if (cascadeStep === 'idle') return;

    let rafId: number;
    const c = cascadeRef.current;
    c.lastTs = performance.now();

    const stepLoop = (now: number) => {
      const dt = Math.min((now - c.lastTs) / 1000, 0.05);
      c.lastTs = now;

      if (!pausedRef.current) {
        c.elapsed += dt;
        if (c.touchTriggered) {
          c.touchBurstElapsed += dt;
        }
        if (c.boardBreaks.length > 0) {
          c.boardBreaks = c.boardBreaks
            .map((b) => ({ ...b, elapsed: b.elapsed + dt }))
            .filter((b) => b.elapsed < 0.36);
        }

        if (c.step === 'salute') {
          const isSlow = slowListenRef.current;
          const saluteVisualDur = isSlow ? 1.72 : 1.48;
          const saluteP = c.elapsed / saluteVisualDur;
          if (audioEnabledRef.current) {
            if (saluteP >= 0.08 && c.saluteSfxStage < 1) {
              c.saluteSfxStage = 1;
              playIrregularStepSfx('endingEnter');
            }
            if (saluteP >= 0.45 && c.saluteSfxStage < 2) {
              c.saluteSfxStage = 2;
              playIrregularStepSfx('kickDa');
            }
          }
          const baseSyllables = predicate.baseForm.replace(/[^가-힣a-zA-Z0-9]/g, '').length;
          const saluteCap = isSlow
            ? Math.max(3.6, baseSyllables * 0.65 + 1.8)
            : Math.max(2.6, baseSyllables * 0.45 + 1.4);
          if (
            c.elapsed >= saluteVisualDur &&
            (c.voiceDone || (c.elapsed >= saluteCap && (!isKoreanSpeechActive() || c.elapsed >= saluteCap + 1.8)))
          ) {
            c.step = 'leapTop';
            c.elapsed = 0;
            c.fromX = c.startX;
            c.fromY = GROUND_Y - 52;
            c.toX = getBubbleKickX(0);
            c.toY = getBubbleY(0);
            setCascadeStep('leapTop');
            if (audioEnabledRef.current) {
              playIrregularStepSfx('kickDa');
            }
            beginCascadeQueue();
          }
        } else if (c.step === 'leapTop') {
          const leapDur = slowListenRef.current ? 0.14 : 0.09;
          if (c.elapsed >= 0.05 && (c.elapsed >= leapDur || c.lastStartIdx >= 0)) {
            enterSlideVisual(0, c.toX, c.toY);
          }
        } else if (c.step === 'sliding') {
          const isSlow = slowListenRef.current;
          const curIdx = c.bubbleIdx;
          const nextIdx = curIdx + 1;
          const curItem = stageItems[curIdx];
          const syllables = (curItem?.key ?? '').replace(/[^가-힣a-zA-Z0-9]/g, '').length;
          const canSpeak = audioEnabledRef.current && isKoreanSpeechEnabled();
          const maxHold = isSlow
            ? Math.max(4.5, syllables * 0.65 + 2.2)
            : Math.max(3.2, syllables * 0.45 + 1.8);

          if (nextIdx < stageItems.length) {
            const readyNext = canSpeak
              ? c.lastStartIdx >= nextIdx ||
                (c.lastEndIdx >= curIdx && (c.elapsed >= (isSlow ? 0.35 : 0.22) || !isKoreanSpeechActive())) ||
                c.elapsed >= maxHold
              : c.elapsed >= (isSlow ? 0.56 : 0.26);
            if (readyNext) {
              enterSlideVisual(nextIdx, c.toX, c.toY);
            }
          } else {
            const minLast = isSlow ? 0.24 : 0.16;
            const readyBow = canSpeak
              ? c.elapsed >= minLast &&
                (c.queueComplete ||
                  c.lastEndIdx >= curIdx ||
                  (c.elapsed >= 1.1 && !isKoreanSpeechActive()) ||
                  c.elapsed >= maxHold)
              : c.elapsed >= (isSlow ? 0.58 : 0.30);
            if (readyBow) {
              c.step = 'bow';
              c.elapsed = 0;
              c.bubbleIdx = -1;
              c.fromX = c.toX;
              c.fromY = c.toY;
              c.toX = 360;
              c.toY = GROUND_Y - 52;
              setCascadeStep('bow');
              setCascadeBubbleIdx(-1);
              if (audioEnabledRef.current) {
                playSuccessChime();
              }
            }
          }
        } else if (c.step === 'bow') {
          const bowDur = waitingCascadeRef.current ? 0.78 : 1.15;
          if (c.elapsed >= bowDur) {
            c.step = 'idle';
            c.bubbleIdx = -1;
            c.boardBreaks = [];
            anim.walkX = 360;
            anim.walkDir = 1;
            setCascadeStep('idle');
            setCascadeBubbleIdx(-1);
            if (waitingCascadeRef.current) {
              waitingCascadeRef.current = false;
              setWaitingCascade(false);
            } else {
              setShowIntroCta(true);
            }
            return;
          }
        }
      }

      rafId = requestAnimationFrame(stepLoop);
    };

    rafId = requestAnimationFrame(stepLoop);
    return () => cancelAnimationFrame(rafId);
  }, [
    cascadeStep,
    stageItems,
    predicate.baseForm,
    getBubbleKickX,
    getBubbleY,
    enterSlideVisual,
    beginCascadeQueue,
    anim,
  ]);

  useEffect(() => {
    return () => {
      cancelKoreanSpeech();
    };
  }, []);

  const actionT = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
  const currentStep = getCurrentStep(phase, actionT);

  const isKickingDash = phase === 'action' && actionT >= STEP_3_T && actionT < 0.52;
  const slotId = selectedItem.slotId;
  const afterP = phase === 'aftermath' ? anim.aftermathT : phase === 'reveal' ? 1 : 0;
  const isSuggestSync = phase !== 'walking' && slotId === 'suggest' && actionT >= STEP_2_T;
  const isProgressiveRun = phase !== 'walking' && slotId === 'progressive' && actionT >= 0.52;
  const isPresentWalk =
    phase !== 'walking' &&
    slotId === 'present' &&
    actionT >= 0.52 &&
    !(phase === 'aftermath' && anim.aftermathT >= 0.65) &&
    phase !== 'reveal';
  const isJourneyWalk =
    phase !== 'walking' &&
    (slotId === 'future' || slotId === 'if' || slotId === 'sequence' || slotId === 'because' || slotId === 'past') &&
    actionT >= 0.52 &&
    !(phase === 'aftermath' && anim.aftermathT >= 0.3) &&
    phase !== 'reveal';
  const isShyWish = phase !== 'walking' && slotId === 'wish' && actionT >= STEP_2_T;
  const isPoliteHost = phase !== 'walking' && slotId === 'polite' && actionT >= STEP_2_T;

  const isWalkingMotion =
    phase === 'walking' ||
    phase === 'approaching' ||
    isSuggestSync ||
    isProgressiveRun ||
    isPresentWalk ||
    isJourneyWalk;
  const legSwing = isSuggestSync
    ? Math.sin(anim.walkTime * 11) * 18
    : isProgressiveRun
    ? Math.sin(anim.walkTime * 13) * 20
    : isPresentWalk || isJourneyWalk
    ? Math.sin(anim.walkTime * 10) * 16
    : phase === 'walking' || phase === 'approaching'
    ? Math.sin(walkCycle) * 18
    : 0;
  const armSwing = isSuggestSync
    ? -Math.sin(anim.walkTime * 11) * 18
    : isProgressiveRun
    ? -Math.sin(anim.walkTime * 13) * 20
    : isPresentWalk || isJourneyWalk
    ? -Math.sin(anim.walkTime * 10) * 16
    : phase === 'walking' || phase === 'approaching'
    ? Math.sin(walkCycle + Math.PI) * 16
    : 0;
  const bounceY =
    phase === 'walking' || phase === 'approaching'
      ? Math.abs(Math.sin(walkCycle)) * 4
      : 0;

  const predId = predicate.id;
  const isOdaPresent = predId === 'oda' && slotId === 'present';
  const isHouseVerb = predId === 'gada' || predId === 'oda';
  const isJadaBedSleep = predId === 'jada' && slotId === 'present';

  const spotX = isSuggestSync ? (shortsAspect ? 310 : 260) : shortsAspect ? 335 : 300;
  const getStageTravelX = (t: number, aftermathProg: number): number => {
    const walkStart = isSuggestSync ? (shortsAspect ? 320 : 310) : shortsAspect ? 345 : 340;
    if (isOdaPresent) {
      const odaStart = shortsAspect ? 685 : 760;
      if (t < 0.52) return odaStart;
      const p = Math.min(1, (t - 0.52) / 0.48);
      return odaStart - p * (shortsAspect ? 320 : 365) - Math.min(1, aftermathProg / 0.7) * 50; // walks right-to-left straight into home!
    }
    if (t < 0.52) return walkStart;
    const p = Math.min(1, (t - 0.52) / 0.48);
    switch (slotId) {
      case 'present':
        if (predId === 'gada') {
          return walkStart + p * 425 + Math.min(1, aftermathProg / 0.7) * 90; // into open house at x=855
        }
        if (predId === 'jada') {
          return walkStart + p * 410 + Math.min(1, aftermathProg / 0.55) * 65; // hops into bed at x=845
        }
        return walkStart + p * 340 + Math.min(1, aftermathProg / 0.3) * 35; // stops cleanly beside table/prop
      case 'suggest':
        if (predId === 'gada') {
          return walkStart + p * 430 + aftermathProg * 195; // marches with buddy nearly off right edge
        }
        if (predId === 'oda') {
          return walkStart + p * 380 + aftermathProg * 130;
        }
        return walkStart + p * 335 + Math.min(1, aftermathProg / 0.35) * 45; // walks beside buddy toward shared prop
      case 'progressive':
        if (predId === 'oda') {
          return walkStart + p * 220 + Math.min(1, aftermathProg / 0.4) * 30; // greets incoming LIVE bus
        }
        return walkStart + p * 360 + (predId === 'gada' ? aftermathProg * 145 : Math.min(1, aftermathProg / 0.35) * 35);
      case 'future':
        return walkStart + p * 305 + Math.min(1, aftermathProg / 0.35) * 70;
      case 'if':
        return walkStart + p * 335 + Math.min(1, aftermathProg / 0.25) * 25;
      case 'sequence':
        return walkStart + p * 365 + Math.min(1, aftermathProg / 0.25) * 25;
      case 'because':
        return walkStart + p * 350 + Math.min(1, aftermathProg / 0.25) * 30;
      case 'past':
        return walkStart + p * 340 + Math.min(1, aftermathProg / 0.25) * 25;
      default:
        return spotX;
    }
  };

  const enterFadeP =
    phase === 'aftermath' && afterP > 0.55 && ((isHouseVerb && slotId === 'present') || isJadaBedSleep)
      ? Math.min(1, (afterP - 0.55) / 0.38)
      : phase === 'reveal' && ((isHouseVerb && slotId === 'present') || isJadaBedSleep)
      ? 1
      : 0;
  const enterScale = 1 - enterFadeP * 0.28;
  const enterOpacity = 1 - enterFadeP;

  // Compute generalized Hangul morph metrics for ALL 9 predicates at MORPH_Y = 144
  const cleanEnding = selectedItem.endingText
    .replace(/^-/, '')
    .replace(/\s*(\([^)]*\)|\[[^\]]*\])\s*$/g, '')
    .trim();
  const stem = predicate.stem;
  const totalUnitLen = Math.max(2, stem.length + cleanEnding.replace(/\s+/g, '').length);
  const baseSize =
    totalUnitLen <= 3.1
      ? 124
      : totalUnitLen <= 4.1
      ? 106
      : totalUnitLen <= 5.6
      ? 82
      : totalUnitLen <= 7.1
      ? 68
      : 58;
  const unitW = baseSize * 1.06;
  const combinedW = (stem.length + cleanEnding.replace(/\s+/g, '').length) * unitW;
  const morphCenterX = 505;
  const leftEdgeX = morphCenterX - combinedW / 2;
  const stemX = leftEdgeX + (stem.length * unitW) / 2;
  const daX = leftEdgeX + stem.length * unitW + unitW / 2;

  const isAhDrop = (predId === 'gada' || predId === 'jada') && (slotId === 'present' || slotId === 'sequence');
  const keyNoSpaceLen = selectedItem.key.replace(/\s+/g, '').length;
  const finalSize =
    keyNoSpaceLen <= 2
      ? 156
      : keyNoSpaceLen === 3
      ? 134
      : keyNoSpaceLen === 4
      ? 112
      : keyNoSpaceLen === 5
      ? 92
      : keyNoSpaceLen === 6
      ? 78
      : 64;

  let jollaX = anim.walkX;
  let jollaY = GROUND_Y - 52 - bounceY;
  let jollaRot = 0;
  let jollaFacing: 1 | -1 = phase === 'walking' ? anim.walkDir : 1;
  let jollaFaceMode: JollamanFaceMode = 'happy';

  if (phase === 'action') {
    const t = anim.actionT;
    if (t < STEP_2_T) {
      jollaX = effectiveActionSpotX;
      jollaY = GROUND_Y - 52;
      jollaFaceMode = 'happy';
    } else if (t < STEP_3_T) {
      const windP = (t - STEP_2_T) / (STEP_3_T - STEP_2_T);
      jollaX = spotX - (isShyWish || isPoliteHost ? 0 : Math.sin(windP * Math.PI) * 24);
      jollaY = GROUND_Y - 52;
      jollaRot = isShyWish || isPoliteHost ? 0 : -Math.sin(windP * Math.PI) * 10;
      jollaFaceMode = 'happy';
    } else if (isKickingDash && !isShyWish && !isPoliteHost) {
      const daKickX = Math.max(380, Math.min(540, daX));
      const kickArcH = 114;
      const landX = isOdaPresent ? (shortsAspect ? 685 : 760) : isSuggestSync ? 320 : 340;
      if (t < 0.43) {
        const dash = (t - STEP_3_T) / (0.43 - STEP_3_T);
        jollaX = spotX + dash * (daKickX - spotX);
        jollaY = GROUND_Y - 52 - Math.sin(dash * Math.PI) * kickArcH;
        jollaRot = dash * 16;
      } else {
        const back = (t - 0.43) / (0.52 - 0.43);
        jollaX = daKickX + back * (landX - daKickX);
        jollaY = GROUND_Y - 52 - Math.sin(back * Math.PI) * (isOdaPresent ? 92 : 42);
        jollaRot = (1 - back) * 12;
        if (isOdaPresent && back >= 0.75) {
          jollaFacing = -1;
        }
      }
      jollaFaceMode = 'panic';
    } else {
      jollaX = !isShyWish && !isPoliteHost ? getStageTravelX(t, 0) : spotX;
      jollaFacing = isOdaPresent ? -1 : 1;
      jollaY = isSuggestSync
        ? GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 11)) * 7
        : isProgressiveRun
        ? GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 13)) * 8
        : isPresentWalk || isJourneyWalk
        ? GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 10)) * 5
        : GROUND_Y - 52;
      jollaRot = isProgressiveRun ? 10 : 0;
      jollaFaceMode = 'happy';
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    const afterProgress = phase === 'aftermath' ? anim.aftermathT : 1;
    jollaX = !isShyWish && !isPoliteHost ? getStageTravelX(1, afterProgress) : spotX;
    jollaFacing = isOdaPresent ? -1 : 1;
    jollaY = isSuggestSync
      ? GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 11)) * 8
      : isProgressiveRun
      ? GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 13)) * 8
      : isPresentWalk || isJourneyWalk
      ? GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 10)) * 5
      : GROUND_Y - 52;
    jollaRot = isProgressiveRun ? 10 : 0;
    jollaFaceMode = 'happy';
  }

  const cState = cascadeRef.current;
  const isCascadeActive = cascadeStep !== 'idle' && phase === 'walking';

  let cascadeX = anim.walkX;
  let cascadeY = GROUND_Y - 52;
  let cascadeKickPump = 0;
  let cascadeBowAmt = 0;

  if (isCascadeActive) {
    if (cascadeStep === 'salute') {
      cascadeX = cState.startX;
      cascadeY = GROUND_Y - 52;
    } else if (cascadeStep === 'leapTop') {
      const dur = expressionSlowListen ? 0.14 : 0.09;
      const p = Math.min(1, cState.elapsed / dur);
      const eased = 1 - Math.pow(1 - p, 2);
      cascadeX = cState.fromX + (cState.toX - cState.fromX) * eased;
      cascadeY = cState.fromY + (cState.toY - cState.fromY) * eased - Math.sin(p * Math.PI) * 74;
      cascadeKickPump = (cState.elapsed * 7.5) % 1;
    } else if (cascadeStep === 'sliding') {
      const slideP = Math.min(1, cState.elapsed / 0.07);
      const eased = 1 - Math.pow(1 - slideP, 2);
      cascadeX = cState.fromX + (cState.toX - cState.fromX) * eased;
      cascadeY = cState.fromY + (cState.toY - cState.fromY) * eased;
      cascadeKickPump = Math.min(1, cState.elapsed / 0.14);
    } else if (cascadeStep === 'bow') {
      const bowTargetX = shortsAspect ? 345 : 360;
      const t = cState.elapsed;
      if (t < 0.28) {
        const p = t / 0.28;
        cascadeX = cState.fromX + (bowTargetX - cState.fromX) * p;
        cascadeY = cState.fromY + (GROUND_Y - 52 - cState.fromY) * p - Math.sin(p * Math.PI) * 36;
        cascadeBowAmt = 0;
      } else {
        cascadeX = bowTargetX;
        cascadeY = GROUND_Y - 52;
        const bt = Math.min(1, (t - 0.28) / 0.85);
        cascadeBowAmt = bt < 0.25 ? bt / 0.25 : bt < 0.72 ? 1 : Math.max(0, 1 - (bt - 0.72) / 0.28);
      }
    }
  }

  const displayWalkX =
    phase === 'walking' && !isCascadeActive && shortsAspect
      ? 230 + ((jollaX - LEFT_EDGE_X) / (RIGHT_EDGE_X - LEFT_EDGE_X)) * 185
      : jollaX;

  const cameraFocusX = isCascadeActive
    ? cascadeStep === 'salute'
      ? cState.startX
      : cascadeStep === 'leapTop' || cascadeStep === 'sliding'
      ? 230
      : shortsAspect
      ? 230
      : 380
    : phase === 'walking' && shorts.shortsAspect
    ? 230
    : phase === 'action' || phase === 'aftermath'
    ? shorts.shortsAspect
      ? actionT < 0.52
        ? 505
        : Math.max(505, Math.min(685, jollaX))
      : Math.max(jollaX, 540)
    : jollaX;
  const cameraFocusY = isCascadeActive ? cascadeY : jollaY;
  const cameraViewBox = shorts.computeViewBox(
    cameraFocusX,
    cameraFocusY,
    shorts.shortsAspect
      ? phase === 'walking'
        ? { lockLeftX: 0 }
        : phase === 'approaching' || phase === 'action' || phase === 'aftermath'
        ? { exactAnchor: true }
        : undefined
      : undefined
  );

  const activeCascadeItem =
    isCascadeActive && cascadeStep === 'sliding' && cascadeBubbleIdx >= 0
      ? stageItems[cascadeBubbleIdx] ?? null
      : null;

  const stepHudTextMap: Record<1 | 2 | 3 | 4 | 5, string> = {
    1: `1단계: 기본형 '${predicate.baseForm}' 출발!`,
    2: `2단계: 표현 어미 '${selectedItem.endingText}' 등장!`,
    3: `3단계: '다' 떼어내고 '${selectedItem.endingText}' 결합!`,
    4: `4단계: ${selectedItem.situationKo}`,
    5: `5단계 완성! "${selectedItem.exampleSentence}"`,
  };

  const revealSubtitle = tRevealSubtitle(
    18,
    selectedItem.key,
    `${selectedItem.ruleBadge} · ${selectedItem.exampleSentence}`
  );

  const isBlinkStep = phase === 'action' && actionT >= STEP_4_T && actionT < STEP_5_T;
  const blinkOn = isBlinkStep ? Math.floor((actionT - STEP_4_T) * 28) % 2 === 0 : false;
  const verbPopScale =
    phase === 'approaching'
      ? 0.55 + anim.objectAppear * 0.45
      : phase === 'action' && actionT < 0.08
      ? 1 + Math.sin((actionT / 0.08) * Math.PI) * 0.14
      : 1;
  const endingEnterP =
    actionT < STEP_2_T
      ? 0
      : actionT < STEP_3_T
      ? 1 - Math.pow(1 - Math.min(1, (actionT - STEP_2_T) / 0.13), 3)
      : 1;
  const kickP = actionT < STEP_3_T ? 0 : Math.min(1, (actionT - STEP_3_T) / 0.17);
  const attachP =
    actionT < STEP_3_T + 0.03 ? 0 : Math.min(1, (actionT - (STEP_3_T + 0.03)) / 0.14);
  const completePop =
    actionT >= STEP_5_T
      ? 1 + Math.sin(Math.min(1, (actionT - STEP_5_T) / 0.14) * Math.PI) * 0.15
      : 1;

  const introCtaVisible =
    phase === 'walking' &&
    showIntroCta &&
    !shorts.autoplayActive &&
    !isCascadeActive;

  const renderIntroButton = (
    <IntroClickableButtonSvg
      baseForm={predicate.baseForm}
      englishBase={predicate.englishBase}
      themeColor={predicate.themeColor}
      walkTime={anim.walkTime}
      onTrigger={startCascadeIntro}
      itemCount={stageItems.length}
      shortsAspect={shorts.shortsAspect}
    />
  );

  const activeCascadeHint = isCascadeActive
    ? cascadeStep === 'salute'
      ? `🫡 의기양양 경례! "${predicate.baseForm}!" 태권도 시범 출발!`
      : cascadeStep === 'leapTop'
      ? `🥋 태권도 이단옆차기 출격! "${predicate.baseForm}!"`
      : cascadeStep === 'sliding' && activeCascadeItem
      ? `🥋 송판격파 정복! ${predicate.baseForm} → "${activeCascadeItem.key}!"`
      : `🎩 젠틀맨 인사! '${predicate.baseForm}' ${stageItems.length}종 마스터 완료!`
    : `Tap '${predicate.baseForm} (${predicate.englishBase})' bubbles or the red button! · 왼쪽 말풍선이나 빨간 버튼을 눌러보세요!`;

  const politeCfg = getPoliteHostConfig(predId);
  const buddyCallout = getBuddyCalloutText(predicate);

  return (
    <JollamanStageShell
      icon={predicate.emoji}
      title={`16. J-표현맨 · 시제·의향 · ${predicate.baseForm} — ${predicate.englishBase}`}
      accentButtonClass="bg-indigo-600 hover:bg-indigo-700"
      stageBgClass="bg-indigo-50"
      ariaLabel={`J-man ${predicate.baseForm} ${stageItems.length}종 한국어 표현 시뮬레이션 무대`}
      cameraViewBox={cameraViewBox}
      phase={phase}
      walkTime={anim.walkTime}
      shorts={shorts}
      bgmConfig={{
        track: getBgmTrackForSeries('expressions'),
        enabled: bgmEnabled,
        audioEnabled,
        onToggle: () => setBgmEnabled((v) => !v),
        activeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100',
        activeLabel: BGM_TRACK_LABELS[getBgmTrackForSeries('expressions')].badge,
        title: BGM_TRACK_LABELS[getBgmTrackForSeries('expressions')].title,
      }}
      slowListenControl={{
        enabled: expressionSlowListen,
        onToggle: toggleExpressionSlowListen,
        label: '느리게',
        title: expressionSlowListen
          ? '느리게 듣기 켜짐 (누르면 기본 빠르기로)'
          : '느리게 듣기 (천천히 또박또박 듣기)',
      }}
      items={stageItems}
      selectedItem={selectedItem}
      learnedKeys={learnedKeys}
      getKey={(item) => item.key}
      getSkyX={() => (shorts.shortsAspect ? 18 : 32)}
      getSkyY={(item) => getBubbleY(stageIndexMap.get(item.key) ?? 0)}
      getColor={(item) => item.color}
      skyTokenStyle="leftBubble"
      getTokenText={(item) => item.skyLabel}
      getTokenSubText={(item) => getPredicateShortEn(predicate.id, item.slotId)}
      highlightedKey={activeCascadeItem?.key ?? null}
      getTabLabel={(item) => item.tabLabel}
      tabGroups={tabGroups}
      onSelectItem={handleSelectStageItem}
      onResetToWalking={handleResetStage}
      captionBarWidth={660}
      walkingHint={activeCascadeHint}
      activeCaption={
        phase === 'action' || phase === 'approaching'
          ? `${selectedItem.ruleBadge} · ${stepHudTextMap[currentStep]}`
          : `${selectedItem.exampleSentence} · [${selectedItem.pronunciation}] (${selectedItem.englishMeaning})`
      }
      revealAriaLabel={`${selectedItem.key} 표현 학습 화면`}
      revealGlyph={selectedItem.key}
      revealGlyphSize="medium"
      revealHeadline={<span>{selectedItem.exampleSentence}</span>}
      revealSubtitle={revealSubtitle}
      unifiedExternalCaptionBar={true}
      externalTipNode={
        <UnifiedStageTipBox
          {...getExpressionTip(lang, {
            seriesPart: 1,
            isWalking: phase === 'walking',
            baseForm: predicate.baseForm,
            slotId: selectedItem.slotId,
            key: selectedItem.key,
            ruleBadge: selectedItem.ruleBadge,
            formula: selectedItem.formula,
            exampleSentence: selectedItem.exampleSentence,
            accentColorClass: 'text-indigo-700',
          })}
        />
      }
      flashcard={{
        glyph: selectedItem.key,
        subLabel: selectedItem.ruleBadge,
        accentColor: selectedItem.color,
        headlineNode: (
          <>
            <span>{predicate.baseForm}</span>
            <span className="mx-1.5 text-slate-400">→</span>
            <span style={{ color: selectedItem.color }}>{selectedItem.key}</span>
          </>
        ),
        headlineCharLen: selectedItem.key.length + predicate.baseForm.length + 3,
        meaning: tWordMeaning(18, selectedItem.key, selectedItem.englishMeaning),
        romanization: romanizeKorean(selectedItem.pronunciation),
        cornerIcon: getPredicateCornerIcon(predicate, selectedItem.slotId, anim.walkTime),
      }}
      backdropSlot={
        <ExpressionBackdrop
          group={
            isCascadeActive && activeCascadeItem
              ? activeCascadeItem.group
              : phase === 'walking'
              ? 'tense'
              : selectedItem.group
          }
          walkTime={anim.walkTime}
          scrollOffset={anim.worldScrollX}
        />
      }
      foregroundOverlaySlot={introCtaVisible ? renderIntroButton : undefined}
    >
      {/* Active expression stage rendered strictly back-to-front: Props -> Break -> Characters -> Raised Transparent Morph Text */}
      {phase !== 'walking' && (
        <g opacity={phase === 'approaching' ? Math.min(1, anim.objectAppear * 1.25) : 1}>
          {/* 1. Meaning-matched situational prop behind all text (hidden on reveal card so icons never double up) */}
          {actionT >= STEP_2_T && phase !== 'reveal' && (
            <g opacity={Math.min(1, (actionT - STEP_2_T) / 0.16)}>
              <PredicateSituationPropSvg
                item={selectedItem}
                predicate={predicate}
                walkTime={anim.walkTime}
                actionT={actionT}
                aftermathT={phase === 'aftermath' ? anim.aftermathT : 0}
                isComplete={currentStep === 5}
              />
            </g>
          )}

          {/* 2. Brief pine board break ('송판격파') when kicking '다' at Step 3 (aligned to raised morphY = 144) */}
          {kickP > 0.02 && kickP < 0.85 && (
            <g transform={`translate(${daX}, 144)`} className="pointer-events-none">
              <TaekwondoBoardBreakSvg
                progress={(kickP - 0.02) / 0.83}
                scale={0.92}
                direction="right"
                showTag={true}
              />
            </g>
          )}

          {/* 3. Full-stage character acting across open ground stage (with Shy 👉👈 pose, Polite Host 🙇, or Synchronized Buddy!) */}
          {isShyWish ? (
            <g transform={`translate(${jollaX}, ${jollaY})`} onClick={toggleJollaPause} className="cursor-pointer">
              <rect x="-48" y="-76" width="96" height="132" fill="transparent" />
              <ShyWishJollamanSvg walkTime={anim.walkTime} whisperText={getWishWhisperText(predId)} taekwondoDobok={true} />
            </g>
          ) : isPoliteHost ? (
            <g transform={`translate(${jollaX}, ${jollaY})`} onClick={toggleJollaPause} className="cursor-pointer">
              <rect x="-48" y="-76" width="96" height="132" fill="transparent" />
              <PoliteHostJollamanSvg
                walkTime={anim.walkTime}
                phrase={politeCfg.phrase}
                holdingIcon={politeCfg.holdingIcon}
                taekwondoDobok={true}
              />
            </g>
          ) : (
            <g opacity={enterOpacity}>
              {isSuggestSync && (
                <g transform={`translate(${jollaX + 62}, ${jollaY}) rotate(${jollaRot}, 0, 0)`}>
                  <ellipse cx="0" cy={52} rx="16" ry="4.5" fill="#1E293B" opacity="0.2" />
                  <JollamanCharacterSvg
                    faceMode={jollaFaceMode}
                    isWalking={isWalkingMotion}
                    legSwing={legSwing}
                    armSwing={armSwing}
                    walkTime={anim.walkTime}
                    activeChar="친"
                  />
                  <path d="M-11 -18 Q0 -12 11 -18 L9 -11 Q0 -5 -9 -11 Z" fill="#14B8A6" stroke="#0F766E" strokeWidth="1.8" />
                  <g transform="translate(-28, -68)">
                    <rect x="-48" y="-12" width="96" height="22" rx="11" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.2" />
                    <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#DC2626">
                      {buddyCallout}
                    </text>
                  </g>
                </g>
              )}
              <g
                transform={`translate(${jollaX}, ${jollaY}) rotate(${jollaRot}, 0, 0) scale(${jollaFacing * enterScale}, ${enterScale})`}
                onClick={toggleJollaPause}
                className="cursor-pointer"
              >
                <rect x="-48" y="-76" width="96" height="132" fill="transparent" />
                {jollaRot === 0 && jollaY < GROUND_Y && (
                  <ellipse cx="0" cy={52 + bounceY} rx="18" ry="5" fill="#1E293B" opacity="0.22" />
                )}
                {isProgressiveRun && (
                  <g stroke="#F97316" strokeWidth="2.6" strokeLinecap="round" opacity="0.68">
                    <line x1="-38" y1="-22" x2="-58" y2="-22" />
                    <line x1="-34" y1="-4" x2="-62" y2="-4" />
                    <line x1="-36" y1="14" x2="-54" y2="14" />
                  </g>
                )}
                <JollamanCharacterSvg
                  faceMode={jollaFaceMode}
                  isWalking={isWalkingMotion}
                  legSwing={legSwing}
                  armSwing={armSwing}
                  walkTime={anim.walkTime}
                  activeChar={predicate.stem.slice(0, 1)}
                  taekwondoDobok={true}
                />
                {(predId === 'gada' || predId === 'oda') && slotId === 'future' && actionT >= STEP_2_T && (
                  <g transform="translate(-32, 30)">
                    <rect x="-12" y="-16" width="24" height="28" rx="4" fill="#7C3AED" stroke="#0F172A" strokeWidth="2.2" />
                    <line x1="0" y1="-24" x2="0" y2="-16" stroke="#0F172A" strokeWidth="2.4" />
                    <circle cx="-7" cy="14" r="3" fill="#0F172A" />
                    <circle cx="7" cy="14" r="3" fill="#0F172A" />
                  </g>
                )}
                {(predId === 'gada' || predId === 'masida') && slotId === 'sequence' && actionT >= STEP_4_T && (
                  <g transform="translate(22, -4)">
                    <rect x="-7" y="-8" width="14" height="14" rx="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
                    <rect x="-6" y="-7" width="12" height="4" fill="#78350F" />
                  </g>
                )}
              </g>
            </g>
          )}

          {/* 4. Raised Transparent Morph Board Letters & Top Step HUD leaving full ground floor open! */}
          {(() => {
            const MORPH_Y = 144;
            const blinkPhase = isBlinkStep ? (actionT - STEP_4_T) / (STEP_5_T - STEP_4_T) : actionT >= STEP_5_T ? 1 : 0;
            const mergeP = isBlinkStep && blinkPhase >= 0.45 ? Math.min(1, (blinkPhase - 0.45) / 0.45) : 0;

            if (currentStep === 5) {
              return (
                <g>
                  <g transform={`translate(505, ${MORPH_Y})`}>
                    <SparkleBurstSvg color={selectedItem.color} progress={anim.aftermathT} />
                  </g>
                  <g transform={`translate(505, ${MORPH_Y}) scale(${completePop})`}>
                    <GiantHangulSvg
                      text={selectedItem.key}
                      size={finalSize}
                      fill={selectedItem.color}
                      stroke="#FFFFFF"
                      strokeWidth={keyNoSpaceLen >= 6 ? 8 : 11}
                    />
                  </g>
                </g>
              );
            }

            if (isAhDrop) {
              const secondChar = slotId === 'present' ? '요' : '서';
              const endX = 745 - endingEnterP * 130 - attachP * 70;
              const endY = MORPH_Y - Math.sin(endingEnterP * Math.PI) * 20 * (actionT < STEP_3_T ? 1 : 0);
              return (
                <g transform={`translate(505, ${MORPH_Y}) scale(${verbPopScale}) translate(-505, ${-MORPH_Y})`}>
                  {!isBlinkStep ? (
                    <g transform={`translate(${stemX}, ${MORPH_Y})`}>
                      <GiantHangulSvg text={stem} size={baseSize} fill="#1E293B" />
                    </g>
                  ) : (
                    <g transform={`translate(${stemX + mergeP * 24}, ${MORPH_Y})`}>
                      <BlinkHighlightRingSvg blinkOn={blinkOn} color={selectedItem.color} rx={50} ry={50} />
                      <GiantHangulSvg
                        text={stem}
                        size={baseSize + 4}
                        fill={blinkOn ? '#EA580C' : '#0F172A'}
                        stroke={blinkOn ? '#FEF08A' : '#FFFFFF'}
                        strokeWidth={10}
                      />
                    </g>
                  )}

                  {kickP < 0.96 && (
                    <g
                      transform={`translate(${daX + kickP * 380}, ${
                        MORPH_Y - kickP * 170 + kickP * kickP * 75
                      }) rotate(${kickP * 680})`}
                      opacity={1 - kickP}
                    >
                      <GiantHangulSvg text="다" size={baseSize} fill="#64748B" />
                    </g>
                  )}

                  {actionT >= STEP_2_T && (
                    <g>
                      {!isBlinkStep ? (
                        <g transform={`translate(${endX}, ${endY})`}>
                          <GiantHangulSvg text="아" size={baseSize} fill="#0F172A" />
                        </g>
                      ) : (
                          mergeP < 0.94 && (
                          <g transform={`translate(${daX - mergeP * Math.round(baseSize * 0.65)}, ${MORPH_Y})`} opacity={1 - mergeP}>
                            <BlinkHighlightRingSvg blinkOn={blinkOn} color={selectedItem.color} rx={48} ry={48} />
                            <GiantHangulSvg
                              text="아"
                              size={baseSize * (1 - mergeP * 0.35)}
                              fill={blinkOn ? '#EA580C' : '#0F172A'}
                              stroke={blinkOn ? '#FEF08A' : '#FFFFFF'}
                              strokeWidth={10}
                            />
                          </g>
                        )
                      )}
                      <g transform={`translate(${endX + Math.round(baseSize * 1.06) - mergeP * Math.round(baseSize * 0.82)}, ${endY})`}>
                        <GiantHangulSvg text={secondChar} size={baseSize} fill="#0F172A" />
                      </g>
                    </g>
                  )}
                </g>
              );
            }

            // Compute generalized Step 4 blink-merge text split for all 9 predicates!
            let morphStem = stem;
            let morphEnding = cleanEnding;
            if (isBlinkStep && mergeP >= 0.5) {
              if ((predId === 'meokda' || predId === 'jada') && slotId === 'polite') {
                morphStem = selectedItem.key.slice(0, -2); // '드' or '주무'
                morphEnding = '세요';
              } else if (slotId === 'past' && predId !== 'meokda' && predId !== 'jota') {
                morphStem = selectedItem.key.slice(0, -2); // '갔'/'왔'/'마셨'/'봤'/'했'/'잤'/'예뻤'
                morphEnding = '어요';
              } else if (slotId === 'future' && predId !== 'meokda' && predId !== 'jota') {
                morphStem = selectedItem.key.split(' ')[0]; // '갈'/'올'/'마실'/'볼'/'할'/'잘'/'예쁠'
                morphEnding = '거예요';
              } else if (
                (slotId === 'present' || slotId === 'sequence') &&
                (predId === 'oda' || predId === 'masida' || predId === 'boda' || predId === 'hada' || predId === 'yeppeuda')
              ) {
                morphStem = selectedItem.key.slice(0, -1); // '와'/'마셔'/'봐'/'해'/'예뻐'
                morphEnding = selectedItem.key.slice(-1); // '요' or '서'
              } else if (predId === 'yeppeuda' && (slotId === 'wish' || slotId === 'progressive')) {
                morphStem = '예뻐';
                morphEnding = slotId === 'wish' ? '지고 싶어요' : '지고 있어요';
              } else if (predId === 'yeppeuda' && slotId === 'suggest') {
                morphStem = '예쁜';
                morphEnding = '가요?';
              }
            }

            const stemDeltaPx = (morphStem.length - stem.length) * unitW;
            const displayStemX = isBlinkStep ? stemX - stemDeltaPx * 0.45 : stemX;
            const endVisualUnits = Math.max(1, morphEnding.replace(/\s+/g, '').length);
            const endHalfSpan = ((endVisualUnits - 1) * baseSize * 1.02) / 2;
            const endTargetCenterX =
              daX + stemDeltaPx * 0.55 + (endVisualUnits <= 1.1 ? 0 : (endVisualUnits - 1) * unitW * 0.5);
            const endStartCenterX = Math.max(740, endTargetCenterX + 130);
            const endCurX = endStartCenterX - (endStartCenterX - endTargetCenterX) * Math.min(1, endingEnterP * 0.72 + attachP * 0.28);
            const endCurY = MORPH_Y - Math.sin(endingEnterP * Math.PI) * 20 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g transform={`translate(505, ${MORPH_Y}) scale(${verbPopScale}) translate(-505, ${-MORPH_Y})`}>
                {!isBlinkStep ? (
                  <g transform={`translate(${stemX}, ${MORPH_Y})`}>
                    <GiantHangulSvg text={stem} size={baseSize} fill="#1E293B" />
                  </g>
                ) : (
                  <g transform={`translate(${displayStemX}, ${MORPH_Y})`}>
                    <BlinkHighlightRingSvg
                      blinkOn={blinkOn}
                      color={selectedItem.color}
                      rx={Math.max(40, morphStem.length * baseSize * 0.48)}
                      ry={baseSize * 0.4}
                    />
                    <GiantHangulSvg
                      text={morphStem}
                      size={baseSize}
                      fill={blinkOn ? '#EA580C' : '#0F172A'}
                      stroke={blinkOn ? '#FEF08A' : '#FFFFFF'}
                      strokeWidth={baseSize >= 95 ? 10 : 8}
                    />
                  </g>
                )}

                {kickP < 0.96 && (
                  <g
                    transform={`translate(${daX + kickP * 380}, ${
                      MORPH_Y - kickP * 170 + kickP * kickP * 75
                    }) rotate(${kickP * 680})`}
                    opacity={1 - kickP}
                  >
                    <GiantHangulSvg text="다" size={baseSize} fill="#64748B" />
                  </g>
                )}

                {actionT >= STEP_2_T && (
                  <g transform={`translate(${endCurX}, ${endCurY})`}>
                    {isBlinkStep && (
                      <BlinkHighlightRingSvg
                        blinkOn={blinkOn}
                        color={selectedItem.color}
                        rx={Math.max(48, endHalfSpan + baseSize * 0.42)}
                        ry={baseSize * 0.42}
                      />
                    )}
                    <GiantHangulSvg
                      text={morphEnding}
                      size={baseSize}
                      fill={isBlinkStep && blinkOn ? '#EA580C' : '#0F172A'}
                      stroke={isBlinkStep && blinkOn ? '#FEF08A' : '#FFFFFF'}
                      strokeWidth={baseSize >= 95 ? 10 : 8}
                    />
                  </g>
                )}
              </g>
            );
          })()}

          <StepProgressHudSvg
            step={currentStep}
            stepText={stepHudTextMap[currentStep]}
            accentColor={selectedItem.color}
            centerX={shorts.shortsAspect ? 505 : 590}
            y={28}
          />
        </g>
      )}

      {/* Golden Hero Spark Burst when starting the Proud Salute */}
      {isCascadeActive && cState.touchTriggered && cState.touchBurstElapsed < 0.55 && (
        <g transform={`translate(${cState.startX}, ${GROUND_Y - 70})`} className="pointer-events-none">
          <SparkleBurstSvg
            color={predicate.themeColor}
            progress={Math.min(1, cState.touchBurstElapsed / 0.5)}
          />
        </g>
      )}

      {/* Taekwondo Pine Board Breaks ('송판격파') during Intro Cascade for ALL predicates */}
      {isCascadeActive && cState.boardBreaks.map((brk) => (
        <g key={brk.id} transform={`translate(${brk.x}, ${brk.y})`}>
          <TaekwondoBoardBreakSvg
            progress={brk.elapsed / 0.36}
            scale={brk.scale}
            direction="left"
            showTag={brk.showTag}
          />
        </g>
      ))}

      {/* J-man Character (Unified Proud Salute -> Taekwondo Flying Kick -> Bow OR Normal Walking) */}
      {isCascadeActive ? (
        <g
          transform={`translate(${cascadeX}, ${cascadeY})`}
          onClick={toggleJollaPause}
          className="cursor-pointer"
        >
          {cascadeStep === 'salute' && (
            <JollamanProudSaluteSvg
              walkTime={anim.walkTime}
              progress={Math.min(1, cState.elapsed / (expressionSlowListen ? 1.72 : 1.48))}
              baseForm={predicate.baseForm}
              accentColor={predicate.themeColor}
            />
          )}
          {(cascadeStep === 'leapTop' || cascadeStep === 'sliding') && (
            <JollamanFlyingKickSvg
              walkTime={anim.walkTime}
              kickPump={cascadeKickPump}
              showHitSpark={cascadeStep === 'sliding' && cState.elapsed < 0.18}
              accentColor={activeCascadeItem?.color ?? predicate.themeColor}
              taekwondoDemo={true}
            />
          )}
          {cascadeStep === 'bow' && (
            <JollamanGentlemanBowSvg
              bowAmount={cascadeBowAmt}
              accentColor={predicate.themeColor}
              taekwondoDobok={true}
            />
          )}
        </g>
      ) : phase === 'walking' ? (
        <g
          transform={`translate(${displayWalkX}, ${jollaY}) rotate(${jollaRot}, 0, 0) scale(${jollaFacing}, 1)`}
          onClick={toggleJollaPause}
          className="cursor-pointer"
        >
          <rect x="-48" y="-76" width="96" height="132" fill="transparent" />
          {jollaRot === 0 && jollaY < GROUND_Y && (
            <ellipse cx="0" cy={52 + bounceY} rx="18" ry="5" fill="#1E293B" opacity="0.22" />
          )}
          <JollamanCharacterSvg
            faceMode={jollaFaceMode}
            isWalking={isWalkingMotion}
            legSwing={legSwing}
            armSwing={armSwing}
            walkTime={anim.walkTime}
            activeChar={predicate.stem.slice(0, 1)}
            taekwondoDobok={true}
          />
        </g>
      ) : null}

      {/* Live Rapid-Read Shout Banner rendered last so text is always in front of graphics */}
      {isCascadeActive && cascadeStep === 'sliding' && activeCascadeItem && (
        <g
          transform={shorts.shortsAspect ? 'translate(346, 192)' : 'translate(565, 195)'}
          className="pointer-events-none"
        >
          <rect
            x={shorts.shortsAspect ? -106 : -150}
            y={shorts.shortsAspect ? -40 : -44}
            width={shorts.shortsAspect ? 212 : 300}
            height={shorts.shortsAspect ? 80 : 88}
            rx={shorts.shortsAspect ? 20 : 24}
            fill="#FFFFFF"
            fillOpacity="0.95"
            stroke={activeCascadeItem.color}
            strokeWidth={shorts.shortsAspect ? 4 : 4.5}
          />
          <text
            x="0"
            y={shorts.shortsAspect ? -16 : -18}
            textAnchor="middle"
            fontSize={shorts.shortsAspect ? 11 : 13.5}
            fontWeight="900"
            fill="#64748B"
          >
            {`${predicate.baseForm} → ${activeCascadeItem.ruleBadge}`}
          </text>
          <text
            x="0"
            y={shorts.shortsAspect ? 21 : 24}
            textAnchor="middle"
            fontSize={
              shorts.shortsAspect
                ? activeCascadeItem.key.length >= 8
                  ? 19
                  : activeCascadeItem.key.length >= 6
                  ? 22
                  : 27
                : activeCascadeItem.key.length >= 6
                ? 30
                : 38
            }
            fontWeight="900"
            fill={activeCascadeItem.color}
          >
            {activeCascadeItem.key}
          </text>
        </g>
      )}
    </JollamanStageShell>
  );
};

export const JollamanExpressionSimulation: React.FC<JollamanExpressionSimulationProps> = ({
  audioEnabled = true,
}) => {
  const [activeVerbId, setActiveVerbId] = useState<ExpressionPredicateId>(
    DEFAULT_EXPRESSION_PREDICATE.id
  );
  const [verbResetTick, setVerbResetTick] = useState(0);
  const { cleanRecordMode, simpleWhiteShorts, studioOpen, stopAutoplay } = useShortsStudio();

  const activePredicate = useMemo(() => getPredicateById(activeVerbId), [activeVerbId]);
  const showVerbBar = !cleanRecordMode && !(simpleWhiteShorts && studioOpen);

  return (
    <div className="w-full max-w-[1200px] mx-auto flex flex-col font-body">
      {showVerbBar && (
        <div className="pb-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-[11px] font-black text-slate-500 tracking-wide uppercase mr-1">
              용언 선택
            </span>
            {EXPRESSION_PREDICATES.map((pred) => {
              const isSelected = pred.id === activeVerbId;
              const isAdj = pred.partOfSpeech === '형용사';
              return (
                <button
                  key={pred.id}
                  type="button"
                  onClick={() => {
                    cancelKoreanSpeech();
                    stopAutoplay();
                    playCutePop();
                    setActiveVerbId(pred.id);
                    setVerbResetTick((k) => k + 1);
                  }}
                  style={
                    isSelected
                      ? { borderColor: pred.themeColor, color: pred.themeColor }
                      : undefined
                  }
                  className={`px-2.5 py-1 border-b-2 text-xs sm:text-[13px] font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1 ${
                    isSelected
                      ? 'bg-slate-100 font-extrabold text-slate-900'
                      : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>{pred.emoji}</span>
                  <span>{pred.baseForm}</span>
                  {isAdj && (
                    <span className="text-[9px] font-black text-pink-600 bg-pink-50 px-1 border border-pink-200">
                      형
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="text-[11px] font-bold text-slate-600 flex items-center gap-1.5">
            <span
              className="px-1.5 py-0.5 text-[10px] font-black border"
              style={{ borderColor: activePredicate.themeColor, color: activePredicate.themeColor }}
            >
              {activePredicate.posBadge}
            </span>
            <span>
              {activePredicate.ruleHint} · {activePredicate.englishBase}
            </span>
          </div>
        </div>
      )}

      <ExpressionVerbStage
        key={`${activePredicate.id}-${verbResetTick}`}
        predicate={activePredicate}
        audioEnabled={audioEnabled}
      />
    </div>
  );
};
