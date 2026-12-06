import React from 'react';
import {
  ExpressionItem,
  ExpressionPredicateId,
  ExpressionPredicateSpec,
  ExprSlotId,
} from '../constants/expressionPredicates';
import type { JollamanCornerIcon } from './JollamanFlashcardCard';
import { CartoonHeartSvg, JollamanCharacterSvg } from './JollamanSprites';
import { BuddyJollamanSvg } from './JollamanSprites3';
import { GiantBobaCupSvg, GreenCityBusSvg } from './JollamanSprites14';

export const STAGE_GROUND_Y = 368;

/**
 * Concise bilingual glosses shown inside left speech bubbles for all 9 predicates.
 */
export const PREDICATE_SHORT_EN: Record<ExpressionPredicateId, Partial<Record<ExprSlotId, string>>> = {
  gada: {
    present: 'Go',
    past: 'Went',
    future: 'Will go',
    suggest: "Let's go",
    polite: 'Please go',
    wish: 'Want to',
    progressive: 'Going',
    if: 'If go',
    sequence: 'Go & do',
    because: 'Because',
  },
  oda: {
    present: 'Come',
    past: 'Came',
    future: 'Will come',
    suggest: "Let's come",
    polite: 'Welcome',
    wish: 'Want to',
    progressive: 'Coming',
    if: 'If come',
    sequence: 'Come & do',
    because: 'Because',
  },
  meokda: {
    present: 'Eat',
    past: 'Ate',
    future: 'Will eat',
    suggest: "Let's eat",
    polite: 'Please eat',
    wish: 'Want to',
    progressive: 'Eating',
    if: 'If eat',
    sequence: 'Ate & so',
    because: 'Because',
  },
  masida: {
    present: 'Drink',
    past: 'Drank',
    future: 'Will drink',
    suggest: "Let's drink",
    polite: 'Please drink',
    wish: 'Want to',
    progressive: 'Drinking',
    if: 'If drink',
    sequence: 'Drank & so',
    because: 'Because',
  },
  boda: {
    present: 'See / Watch',
    past: 'Saw',
    future: 'Will see',
    suggest: "Let's see",
    polite: 'Please look',
    wish: 'Miss / Want',
    progressive: 'Watching',
    if: 'If see',
    sequence: 'Saw & so',
    because: 'Because',
  },
  hada: {
    present: 'Do',
    past: 'Did',
    future: 'Will do',
    suggest: "Let's do",
    polite: 'Be well / Do',
    wish: 'Want to',
    progressive: 'Doing',
    if: 'If do',
    sequence: 'Did & so',
    because: 'Because',
  },
  jada: {
    present: 'Sleep',
    past: 'Slept',
    future: 'Will sleep',
    suggest: "Let's sleep",
    polite: 'Good night',
    wish: 'Want sleep',
    progressive: 'Sleeping',
    if: 'If sleep',
    sequence: 'Slept & so',
    because: 'Because',
  },
  jota: {
    present: 'Good',
    past: 'Was good',
    future: 'Will be good',
    suggest: 'Good?',
    polite: 'Are u well?',
    wish: 'Get better',
    progressive: 'Improving',
    if: 'If good',
    sequence: 'So good!',
    because: 'Since good',
  },
  yeppeuda: {
    present: 'Pretty',
    past: 'Was pretty',
    future: 'Will look',
    suggest: 'Pretty?',
    polite: 'So lovely',
    wish: 'Get pretty',
    progressive: 'Prettier',
    if: 'If pretty',
    sequence: 'So pretty!',
    because: 'Since pretty',
  },
};

export function getPredicateShortEn(id: ExpressionPredicateId, slotId: ExprSlotId): string | undefined {
  return PREDICATE_SHORT_EN[id]?.[slotId];
}

/**
 * Taekwondo Kid combo intro ("정권지르기 + 앞/옆차기 후 점프 출발 🥋")
 */
export const JollamanProudSaluteSvg: React.FC<{
  walkTime: number;
  progress: number;
  baseForm: string;
  accentColor: string;
}> = ({ walkTime, progress, baseForm, accentColor }) => {
  const p = Math.max(0, Math.min(1, progress));
  const flutter = Math.sin(walkTime * 38) * 4.5;
  // Phase 1 (0..0.44): Explosive middle punch (정권지르기)
  // Phase 2 (0.44..0.88): Crisp snap kick (발차기)
  // Phase 3 (0.88..1.0): Quick coil crouch ready to leap upward!
  const isPunchPhase = p < 0.44;
  const isKickPhase = p >= 0.44 && p < 0.88;
  const punchT = isPunchPhase ? Math.sin(Math.min(1, p / 0.42) * Math.PI) : 0;
  const kickT = isKickPhase ? Math.sin(Math.min(1, (p - 0.44) / 0.42) * Math.PI) : 0;
  const jumpCoil = p >= 0.88 ? Math.sin(((p - 0.88) / 0.12) * Math.PI) * 9 : 0;

  const fistX = -14 - punchT * 30;
  const fistY = -10;
  const kickFootX = -14 - kickT * 34;
  const kickFootY = 46 - kickT * 58;

  return (
    <g transform={`translate(0, ${jumpCoil})`}>
      {/* Dynamic martial arts speed rays during punch or kick */}
      {(punchT > 0.35 || kickT > 0.35) && (
        <g opacity="0.82">
          <line x1="22" y1="-26" x2="54" y2="-26" stroke="#FACC15" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="26" y1="-8" x2="60" y2="-8" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
          <line x1="20" y1="10" x2="50" y2="10" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}

      {/* Ground shadow */}
      <ellipse cx="0" cy={52 - jumpCoil} rx="23" ry="5.5" fill="#1E293B" opacity="0.24" />

      {/* Right Support Leg (firmly planted on Dojang mat) */}
      <line x1="6" y1="14" x2="12" y2="46" stroke="#0F172A" strokeWidth="5.4" strokeLinecap="round" />
      <line x1="6" y1="14" x2="11" y2="40" stroke="#0F172A" strokeWidth="11.5" strokeLinecap="round" />
      <line x1="6" y1="14" x2="11" y2="40" stroke="#FFFFFF" strokeWidth="7.5" strokeLinecap="round" />
      <ellipse cx="14" cy="48" rx="8.5" ry="4.5" transform="rotate(8, 14, 48)" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      {/* Left Leg: Stance during punch -> explosive high Taekwondo kick! */}
      <line x1="-6" y1="14" x2={kickFootX} y2={kickFootY} stroke="#0F172A" strokeWidth="5.4" strokeLinecap="round" />
      <line
        x1="-6"
        y1="14"
        x2={-6 + (kickFootX + 6) * 0.88}
        y2={14 + (kickFootY - 14) * 0.88}
        stroke="#0F172A"
        strokeWidth="11.5"
        strokeLinecap="round"
      />
      <line
        x1="-6"
        y1="14"
        x2={-6 + (kickFootX + 6) * 0.88}
        y2={14 + (kickFootY - 14) * 0.88}
        stroke="#FFFFFF"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <ellipse
        cx={kickFootX - 2}
        cy={kickFootY + 1}
        rx="8.5"
        ry="4.5"
        transform={`rotate(${-10 + kickT * -22}, ${kickFootX - 2}, ${kickFootY + 1})`}
        fill="#EF4444"
        stroke="#0F172A"
        strokeWidth="2.2"
      />

      {/* Kick Crescent Arc & Impact Pop */}
      {kickT > 0.45 && (
        <g>
          <path
            d="M-24 22 Q-52 -2 -44 -28"
            fill="none"
            stroke="#FACC15"
            strokeWidth="4.2"
            strokeLinecap="round"
            opacity="0.88"
          />
          <polygon
            transform={`translate(${kickFootX - 10}, ${kickFootY - 4}) scale(${0.7 + kickT * 0.4})`}
            points="0,-11 3,-3 11,-4 5,2 9,9 1,5 -5,10 -4,3 -11,-1 -3,-3"
            fill="#FEF08A"
            stroke="#DC2626"
            strokeWidth="1.8"
          />
        </g>
      )}

      {/* Upper body leaning slightly into punch/kick */}
      <g transform={`rotate(${kickT * 10 - punchT * 6}, 0, 14)`}>
        {/* Visible neck between head and dobok */}
        <line x1="0" y1="-19" x2="0" y2="-13" stroke="#0F172A" strokeWidth="5.8" strokeLinecap="round" />

        {/* Clean White Taekwondo Dobok Top + Single Solid Black Belt Stripe (No V-neck) */}
        <path
          d="M-10.5 -13.5 L10.5 -13.5 L11.5 18 Q0 20 -11.5 18 Z"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <rect x="-11" y="7" width="22" height="4.4" rx="1.2" fill="#0F172A" />

        {/* Back/Right arm chambered tightly at hip during punch, guard up during kick */}
        <path
          d={`M10.5 -10 L${18 - punchT * 3} ${-2 + punchT * 6} L${12 + kickT * 6} ${4 - kickT * 14}`}
          fill="none"
          stroke="#0F172A"
          strokeWidth="8.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M10.5 -10 L${18 - punchT * 3} ${-2 + punchT * 6} L${12 + kickT * 6} ${4 - kickT * 14}`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={12 + kickT * 6} cy={4 - kickT * 14} r="4.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

        {/* Front/Left arm snapping crisp 정권지르기 punch forward from outer left shoulder! */}
        <path
          d={`M-10.5 -10 L${fistX + punchT * 6} ${fistY + punchT * 0} L${fistX} ${fistY}`}
          fill="none"
          stroke="#0F172A"
          strokeWidth="8.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M-10.5 -10 L${fistX + punchT * 6} ${fistY + punchT * 0} L${fistX} ${fistY}`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={fistX} cy={fistY} r="4.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />

        {/* Punch Impact Wind Lines & Spark */}
        {punchT > 0.45 && (
          <g transform={`translate(${fistX - 10}, ${fistY})`}>
            <polygon
              points="0,-11 3,-3 11,-4 5,2 9,9 1,5 -5,10 -4,3 -11,-1 -3,-3"
              fill="#FEF08A"
              stroke={accentColor}
              strokeWidth="1.8"
            />
            <line x1="-14" y1="-6" x2="-28" y2="-6" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="-12" y1="6" x2="-24" y2="6" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}

        {/* Fierce Taekwondo kid head + fluttering red headband */}
        <g transform="translate(0, -35)">
          <path
            d={`M12 -4 Q24 ${-10 + flutter} 35 ${-4 - flutter * 0.6}`}
            fill="none"
            stroke="#EF4444"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d={`M12 0 Q22 ${4 - flutter * 0.6} 31 ${8 + flutter * 0.5}`}
            fill="none"
            stroke="#DC2626"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="0" cy="0" r="16.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
          <rect x="-16" y="-10.5" width="32" height="5.5" rx="2.5" fill="#EF4444" stroke="#0F172A" strokeWidth="1.5" />
          {/* Determined martial arts brows & shout */}
          <path d="M-9 -4 L-3 -2 M9 -4 L3 -2" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="-5.5" cy="1" r="2.3" fill="#0F172A" />
          <circle cx="5.5" cy="1" r="2.3" fill="#0F172A" />
          <path d="M-6 7 Q0 13 6 7 Z" fill="#EF4444" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      </g>

      {/* Crisp callout bubble */}
      <g transform="translate(0, -76)">
        <rect x="-58" y="-14" width="116" height="25" rx="12.5" fill="#FEF08A" stroke="#0F172A" strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="13" fontWeight="900" fill="#B91C1C">
          {isKickPhase ? `🦵 이얍! ${baseForm}!` : `👊 이얍! ${baseForm}!`}
        </text>
      </g>
    </g>
  );
};

/**
 * Shy princess/pigeon-toed twisted-knee pose with two index fingers poking together (👉👈) for 'wish' slots.
 */
export const ShyWishJollamanSvg: React.FC<{
  walkTime: number;
  whisperText: string;
  taekwondoDobok?: boolean;
}> = ({ walkTime, whisperText, taekwondoDobok = false }) => {
  const wiggle = Math.sin(walkTime * 6.5) * 3.2;
  const fingerTap = Math.abs(Math.sin(walkTime * 9)) * 3.5;
  const heartFloat = Math.sin(walkTime * 4.5) * 4;
  const bubbleW = Math.max(96, Math.min(138, whisperText.length * 10 + 22));

  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#1E293B" opacity="0.22" />

      {/* Princess / pigeon-toed twisted knees */}
      <g transform={`translate(${wiggle * 0.35}, 0)`}>
        <path
          d={`M-3 12 L${4 + wiggle * 0.35} 28 L-12 46`}
          fill="none"
          stroke="#0F172A"
          strokeWidth={taekwondoDobok ? '11.2' : '5.2'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {taekwondoDobok && (
          <path
            d={`M-3 12 L${4 + wiggle * 0.35} 28 L-10 41`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="7.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        <ellipse
          cx="-14"
          cy="47"
          rx="7.5"
          ry="4.2"
          transform="rotate(-18, -14, 47)"
          fill="#EF4444"
          stroke="#0F172A"
          strokeWidth="2.2"
        />
        <path
          d={`M3 12 L${-3 + wiggle * 0.35} 29 L12 46`}
          fill="none"
          stroke="#0F172A"
          strokeWidth={taekwondoDobok ? '11.2' : '5.2'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {taekwondoDobok && (
          <path
            d={`M3 12 L${-3 + wiggle * 0.35} 29 L10 41`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="7.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        <ellipse
          cx="14"
          cy="47"
          rx="7.5"
          ry="4.2"
          transform="rotate(18, 14, 47)"
          fill="#EF4444"
          stroke="#0F172A"
          strokeWidth="2.2"
        />
        <path
          d="M-16 24 Q-20 29 -16 34 M16 24 Q20 29 16 34"
          fill="none"
          stroke="#EC4899"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.72"
        />
      </g>

      <g transform={`translate(0, 12) rotate(${wiggle * 0.9}) translate(0, -12)`}>
        {taekwondoDobok ? (
          <g>
            <line x1="0" y1="-19" x2="0" y2="-13" stroke="#0F172A" strokeWidth="5.8" strokeLinecap="round" />
            <path d="M-10.5 -13.5 L10.5 -13.5 L11.5 17 Q0 19 -11.5 17 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.6" strokeLinejoin="round" />
            <rect x="-11" y="6.5" width="22" height="4.4" rx="1.2" fill="#0F172A" />
          </g>
        ) : (
          <line x1="0" y1="-17" x2="0" y2="12" stroke="#0F172A" strokeWidth="6.2" strokeLinecap="round" />
        )}
        <path
          d={taekwondoDobok ? `M-10.5 -10 L-19 0 L${-6 + fingerTap * 0.45} -2` : `M-2 -11 L-17 0 L${-6 + fingerTap * 0.45} -2`}
          fill="none"
          stroke="#0F172A"
          strokeWidth={taekwondoDobok ? '8.4' : '4.6'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {taekwondoDobok && (
          <path
            d={`M-10.5 -10 L-19 0 L${-9 + fingerTap * 0.45} -1.5`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        <path
          d={taekwondoDobok ? `M10.5 -10 L19 0 L${6 - fingerTap * 0.45} -2` : `M2 -11 L17 0 L${6 - fingerTap * 0.45} -2`}
          fill="none"
          stroke="#0F172A"
          strokeWidth={taekwondoDobok ? '8.4' : '4.6'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {taekwondoDobok && (
          <path
            d={`M10.5 -10 L19 0 L${9 - fingerTap * 0.45} -1.5`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        <circle cx={-8 + fingerTap * 0.4} cy="-1.5" r="3.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <line
          x1={-6 + fingerTap * 0.45}
          y1="-2"
          x2={-1.5 + fingerTap * 0.2}
          y2="-2"
          stroke="#0F172A"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx={8 - fingerTap * 0.4} cy="-1.5" r="3.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <line
          x1={6 - fingerTap * 0.45}
          y1="-2"
          x2={1.5 - fingerTap * 0.2}
          y2="-2"
          stroke="#0F172A"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {fingerTap < 1.5 && (
          <path d="M-2 -7 L0 -4 L2 -7" fill="none" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
        )}

        <g transform="translate(0, -34) rotate(-6)">
          {taekwondoDobok && (
            <g>
              <path d="M-13 -9 Q-22 -14 -30 -9" fill="none" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M-13 -5 Q-20 -2 -27 2" fill="none" stroke="#DC2626" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          )}
          <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
          {taekwondoDobok && (
            <rect x="-15.5" y="-10" width="31" height="5.2" rx="2.4" fill="#EF4444" stroke="#0F172A" strokeWidth="1.4" />
          )}
          <path d="M-2 -16 Q3 -23 7 -17" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="-8.5" cy="3.5" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.72" />
          <ellipse cx="9.5" cy="3.5" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.72" />
          <circle cx="-4.5" cy="-2" r="2.8" fill="#0F172A" />
          <circle cx="5.5" cy="-2" r="2.8" fill="#0F172A" />
          <circle cx="-3.6" cy="-3" r="1" fill="#FFFFFF" />
          <circle cx="6.4" cy="-3" r="1" fill="#FFFFFF" />
          <path d="M-8 -7 Q-4.5 -9 -2 -6.5 M2.5 -6.5 Q5.5 -9 8.5 -7" fill="none" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M-3 7 Q0 5 3 7" fill="none" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M-13 -9 Q-15.5 -4 -13 -1.5 Q-10.5 -4 -13 -9 Z" fill="#7DD3FC" stroke="#0284C7" strokeWidth="1" />
        </g>
      </g>

      <g transform={`translate(22, ${-58 + heartFloat}) scale(0.72)`}>
        <CartoonHeartSvg size={0.85} color="#EC4899" stroke="#831843" />
      </g>
      <g transform="translate(0, -70)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="23" rx="11.5" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2.2" />
        <text x="0" y="2.5" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#BE185D">
          {whisperText}
        </text>
      </g>
    </g>
  );
};

/**
 * Polite host bowing slightly and gesturing warmly rightward for 'polite' slots.
 */
export const PoliteHostJollamanSvg: React.FC<{
  walkTime: number;
  phrase: string;
  holdingIcon?: string;
  taekwondoDobok?: boolean;
}> = ({ walkTime, phrase, holdingIcon, taekwondoDobok = false }) => {
  const wave = Math.sin(walkTime * 5) * 4;
  const bubbleW = Math.max(88, Math.min(136, phrase.length * 10 + 22));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-4" y1="14" x2="-7" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      {taekwondoDobok && (
        <g>
          <line x1="-4" y1="14" x2="-6.5" y2="41" stroke="#0F172A" strokeWidth="11.2" strokeLinecap="round" />
          <line x1="-4" y1="14" x2="-6.5" y2="41" stroke="#FFFFFF" strokeWidth="7.4" strokeLinecap="round" />
        </g>
      )}
      <ellipse cx="-4" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="4" y1="14" x2="7" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      {taekwondoDobok && (
        <g>
          <line x1="4" y1="14" x2="6.5" y2="41" stroke="#0F172A" strokeWidth="11.2" strokeLinecap="round" />
          <line x1="4" y1="14" x2="6.5" y2="41" stroke="#FFFFFF" strokeWidth="7.4" strokeLinecap="round" />
        </g>
      )}
      <ellipse cx="10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <g transform="translate(0, 14) rotate(11) translate(0, -14)">
        {taekwondoDobok ? (
          <g>
            <line x1="0" y1="-19" x2="0" y2="-13" stroke="#0F172A" strokeWidth="5.8" strokeLinecap="round" />
            <path d="M-10.5 -13.5 L10.5 -13.5 L11.5 18 Q0 20 -11.5 18 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.6" strokeLinejoin="round" />
            <rect x="-11" y="6.5" width="22" height="4.4" rx="1.2" fill="#0F172A" />
          </g>
        ) : (
          <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
        )}
        <path d={taekwondoDobok ? 'M-10.5 -10 L-18 1 L-3 8' : 'M-2 -11 L-14 0 L-3 8'} fill="none" stroke="#0F172A" strokeWidth={taekwondoDobok ? '8.6' : '4.6'} strokeLinecap="round" strokeLinejoin="round" />
        {taekwondoDobok && (
          <path d="M-10.5 -10 L-18 1 L-6 6" fill="none" stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
        )}
        <circle cx="-2" cy="9" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <path
          d={taekwondoDobok ? `M10.5 -10 Q23 ${-4 + wave * 0.3} 36 ${-10 + wave * 0.5}` : `M2 -10 Q20 ${-4 + wave * 0.3} 36 ${-10 + wave * 0.5}`}
          fill="none"
          stroke="#0F172A"
          strokeWidth={taekwondoDobok ? '8.8' : '4.8'}
          strokeLinecap="round"
        />
        {taekwondoDobok && (
          <path
            d={`M10.5 -10 Q21 ${-5 + wave * 0.25} 30 ${-8.5 + wave * 0.42}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5.4"
            strokeLinecap="round"
          />
        )}
        <ellipse cx="39" cy={-11 + wave * 0.5} rx="5.5" ry="4" transform={`rotate(-18, 39, ${-11 + wave * 0.5})`} fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
        {holdingIcon ? (
          <g transform={`translate(46, ${-22 + wave * 0.5})`}>
            <ellipse cx="0" cy="8" rx="14" ry="4" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2" />
            <text x="0" y="3" textAnchor="middle" fontSize="18">{holdingIcon}</text>
          </g>
        ) : (
          <path
            d={`M48 ${-16 + wave * 0.5} L58 ${-16 + wave * 0.5} M54 ${-21 + wave * 0.5} L59 ${-16 + wave * 0.5} L54 ${-11 + wave * 0.5}`}
            fill="none"
            stroke="#0D9488"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {taekwondoDobok && (
          <g>
            <path d="M-13 -44 Q-23 -50 -32 -44" fill="none" stroke="#EF4444" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M-13 -40 Q-21 -36 -28 -33" fill="none" stroke="#DC2626" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        )}
        <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        {taekwondoDobok && (
          <rect x="-15.5" y="-45" width="31" height="5.2" rx="2.4" fill="#EF4444" stroke="#0F172A" strokeWidth="1.4" />
        )}
        <path d="M-2 -51 Q3 -58 7 -52" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M-7 -37 Q-4.5 -41 -2 -37 M2 -37 Q4.5 -41 7 -37" fill="none" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M-5 -28 Q0 -23 5 -28" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      <g transform="translate(8, -68)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0F766E">
          {phrase}
        </text>
      </g>
    </g>
  );
};

export function getWishWhisperText(predicateId: ExpressionPredicateId): string {
  switch (predicateId) {
    case 'gada':
      return '가고 싶은데..🥺';
    case 'oda':
      return '오고 싶은데..🥺';
    case 'meokda':
      return '먹고 싶은데..🥺';
    case 'masida':
      return '마시고 싶은데..🥺';
    case 'boda':
      return '보고 싶은데..🥺';
    case 'hada':
      return '하고 싶은데..🥺';
    case 'jada':
      return '더 자고 싶은데..🥺';
    case 'jota':
      return '좋아지고파..🥺';
    case 'yeppeuda':
      return '예뻐지고파..🥺';
  }
}

export function getPoliteHostConfig(predicateId: ExpressionPredicateId): {
  phrase: string;
  holdingIcon?: string;
  guestReply: string;
  guestAction: 'walkRight' | 'walkLeft' | 'eat' | 'drink' | 'admire' | 'sleep' | 'smile';
} {
  switch (predicateId) {
    case 'gada':
      return { phrase: '가세요~ 🙇', guestReply: '네! 갈게요~ 👋', guestAction: 'walkRight' };
    case 'oda':
      return { phrase: '어서 오세요~ 🙇', guestReply: '반가워요~ 👋', guestAction: 'walkLeft' };
    case 'meokda':
      return { phrase: '맛있게 드세요~ 🙇', holdingIcon: '🍲', guestReply: '잘 먹을게요! 😋', guestAction: 'eat' };
    case 'masida':
      return { phrase: '천천히 마시세요~ 🙇', holdingIcon: '🍵', guestReply: '감사해요~ 💧', guestAction: 'drink' };
    case 'boda':
      return { phrase: '여길 보세요~ 🙇', guestReply: '우와 멋져요! ✨', guestAction: 'admire' };
    case 'hada':
      return { phrase: '건강하세요~ 🙇', guestReply: '고마워요~ 💖', guestAction: 'smile' };
    case 'jada':
      return { phrase: '안녕히 주무세요~ 🙇', guestReply: '잘 자요~ 🌙', guestAction: 'sleep' };
    case 'jota':
      return { phrase: '건강 좋으세요? 🙇', guestReply: '아주 좋아요! 💪', guestAction: 'smile' };
    case 'yeppeuda':
      return { phrase: '정말 예쁘세요~ 💐', holdingIcon: '💐', guestReply: '고마워요~ 😊', guestAction: 'smile' };
  }
}

export function getBuddyCalloutText(predicate: ExpressionPredicateSpec): string {
  switch (predicate.id) {
    case 'gada':
      return '같이가! 🚩';
    case 'oda':
      return '또 오자! 🚩';
    case 'meokda':
      return '같이 먹자! 🍜';
    case 'masida':
      return '같이 마시자! 🧃';
    case 'boda':
      return '같이 보자! 🍿';
    case 'hada':
      return '같이 하자! ✊';
    case 'jada':
      return '얼른 자자~ 😴';
    case 'jota':
      return '기분 좋은가요? 🌟';
    case 'yeppeuda':
      return '이 꽃 예쁜가요? 💕';
  }
}

const GuestCharacterSvg: React.FC<{
  x: number;
  y: number;
  step: number;
  facing?: 1 | -1;
  reply: string;
  walkTime: number;
  mode: 'walk' | 'eat' | 'drink' | 'admire' | 'sleep' | 'smile';
}> = ({ x, y, step, facing = 1, reply, walkTime, mode }) => {
  const waveArm = Math.sin(walkTime * 10) * 10;
  if (mode === 'sleep') {
    return (
      <g transform={`translate(${x}, ${y + 12})`}>
        <rect x="-54" y="10" width="108" height="28" rx="8" fill="#E0E7FF" stroke="#1E40AF" strokeWidth="3" />
        <rect x="26" y="-2" width="24" height="14" rx="6" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="2.4" />
        <rect x="-50" y="6" width="84" height="24" rx="8" fill="#93C5FD" stroke="#1E40AF" strokeWidth="2.4" />
        <circle cx="34" cy="-6" r="13" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.2" />
        <path d="M29 -7 Q32 -4 35 -7 M37 -7 Q40 -4 43 -7" fill="none" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
        <text x="10" y={-24 - Math.abs(Math.sin(walkTime * 3)) * 6} textAnchor="middle" fontSize="14" fontWeight="900" fill="#1D4ED8">
          z Z z 🌙
        </text>
        <g transform="translate(0, -48)">
          <rect x="-40" y="-12" width="80" height="22" rx="11" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.2" />
          <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#0F766E">{reply}</text>
        </g>
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx="0" cy={52} rx="18" ry="4.5" fill="#1E293B" opacity="0.2" />
      <g transform={`scale(${facing}, 1)`}>
        <line x1="-2" y1="14" x2={step} y2="46" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx={step + 4} cy="48" rx="7.5" ry="4.2" fill="#0D9488" stroke="#0F172A" strokeWidth="2" />
        <line x1="2" y1="14" x2={-step} y2="46" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx={-step + 4} cy="48" rx="7.5" ry="4.2" fill="#0D9488" stroke="#0F172A" strokeWidth="2" />

        <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
        <path d="M-10 -17 Q0 -11 10 -17 L8 -10 Q0 -4 -8 -10 Z" fill="#14B8A6" stroke="#0F766E" strokeWidth="1.8" />
        <path
          d={`M-2 -11 L-18 -16 L-22 ${-30 + waveArm * 0.6}`}
          fill="none"
          stroke="#0F172A"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="-22" cy={-31 + waveArm * 0.6} r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <line x1="2" y1="-11" x2={16 - step * 0.5} y2="8" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" />
        <circle cx={16 - step * 0.5} cy="8" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

        <circle cx="0" cy="-35" r="15.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
        <path d="M-16 -39 Q0 -57 16 -39 Z" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2.2" />
        <path d="M4 -38 L24 -37 L14 -33 Z" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="5.5" cy="-34" r="2.2" fill="#0F172A" />
        <path d="M1 -27 Q6 -23 10 -27" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g transform="translate(0, -68)">
        <rect x="-46" y="-12" width="92" height="22" rx="11" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.2" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#0F766E">
          {reply}
        </text>
      </g>
    </g>
  );
};

interface PastCardMeta {
  header: string;
  main: string;
  sub: string;
  stamp: string;
}

function getPastCardMeta(predicateId: ExpressionPredicateId): PastCardMeta {
  switch (predicateId) {
    case 'gada':
      return { header: '어제 · YESTERDAY', main: '🌊 부산 도착!', sub: 'Already went!', stamp: '완료 ✔' };
    case 'oda':
      return { header: '아까 · EARLIER', main: '🏠 놀러 왔어요!', sub: 'Already arrived!', stamp: '도착 ✔' };
    case 'meokda':
      return { header: '아까 · EARLIER', main: '🍕 피자 냠냠!', sub: 'Already ate!', stamp: '완식 ✔' };
    case 'masida':
      return { header: '방금 · JUST NOW', main: '🧃 주스 꿀꺽!', sub: 'Already drank!', stamp: '완음 ✔' };
    case 'boda':
      return { header: '어제 · YESTERDAY', main: '🎆 불꽃놀이!', sub: 'Already watched!', stamp: '시청 ✔' };
    case 'hada':
      return { header: '어제 · YESTERDAY', main: '🏋️ 운동 완료!', sub: 'Already did!', stamp: '성공 ✔' };
    case 'jada':
      return { header: '어젯밤 · LAST NIGHT', main: '🔋 8시간 꿀잠!', sub: 'Slept well!', stamp: '충전 ✔' };
    case 'jota':
      return { header: '어제 · YESTERDAY', main: '🧺 소풍 최고!', sub: 'Was so good!', stamp: '만족 ✔' };
    case 'yeppeuda':
      return { header: '어제 · YESTERDAY', main: '🌅 노을 감동!', sub: 'Was so pretty!', stamp: '저장 ✔' };
  }
}

/**
 * Meaning-matched stage props for ALL 9 predicates (zero duplicate clocks, clear open stage floor).
 */
export const PredicateSituationPropSvg: React.FC<{
  item: ExpressionItem;
  predicate: ExpressionPredicateSpec;
  walkTime: number;
  actionT: number;
  aftermathT: number;
  isComplete: boolean;
}> = ({ item, predicate, walkTime, actionT, aftermathT, isComplete }) => {
  const pulse = 1 + Math.sin(walkTime * 5) * 0.04;
  const badgeText = item.propBadge;
  const badgeW = Math.max(122, Math.min(188, badgeText.length * 10.5 + 22));
  const id = predicate.id;

  switch (item.slotId) {
    case 'present': {
      // '가다' & '오다' use an actual House with opening door; other predicates use custom scenes!
      if (id === 'gada' || id === 'oda') {
        const isOda = id === 'oda';
        const houseX = isOda ? 335 : 855;
        const approachP = actionT >= 0.7 ? Math.min(1, (actionT - 0.7) / 0.3) : 0;
        const doorOpenP = aftermathT > 0 ? 1 : approachP;
        const arrivedHome = aftermathT >= 0.58;
        const doorLeafW = Math.max(6, 40 * (1 - doorOpenP * 0.82));
        const smokeRise = (walkTime * 28) % 24;
        const stoneXs = isOda ? [95, 155, 215, 275, 335] : [-290, -230, -175, -125, -80];

        return (
          <g transform={`translate(${houseX}, 298)`}>
            {stoneXs.map((sx, idx) => (
              <ellipse key={idx} cx={sx} cy="64" rx="14" ry="5.5" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.8" />
            ))}
            <rect x="28" y="-86" width="18" height="32" rx="3" fill="#B45309" stroke="#0F172A" strokeWidth="2.8" />
            <circle cx="37" cy={-96 - smokeRise * 0.7} r="6.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" opacity={0.85 - (smokeRise / 24) * 0.6} />
            <circle cx="44" cy={-110 - smokeRise} r="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" opacity={0.75 - (smokeRise / 24) * 0.6} />

            <rect x="-68" y="-38" width="136" height="106" rx="8" fill="#FEF3C7" stroke="#0F172A" strokeWidth="3.8" />
            <polygon points="-78,-36 0,-94 78,-36" fill="#059669" stroke="#0F172A" strokeWidth="3.8" />
            <rect x="-54" y="-14" width="26" height="26" rx="4" fill="#FEF08A" stroke="#0F172A" strokeWidth="2.6" />
            <line x1="-41" y1="-14" x2="-41" y2="12" stroke="#0F172A" strokeWidth="1.8" />
            <line x1="-54" y1="-1" x2="-28" y2="-1" stroke="#0F172A" strokeWidth="1.8" />

            <rect x="-34" y="-60" width="68" height="22" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
            <text x="0" y="-45" textAnchor="middle" fontSize="12" fontWeight="900" fill="#059669">
              우리 집 🏠
            </text>

            <rect x="-14" y="8" width="44" height="60" rx="4" fill="#FDE047" stroke="#0F172A" strokeWidth="3" />
            <rect x="-14" y="8" width={doorLeafW} height="60" rx="3" fill="#B45309" stroke="#0F172A" strokeWidth="2.8" />
            <circle cx={-14 + doorLeafW - 5} cy="38" r="2.8" fill="#FEF08A" />

            {arrivedHome ? (
              <g transform={`translate(0, ${-114 - Math.sin(walkTime * 6) * 4})`}>
                <rect x="-48" y="-13" width="96" height="24" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2.4" />
                <text x="0" y="3" textAnchor="middle" fontSize="12" fontWeight="900" fill="#047857">
                  다녀왔어요! 💛
                </text>
              </g>
            ) : (
              <g transform="translate(0, -118)">
                <rect x={-badgeW / 2} y="-14" width={badgeW} height="28" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="3" />
                <text x="0" y="4" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#059669">
                  {badgeText}
                </text>
              </g>
            )}
          </g>
        );
      }

      if (id === 'jada') {
        const arrivedBed = aftermathT >= 0.55;
        return (
          <g transform="translate(845, 300)">
            {/* Crescent moon window */}
            <circle cx="-46" cy="-58" r="24" fill="#1E3A8A" stroke="#0F172A" strokeWidth="3" />
            <text x="-46" y="-50" textAnchor="middle" fontSize="24">🌙</text>
            {/* Cozy bed */}
            <rect x="-66" y="18" width="132" height="44" rx="10" fill="#DBEAFE" stroke="#1E40AF" strokeWidth="3.4" />
            <rect x="30" y="4" width="32" height="18" rx="7" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="2.6" />
            <rect x="-60" y="14" width="98" height="36" rx="10" fill="#60A5FA" stroke="#1E40AF" strokeWidth="3" />
            {arrivedBed && (
              <g transform={`translate(-8, ${-18 - Math.sin(walkTime * 4) * 6})`}>
                <text x="0" y="0" textAnchor="middle" fontSize="20" fontWeight="900" fill="#1D4ED8">
                  z Z z 😴
                </text>
              </g>
            )}
            <rect x={-badgeW / 2} y="-116" width={badgeW} height="28" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="3" />
            <text x="0" y="-98" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#059669">
              {badgeText}
            </text>
          </g>
        );
      }

      if (id === 'meokda' || id === 'masida') {
        return (
          <g transform="translate(845, 300)">
            {/* Table */}
            <rect x="-66" y="24" width="132" height="16" rx="6" fill="#D97706" stroke="#0F172A" strokeWidth="3" />
            <rect x="-52" y="40" width="12" height="28" fill="#92400E" stroke="#0F172A" strokeWidth="2.4" />
            <rect x="40" y="40" width="12" height="28" fill="#92400E" stroke="#0F172A" strokeWidth="2.4" />
            {/* Dish or Drink */}
            <circle cx="0" cy="-12" r="40" fill="#FFFFFF" stroke="#059669" strokeWidth="3.5" />
            <text x="0" y="4" textAnchor="middle" fontSize="42">{item.emoji}</text>
            <rect x={-badgeW / 2} y="-116" width={badgeW} height="28" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="3" />
            <text x="0" y="-98" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#059669">
              {badgeText}
            </text>
          </g>
        );
      }

      if (id === 'boda' || id === 'hada') {
        const isWatch = id === 'boda';
        return (
          <g transform="translate(845, 300)">
            <rect x="-68" y="-40" width="136" height="92" rx="12" fill={isWatch ? '#1E293B' : '#F5F3FF'} stroke="#0F172A" strokeWidth="3.5" />
            <rect x="-54" y="-26" width="108" height="64" rx="8" fill={isWatch ? '#DBEAFE' : '#FFFFFF'} stroke={isWatch ? '#3B82F6' : '#7C3AED'} strokeWidth="2.4" />
            <text x="0" y="16" textAnchor="middle" fontSize="42">{item.emoji}</text>
            <rect x="-18" y="52" width="36" height="14" rx="4" fill="#475569" stroke="#0F172A" strokeWidth="2.4" />
            <rect x={-badgeW / 2} y="-116" width={badgeW} height="28" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="3" />
            <text x="0" y="-98" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#059669">
              {badgeText}
            </text>
          </g>
        );
      }

      // Adjectives: 'jota' & 'yeppeuda'
      return (
        <g transform="translate(845, 300)">
          <g transform={`scale(${pulse})`}>
            <circle cx="0" cy="4" r="56" fill={id === 'yeppeuda' ? '#FDF2F8' : '#ECFDF5'} stroke="#059669" strokeWidth="3.8" />
            <text x="0" y="20" textAnchor="middle" fontSize="50">
              {id === 'yeppeuda' ? '🌸🌷' : '☀️👍'}
            </text>
          </g>
          <rect x={-badgeW / 2} y="-116" width={badgeW} height="28" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="3" />
          <text x="0" y="-98" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#059669">
            {badgeText}
          </text>
        </g>
      );
    }

    case 'past': {
      const card = getPastCardMeta(id);
      return (
        <g transform="translate(845, 298)">
          {[-120, -96, -72].map((fx, i) => (
            <ellipse key={i} cx={fx} cy={58 + (i % 2) * 8} rx="7" ry="3.8" fill="#60A5FA" opacity="0.72" />
          ))}
          <g transform="translate(0, -4)">
            <rect x="-68" y="-56" width="136" height="118" rx="14" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="3.8" />
            <rect x="-68" y="-56" width="136" height="32" rx="12" fill="#2563EB" />
            <rect x="-68" y="-34" width="136" height="10" fill="#2563EB" />
            <text x="0" y="-34" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#FFFFFF">
              {card.header}
            </text>
            <rect x="-50" y="-14" width="100" height="44" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="2" />
            <text x="0" y="6" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#1D4ED8">
              {card.main}
            </text>
            <text x="0" y="23" textAnchor="middle" fontSize="11" fontWeight="800" fill="#64748B">
              {card.sub}
            </text>
            <g transform="translate(36, 36) rotate(-12)">
              <rect x="-34" y="-14" width="68" height="26" rx="7" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.8" />
              <text x="0" y="3.5" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#1D4ED8">
                {card.stamp}
              </text>
            </g>
          </g>
          <rect x={-badgeW / 2} y="-114" width={badgeW} height="28" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3" />
          <text x="0" y="-96" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#2563EB">
            {badgeText}
          </text>
        </g>
      );
    }

    case 'future': {
      const planeBob = Math.sin(walkTime * 5) * 6;
      const destEmoji =
        id === 'gada' ? '🌴' : id === 'oda' ? '❄️' : id === 'meokda' ? '🍗' : id === 'masida' ? '🍵' : id === 'boda' ? '🎬' : id === 'hada' ? '🎯' : id === 'jada' ? '🌙' : id === 'jota' ? '☀️' : '👗';
      const destLabel =
        id === 'gada' ? '제주도' : id === 'oda' ? '눈 오는 날' : id === 'meokda' ? '치킨!' : id === 'masida' ? '따뜻한 차' : id === 'boda' ? '드라마' : id === 'hada' ? '최선!' : id === 'jada' ? '꿀잠' : id === 'jota' ? '더 좋음!' : '예쁠걸!';

      return (
        <g transform="translate(845, 298)">
          <rect x="-74" y="16" width="84" height="46" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3" />
          <text x="-32" y="36" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#6D28D9">
            내일·이따
          </text>
          <text x="-32" y="53" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#7C3AED">
            FUTURE PLAN
          </text>
          <path d="M-24 12 Q10 -46 54 -34" fill="none" stroke="#7C3AED" strokeWidth="3.5" strokeDasharray="7 6" strokeLinecap="round" />
          <g transform={`translate(12, ${-34 + planeBob}) rotate(-10)`}>
            <text x="0" y="8" textAnchor="middle" fontSize="32">
              {id === 'gada' ? '✈️' : '🚀'}
            </text>
          </g>
          <g transform="translate(58, 22)">
            <ellipse cx="0" cy="34" rx="34" ry="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
            <text x="0" y="18" textAnchor="middle" fontSize="32">
              {destEmoji}
            </text>
            <text x="0" y="40" textAnchor="middle" fontSize="11" fontWeight="900" fill="#5B21B6">
              {destLabel}
            </text>
          </g>
          <rect x={-badgeW / 2} y="-114" width={badgeW} height="28" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3" />
          <text x="0" y="-96" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#7C3AED">
            {badgeText}
          </text>
        </g>
      );
    }

    case 'suggest': {
      const targetEmoji =
        id === 'meokda' ? '🍜' : id === 'masida' ? '🧃' : id === 'boda' ? '🍿' : id === 'hada' ? '🎮' : id === 'jada' ? '🛏️' : id === 'jota' ? '🌿' : id === 'yeppeuda' ? '🐶' : null;
      return (
        <g>
          {[420, 500, 580, 660, 740, 820, 900].map((px, idx) => (
            <ellipse key={idx} cx={px} cy="364" rx="13" ry="4.5" fill="#FECACA" opacity="0.85" />
          ))}
          {targetEmoji ? (
            <g transform="translate(885, 306)">
              <circle cx="0" cy="4" r="46" fill="#FEF2F2" stroke="#DC2626" strokeWidth="3.5" />
              <text x="0" y="18" textAnchor="middle" fontSize="42">{targetEmoji}</text>
            </g>
          ) : (
            <g transform="translate(932, 314)">
              <path d="M-56 54 Q0 18 68 54 Z" fill="#FCA5A5" stroke="#DC2626" strokeWidth="2.8" />
              <line x1="0" y1="-58" x2="0" y2="34" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
              <polygon
                points={`2,-56 54,${-42 + Math.sin(walkTime * 8) * 4} 2,-26`}
                fill="#EF4444"
                stroke="#0F172A"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <text x="22" y="-37" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#FFFFFF">
                출발! ➔
              </text>
            </g>
          )}
          <g transform="translate(845, 184)">
            <rect x={-badgeW / 2} y="-14" width={badgeW} height="28" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="3" />
            <text x="0" y="4" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#DC2626">
              {badgeText}
            </text>
          </g>
        </g>
      );
    }

    case 'polite': {
      const cfg = getPoliteHostConfig(id);
      const walkActionP = actionT < 0.28 ? 0 : Math.min(1, (actionT - 0.28) / 0.72);
      let guestX = 760;
      let guestFacing: 1 | -1 = -1;
      let guestStep = 0;
      let guestBounce = 0;

      if (cfg.guestAction === 'walkRight') {
        guestX = 590 + walkActionP * 245 + aftermathT * 130;
        guestFacing = 1;
        guestStep = actionT >= 0.28 ? Math.sin(walkTime * 11) * 14 : 0;
        guestBounce = actionT >= 0.28 ? Math.abs(Math.sin(walkTime * 11)) * 4 : 0;
      } else if (cfg.guestAction === 'walkLeft') {
        guestX = 910 - walkActionP * 270 - aftermathT * 130;
        guestFacing = -1;
        guestStep = actionT >= 0.28 ? Math.sin(walkTime * 11) * 14 : 0;
        guestBounce = actionT >= 0.28 ? Math.abs(Math.sin(walkTime * 11)) * 4 : 0;
      }

      return (
        <g>
          {cfg.guestAction === 'walkRight' && (
            <g transform="translate(944, 304)">
              <rect x="-3" y="-34" width="6" height="98" fill="#475569" />
              <polygon points="-28,-48 22,-48 34,-34 22,-20 -28,-20" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2.8" />
              <text x="-2" y="-30" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0F766E">가는 길 ➔</text>
            </g>
          )}
          <GuestCharacterSvg
            x={guestX}
            y={STAGE_GROUND_Y - 52 - guestBounce}
            step={guestStep}
            facing={guestFacing}
            reply={cfg.guestReply}
            walkTime={walkTime}
            mode={cfg.guestAction === 'walkRight' || cfg.guestAction === 'walkLeft' ? 'walk' : cfg.guestAction}
          />
          <g transform="translate(845, 184)">
            <rect x={-badgeW / 2} y="-14" width={badgeW} height="28" rx="8" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3" />
            <text x="0" y="4" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0D9488">
              {badgeText}
            </text>
          </g>
        </g>
      );
    }

    case 'wish': {
      const dreamEmoji =
        id === 'gada' ? '🇰🇷 ✈️' : id === 'oda' ? '☕ 🏠' : id === 'meokda' ? '🍡 🔥' : id === 'masida' ? '🧋 💕' : id === 'boda' ? '💌 👥' : id === 'hada' ? '🎸 ✨' : id === 'jada' ? '🛌 💤' : id === 'jota' ? '🏆 📈' : '🪞 ✨';
      const dreamText =
        id === 'gada' ? '꼭 가고 싶어!' : id === 'oda' ? '또 오고 싶어!' : id === 'meokda' ? '너무 먹고파!' : id === 'masida' ? '꼭 마시고파!' : id === 'boda' ? '보고 싶어요!' : id === 'hada' ? '꼭 하고 싶어!' : id === 'jada' ? '5분만 더!' : id === 'jota' ? '좋아지고파!' : '예뻐지고파!';
      return (
        <g transform={`translate(835, 286) scale(${pulse})`}>
          <ellipse cx="0" cy="-10" rx="82" ry="50" fill="#FFFFFF" stroke="#EC4899" strokeWidth="4" />
          <circle cx="-68" cy="44" r="13" fill="#FFFFFF" stroke="#EC4899" strokeWidth="3" />
          <circle cx="-90" cy="64" r="7.5" fill="#FFFFFF" stroke="#EC4899" strokeWidth="2.4" />
          <text x="0" y="-16" textAnchor="middle" fontSize="26">{dreamEmoji}</text>
          <text x="0" y="14" textAnchor="middle" fontSize="15.5" fontWeight="900" fill="#BE185D">{dreamText}</text>
          <rect x={-badgeW / 2} y="-102" width={badgeW} height="26" rx="8" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2.5" />
          <text x="0" y="-85" textAnchor="middle" fontSize="13" fontWeight="900" fill="#EC4899">
            {badgeText}
          </text>
        </g>
      );
    }

    case 'progressive': {
      const pulsePhase = (walkTime * 3.2) % 1;
      if (id === 'oda') {
        const busX = 910 - Math.min(1, Math.max(0, (actionT - 0.35) / 0.65)) * 220 - aftermathT * 90;
        return (
          <g>
            <g transform={`translate(${busX}, 308) scale(0.84)`}>
              <GreenCityBusSvg walkTime={walkTime} label="LIVE!" />
            </g>
            <g transform="translate(845, 184)">
              <rect x={-badgeW / 2} y="-14" width={badgeW} height="28" rx="8" fill="#FFF7ED" stroke="#F97316" strokeWidth="3" />
              <text x="0" y="4" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#EA580C">{badgeText}</text>
            </g>
          </g>
        );
      }
      if (id === 'masida') {
        return (
          <g transform="translate(845, 304)">
            <g transform="scale(0.86)">
              <GiantBobaCupSvg drainLevel={isComplete ? 0.55 : 0.2} />
            </g>
            <rect x={-badgeW / 2} y="-120" width={badgeW} height="28" rx="8" fill="#FFF7ED" stroke="#F97316" strokeWidth="3" />
            <text x="0" y="-102" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#EA580C">{badgeText}</text>
          </g>
        );
      }
      if (id === 'gada') {
        return (
          <g transform="translate(845, 302)">
            <rect x="-86" y="-26" width="172" height="74" rx="16" fill="#FFF7ED" stroke="#F97316" strokeWidth="3.5" />
            <line x1="-64" y1="16" x2="36" y2="16" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" />
            <circle cx={-60 + pulsePhase * 86} cy="16" r="7.5" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />
            <text x="-16" y="-2" textAnchor="middle" fontSize="14" fontWeight="900" fill="#EA580C">가는 중 ❯❯❯</text>
            <g transform="translate(56, 10)">
              <rect x="-18" y="-10" width="36" height="28" rx="4" fill="#FEF3C7" stroke="#0F172A" strokeWidth="2.4" />
              <polygon points="-22,-8 0,-26 22,-8" fill="#EA580C" stroke="#0F172A" strokeWidth="2.4" />
              <rect x="-6" y="4" width="12" height="14" fill="#92400E" />
            </g>
            <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FFF7ED" stroke="#F97316" strokeWidth="3" />
            <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#EA580C">{badgeText}</text>
          </g>
        );
      }
      const progLabel =
        id === 'meokda' ? '냠냠 중 ❯❯❯' : id === 'boda' ? '시청 중 ❯❯❯' : id === 'hada' ? '열공 중 ❯❯❯' : id === 'jada' ? '쿨쿨 중 ❯❯❯' : id === 'jota' ? '쑥쑥 UP ❯❯❯' : '변신 중 ❯❯❯';
      return (
        <g transform="translate(845, 302)">
          <rect x="-86" y="-26" width="172" height="78" rx="16" fill="#FFF7ED" stroke="#F97316" strokeWidth="3.5" />
          <line x1="-64" y1="22" x2="36" y2="22" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" />
          <circle cx={-60 + pulsePhase * 86} cy="22" r="7.5" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />
          <text x="-16" y="2" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#EA580C">{progLabel}</text>
          <text x="58" y="20" textAnchor="middle" fontSize="34">{item.emoji}</text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FFF7ED" stroke="#F97316" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#EA580C">{badgeText}</text>
        </g>
      );
    }

    case 'if': {
      const ifIcons =
        id === 'gada' ? '🌶️ 떡볶이!' : id === 'oda' ? '🌸 꽃이 활짝!' : id === 'meokda' ? '💪 튼튼!' : id === 'masida' ? '✨ 꿀피부!' : id === 'boda' ? '😊 기분 UP!' : id === 'hada' ? '🌟 실력 UP!' : id === 'jada' ? '🧠 머리 맑음!' : id === 'jota' ? '🧺 공원 소풍!' : '💬 예쁜 말!';
      return (
        <g transform="translate(845, 300)">
          <g transform={`scale(${pulse})`}>
            <rect x="-76" y="-38" width="152" height="98" rx="16" fill="#FFFBEB" stroke="#D97706" strokeWidth="3.5" />
            <rect x="-56" y="-26" width="112" height="24" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <text x="0" y="-10" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#B45309">
              🔀 만약 (IF)
            </text>
            <text x="0" y="20" textAnchor="middle" fontSize="16" fontWeight="900" fill="#92400E">
              {item.key} ➔
            </text>
            <text x="0" y="42" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#D97706">
              {ifIcons}
            </text>
          </g>
          <rect x={-badgeW / 2} y="-116" width={badgeW} height="28" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
          <text x="0" y="-98" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#B45309">{badgeText}</text>
        </g>
      );
    }

    case 'sequence': {
      if (id === 'gada') {
        return (
          <g transform="translate(845, 300)">
            <rect x="-68" y="-34" width="136" height="98" rx="10" fill="#FEF3C7" stroke="#0F172A" strokeWidth="3.5" />
            <polygon points="-76,-34 76,-34 66,-60 -66,-60" fill="#16A34A" stroke="#0F172A" strokeWidth="3.2" />
            <rect x="-44" y="-20" width="88" height="24" rx="6" fill="#FFFFFF" stroke="#15803D" strokeWidth="2.2" />
            <text x="0" y="-4" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#15803D">☕ CAFE</text>
            <g transform="translate(0, 32)">
              <path d="M-18 -14 H18 V12 Q18 24 0 24 Q-18 24 -18 12 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
              <path d="M18 -8 Q28 -8 28 2 Q28 12 18 12" fill="none" stroke="#0F172A" strokeWidth="2.8" />
              <rect x="-15" y="-12" width="30" height="7" rx="3" fill="#78350F" />
              <path
                d={`M-7 -18 Q${-12 + Math.sin(walkTime * 5) * 4} -28 -5 -36 M6 -18 Q${11 - Math.sin(walkTime * 5) * 4} -28 4 -36`}
                fill="none"
                stroke="#94A3B8"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>
            <rect x={-badgeW / 2} y="-116" width={badgeW} height="28" rx="8" fill="#F0FDF4" stroke="#16A34A" strokeWidth="3" />
            <text x="0" y="-98" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#15803D">{badgeText}</text>
          </g>
        );
      }
      const seqIcons =
        id === 'oda' ? '🏠 ➡️ 🛋️' : id === 'meokda' ? '🍚 ➡️ 😊' : id === 'masida' ? '💧 ➡️ ✨' : id === 'boda' ? '👀 ➡️ 💕' : id === 'hada' ? '✏️ ➡️ 🏆' : id === 'jada' ? '🛌 ➡️ ⚡' : id === 'jota' ? '🎶 ➡️ 💃' : '🌈 ➡️ 📸';
      const seqSub =
        id === 'oda' ? '집에 와서 휴식' : id === 'meokda' ? '배불러요!' : id === 'masida' ? '안 목말라요!' : id === 'boda' ? '만나서 기뻐!' : id === 'hada' ? '열심히 해서 상!' : id === 'jada' ? '푹 자서 개운!' : id === 'jota' ? '계속 들어요!' : '예뻐서 찰칵!';
      return (
        <g transform="translate(845, 300)">
          <rect x="-76" y="-34" width="152" height="94" rx="16" fill="#F0FDF4" stroke="#16A34A" strokeWidth="3.5" />
          <text x="0" y="6" textAnchor="middle" fontSize="28">{seqIcons}</text>
          <text x="0" y="38" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#15803D">{seqSub}</text>
          <rect x={-badgeW / 2} y="-116" width={badgeW} height="28" rx="8" fill="#F0FDF4" stroke="#16A34A" strokeWidth="3" />
          <text x="0" y="-98" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#15803D">{badgeText}</text>
        </g>
      );
    }

    case 'because': {
      const reasonEmoji =
        id === 'gada' ? '🛋️' : id === 'oda' ? '🤝' : id === 'meokda' ? '🍦' : id === 'masida' ? '🧊' : id === 'boda' ? '🔭' : id === 'hada' ? '🎲' : id === 'jada' ? '⚡' : id === 'jota' ? '⭐' : '🎨';
      return (
        <g transform="translate(845, 298)">
          <rect x="-72" y="-36" width="144" height="102" rx="14" fill="#FAF5FF" stroke="#9333EA" strokeWidth="3.5" />
          {id === 'gada' ? (
            <>
              <rect x="-48" y="14" width="96" height="34" rx="10" fill="#C084FC" stroke="#581C87" strokeWidth="2.8" />
              <rect x="-56" y="22" width="16" height="28" rx="6" fill="#A855F7" stroke="#581C87" strokeWidth="2.4" />
              <rect x="40" y="22" width="16" height="28" rx="6" fill="#A855F7" stroke="#581C87" strokeWidth="2.4" />
            </>
          ) : (
            <text x="0" y="42" textAnchor="middle" fontSize="34">{reasonEmoji}</text>
          )}
          <g transform={`translate(0, -10) scale(${isComplete ? 1.12 : 1})`}>
            <circle cx="0" cy="-4" r="16" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.6" />
            <rect x="-6" y="10" width="12" height="7" rx="2" fill="#94A3B8" stroke="#0F172A" strokeWidth="1.8" />
            <text x="0" y="1" textAnchor="middle" fontSize="15" fontWeight="900" fill="#92400E">💡</text>
          </g>
          <rect x={-badgeW / 2} y="-114" width={badgeW} height="28" rx="8" fill="#FAF5FF" stroke="#9333EA" strokeWidth="3" />
          <text x="0" y="-96" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#7E22CE">{badgeText}</text>
        </g>
      );
    }

    default:
      return null;
  }
};

export function getPredicateCornerIcon(
  predicate: ExpressionPredicateSpec,
  slotId: ExprSlotId,
  walkTime: number
): JollamanCornerIcon | null {
  const id = predicate.id;
  switch (slotId) {
    case 'present':
      if (id === 'gada' || id === 'oda') {
        return {
          viewBox: '-56 -64 112 112',
          svg: (
            <g>
              <rect x="-42" y="-12" width="84" height="54" rx="6" fill="#FEF3C7" stroke="#0F172A" strokeWidth="3.5" />
              <polygon points="-48,-10 0,-46 48,-10" fill="#059669" stroke="#0F172A" strokeWidth="3.5" />
              <text x="0" y="-18" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFFFFF">우리 집</text>
              <rect x="-14" y="10" width="28" height="32" rx="4" fill="#FDE047" stroke="#0F172A" strokeWidth="2.5" />
            </g>
          ),
        };
      }
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="30">{predicate.items.find((i) => i.slotId === 'present')?.emoji ?? predicate.emoji}</text>
            <text x="0" y="24" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#047857">{predicate.items[0]?.key}</text>
          </g>
        ),
      };
    case 'past': {
      const card = getPastCardMeta(id);
      return {
        viewBox: '-60 -56 120 112',
        svg: (
          <g>
            <rect x="-48" y="-40" width="96" height="84" rx="12" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="3.5" />
            <rect x="-48" y="-40" width="96" height="26" rx="10" fill="#2563EB" />
            <text x="0" y="-22" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#FFFFFF">{card.header.split(' · ')[0]}</text>
            <text x="0" y="6" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1D4ED8">{card.main}</text>
            <text x="0" y="28" textAnchor="middle" fontSize="14" fontWeight="900" fill="#2563EB">{card.stamp}</text>
          </g>
        ),
      };
    }
    case 'future':
      return {
        viewBox: '-56 -56 112 112',
        svg: (
          <g>
            <rect x="-46" y="-42" width="92" height="84" rx="14" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3.5" />
            <text x="0" y="-12" textAnchor="middle" fontSize="30">{id === 'gada' ? '✈️' : '🚀'}</text>
            <text x="0" y="16" textAnchor="middle" fontSize="13" fontWeight="900" fill="#6D28D9">내일 계획</text>
            <text x="0" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#7C3AED">PLAN</text>
          </g>
        ),
      };
    case 'suggest':
      return {
        viewBox: '-58 -62 116 118',
        svg: (
          <g>
            <g transform="translate(-18, 0) scale(0.75)">
              <JollamanCharacterSvg faceMode="happy" isWalking={true} legSwing={Math.sin(walkTime * 8) * 12} armSwing={-Math.sin(walkTime * 8) * 12} walkTime={walkTime} activeChar={predicate.stem.slice(0, 1)} />
            </g>
            <g transform="translate(20, 0) scale(0.75)">
              <BuddyJollamanSvg walkTime={walkTime} isWalking={true} hugging={false} />
            </g>
          </g>
        ),
      };
    case 'polite':
      return {
        viewBox: '-58 -56 116 108',
        svg: (
          <g>
            <rect x="-48" y="-38" width="96" height="76" rx="14" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3.5" />
            <text x="0" y="-6" textAnchor="middle" fontSize="28">🙇</text>
            <text x="0" y="22" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0F766E">
              {predicate.items.find((i) => i.slotId === 'polite')?.key}
            </text>
          </g>
        ),
      };
    case 'wish':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-38" width="92" height="76" rx="16" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3.5" />
            <text x="0" y="-6" textAnchor="middle" fontSize="28">👉👈</text>
            <text x="0" y="22" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#BE185D">꼭! 💕</text>
          </g>
        ),
      };
    case 'progressive':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#FFF7ED" stroke="#F97316" strokeWidth="3.5" />
            <text x="0" y="-6" textAnchor="middle" fontSize="26">
              {predicate.items.find((i) => i.slotId === 'progressive')?.emoji ?? '🏃'}
            </text>
            <text x="0" y="20" textAnchor="middle" fontSize="13" fontWeight="900" fill="#EA580C">지금 중!</text>
          </g>
        ),
      };
    case 'if':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#FFFBEB" stroke="#D97706" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="28">🔀</text>
            <text x="0" y="22" textAnchor="middle" fontSize="13" fontWeight="900" fill="#B45309">
              {predicate.items.find((i) => i.slotId === 'if')?.key}
            </text>
          </g>
        ),
      };
    case 'sequence':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#F0FDF4" stroke="#16A34A" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="28">{id === 'gada' ? '☕' : '➡️'}</text>
            <text x="0" y="22" textAnchor="middle" fontSize="13" fontWeight="900" fill="#15803D">
              {predicate.items.find((i) => i.slotId === 'sequence')?.key} ➔
            </text>
          </g>
        ),
      };
    case 'because':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#FAF5FF" stroke="#9333EA" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="28">💡</text>
            <text x="0" y="22" textAnchor="middle" fontSize="13" fontWeight="900" fill="#7E22CE">
              {predicate.items.find((i) => i.slotId === 'because')?.key}
            </text>
          </g>
        ),
      };
    default:
      return null;
  }
}
