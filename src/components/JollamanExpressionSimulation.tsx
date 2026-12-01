import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  cancelKoreanSpeech,
  isKoreanSpeechEnabled,
  playCartoonImpact,
  playCartoonSplat,
  playCutePop,
  playIrregularSfx,
  playIrregularStepSfx,
  playSuccessChime,
  speakKorean,
  startBgm,
} from '../utils/audio';
import { useJollamanStageEngine } from '../hooks/useJollamanStageEngine';
import { getLeftBubbleWidth, JollamanStageShell, StageTabGroup } from './JollamanStageShell';
import { tRevealSubtitle, tWordMeaning } from '../utils/i18nSlot';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { getSeriesCornerIcon } from './JollamanFlashcardIcons';
import { useShortsStudio } from '../context/ShortsStudioContext';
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
  CartoonHeartSvg,
  GiantHangulSvg,
  JollamanCharacterSvg,
  JollamanFaceMode,
  SpaceXRocketSvg,
  SparkleBurstSvg,
} from './JollamanSprites';
import { BuddyJollamanSvg } from './JollamanSprites3';
import { BlazingDaySunSvg } from './JollamanSprites6';
import { BlinkHighlightRingSvg, StepProgressHudSvg } from './JollamanSprites10';
import { GiantBobaCupSvg, GreenCityBusSvg } from './JollamanSprites14';
import {
  CrystalFortuneOrbSvg,
  RoyalCrownAndCarpetSvg,
  TimeMachineCapsuleSvg,
} from './JollamanSprites15';

export { EXPRESSION_ITEMS };
export type { ExpressionGroup, ExpressionItem, ExpressionKey };

const ExpressionBackdrop: React.FC<{
  group: ExpressionGroup;
  walkTime: number;
  scrollOffset: number;
}> = ({ group, walkTime, scrollOffset }) => {
  const palette: Record<
    ExpressionGroup,
    { skyTop: string; skyBot: string; hill: string; ground: string; path: string }
  > = {
    tense: { skyTop: '#38BDF8', skyBot: '#F0F9FF', hill: '#BAE6FD', ground: '#0284C7', path: '#E0F2FE' },
    mood: { skyTop: '#FB7185', skyBot: '#FFF1F2', hill: '#FECDD3', ground: '#E11D48', path: '#FFE4E6' },
    link: { skyTop: '#34D399', skyBot: '#ECFDF5', hill: '#A7F3D0', ground: '#059669', path: '#D1FAE5' },
  };
  const p = palette[group];

  return (
    <g>
      <defs>
        <linearGradient id={`p18Sky-${group}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="100%" stopColor={p.skyBot} />
        </linearGradient>
      </defs>
      <rect x="0" y="-80" width="1000" height="625" fill={`url(#p18Sky-${group})`} />
      <g opacity="0.82">
        {[175, 515, 855].map((cx, idx) => (
          <g
            key={cx}
            transform={`translate(${
              (((cx - scrollOffset * 0.14) % 1060 + 1060) % 1060) -
              30 +
              Math.sin(walkTime * 0.45 + idx) * 8
            }, ${126 + (idx % 2) * 16})`}
          >
            <circle cx="-22" cy="8" r="18" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="24" fill="#FFFFFF" />
            <circle cx="24" cy="8" r="18" fill="#FFFFFF" />
          </g>
        ))}
      </g>
      <g transform={`translate(${-(scrollOffset * 0.2) % 1000}, 0)`}>
        {[0, 1000].map((off) => (
          <path
            key={off}
            transform={`translate(${off}, 0)`}
            d="M0 348 Q260 282 560 338 T1000 326 L1000 368 L0 368 Z"
            fill={p.hill}
          />
        ))}
      </g>
      <rect x="0" y="352" width="1000" height="195" fill={p.ground} />
      <rect x="0" y="366" width="1000" height="52" fill={p.path} />
      <line x1="0" y1="366" x2="1000" y2="366" stroke="#334155" strokeWidth="2.5" opacity="0.45" />
      <line x1="0" y1="418" x2="1000" y2="418" stroke="#334155" strokeWidth="2" opacity="0.28" />
    </g>
  );
};

/**
 * Rich visual prop illustrating the situational meaning of any predicate's 11 expression slots on stage.
 */
const ExpressionSituationPropSvg: React.FC<{
  item: ExpressionItem;
  predicate: ExpressionPredicateSpec;
  walkTime: number;
  actionT: number;
  isComplete: boolean;
}> = ({ item, predicate, walkTime, actionT, isComplete }) => {
  const pulse = 1 + Math.sin(walkTime * 5) * 0.06;
  const badgeText = item.propBadge;
  const badgeW = Math.max(122, Math.min(184, badgeText.length * 10.5 + 22));

  switch (item.slotId) {
    case 'present':
      return (
        <g transform="translate(815, 295)">
          {predicate.id === 'meokda' || predicate.id === 'masida' ? (
            <g>
              <circle cx="0" cy="14" r="56" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
              <circle cx="0" cy="14" r="40" fill="#FEF3C7" stroke="#059669" strokeWidth="2.5" strokeDasharray="6 4" />
              <text x="0" y="28" textAnchor="middle" fontSize="48">
                {item.emoji}
              </text>
            </g>
          ) : predicate.id === 'jota' || predicate.id === 'yeppeuda' ? (
            <g transform={`scale(${pulse})`}>
              <circle cx="0" cy="8" r="56" fill="#FEF9C3" stroke="#059669" strokeWidth="4" />
              <text x="0" y="24" textAnchor="middle" fontSize="54">
                {item.emoji}
              </text>
            </g>
          ) : (
            <g>
              <rect x="-66" y="-44" width="132" height="114" rx="10" fill="#FEF3C7" stroke="#0F172A" strokeWidth="4" />
              <polygon points="-78,-42 0,-96 78,-42" fill="#059669" stroke="#0F172A" strokeWidth="4" />
              <circle cx="0" cy="-64" r="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
              <rect x="-24" y="14" width="48" height="56" rx="6" fill="#B45309" stroke="#0F172A" strokeWidth="3.5" />
              <text x="0" y="-2" textAnchor="middle" fontSize="22">
                {item.emoji}
              </text>
            </g>
          )}
          <rect x={-badgeW / 2} y="-128" width={badgeW} height="28" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="3" />
          <text x="0" y="-110" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#059669">
            {badgeText}
          </text>
        </g>
      );

    case 'past':
      return (
        <g transform="translate(815, 295)">
          <TimeMachineCapsuleSvg walkTime={walkTime} active={true} />
          <rect x={-badgeW / 2} y="-128" width={badgeW} height="28" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3" />
          <text x="0" y="-110" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#2563EB">
            {badgeText}
          </text>
        </g>
      );

    case 'future': {
      const liftY = isComplete ? -18 - Math.sin(walkTime * 6) * 8 : 0;
      return (
        <g transform={`translate(815, ${285 + liftY})`}>
          <SpaceXRocketSvg firing={true} walkTime={walkTime} />
          <rect x={-badgeW / 2} y="-122" width={badgeW} height="28" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3" />
          <text x="0" y="-104" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#7C3AED">
            {badgeText}
          </text>
        </g>
      );
    }

    case 'suggest':
      return (
        <g transform="translate(815, 314)">
          {predicate.partOfSpeech === '형용사' ? (
            <g transform={`translate(0, -18) scale(${pulse})`}>
              <circle cx="0" cy="-12" r="56" fill="#FEF2F2" stroke="#DC2626" strokeWidth="4" />
              <text x="0" y="6" textAnchor="middle" fontSize="50">
                {item.emoji}
              </text>
            </g>
          ) : (
            <g transform={`translate(0, ${-Math.abs(Math.sin(walkTime * 7)) * 14}) scale(-1, 1)`}>
              <BuddyJollamanSvg walkTime={walkTime} isWalking={true} hugging={isComplete} />
            </g>
          )}
          <rect x={-badgeW / 2} y="-142" width={badgeW} height="30" rx="10" fill="#FEF2F2" stroke="#DC2626" strokeWidth="3" />
          <text x="0" y="-122" textAnchor="middle" fontSize="14" fontWeight="900" fill="#DC2626">
            {badgeText}
          </text>
        </g>
      );

    case 'polite':
      return (
        <g transform="translate(815, 316)">
          <g transform="translate(0, -18) scale(1.25)">
            <RoyalCrownAndCarpetSvg />
          </g>
          <rect x={-badgeW / 2} y="-128" width={badgeW} height="28" rx="8" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3" />
          <text x="0" y="-110" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0D9488">
            {badgeText}
          </text>
        </g>
      );

    case 'wish':
      return (
        <g transform={`translate(815, 278) scale(${pulse})`}>
          <ellipse cx="0" cy="-14" rx="88" ry="52" fill="#FFFFFF" stroke="#EC4899" strokeWidth="4" />
          <circle cx="-68" cy="44" r="14" fill="#FFFFFF" stroke="#EC4899" strokeWidth="3" />
          <circle cx="-90" cy="64" r="8" fill="#FFFFFF" stroke="#EC4899" strokeWidth="2.5" />
          <g transform="translate(-38, -16)">
            <CartoonHeartSvg size={1.1} color="#EC4899" stroke="#831843" />
          </g>
          <text x="20" y="-8" textAnchor="middle" fontSize="18" fontWeight="900" fill="#BE185D">
            {predicate.baseForm}!
          </text>
          <rect x={-badgeW / 2} y="-92" width={badgeW} height="26" rx="8" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2.5" />
          <text x="0" y="-75" textAnchor="middle" fontSize="13" fontWeight="900" fill="#EC4899">
            {badgeText}
          </text>
        </g>
      );

    case 'progressive':
      return (
        <g transform="translate(810, 315)">
          {predicate.id === 'gada' || predicate.id === 'oda' ? (
            <g transform={`translate(${Math.sin(walkTime * 6) * 8}, 0) scale(0.84)`}>
              <GreenCityBusSvg walkTime={walkTime} label="LIVE!" />
            </g>
          ) : (
            <g transform={`translate(0, -18) scale(${pulse})`}>
              <rect x="-66" y="-44" width="132" height="88" rx="18" fill="#FFF7ED" stroke="#F97316" strokeWidth="4" />
              <text x="0" y="14" textAnchor="middle" fontSize="48">
                {item.emoji}
              </text>
            </g>
          )}
          <rect x={-badgeW / 2} y="-134" width={badgeW} height="28" rx="8" fill="#FFF7ED" stroke="#F97316" strokeWidth="3" />
          <text x="0" y="-116" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#EA580C">
            {badgeText}
          </text>
        </g>
      );

    case 'and':
      return (
        <g transform="translate(810, 290)">
          <rect x="-82" y="-36" width="68" height="82" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
          <text x="-48" y="2" textAnchor="middle" fontSize="24">
            {predicate.emoji}
          </text>
          <text x="-48" y="28" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0369A1">
            ① {predicate.stem}고
          </text>
          <text x="0" y="10" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0284C7">
            +
          </text>
          <rect x="14" y="-36" width="68" height="82" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="3.5" />
          <text x="48" y="2" textAnchor="middle" fontSize="24">
            ✨
          </text>
          <text x="48" y="28" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#B45309">
            ② 또!
          </text>
          <rect x={-badgeW / 2} y="-82" width={badgeW} height="28" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <text x="0" y="-64" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0284C7">
            {badgeText}
          </text>
        </g>
      );

    case 'if':
      return (
        <g transform="translate(815, 295)">
          <CrystalFortuneOrbSvg walkTime={walkTime + actionT} />
          <rect x={-badgeW / 2} y="-128" width={badgeW} height="28" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
          <text x="0" y="-110" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#B45309">
            {badgeText}
          </text>
        </g>
      );

    case 'sequence':
      return (
        <g transform="translate(815, 305)">
          {predicate.id === 'gada' || predicate.id === 'masida' ? (
            <g transform="translate(18, 0) scale(0.92)">
              <GiantBobaCupSvg drainLevel={isComplete ? 0.45 : 0.1} />
            </g>
          ) : (
            <g transform="translate(0, -14)">
              <rect x="-78" y="-36" width="156" height="84" rx="16" fill="#F0FDF4" stroke="#16A34A" strokeWidth="4" />
              <text x="0" y="14" textAnchor="middle" fontSize="34">
                {predicate.emoji} ➡️ ✨
              </text>
            </g>
          )}
          <rect x={-badgeW / 2} y="-134" width={badgeW} height="28" rx="8" fill="#F0FDF4" stroke="#16A34A" strokeWidth="3" />
          <text x="0" y="-116" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#15803D">
            {badgeText}
          </text>
        </g>
      );

    case 'because':
      return (
        <g transform="translate(815, 290)">
          <BlazingDaySunSvg heating={isComplete} walkTime={walkTime} />
          <rect x={-badgeW / 2} y="-128" width={badgeW} height="28" rx="8" fill="#FAF5FF" stroke="#9333EA" strokeWidth="3" />
          <text x="0" y="-110" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#7E22CE">
            {badgeText}
          </text>
        </g>
      );
  }
};

const IntroClickableButtonSvg: React.FC<{
  baseForm: string;
  themeColor: string;
  walkTime: number;
  squishP?: number;
  onTrigger: () => void;
}> = ({ baseForm, themeColor, walkTime, squishP = 0, onTrigger }) => {
  const pulse = 1 + Math.sin(walkTime * 6.5) * 0.052;
  const tilt = Math.sin(walkTime * 4.2) * 1.6;
  const squishScale = squishP > 0 ? 1 - Math.sin(squishP * Math.PI) * 0.24 : 1;
  const fingerBob = Math.sin(walkTime * 9.5) * 8;
  const ringPulse = (walkTime * 1.4) % 1;

  return (
    <g
      transform={`translate(565, 198) rotate(${tilt}) scale(${pulse * squishScale})`}
      onClick={(e) => {
        e.stopPropagation();
        onTrigger();
      }}
      className="cursor-pointer"
      role="button"
      aria-label={`${baseForm} 9종 한방 정복 시작하기`}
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
        x={-144 - ringPulse * 28}
        y={-46 - ringPulse * 14}
        width={288 + ringPulse * 56}
        height={92 + ringPulse * 28}
        rx={48 + ringPulse * 14}
        fill="none"
        stroke="#FACC15"
        strokeWidth="4"
        opacity={(1 - ringPulse) * 0.72}
      />
      <rect
        x="-146"
        y="-48"
        width="292"
        height="96"
        rx="48"
        fill="#FDE047"
        opacity={0.3 + Math.sin(walkTime * 7) * 0.14}
      />

      {/* Radiating comic rays */}
      {[0, 30, 60, 120, 150, 180, 210, 240, 300, 330].map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const r1 = 148;
        const r2 = 166 + Math.sin(walkTime * 8 + idx) * 6;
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
      <rect x="-138" y="-34" width="276" height="86" rx="43" fill="#881337" stroke="#0F172A" strokeWidth="4" />

      {/* Main glossy candy button face */}
      <rect
        x="-138"
        y="-44"
        width="276"
        height="86"
        rx="43"
        fill="url(#exprCtaGrad)"
        stroke="#0F172A"
        strokeWidth="4"
      />
      {/* Top glossy highlight */}
      <rect x="-112" y="-36" width="224" height="22" rx="11" fill="#FFFFFF" opacity="0.28" />

      {/* Top mini teaser badge */}
      <g transform="translate(0, -48)">
        <rect x="-86" y="-13" width="172" height="24" rx="12" fill="#FEF08A" stroke="#0F172A" strokeWidth="2.8" />
        <text x="0" y="3" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#B91C1C">
          🔥 클릭하고 싶지? (3초!)
        </text>
      </g>

      {/* Main bold button label */}
      <text
        x="-6"
        y="7"
        textAnchor="middle"
        fontSize="24"
        fontWeight="900"
        fill="#FFFFFF"
        stroke="#881337"
        strokeWidth="4"
        style={{ paintOrder: 'stroke fill' }}
      >
        {baseForm} 9종 한방!
      </text>

      {/* Twinkling 4-point sparkles */}
      {[
        { x: -124, y: -26, s: 1 },
        { x: 120, y: -32, s: 0.85 },
        { x: -118, y: 24, s: 0.75 },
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
      <g transform={`translate(${116 - fingerBob * 0.5}, ${22 - fingerBob * 0.65}) rotate(-18)`}>
        <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
        <text x="0" y="8" textAnchor="middle" fontSize="24">
          👆
        </text>
      </g>
    </g>
  );
};

const JollamanFlyingKickSvg: React.FC<{
  walkTime: number;
  kickPump: number;
  showHitSpark?: boolean;
  accentColor?: string;
}> = ({ walkTime, kickPump, showHitSpark = false, accentColor = '#EF4444' }) => {
  const kickExt = -46 - Math.sin(kickPump * Math.PI) * 8;
  const flutter = Math.sin(walkTime * 36) * 5;

  return (
    <g>
      {/* Trailing comic wind speed streaks */}
      <g stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.78">
        <line x1="28" y1="-26" x2="62" y2="-26" />
        <line x1="34" y1="-10" x2="72" y2="-10" />
        <line x1="26" y1="8" x2="58" y2="8" />
      </g>

      {/* Flying body tilted horizontally in side-kick form (kicking LEFT toward speech bubbles!) */}
      <g transform="rotate(26)">
        {/* Chambered back leg (bent sharply) */}
        <path
          d="M8 10 L26 2 L20 20"
          fill="none"
          stroke="#0F172A"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse cx="22" cy="23" rx="8" ry="4.5" transform="rotate(25, 22, 23)" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

        {/* Extended flying side-kick leg straight toward the bubble! */}
        <line x1="2" y1="10" x2={kickExt} y2="-2" stroke="#0F172A" strokeWidth="5.4" strokeLinecap="round" />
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

        {/* Torso */}
        <line x1="4" y1="-16" x2="4" y2="12" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />

        {/* Guard arms */}
        <path d="M2 -12 L-16 -4 L-12 -16" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-12" cy="-17" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <path d="M6 -10 L24 -18" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
        <circle cx="25" cy="-19" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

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

const JollamanGentlemanBowSvg: React.FC<{
  bowAmount: number; // 0 (upright) -> 1 (deep graceful bow)
  accentColor: string;
}> = ({ bowAmount, accentColor }) => {
  const bowDeg = bowAmount * 30;
  return (
    <g>
      {/* Ground shadow */}
      <ellipse cx="0" cy="50" rx="22" ry="5.5" fill="#1E293B" opacity="0.25" />

      {/* Neat standing legs with red sneakers */}
      <line x1="-5" y1="14" x2="-7" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-4" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="7" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      {/* Upper body bowing smoothly from waist (y = 14) */}
      <g transform={`translate(0, 14) rotate(${bowDeg}) translate(0, -14)`}>
        {/* Torso */}
        <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />

        {/* Dapper Gentleman Bowtie */}
        <g transform="translate(0, -14)">
          <polygon points="0,0 -8,-4.5 -8,4.5" fill={accentColor} stroke="#0F172A" strokeWidth="1.5" />
          <polygon points="0,0 8,-4.5 8,4.5" fill={accentColor} stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="2.4" fill="#FEF08A" stroke="#0F172A" strokeWidth="1.2" />
        </g>

        {/* Left arm tucked respectfully across waist */}
        <path d="M-2 -10 L-14 2 L2 6" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="3" cy="6" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

        {/* Right arm sweeping out tipping the top hat! */}
        <path d="M2 -10 L20 -16 L28 -28" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="29" cy="-29" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

        {/* Gentleman Top Hat held in right hand */}
        <g transform={`translate(${28 + bowAmount * 6}, ${-36 + bowAmount * 8}) rotate(${24 + bowAmount * 20})`}>
          <rect x="-16" y="-2" width="32" height="5" rx="2.5" fill="#0F172A" />
          <rect x="-11" y="-18" width="22" height="17" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <rect x="-11" y="-6" width="22" height="4" fill={accentColor} />
        </g>

        {/* Warm smiling head */}
        <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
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
  const stepSfxRef = useRef<{ key: ExpressionKey | null; maxStep: number }>({
    key: null,
    maxStep: 0,
  });

  // Omit 'and' ('가고') and 'if' ('가면') on stage so the 9 vertical speech bubbles span ceiling-to-floor cleanly without crowding.
  const stageItems = useMemo(
    () => predicate.items.filter((it) => it.slotId !== 'and' && it.slotId !== 'if'),
    [predicate]
  );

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

  type CascadeStep = 'idle' | 'jumpTouch' | 'leapTop' | 'sliding' | 'bow';
  const [showIntroCta, setShowIntroCta] = useState(true);
  const [cascadeStep, setCascadeStep] = useState<CascadeStep>('idle');
  const [cascadeBubbleIdx, setCascadeBubbleIdx] = useState<number>(-1);
  const [, setCascadeTick] = useState(0);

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
    lastTs: number;
  }>({
    step: 'idle',
    elapsed: 0,
    bubbleIdx: -1,
    startX: 285,
    startY: GROUND_Y - 52,
    fromX: 285,
    fromY: GROUND_Y - 52,
    toX: 565,
    toY: 212,
    touchTriggered: false,
    touchBurstElapsed: 0,
    voiceDone: false,
    lastTs: performance.now(),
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
    seriesTitle: `16. J-표현맨 (${predicate.baseForm} ${stageItems.length}종)`,
    items: stageItems,
    audioEnabled,
    bgmTrack: 'memeShorts',
    initialWalkX: 285,
    leftEdgeX: LEFT_EDGE_X,
    rightEdgeX: RIGHT_EDGE_X,
    actionSpotX: ACTION_SPOT_X,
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
    getTargetStartX: () => ACTION_SPOT_X,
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
      const w = getLeftBubbleWidth(item.skyLabel);
      const scaledRightEdge = 32 + (w - 14) * 1.12;
      return scaledRightEdge + 48;
    },
    [stageItems]
  );

  const audioEnabledRef = useRef(audioEnabled);
  audioEnabledRef.current = audioEnabled;
  const pausedRef = useRef(Boolean(shorts.isPaused));
  pausedRef.current = Boolean(shorts.isPaused);

  const cancelCascade = useCallback(() => {
    if (cascadeRef.current.step !== 'idle') {
      cancelKoreanSpeech();
      cascadeRef.current.step = 'idle';
      cascadeRef.current.bubbleIdx = -1;
      setCascadeStep('idle');
      setCascadeBubbleIdx(-1);
    }
  }, []);

  const startSlideIndex = useCallback(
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
      const canSpeak = audioEnabledRef.current && isKoreanSpeechEnabled();
      c.voiceDone = !canSpeak;

      setCascadeStep('sliding');
      setCascadeBubbleIdx(idx);

      if (audioEnabledRef.current) {
        playCutePop();
        if (canSpeak) {
          speakKorean(
            item.key,
            1.58,
            1.08,
            () => {
              if (cascadeRef.current.step === 'sliding' && cascadeRef.current.bubbleIdx === idx) {
                cascadeRef.current.voiceDone = true;
              }
            },
            true
          );
        }
      }
    },
    [stageItems, getBubbleKickX, getBubbleY]
  );

  const startCascadeIntro = useCallback(() => {
    if (cascadeRef.current.step !== 'idle') return;
    cancelKoreanSpeech();
    if (audioEnabledRef.current) {
      playCutePop();
      playIrregularStepSfx('verbEnter');
      if (bgmEnabled) {
        startBgm('memeShorts');
      }
    }
    const c = cascadeRef.current;
    c.step = 'jumpTouch';
    c.elapsed = 0;
    c.bubbleIdx = -1;
    c.startX = anim.walkX;
    c.startY = GROUND_Y - 52;
    c.fromX = anim.walkX;
    c.fromY = GROUND_Y - 52;
    c.toX = 565;
    c.toY = 212;
    c.touchTriggered = false;
    c.touchBurstElapsed = 0;
    c.voiceDone = false;
    c.lastTs = performance.now();
    setCascadeStep('jumpTouch');
    setCascadeBubbleIdx(-1);
  }, [anim, bgmEnabled]);

  const handleSelectStageItem = useCallback(
    (item: ExpressionItem) => {
      cancelCascade();
      setShowIntroCta(false);
      handleItemClick(item);
    },
    [cancelCascade, handleItemClick]
  );

  useEffect(() => {
    if (shorts.autoplayActive) {
      cancelCascade();
      setShowIntroCta(false);
    }
  }, [shorts.autoplayActive, cancelCascade]);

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

        if (c.step === 'jumpTouch') {
          if (c.elapsed >= 0.72 && !c.touchTriggered) {
            c.touchTriggered = true;
            c.touchBurstElapsed = 0;
            setShowIntroCta(false);
            if (audioEnabledRef.current) {
              playCartoonImpact();
              playSuccessChime();
            }
          }
          if (c.elapsed >= 1.05) {
            c.step = 'leapTop';
            c.elapsed = 0;
            c.fromX = 565;
            c.fromY = 212;
            c.toX = getBubbleKickX(0);
            c.toY = getBubbleY(0);
            const canSpeak = audioEnabledRef.current && isKoreanSpeechEnabled();
            c.voiceDone = !canSpeak;
            setCascadeStep('leapTop');
            if (audioEnabledRef.current) {
              playIrregularStepSfx('kickDa');
              if (canSpeak) {
                speakKorean(
                  predicate.baseForm,
                  1.52,
                  1.08,
                  () => {
                    if (cascadeRef.current.step === 'leapTop') {
                      cascadeRef.current.voiceDone = true;
                    }
                  },
                  true
                );
              }
            }
          }
        } else if (c.step === 'leapTop') {
          if (c.elapsed >= 0.44 && (c.voiceDone || c.elapsed >= 0.88)) {
            startSlideIndex(0, c.toX, c.toY);
          }
        } else if (c.step === 'sliding') {
          if (c.elapsed >= 0.25 && (c.voiceDone || c.elapsed >= 0.72)) {
            const nextIdx = c.bubbleIdx + 1;
            if (nextIdx < stageItems.length) {
              startSlideIndex(nextIdx, c.toX, c.toY);
            } else {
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
          if (c.elapsed >= 1.45) {
            c.step = 'idle';
            c.bubbleIdx = -1;
            anim.walkX = 360;
            anim.walkDir = 1;
            setCascadeStep('idle');
            setCascadeBubbleIdx(-1);
            return;
          }
        }

        setCascadeTick((v) => (v + 1) % 100000);
      }

      rafId = requestAnimationFrame(stepLoop);
    };

    rafId = requestAnimationFrame(stepLoop);
    return () => cancelAnimationFrame(rafId);
  }, [
    cascadeStep,
    predicate.baseForm,
    stageItems.length,
    getBubbleKickX,
    getBubbleY,
    startSlideIndex,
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
  const isWalkingMotion = phase === 'walking' || phase === 'approaching';
  const legSwing = isWalkingMotion ? Math.sin(walkCycle) * 18 : 0;
  const armSwing = isWalkingMotion ? Math.sin(walkCycle + Math.PI) * 16 : 0;
  const bounceY = isWalkingMotion ? Math.abs(Math.sin(walkCycle)) * 4 : 0;

  let jollaX = anim.walkX;
  let jollaY = GROUND_Y - 52 - bounceY;
  let jollaRot = 0;
  const jollaFacing = phase === 'walking' ? anim.walkDir : 1;
  let jollaFaceMode: JollamanFaceMode = 'happy';

  if (phase === 'action') {
    const t = anim.actionT;
    if (t < STEP_2_T) {
      jollaX = ACTION_SPOT_X;
      jollaY = GROUND_Y - 52;
      jollaFaceMode = 'happy';
    } else if (t < STEP_3_T) {
      const windP = (t - STEP_2_T) / (STEP_3_T - STEP_2_T);
      jollaX = ACTION_SPOT_X - Math.sin(windP * Math.PI) * 24;
      jollaY = GROUND_Y - 52;
      jollaRot = -Math.sin(windP * Math.PI) * 10;
      jollaFaceMode = 'happy';
    } else if (isKickingDash) {
      const daKickX = 465;
      if (t < 0.43) {
        const dash = (t - STEP_3_T) / (0.43 - STEP_3_T);
        jollaX = ACTION_SPOT_X + dash * (daKickX - ACTION_SPOT_X);
        jollaY = GROUND_Y - 52 - Math.sin(dash * Math.PI) * 58;
        jollaRot = dash * 16;
      } else {
        const back = (t - 0.43) / (0.52 - 0.43);
        jollaX = daKickX - back * (daKickX - ACTION_SPOT_X);
        jollaY = GROUND_Y - 52 - Math.sin(back * Math.PI) * 30;
        jollaRot = (1 - back) * 12;
      }
      jollaFaceMode = 'panic';
    } else if (t < STEP_5_T) {
      jollaX = ACTION_SPOT_X;
      jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 14)) * 9;
      jollaFaceMode = 'happy';
    } else {
      const celP = Math.min(1, (t - STEP_5_T) / (1 - STEP_5_T));
      jollaX = ACTION_SPOT_X;
      jollaY = GROUND_Y - 52 - Math.sin(celP * Math.PI) * 42;
      jollaRot = Math.sin(celP * Math.PI * 2) * 8;
      jollaFaceMode = 'happy';
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    jollaX = ACTION_SPOT_X;
    jollaY = GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 6)) * 10;
    jollaFaceMode = 'happy';
  }

  const cState = cascadeRef.current;
  const isCascadeActive = cascadeStep !== 'idle' && phase === 'walking';

  let cascadeX = anim.walkX;
  let cascadeY = GROUND_Y - 52;
  let cascadeRot = 0;
  let cascadeFacing: 1 | -1 = 1;
  let cascadeArmSwing = 0;
  let cascadeLegSwing = 0;
  let cascadeKickPump = 0;
  let cascadeBowAmt = 0;

  if (isCascadeActive) {
    if (cascadeStep === 'jumpTouch') {
      const t = cState.elapsed;
      if (t < 0.65) {
        // Goofy hyperactive hop ("오도방정 떨며 점프") approaching the center button
        const p = t / 0.65;
        const hops = Math.abs(Math.sin(p * Math.PI * 3));
        cascadeX = cState.startX + (520 - cState.startX) * p;
        cascadeY = GROUND_Y - 52 - hops * 56;
        cascadeRot = Math.sin(t * 36) * 20;
        cascadeArmSwing = Math.sin(t * 48) * 38;
        cascadeLegSwing = Math.sin(t * 48) * 32;
        cascadeFacing = 1;
      } else {
        // High leap up to smack/touch the button at (565, 200)
        const p = Math.min(1, (t - 0.65) / 0.4);
        const arc = Math.sin(p * Math.PI);
        cascadeX = 520 + (565 - 520) * Math.min(1, p * 1.4);
        cascadeY = GROUND_Y - 52 - arc * 140;
        cascadeRot = Math.sin(p * Math.PI * 2) * 16;
        cascadeArmSwing = -38;
        cascadeLegSwing = 26;
        cascadeFacing = 1;
      }
    } else if (cascadeStep === 'leapTop') {
      const p = Math.min(1, cState.elapsed / 0.42);
      const eased = 1 - Math.pow(1 - p, 2);
      cascadeX = cState.fromX + (cState.toX - cState.fromX) * eased;
      cascadeY = cState.fromY + (cState.toY - cState.fromY) * eased - Math.sin(p * Math.PI) * 78;
      cascadeKickPump = (cState.elapsed * 5.2) % 1;
    } else if (cascadeStep === 'sliding') {
      const slideP = Math.min(1, cState.elapsed / 0.13);
      const eased = 1 - Math.pow(1 - slideP, 2);
      cascadeX = cState.fromX + (cState.toX - cState.fromX) * eased;
      cascadeY = cState.fromY + (cState.toY - cState.fromY) * eased;
      cascadeKickPump = Math.min(1, cState.elapsed / 0.2);
    } else if (cascadeStep === 'bow') {
      const t = cState.elapsed;
      if (t < 0.24) {
        const p = t / 0.24;
        cascadeX = cState.fromX + (360 - cState.fromX) * p;
        cascadeY = cState.fromY + (GROUND_Y - 52 - cState.fromY) * p - Math.sin(p * Math.PI) * 36;
        cascadeBowAmt = 0;
      } else {
        cascadeX = 360;
        cascadeY = GROUND_Y - 52;
        const bt = (t - 0.24) / 1.21;
        cascadeBowAmt = bt < 0.25 ? bt / 0.25 : bt < 0.72 ? 1 : Math.max(0, 1 - (bt - 0.72) / 0.28);
      }
    }
  }

  const cameraFocusX = isCascadeActive
    ? cascadeStep === 'jumpTouch'
      ? 520
      : cascadeStep === 'leapTop' || cascadeStep === 'sliding'
      ? 260
      : 380
    : phase === 'walking' && showIntroCta && shorts.shortsAspect
    ? 520
    : phase === 'action' || phase === 'aftermath'
    ? Math.max(jollaX, 540)
    : jollaX;
  const cameraFocusY = isCascadeActive ? cascadeY : jollaY;
  const cameraViewBox = shorts.computeViewBox(cameraFocusX, cameraFocusY);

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

  const isVeryLongExpr = selectedItem.key.length >= 6;
  const isLongExpr = selectedItem.key.length >= 4;
  const resultFontSize = isVeryLongExpr ? 50 : selectedItem.key.length === 5 ? 62 : isLongExpr ? 76 : 96;
  const stemFontSize = predicate.stem.length >= 2 ? 104 : 142;

  const introCtaVisible =
    phase === 'walking' &&
    showIntroCta &&
    !shorts.autoplayActive &&
    (!isCascadeActive || cascadeStep === 'jumpTouch');

  const activeCascadeHint = isCascadeActive
    ? cascadeStep === 'jumpTouch'
      ? `⚡ 오도방정 점프! '${predicate.baseForm}' 버튼 터치!`
      : cascadeStep === 'leapTop'
      ? `🥋 이단옆차기 출격! 기본형: "${predicate.baseForm}!"`
      : cascadeStep === 'sliding' && activeCascadeItem
      ? `⚡ 초고속 정복! ${predicate.baseForm} → "${activeCascadeItem.key}!"`
      : `🎩 젠틀맨 인사! '${predicate.baseForm}' 9종 마스터 완료!`
    : `왼쪽 '${predicate.baseForm}' 말풍선 ${stageItems.length}종을 눌러 언제 어떻게 말하는지 배워보세요!`;

  return (
    <JollamanStageShell
      icon={predicate.emoji}
      title={`16. J-표현맨 · ${predicate.baseForm} (${predicate.baseForm})`}
      accentButtonClass="bg-indigo-600 hover:bg-indigo-700"
      stageBgClass="bg-indigo-50"
      ariaLabel={`J-man ${predicate.baseForm} ${stageItems.length}종 한국어 표현 시뮬레이션 무대`}
      cameraViewBox={cameraViewBox}
      phase={phase}
      walkTime={anim.walkTime}
      shorts={shorts}
      bgmConfig={{
        track: 'memeShorts',
        enabled: bgmEnabled,
        audioEnabled,
        onToggle: () => setBgmEnabled((v) => !v),
        activeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100',
        activeLabel: '🎵 표현 BGM 켜짐',
        title: '배경음악 켜기/끄기',
      }}
      items={stageItems}
      selectedItem={selectedItem}
      learnedKeys={learnedKeys}
      getKey={(item) => item.key}
      getSkyX={() => 32}
      getSkyY={(item) => getBubbleY(stageIndexMap.get(item.key) ?? 0)}
      getColor={(item) => item.color}
      skyTokenStyle="leftBubble"
      getTokenText={(item) => item.skyLabel}
      highlightedKey={activeCascadeItem?.key ?? null}
      getTabLabel={(item) => item.tabLabel}
      tabGroups={tabGroups}
      onSelectItem={handleSelectStageItem}
      onResetToWalking={resetToWalking}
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
        meaning: tWordMeaning(
          18,
          selectedItem.key,
          `${selectedItem.englishMeaning} · "${selectedItem.exampleSentence}"`
        ),
        romanization: romanizeKorean(selectedItem.pronunciation),
        cornerIcon: getSeriesCornerIcon(18, selectedItem.slotId, anim.walkTime),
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
      foregroundOverlaySlot={
        introCtaVisible ? (
          <IntroClickableButtonSvg
            baseForm={predicate.baseForm}
            themeColor={predicate.themeColor}
            walkTime={anim.walkTime}
            squishP={
              isCascadeActive && cascadeStep === 'jumpTouch' && cState.elapsed >= 0.65
                ? Math.min(1, (cState.elapsed - 0.65) / 0.14)
                : 0
            }
            onTrigger={startCascadeIntro}
          />
        ) : undefined
      }
    >
      {phase !== 'walking' && (
        <g opacity={phase === 'approaching' ? Math.min(1, anim.objectAppear * 1.25) : 1}>
          <StepProgressHudSvg
            step={currentStep}
            stepText={stepHudTextMap[currentStep]}
            accentColor={selectedItem.color}
            centerX={590}
            y={52}
          />

          {/* Center Expression Morph Board (shifted right to stay clear of left speech-bubble column) */}
          {currentStep < 5 ? (
            <g transform={`translate(505, 260) scale(${verbPopScale}) translate(-505, -260)`}>
              {/* Predicate Stem */}
              <g transform={`translate(${predicate.stem.length >= 2 ? 400 : 416}, 260)`}>
                <GiantHangulSvg text={predicate.stem} size={stemFontSize} fill="#1E293B" />
              </g>

              {/* '-다' being kicked away at Step 3 */}
              {kickP < 0.96 && (
                <g
                  transform={`translate(${520 + kickP * 380}, ${
                    260 - kickP * 220 + kickP * kickP * 85
                  }) rotate(${kickP * 680})`}
                  opacity={1 - kickP}
                >
                  <GiantHangulSvg text="다" size={142} fill="#64748B" />
                </g>
              )}

              {/* Flying expression ending badge/text */}
              {actionT >= STEP_2_T && (
                <g
                  transform={`translate(${705 - endingEnterP * 140 - attachP * 36}, ${
                    260 - Math.sin(endingEnterP * Math.PI) * 24 * (actionT < STEP_3_T ? 1 : 0)
                  })`}
                >
                  {isBlinkStep && (
                    <BlinkHighlightRingSvg
                      blinkOn={blinkOn}
                      color={selectedItem.color}
                      rx={selectedItem.endingText.length >= 6 ? 104 : isLongExpr ? 92 : 60}
                      ry={46}
                    />
                  )}
                  <rect
                    x={selectedItem.endingText.length >= 6 ? -106 : isLongExpr ? -94 : -62}
                    y="-36"
                    width={selectedItem.endingText.length >= 6 ? 212 : isLongExpr ? 188 : 124}
                    height="72"
                    rx="18"
                    fill="#FFFFFF"
                    stroke={selectedItem.color}
                    strokeWidth="4.5"
                  />
                  <text
                    x="0"
                    y="10"
                    textAnchor="middle"
                    fontSize={
                      selectedItem.endingText.length >= 7
                        ? 24
                        : selectedItem.endingText.length >= 5
                        ? 29
                        : 38
                    }
                    fontWeight="900"
                    fill={selectedItem.color}
                  >
                    {selectedItem.endingText}
                  </text>
                </g>
              )}
            </g>
          ) : (
            <g>
              <g transform="translate(505, 250)">
                <SparkleBurstSvg color={selectedItem.color} progress={anim.aftermathT} />
              </g>
              <g transform={`translate(505, 245) scale(${completePop}) translate(-505, -245)`}>
                <rect
                  x="310"
                  y="185"
                  width="390"
                  height="112"
                  rx="22"
                  fill="#FFFFFF"
                  stroke={selectedItem.color}
                  strokeWidth="5"
                />
                <text
                  x="505"
                  y="244"
                  textAnchor="middle"
                  fontSize={resultFontSize}
                  fontWeight="900"
                  fill={selectedItem.color}
                >
                  {selectedItem.key}
                </text>
                <text
                  x="505"
                  y="282"
                  textAnchor="middle"
                  fontSize="16.5"
                  fontWeight="900"
                  fill="#0F172A"
                >
                  “{selectedItem.exampleSentence}”
                </text>
              </g>
            </g>
          )}

          {/* Right Situational Drama Visual Scene (Steps 2~5) */}
          {actionT >= STEP_2_T && (
            <g opacity={Math.min(1, (actionT - STEP_2_T) / 0.16)}>
              <ExpressionSituationPropSvg
                item={selectedItem}
                predicate={predicate}
                walkTime={anim.walkTime}
                actionT={actionT}
                isComplete={currentStep === 5}
              />
            </g>
          )}
        </g>
      )}

      {/* Button-Touch Star Burst & Live Rapid-Read Shout Banner during Intro Cascade */}
      {isCascadeActive && cState.touchTriggered && cState.touchBurstElapsed < 0.7 && (
        <g transform="translate(565, 200)" className="pointer-events-none">
          <SparkleBurstSvg
            color={predicate.themeColor}
            progress={Math.min(1, cState.touchBurstElapsed / 0.65)}
          />
        </g>
      )}

      {isCascadeActive && (cascadeStep === 'leapTop' || (cascadeStep === 'sliding' && activeCascadeItem)) && (
        <g transform="translate(565, 195)" className="pointer-events-none">
          <rect
            x="-150"
            y="-44"
            width="300"
            height="88"
            rx="24"
            fill="#FFFFFF"
            fillOpacity="0.95"
            stroke={activeCascadeItem ? activeCascadeItem.color : predicate.themeColor}
            strokeWidth="4.5"
          />
          <text
            x="0"
            y="-18"
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="900"
            fill="#64748B"
          >
            {cascadeStep === 'leapTop'
              ? '🥋 이단옆차기 출발!'
              : `${predicate.baseForm} → ${activeCascadeItem?.ruleBadge ?? ''}`}
          </text>
          <text
            x="0"
            y="24"
            textAnchor="middle"
            fontSize={
              cascadeStep === 'leapTop'
                ? 40
                : (activeCascadeItem?.key.length ?? 0) >= 6
                ? 30
                : 38
            }
            fontWeight="900"
            fill={activeCascadeItem ? activeCascadeItem.color : predicate.themeColor}
          >
            {cascadeStep === 'leapTop' ? predicate.baseForm : activeCascadeItem?.key}
          </text>
        </g>
      )}

      {/* J-man Character (Normal walk/action vs Choreographed Cascade Intro) */}
      {isCascadeActive ? (
        <g
          transform={`translate(${cascadeX}, ${cascadeY})`}
          onClick={toggleJollaPause}
          className="cursor-pointer"
        >
          {cascadeStep === 'jumpTouch' && (
            <g transform={`rotate(${cascadeRot}, 0, 0) scale(${cascadeFacing}, 1)`}>
              <JollamanCharacterSvg
                faceMode="happy"
                isWalking={true}
                legSwing={cascadeLegSwing}
                armSwing={cascadeArmSwing}
                walkTime={anim.walkTime}
                activeChar={predicate.stem.slice(0, 1)}
              />
            </g>
          )}
          {(cascadeStep === 'leapTop' || cascadeStep === 'sliding') && (
            <JollamanFlyingKickSvg
              walkTime={anim.walkTime}
              kickPump={cascadeKickPump}
              showHitSpark={cascadeStep === 'sliding' && cState.elapsed < 0.18}
              accentColor={activeCascadeItem?.color ?? predicate.themeColor}
            />
          )}
          {cascadeStep === 'bow' && (
            <JollamanGentlemanBowSvg
              bowAmount={cascadeBowAmt}
              accentColor={predicate.themeColor}
            />
          )}
        </g>
      ) : (
        <g
          transform={`translate(${jollaX}, ${jollaY}) rotate(${jollaRot}, 0, 0) scale(${jollaFacing}, 1)`}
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
          />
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
  const { cleanRecordMode, simpleWhiteShorts, studioOpen } = useShortsStudio();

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
                    playCutePop();
                    setActiveVerbId(pred.id);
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
            <span>{activePredicate.ruleHint}</span>
          </div>
        </div>
      )}

      <ExpressionVerbStage
        key={activePredicate.id}
        predicate={activePredicate}
        audioEnabled={audioEnabled}
      />
    </div>
  );
};
