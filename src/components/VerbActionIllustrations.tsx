import React from 'react';
import type { IrregularKey } from './JollamanSprites10';
import { UnifiedStageTipBox } from './UnifiedStageTipBox';

export type RegularVerbKey =
  | '잡다'
  | '먹다'
  | '가다'
  | '서다'
  | '아프다'
  | '쓰다'
  | '오다'
  | '주다'
  | '만들다'
  | '하다';

export type VerbSimPhase = 'walking' | 'approaching' | 'action' | 'aftermath' | 'reveal';

/**
 * Wearable accessories, held tools, and action overlays attached directly inside
 * Jollaman's coordinate space (`head cy=-35 r=16`, `neck y=-18`, `torso y=-18..15`).
 */
export const IrregularJollaWearableSvg: React.FC<{
  verbKey: IrregularKey;
  phase: VerbSimPhase;
  step: 1 | 2 | 3 | 4 | 5;
  actionT: number;
  walkTime: number;
}> = ({ verbKey, phase, step, actionT, walkTime }) => {
  if (phase === 'walking') return null;

  // 1. 춥다 (Cold -> Warm campfire)
  if (verbKey === '춥다') {
    const isWarmed =
      phase === 'aftermath' ||
      phase === 'reveal' ||
      step === 5 ||
      (step === 4 && actionT >= 0.7);
    const chattering = !isWarmed ? Math.sin(walkTime * 68) * 1.4 : 0;
    const breathPhase = (walkTime * 1.4) % 1;

    return (
      <g>
        {/* Cozy Red & Gold Striped Winter Scarf */}
        <g>
          {/* Fluttering scarf tail */}
          <path
            d={`M-8 -18 Q-24 ${isWarmed ? -10 : -18 + Math.sin(walkTime * 22) * 5} -34 ${isWarmed ? -4 : -14 - Math.cos(walkTime * 22) * 4}`}
            fill="none"
            stroke="#EF4444"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            d={`M-14 -16 L-24 ${isWarmed ? -9 : -15 + Math.sin(walkTime * 22) * 3}`}
            fill="none"
            stroke="#FDE047"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Neck wrap */}
          <rect x="-13" y="-21" width="26" height="8.5" rx="4" fill="#DC2626" stroke="#0F172A" strokeWidth="2" />
          <line x1="-6" y1="-20" x2="-4" y2="-13" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="4" y1="-20" x2="6" y2="-13" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Blue Fluffy Winter Earmuffs */}
        <g>
          <path d="M-16 -36 Q0 -58 16 -36" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="-17" cy="-35" r="6" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
          <circle cx="17" cy="-35" r="6" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
        </g>

        {!isWarmed ? (
          <g>
            {/* Frost crystal crown & icicle drip on cold head */}
            <polygon points="-8,-51 -4,-58 0,-51 4,-58 8,-51" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.4" />
            {/* Crossed shivering arms hugging chest */}
            <path
              d={`M-10 -12 Q6 ${-4 + chattering} 13 -12`}
              fill="none"
              stroke="#0F172A"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              d={`M10 -12 Q-6 ${-2 - chattering} -13 -12`}
              fill="none"
              stroke="#0F172A"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            {/* Chilly blue breath puff */}
            <g
              transform={`translate(${16 + breathPhase * 18}, ${-28 - breathPhase * 6}) scale(${0.7 + breathPhase * 0.55})`}
              opacity={1 - breathPhase}
            >
              <circle cx="0" cy="0" r="5" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1.2" />
              <circle cx="6" cy="-2" r="3.5" fill="#FFFFFF" />
            </g>
            {/* Comic Shiver Lines ((( ))) */}
            <g stroke="#0284C7" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.85">
              <path d="M-27 -42 Q-32 -35 -27 -28" />
              <path d="M-32 -40 Q-36 -35 -32 -30" />
              <path d="M27 -42 Q32 -35 27 -28" />
              <path d="M32 -40 Q36 -35 32 -30" />
            </g>
          </g>
        ) : (
          <g>
            {/* Warm rosy cheeks & cozy steaming mug held happily! */}
            <circle cx="-8.5" cy="-31" r="3.2" fill="#FDA4AF" opacity="0.85" />
            <circle cx="8.5" cy="-31" r="3.2" fill="#FDA4AF" opacity="0.85" />
            {/* Hot Cocoa Mug in right hand */}
            <g transform="translate(24, -22)">
              <rect x="-6" y="-6" width="12" height="12" rx="2.5" fill="#F97316" stroke="#0F172A" strokeWidth="1.8" />
              <path d="M6 -3 Q10 -3 10 1 Q10 4 6 4" fill="none" stroke="#0F172A" strokeWidth="1.8" />
              {/* Rising steam */}
              <path
                d={`M-2 -9 Q${-4 + Math.sin(walkTime * 10) * 2} -14 -1 -19`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d={`M3 -9 Q${5 - Math.sin(walkTime * 10) * 2} -15 2 -20`}
                fill="none"
                stroke="#FDE047"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
          </g>
        )}
      </g>
    );
  }

  // 2. 듣다 (Listening with DJ headphones + hand cupped to ear)
  if (verbKey === '듣다') {
    const pulse = 1 + Math.sin(walkTime * 18) * 0.08;
    return (
      <g>
        {/* Sleek Amber & Slate DJ Headphones */}
        <path d="M-16 -36 Q0 -58 16 -36" fill="none" stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round" />
        <rect x="-21" y="-42" width="7" height="14" rx="3.5" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
        <rect x="14" y="-42" width="7" height="14" rx="3.5" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
        {/* Pulsing audio beat rings */}
        <g transform={`scale(${pulse})`} opacity="0.8">
          <path d="M-26 -42 Q-31 -35 -26 -28" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M26 -42 Q31 -35 26 -28" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>
    );
  }

  // 3. 짓다 (Building with Yellow Hard Hat + Hammer)
  if (verbKey === '짓다') {
    const swing =
      step === 4
        ? Math.sin(walkTime * 22) * 32 - 15
        : step === 5 || phase === 'aftermath'
        ? -25 + Math.sin(walkTime * 10) * 10
        : -15;
    return (
      <g>
        {/* Yellow Construction Hard Hat */}
        <path d="M-16 -44 Q0 -62 16 -44 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2.4" />
        <rect x="-19" y="-46" width="38" height="4.5" rx="2" fill="#EAB308" stroke="#0F172A" strokeWidth="1.8" />
        <rect x="-3.5" y="-56" width="7" height="10" rx="2" fill="#FEF08A" />
        {/* Carpentry Hammer held in hand */}
        <g transform={`translate(-24, -24) rotate(${swing})`}>
          <rect x="-2.5" y="-22" width="5" height="24" rx="2" fill="#D97706" stroke="#0F172A" strokeWidth="1.6" />
          <rect x="-11" y="-28" width="22" height="9" rx="2.5" fill="#64748B" stroke="#0F172A" strokeWidth="1.8" />
        </g>
      </g>
    );
  }

  // 4. 부르다 (Singing loudly with Megaphone + rosy stage glow)
  if (verbKey === '부르다') {
    const bob = Math.sin(walkTime * 18) * 4;
    return (
      <g>
        {/* Handheld Red Megaphone aimed forward */}
        <g transform={`translate(22, -26) rotate(${-10 + bob})`}>
          <polygon points="-8,-5 16,-14 16,12 -8,4" fill="#E11D48" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <rect x="-12" y="-4" width="6" height="8" rx="2" fill="#F43F5E" stroke="#0F172A" strokeWidth="1.5" />
          <ellipse cx="16" cy="-1" rx="3.2" ry="13" fill="#FDA4AF" stroke="#0F172A" strokeWidth="1.8" />
        </g>
        {/* Sound wave arcs */}
        <g stroke="#E11D48" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.85">
          <path d="M42 -36 Q48 -28 42 -20" />
          <path d="M48 -41 Q56 -28 48 -15" />
        </g>
      </g>
    );
  }

  // 5. 파랗다 (Painter Beret + Blue Paintbrush + Blue Splash)
  if (verbKey === '파랗다') {
    const brushRot = Math.sin(walkTime * 16) * 20;
    const isPainted =
      (phase === 'action' && actionT >= 0.7) || phase === 'aftermath' || phase === 'reveal';
    return (
      <g>
        {/* French Artist Beret */}
        <ellipse cx="-2" cy="-50" rx="16" ry="7" transform="rotate(-12, -2, -50)" fill="#2563EB" stroke="#0F172A" strokeWidth="2.2" />
        <line x1="-2" y1="-57" x2="-3" y2="-61" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
        {/* Oversized Blue Paintbrush in right hand */}
        <g transform={`translate(23, -24) rotate(${25 + brushRot})`}>
          <rect x="-2.5" y="-22" width="5" height="24" rx="2" fill="#B45309" stroke="#0F172A" strokeWidth="1.6" />
          <rect x="-4" y="-27" width="8" height="6" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1.5" />
          <path d="M-5 -27 Q0 -40 5 -27 Z" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.6" />
        </g>
        {isPainted && (
          <g>
            <circle cx="-10" cy="-29" r="3" fill="#3B82F6" />
            <circle cx="9" cy="-42" r="2.5" fill="#60A5FA" />
            <circle cx="-4" cy="2" r="3.2" fill="#2563EB" />
          </g>
        )}
      </g>
    );
  }

  // 6. 푸르다 (Sprouting Leaf Headband + Waving Leaf Branch)
  if (verbKey === '푸르다') {
    const sway = Math.sin(walkTime * 12) * 14;
    return (
      <g>
        {/* Cute Twin Green Sprout on head */}
        <g transform={`translate(0, -51) rotate(${sway * 0.6})`}>
          <line x1="0" y1="0" x2="0" y2="-11" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="-7" cy="-12" rx="7" ry="4" transform="rotate(-25, -7, -12)" fill="#22C55E" stroke="#14532D" strokeWidth="1.6" />
          <ellipse cx="7" cy="-12" rx="7" ry="4" transform="rotate(25, 7, -12)" fill="#4ADE80" stroke="#14532D" strokeWidth="1.6" />
        </g>
        {/* Waving Green Leaf Twig */}
        <g transform={`translate(23, -23) rotate(${20 + sway})`}>
          <line x1="0" y1="4" x2="0" y2="-22" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="-6" cy="-14" rx="6" ry="3.5" transform="rotate(-30, -6, -14)" fill="#22C55E" stroke="#14532D" strokeWidth="1.5" />
          <ellipse cx="6" cy="-18" rx="6" ry="3.5" transform="rotate(30, 6, -18)" fill="#16A34A" stroke="#14532D" strokeWidth="1.5" />
        </g>
      </g>
    );
  }

  // 7. 푸다 (Chef Hat + Ladle)
  if (verbKey === '푸다') {
    const scoopTilt = step === 4 ? Math.sin(walkTime * 14) * 24 : -15;
    return (
      <g>
        {/* Crisp Puffy Chef Hat */}
        <g transform="translate(0, -49)">
          <rect x="-12" y="-6" width="24" height="8" rx="2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <circle cx="-7" cy="-10" r="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <circle cx="7" cy="-10" r="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <circle cx="0" cy="-13" r="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        </g>
        {/* Holding Water Ladle */}
        <g transform={`translate(-22, -23) rotate(${scoopTilt})`}>
          <line x1="2" y1="6" x2="-14" y2="-18" stroke="#92400E" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M-22 -18 A8 8 0 0 0 -6 -18 Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.8" />
        </g>
      </g>
    );
  }

  return null;
};

/**
 * Rich contextual stage scene illustrations for the 7 Irregular verbs.
 * Positioned carefully around x=90..330 or x=680..880 (and low ground y=335..375)
 * so giant central Hangul letters (`x=345..635, y=248`) remain 100% clear.
 */
export const IrregularStageIllustrationSvg: React.FC<{
  verbKey: IrregularKey;
  phase: VerbSimPhase;
  step: 1 | 2 | 3 | 4 | 5;
  actionT: number;
  walkTime: number;
}> = ({ verbKey, phase, step, actionT, walkTime }) => {
  if (phase === 'walking') return null;

  // 1. 춥다: Blizzard Wind + Thermometer + Melting Icicle + Warm Campfire!
  if (verbKey === '춥다') {
    const isWarmed =
      phase === 'aftermath' ||
      phase === 'reveal' ||
      step === 5 ||
      (step === 4 && actionT >= 0.7);
    const windShift = (walkTime * 190) % 140;
    const tempLevel = isWarmed ? 0.88 : 0.16;

    return (
      <g>
        {/* Left Cold Thermometer (-20C blue -> +25C warm orange!) */}
        <g transform="translate(130, 326)">
          <rect x="-10" y="-48" width="20" height="62" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
          <circle cx="0" cy="20" r="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
          <rect
            x="-4.5"
            y={12 - tempLevel * 50}
            width="9"
            height={tempLevel * 50 + 6}
            rx="4"
            fill={isWarmed ? '#F97316' : '#0EA5E9'}
          />
          <circle cx="0" cy="20" r="9.5" fill={isWarmed ? '#EF4444' : '#0284C7'} />
          <text
            x="0"
            y="-56"
            textAnchor="middle"
            fontSize="12"
            fontWeight="900"
            fill={isWarmed ? '#EA580C' : '#0369A1'}
          >
            {isWarmed ? '+25°C' : '-20°C'}
          </text>
        </g>

        {/* Cold Freezing Wind & Floating Snow Cloud above Jollaman (melts away in Step 5) */}
        {!isWarmed && (
          <g>
            {/* Hanging Frosted Cloud + Jagged Icicles above x=235 */}
            <g transform={`translate(235, 178)`}>
              <circle cx="-24" cy="4" r="16" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
              <circle cx="0" cy="-2" r="21" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="2" />
              <circle cx="24" cy="4" r="15" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
              <polygon points="-22,16 -16,16 -19,36" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
              <polygon points="-5,17 2,17 -1,42" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
              <polygon points="12,16 18,16 15,34" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            </g>

            {/* Whipping Blizzard Wind Streaks */}
            <g stroke="#FFFFFF" strokeWidth="3.2" fill="none" strokeLinecap="round" opacity="0.88">
              <path d={`M${80 + windShift * 0.4} 225 Q170 212 275 232`} />
              <path d={`M${60 + windShift * 0.5} 265 Q155 280 265 256`} />
              <path d={`M${105 + windShift * 0.3} 302 Q190 290 285 312`} />
            </g>

            {/* Rotating Crisp 6-point Snowflakes */}
            {[
              { x: 175, y: 238, s: 0.9 },
              { x: 288, y: 215, s: 0.75 },
              { x: 192, y: 312, s: 0.8 },
            ].map((sf, idx) => (
              <g
                key={idx}
                transform={`translate(${sf.x}, ${sf.y + Math.sin(walkTime * 4 + idx) * 8}) rotate(${walkTime * 60 + idx * 45}) scale(${sf.s})`}
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <line x1="-9" y1="0" x2="9" y2="0" />
                <line x1="-4.5" y1="-7.8" x2="4.5" y2="7.8" />
                <line x1="4.5" y1="-7.8" x2="-4.5" y2="7.8" />
              </g>
            ))}
          </g>
        )}

        {/* Warm Glow + Crackling Campfire right beside Jollaman when warmed! */}
        {isWarmed && (
          <g transform="translate(320, 355)">
            <circle cx="0" cy="-16" r={42 + Math.sin(walkTime * 12) * 5} fill="#FDE047" opacity="0.28" />
            <g transform={`scale(${0.86 + Math.sin(walkTime * 14) * 0.06})`}>
              <rect x="-26" y="4" width="52" height="11" rx="5" fill="#78350F" transform="rotate(-14)" />
              <rect x="-26" y="4" width="52" height="11" rx="5" fill="#92400E" transform="rotate(14)" />
              <path
                d="M0 -48 C18 -28 24 -8 18 6 C12 14 -12 14 -18 6 C-24 -8 -18 -28 0 -48 Z"
                fill="#F97316"
                stroke="#EA580C"
                strokeWidth="2.5"
              />
              <path d="M0 -28 C10 -14 12 -2 8 6 C4 10 -4 10 -8 6 C-12 -2 -10 -14 0 -28 Z" fill="#FDE047" />
            </g>
            {/* Floating warm embers */}
            {[0, 1, 2].map((e) => {
              const ep = (walkTime * 1.1 + e * 0.33) % 1;
              return (
                <circle
                  key={e}
                  cx={(e - 1) * 14 + Math.sin(walkTime * 8 + e) * 6}
                  cy={-35 - ep * 48}
                  r={2.8 * (1 - ep * 0.5)}
                  fill="#FDE047"
                  opacity={1 - ep}
                />
              );
            })}
          </g>
        )}
      </g>
    );
  }

  // 2. 듣다: Floating Musical Notes flying from speaker toward Jollaman's headphones
  if (verbKey === '듣다') {
    const notes = ['♪', '♫', '♩'];
    return (
      <g>
        {notes.map((n, idx) => {
          const p = (walkTime * 0.75 + idx * 0.33) % 1;
          const nx = 175 + p * 85;
          const ny = 290 - Math.sin(p * Math.PI) * 58 - idx * 8;
          return (
            <text
              key={idx}
              x={nx}
              y={ny}
              fontSize="24"
              fontWeight="900"
              fill={idx % 2 === 0 ? '#D97706' : '#F59E0B'}
              opacity={0.35 + Math.sin(p * Math.PI) * 0.65}
            >
              {n}
            </text>
          );
        })}
      </g>
    );
  }

  // 3. 짓다: Wooden House Built Tier-by-Tier on left stage!
  if (verbKey === '짓다') {
    const buildLevel =
      phase === 'aftermath' || phase === 'reveal' || step === 5
        ? 3
        : step === 4
        ? 2
        : 1;
    return (
      <g transform="translate(142, 362)">
        {/* Base Foundation */}
        <rect x="-34" y="-12" width="68" height="12" rx="3" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
        {/* Walls appear Step 4+ */}
        {buildLevel >= 2 && (
          <g>
            <rect x="-28" y="-54" width="56" height="42" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.5" />
            <rect x="-8" y="-34" width="16" height="22" rx="2" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          </g>
        )}
        {/* Roof + Happy Heart Window appear Step 5+ */}
        {buildLevel >= 3 && (
          <g>
            <polygon points="-36,-54 0,-84 36,-54" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="14" y="-78" width="9" height="18" fill="#78350F" />
            <circle cx="0" cy="-65" r="5" fill="#BAE6FD" stroke="#0F172A" strokeWidth="1.5" />
            <circle cx="19" cy={-86 - ((walkTime * 16) % 14)} r="4" fill="#FFFFFF" opacity="0.7" />
          </g>
        )}
      </g>
    );
  }

  // 4. 부르다: Floating Concert Notes + Spotlight Stage Mic Stand
  if (verbKey === '부르다') {
    return (
      <g>
        {/* Stage Mic Stand on left */}
        <g transform="translate(148, 362)">
          <ellipse cx="0" cy="0" rx="14" ry="4.5" fill="#1E293B" />
          <line x1="0" y1="0" x2="0" y2="-66" stroke="#475569" strokeWidth="3.5" />
          <ellipse cx="0" cy="-70" rx="6" ry="9" fill="#94A3B8" stroke="#0F172A" strokeWidth="2" />
        </g>
        {/* Floating Musical Notes bursting from Jollaman */}
        {[0, 1, 2].map((i) => {
          const p = (walkTime * 0.8 + i * 0.33) % 1;
          return (
            <text
              key={i}
              x={276 + p * 44}
              y={272 - p * 54 + Math.sin(walkTime * 8 + i) * 6}
              fontSize="22"
              fontWeight="900"
              fill={i === 1 ? '#E11D48' : '#FB7185'}
              opacity={1 - p * 0.7}
            >
              {i % 2 === 0 ? '♫' : '♪'}
            </text>
          );
        })}
      </g>
    );
  }

  // 5. 파랗다: Artist Easel Painting Canvas Vibrant Sky Blue!
  if (verbKey === '파랗다') {
    const paintedBlue =
      (phase === 'action' && actionT >= 0.65) || phase === 'aftermath' || phase === 'reveal';
    return (
      <g transform="translate(142, 362)">
        {/* Wooden Easel Legs */}
        <line x1="-18" y1="0" x2="-4" y2="-76" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
        <line x1="18" y1="0" x2="4" y2="-76" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
        {/* Canvas */}
        <rect x="-24" y="-72" width="48" height="40" rx="3" fill={paintedBlue ? '#3B82F6' : '#F8FAFC'} stroke="#451A03" strokeWidth="2.5" />
        {paintedBlue && (
          <g>
            <circle cx="-8" cy="-56" r="6" fill="#FFFFFF" opacity="0.9" />
            <circle cx="-2" cy="-54" r="5" fill="#FFFFFF" opacity="0.9" />
            <circle cx="10" cy="-46" r="5" fill="#93C5FD" />
          </g>
        )}
        {/* Paint bucket */}
        <g transform="translate(32, -12)">
          <rect x="-10" y="-12" width="20" height="22" rx="3" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
          <ellipse cx="0" cy="-12" rx="10" ry="3.5" fill="#2563EB" />
        </g>
      </g>
    );
  }

  // 6. 푸르다: Sprouting Emerald Tree & Fluttering Butterflies
  if (verbKey === '푸르다') {
    const lush = step >= 4 || phase === 'aftermath' || phase === 'reveal';
    const scale = lush ? 1.12 : 0.85;
    return (
      <g>
        <g transform={`translate(142, 362) scale(${scale})`}>
          <rect x="-6" y="-34" width="12" height="34" rx="3" fill="#78350F" />
          <circle cx="0" cy="-48" r="24" fill="#16A34A" />
          <circle cx="-16" cy="-36" r="16" fill="#22C55E" />
          <circle cx="16" cy="-36" r="16" fill="#4ADE80" />
        </g>
        {/* Fluttering Butterfly near Jollaman */}
        <g
          transform={`translate(${288 + Math.sin(walkTime * 3) * 18}, ${248 + Math.cos(walkTime * 4) * 14})`}
        >
          <ellipse
            cx="-4"
            cy="0"
            rx={5 * (0.5 + Math.abs(Math.sin(walkTime * 16)) * 0.5)}
            ry="6"
            fill="#FACC15"
            stroke="#0F172A"
            strokeWidth="1.2"
          />
          <ellipse
            cx="4"
            cy="0"
            rx={5 * (0.5 + Math.abs(Math.sin(walkTime * 16)) * 0.5)}
            ry="6"
            fill="#FACC15"
            stroke="#0F172A"
            strokeWidth="1.2"
          />
        </g>
      </g>
    );
  }

  // 7. 푸다: Bubbling Blue Cauldron Pot & Splashing Water Droplets
  if (verbKey === '푸다') {
    const splashing = step === 4 || step === 5 || phase === 'aftermath';
    return (
      <g transform="translate(144, 362)">
        {/* Cauldron Pot */}
        <path d="M-26 -28 Q-28 0 0 0 Q28 0 26 -28 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        <ellipse cx="0" cy="-28" rx="26" ry="7" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.2" />
        {splashing && (
          <g fill="#38BDF8" stroke="#0284C7" strokeWidth="1.2">
            {[0, 1, 2].map((d) => {
              const dp = (walkTime * 1.4 + d * 0.3) % 1;
              return (
                <circle
                  key={d}
                  cx={(d - 1) * 14 + dp * 16}
                  cy={-34 - Math.sin(dp * Math.PI) * 34}
                  r="4"
                  opacity={1 - dp * 0.5}
                />
              );
            })}
          </g>
        )}
      </g>
    );
  }

  return null;
};

/**
 * Wearable accessories & held props for the 10 Regular verbs inside Jollaman's transform group.
 */
export const RegularJollaWearableSvg: React.FC<{
  verbKey: RegularVerbKey;
  phase: VerbSimPhase;
  step: 1 | 2 | 3 | 4 | 5;
  actionT: number;
  walkTime: number;
}> = ({ verbKey, phase, step, actionT, walkTime }) => {
  if (phase === 'walking') return null;

  // 1. 잡다 (Baseball Cap + Orange Catcher Glove!)
  if (verbKey === '잡다') {
    const caught = step === 5 || phase === 'aftermath' || phase === 'reveal' || (step === 4 && actionT >= 0.68);
    return (
      <g>
        {/* Red Baseball Cap */}
        <path d="M-15 -43 Q0 -59 15 -43 Z" fill="#DC2626" stroke="#0F172A" strokeWidth="2.2" />
        <path d="M4 -43 L22 -41 Q22 -37 6 -39 Z" fill="#991B1B" stroke="#0F172A" strokeWidth="1.8" />
        {/* Big Orange Baseball Glove on left raised hand */}
        <g transform="translate(-24, -25)">
          <circle cx="0" cy="0" r="10.5" fill="#F97316" stroke="#7C2D12" strokeWidth="2.2" />
          <path d="M-4 -4 Q0 4 4 -4" fill="none" stroke="#7C2D12" strokeWidth="2" />
          {caught && (
            <g>
              <circle cx="0" cy="-2" r="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
              <path d="M-3 -5 Q0 -2 -3 1 M3 -5 Q0 -2 3 1" fill="none" stroke="#DC2626" strokeWidth="1.4" />
            </g>
          )}
        </g>
      </g>
    );
  }

  // 2. 먹다 (Eating Bib + Chopsticks lifting wavy noodles!)
  if (verbKey === '먹다') {
    const slurpBob = step === 4 ? Math.sin(walkTime * 28) * 3 : 0;
    const happyFull = step === 5 || phase === 'aftermath' || phase === 'reveal';
    return (
      <g>
        {/* Cute Dining Bib */}
        <path d="M-10 -18 L10 -18 L13 2 Q0 9 -13 2 Z" fill="#FEF08A" stroke="#0F172A" strokeWidth="2" />
        {/* Chopsticks */}
        <g transform={`translate(-20, ${-22 + slurpBob})`}>
          <line x1="0" y1="4" x2="18" y2="-10" stroke="#92400E" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="2" y1="8" x2="20" y2="-6" stroke="#B45309" strokeWidth="2.4" strokeLinecap="round" />
          {!happyFull && (
            <path d="M8 -2 Q6 6 10 10 Q14 14 10 20" fill="none" stroke="#FACC15" strokeWidth="2.6" strokeLinecap="round" />
          )}
        </g>
        {happyFull && (
          <g>
            <circle cx="-8.5" cy="-31" r="3" fill="#FDA4AF" />
            <circle cx="8.5" cy="-31" r="3" fill="#FDA4AF" />
          </g>
        )}
      </g>
    );
  }

  // 3. 가다 (Rocket Jetpack + Speed Goggles!)
  if (verbKey === '가다') {
    const flamePulse = 1 + Math.sin(walkTime * 36) * 0.25;
    return (
      <g>
        {/* Cool Speed Goggles */}
        <rect x="-13" y="-42" width="11" height="7.5" rx="3" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
        <rect x="2" y="-42" width="11" height="7.5" rx="3" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
        <line x1="-2" y1="-38" x2="2" y2="-38" stroke="#0F172A" strokeWidth="2.2" />
        {/* Twin Rocket Thrusters on Back */}
        <g transform="translate(-16, -6)">
          <rect x="-7" y="-12" width="12" height="24" rx="4" fill="#DC2626" stroke="#0F172A" strokeWidth="2" />
          <polygon
            points={`-5,12 3,12 -1,${24 * flamePulse}`}
            fill="#FACC15"
            stroke="#EA580C"
            strokeWidth="1.5"
          />
        </g>
      </g>
    );
  }

  // 4. 서다 (Crisp Conductor Cap + Standing Whistle Salute)
  if (verbKey === '서다') {
    return (
      <g>
        <path d="M-16 -44 L16 -44 L12 -56 L-12 -56 Z" fill="#059669" stroke="#0F172A" strokeWidth="2" />
        <rect x="-17" y="-45" width="34" height="4" rx="1.5" fill="#1E293B" />
        {/* Crisp "뚝!" Stop Lines near feet */}
        <line x1="-24" y1="44" x2="-34" y2="38" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="24" y1="44" x2="34" y2="38" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    );
  }

  // 5. 아프다 (Icepack Bag on Head + Cheek Band-Aid + Thermometer!)
  if (verbKey === '아프다') {
    return (
      <g>
        {/* Pink Ice-pack Bag resting on top of head */}
        <path d="M-12 -49 Q0 -62 12 -49 Q8 -44 -8 -44 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.2" />
        <circle cx="0" cy="-57" r="3" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
        {/* Cross Band-Aid on cheek */}
        <rect x="4" y="-33" width="9" height="4.5" rx="1.5" transform="rotate(-15, 8, -31)" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
        {/* Red Thermometer sticking from mouth */}
        <g transform="translate(8, -26) rotate(22)">
          <rect x="0" y="-2" width="16" height="4" rx="2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.3" />
          <line x1="2" y1="0" x2="12" y2="0" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>
    );
  }

  // 6. 쓰다 (Round Smart Glasses + Giant Yellow Pencil in hand)
  if (verbKey === '쓰다') {
    const writeShake = step === 4 ? Math.sin(walkTime * 34) * 14 : 0;
    return (
      <g>
        {/* Round Glasses */}
        <circle cx="-5.5" cy="-37" r="5" fill="none" stroke="#0F172A" strokeWidth="2" />
        <circle cx="5.5" cy="-37" r="5" fill="none" stroke="#0F172A" strokeWidth="2" />
        <line x1="-0.5" y1="-37" x2="0.5" y2="-37" stroke="#0F172A" strokeWidth="2" />
        {/* Oversized Yellow Pencil */}
        <g transform={`translate(-22, -22) rotate(${-35 + writeShake})`}>
          <rect x="-3" y="-22" width="6" height="24" fill="#FACC15" stroke="#0F172A" strokeWidth="1.6" />
          <polygon points="-3,-22 3,-22 0,-30" fill="#FDE68A" stroke="#0F172A" strokeWidth="1.4" />
          <rect x="-3" y="2" width="6" height="5" fill="#FB7185" stroke="#0F172A" strokeWidth="1.4" />
        </g>
      </g>
    );
  }

  // 7. 오다 (Cheerful Adventurer Backpack + Waving Heart Glow)
  if (verbKey === '오다') {
    return (
      <g>
        {/* Cute Purple Explorer Cap & Backpack */}
        <rect x="-15" y="-12" width="9" height="19" rx="3.5" fill="#A855F7" stroke="#0F172A" strokeWidth="1.8" />
        <path d="M-15 -43 Q0 -58 15 -43 Z" fill="#9333EA" stroke="#0F172A" strokeWidth="2" />
        <path d="M5 -43 L20 -41" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    );
  }

  // 8. 주다 (Holding Wrapped Pink Ribbon Gift Box!)
  if (verbKey === '주다') {
    const handed = step === 5 || phase === 'aftermath' || phase === 'reveal';
    return (
      <g transform={`translate(${handed ? 34 : 24}, -16)`}>
        <rect x="-11" y="-11" width="22" height="20" rx="3" fill="#EC4899" stroke="#0F172A" strokeWidth="2.2" />
        <line x1="0" y1="-11" x2="0" y2="9" stroke="#FDE047" strokeWidth="4" />
        <line x1="-11" y1="-1" x2="11" y2="-1" stroke="#FDE047" strokeWidth="4" />
        <ellipse cx="-4" cy="-14" rx="5" ry="3" fill="#FDE047" stroke="#0F172A" strokeWidth="1.4" />
        <ellipse cx="4" cy="-14" rx="5" ry="3" fill="#FDE047" stroke="#0F172A" strokeWidth="1.4" />
      </g>
    );
  }

  // 9. 만들다 (Craftsman Goggles + Golden Crown / Hammer!)
  if (verbKey === '만들다') {
    const swing = step === 4 ? Math.sin(walkTime * 28) * 26 : -15;
    const finished = step === 5 || phase === 'aftermath' || phase === 'reveal';
    return (
      <g>
        {/* Safety Goggles on forehead */}
        <rect x="-14" y="-47" width="12" height="7" rx="2.5" fill="#A78BFA" stroke="#0F172A" strokeWidth="1.8" />
        <rect x="2" y="-47" width="12" height="7" rx="2.5" fill="#A78BFA" stroke="#0F172A" strokeWidth="1.8" />
        {!finished ? (
          <g transform={`translate(-22, -23) rotate(${swing})`}>
            <rect x="-2.5" y="-20" width="5" height="22" rx="2" fill="#B45309" stroke="#0F172A" strokeWidth="1.6" />
            <rect x="-10" y="-26" width="20" height="8" rx="2.5" fill="#7C3AED" stroke="#0F172A" strokeWidth="1.8" />
          </g>
        ) : (
          /* Proudly holding up gleaming Golden Crown! */
          <g transform="translate(24, -26)">
            <polygon
              points="-12,6 -14,-8 -5,-1 0,-11 5,-1 14,-8 12,6"
              fill="#FACC15"
              stroke="#B45309"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>
    );
  }

  // 10. 하다 (Superhero Flowing Red Cape + Yellow Lightning Headband!)
  if (verbKey === '하다') {
    const capeWave = Math.sin(walkTime * 18) * 6;
    return (
      <g>
        {/* Flowing Red Hero Cape */}
        <path
          d={`M-4 -14 Q-28 ${-4 + capeWave} -42 22 L-10 24 Z`}
          fill="#EF4444"
          stroke="#991B1B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Golden Hero Headband */}
        <rect x="-15.5" y="-45" width="31" height="5" rx="2" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
      </g>
    );
  }

  return null;
};

/**
 * Rich contextual stage scene illustrations for the 10 Regular verbs.
 */
export const RegularStageIllustrationSvg: React.FC<{
  verbKey: RegularVerbKey;
  phase: VerbSimPhase;
  step: 1 | 2 | 3 | 4 | 5;
  actionT: number;
  walkTime: number;
}> = ({ verbKey, phase, step, actionT, walkTime }) => {
  if (phase === 'walking') return null;

  // 1. 잡다: Flying Baseball arcing cleanly into Jollaman's Catcher Glove!
  if (verbKey === '잡다') {
    const caught = step === 5 || phase === 'aftermath' || phase === 'reveal' || (step === 4 && actionT >= 0.68);
    const flyP = phase === 'action' ? Math.min(1, Math.max(0, (actionT - 0.12) / 0.56)) : 1;
    return (
      <g>
        {!caught ? (
          <g>
            {/* Dashed flight arc */}
            <path d="M105 185 Q165 155 216 286" fill="none" stroke="#FB7185" strokeWidth="2.5" strokeDasharray="6 6" opacity="0.65" />
            <g transform={`translate(${105 + flyP * 111}, ${185 - Math.sin(flyP * Math.PI) * 42 + flyP * 101}) rotate(${flyP * 720})`}>
              <circle cx="0" cy="0" r="11" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
              <path d="M-5 -7 Q0 0 -5 7 M5 -7 Q0 0 5 7" fill="none" stroke="#DC2626" strokeWidth="2" />
            </g>
          </g>
        ) : (
          <g transform="translate(216, 286)">
            <polygon points="-24,-10 -12,-14 -14,-26 -4,-16 6,-26 4,-14 16,-10 6,-4 10,8 0,0 -10,8 -6,-4" fill="#FDE047" stroke="#EA580C" strokeWidth="1.8" opacity="0.88" />
          </g>
        )}
      </g>
    );
  }

  // 2. 먹다: Steaming Giant Ramen Bowl!
  if (verbKey === '먹다') {
    return (
      <g transform="translate(148, 362)">
        <path d="M-30 -24 Q-28 0 0 0 Q28 0 30 -24 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
        <ellipse cx="0" cy="-24" rx="30" ry="7" fill="#FDE047" stroke="#991B1B" strokeWidth="2" />
        {/* Half boiled egg & green garnish */}
        <circle cx="-10" cy="-26" r="5.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.2" />
        <circle cx="-10" cy="-26" r="2.8" fill="#F97316" />
        <circle cx="9" cy="-25" r="3" fill="#22C55E" />
        {/* Rising steam */}
        {[-10, 0, 10].map((sx, i) => (
          <path
            key={i}
            d={`M${sx} -34 Q${sx - 4 + Math.sin(walkTime * 8 + i) * 3} -46 ${sx} -56`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.85"
          />
        ))}
      </g>
    );
  }

  // 3. 가다: Green GO Signpost + Motion Speed Streaks!
  if (verbKey === '가다') {
    const dashOffset = (walkTime * 220) % 70;
    return (
      <g>
        {/* GO! Signpost */}
        <g transform="translate(132, 362)">
          <rect x="-3.5" y="-66" width="7" height="66" fill="#475569" />
          <rect x="-32" y="-88" width="64" height="28" rx="7" fill="#10B981" stroke="#065F46" strokeWidth="2.4" />
          <text x="0" y="-74" textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="900" fill="#FFFFFF">
            GO! →
          </text>
        </g>
        {/* Speed Streaks */}
        <g stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.82">
          <line x1={170 - dashOffset * 0.4} y1="275" x2={205 - dashOffset * 0.4} y2="275" />
          <line x1={160 - dashOffset * 0.5} y1="305" x2={202 - dashOffset * 0.5} y2="305" />
        </g>
      </g>
    );
  }

  // 4. 서다: Bus Stop Signpost!
  if (verbKey === '서다') {
    return (
      <g transform="translate(142, 362)">
        <rect x="-4" y="-78" width="8" height="78" fill="#475569" />
        <circle cx="0" cy="-94" r="21" fill="#FFFFFF" stroke="#059669" strokeWidth="4" />
        <text x="0" y="-94" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="900" fill="#065F46">
          STOP
        </text>
      </g>
    );
  }

  // 5. 아프다: Spinning Dizzy Stars + First-Aid Medical Kit!
  if (verbKey === '아프다') {
    return (
      <g>
        {/* First Aid Kit */}
        <g transform="translate(142, 362)">
          <rect x="-22" y="-26" width="44" height="26" rx="5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.5" />
          <rect x="-8" y="-32" width="16" height="6" rx="2" fill="none" stroke="#DC2626" strokeWidth="2.5" />
          <rect x="-3" y="-20" width="6" height="14" fill="#EF4444" />
          <rect x="-7" y="-16" width="14" height="6" fill="#EF4444" />
        </g>
        {/* Spinning Dizzy Stars around Jollaman */}
        {[0, 1, 2].map((i) => {
          const ang = walkTime * 4 + (i * Math.PI * 2) / 3;
          return (
            <text
              key={i}
              x={240 + Math.cos(ang) * 32}
              y={246 + Math.sin(ang) * 10}
              fontSize="16"
              fontWeight="900"
              fill="#FACC15"
              stroke="#B45309"
              strokeWidth="0.6"
            >
              ★
            </text>
          );
        })}
      </g>
    );
  }

  // 6. 쓰다: Giant Lined Notebook Writing Strokes!
  if (verbKey === '쓰다') {
    const written = step >= 4 || phase === 'aftermath' || phase === 'reveal';
    return (
      <g transform="translate(142, 342) rotate(-6)">
        <rect x="-28" y="-36" width="56" height="64" rx="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.6" />
        <line x1="-18" y1="-20" x2="18" y2="-20" stroke="#BAE6FD" strokeWidth="2" />
        <line x1="-18" y1="-6" x2="18" y2="-6" stroke="#BAE6FD" strokeWidth="2" />
        <line x1="-18" y1="8" x2="18" y2="8" stroke="#BAE6FD" strokeWidth="2" />
        {written && (
          <text x="0" y="-4" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0284C7">
            써요!
          </text>
        )}
      </g>
    );
  }

  // 7. 오다: Cozy Welcome Cottage & Doormat!
  if (verbKey === '오다') {
    return (
      <g transform="translate(294, 362)">
        <rect x="-24" y="-38" width="48" height="38" fill="#FEF3C7" stroke="#9333EA" strokeWidth="2.4" />
        <polygon points="-28,-38 0,-60 28,-38" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="-9" y="-22" width="18" height="22" rx="2" fill="#FDE047" stroke="#78350F" strokeWidth="2" />
        {/* Welcome Mat */}
        <ellipse cx="-26" cy="4" rx="18" ry="5" fill="#C084FC" stroke="#6B21A8" strokeWidth="1.5" />
      </g>
    );
  }

  // 8. 주다: Happy Buddy Friend Receiving Gift + Rising Floating Hearts!
  if (verbKey === '주다') {
    const jump = step === 5 || phase === 'aftermath' || phase === 'reveal' ? Math.abs(Math.sin(walkTime * 10)) * 10 : 0;
    return (
      <g>
        {/* Mini Buddy Friend at x=318 facing LEFT toward Jollaman */}
        <g transform={`translate(318, ${326 - jump}) scale(-0.86, 0.86)`}>
          <line x1="-2" y1="14" x2="-12" y2="46" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="-8" cy="48" rx="8" ry="4.5" fill="#EC4899" stroke="#0F172A" strokeWidth="2" />
          <line x1="2" y1="14" x2="12" y2="46" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="16" cy="48" rx="8" ry="4.5" fill="#EC4899" stroke="#0F172A" strokeWidth="2" />
          <line x1="0" y1="-18" x2="0" y2="15" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
          {/* Outstretched welcoming arms */}
          <line x1="0" y1="-10" x2="22" y2="-14" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="23" cy="-14" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          {/* Head */}
          <circle cx="0" cy="-35" r="15.5" fill="#FDF2F8" stroke="#0F172A" strokeWidth="3.8" />
          <circle cx="-4" cy="-37" r="2.2" fill="#0F172A" />
          <circle cx="6" cy="-37" r="2.2" fill="#0F172A" />
          <path d="M-4 -29 Q1 -24 6 -29" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        {/* Rising Pink Hearts when Gift is Given! */}
        {(step >= 4 || phase === 'aftermath' || phase === 'reveal') &&
          [0, 1, 2].map((h) => {
            const hp = (walkTime * 0.9 + h * 0.33) % 1;
            return (
              <text
                key={h}
                x={278 + (h - 1) * 14}
                y={275 - hp * 48}
                fontSize="18"
                fill="#EC4899"
                opacity={1 - hp * 0.6}
              >
                ♥
              </text>
            );
          })}
      </g>
    );
  }

  // 9. 만들다: Carpenter Workbench + Craft Sparkles!
  if (verbKey === '만들다') {
    return (
      <g transform="translate(142, 362)">
        <rect x="-32" y="-32" width="64" height="9" rx="2.5" fill="#B45309" stroke="#451A03" strokeWidth="2" />
        <rect x="-24" y="-23" width="8" height="23" fill="#78350F" />
        <rect x="16" y="-23" width="8" height="23" fill="#78350F" />
        <rect x="-12" y="-44" width="24" height="12" rx="2" fill="#FDE047" stroke="#B45309" strokeWidth="2" />
      </g>
    );
  }

  // 10. 하다: Golden Power Aura & ✔ DONE! Action Board
  if (verbKey === '하다') {
    const aura = 1 + Math.sin(walkTime * 16) * 0.1;
    return (
      <g>
        <g transform="translate(140, 352)">
          <rect x="-24" y="-44" width="48" height="44" rx="6" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.6" />
          <text x="0" y="-26" textAnchor="middle" fontSize="18" fontWeight="900" fill="#16A34A">
            ✔
          </text>
          <text x="0" y="-8" textAnchor="middle" fontSize="11" fontWeight="900" fill="#EA580C">
            DO IT!
          </text>
        </g>
        {(step >= 4 || phase === 'aftermath' || phase === 'reveal') && (
          <ellipse
            cx="240"
            cy="355"
            rx={34 * aura}
            ry={10 * aura}
            fill="#FACC15"
            opacity="0.45"
          />
        )}
      </g>
    );
  }

  return null;
};

export type VerbTipLang = 'ko' | 'en' | 'vi' | 'bn';

interface LocalizedVerbTip {
  badge: Record<VerbTipLang, string>;
  desc: Record<VerbTipLang, string>;
}

const REGULAR_OVERVIEW_TIP: LocalizedVerbTip = {
  badge: {
    ko: '규칙활용 5종',
    en: '5 Regular Conjugation Rules',
    vi: '5 quy tắc chia động từ có quy tắc',
    bn: 'নিয়মিত ক্রিয়ার ৫টি নিয়ম',
  },
  desc: {
    ko: '[ㅏ/ㅗ → 아요], [그 외 → 어요], [동모음/ㅡ 탈락], [모음축약], [하다 → 해요]',
    en: '[ㅏ/ㅗ → 아요], [Other vowels → 어요], [Same/ㅡ drop], [Vowel merge], [하다 → 해요]',
    vi: '[ㅏ/ㅗ → 아요], [Nguyên âm khác → 어요], [Lược nguyên âm/ㅡ], [Gộp âm], [하다 → 해요]',
    bn: '[ㅏ/ㅗ → 아요], [অন্যান্য স্বর → 어요], [সমস্বর/ㅡ লোপ], [স্বরসন্ধি], [하다 → 해요]',
  },
};

const REGULAR_VERB_TIPS: Record<RegularVerbKey, LocalizedVerbTip> = {
  잡다: {
    badge: {
      ko: '모음조화 (ㅏ/ㅗ)',
      en: 'Vowel Harmony (ㅏ)',
      vi: 'Hòa âm nguyên âm (ㅏ)',
      bn: 'স্বরসঙ্গতি (ㅏ)',
    },
    desc: {
      ko: "어간 모음이 'ㅏ'이므로 밝은 어미 '-아요'가 붙어 '잡아요'가 됩니다.",
      en: "Since the stem has vowel 'ㅏ', it takes bright ending '-아요' to form '잡아요'.",
      vi: "Gốc từ có nguyên âm 'ㅏ' nên ghép với đuôi '-아요' thành '잡아요'.",
      bn: "ধাতুতে 'ㅏ' স্বর থাকায় '-아요' যুক্ত হয়ে '잡아요' গঠিত হয়।",
    },
  },
  먹다: {
    badge: {
      ko: '모음조화 (그 외)',
      en: 'Vowel Harmony (ㅓ)',
      vi: 'Hòa âm nguyên âm (ㅓ)',
      bn: 'স্বরসঙ্গতি (ㅓ)',
    },
    desc: {
      ko: "어간 모음이 'ㅓ'이므로 어미 '-어요'가 붙어 '먹어요'가 됩니다.",
      en: "Since the stem vowel is 'ㅓ' (not ㅏ/ㅗ), it takes '-어요' to form '먹어요'.",
      vi: "Gốc từ có nguyên âm 'ㅓ' (khác ㅏ/ㅗ) nên ghép với '-어요' thành '먹어요'.",
      bn: "ধাতুতে 'ㅓ' স্বর থাকায় '-어요' যুক্ত হয়ে '먹어요' গঠিত হয়।",
    },
  },
  가다: {
    badge: {
      ko: '동모음 탈락',
      en: 'Same-Vowel Drop',
      vi: 'Lược nguyên âm trùng',
      bn: 'সমস্বর লোপ',
    },
    desc: {
      ko: "'가'와 '아'의 같은 모음 'ㅏ'가 겹쳐 하나가 줄어든 '가요'가 됩니다.",
      en: "Identical 'ㅏ' vowels in '가' and '아' merge into one, becoming '가요'.",
      vi: "Hai nguyên âm giống nhau 'ㅏ' ở '가' và '아' gộp làm một thành '가요'.",
      bn: "'가' ও '아'-এর একই 'ㅏ' স্বর মিলে গিয়ে সংক্ষেপে '가요' হয়।",
    },
  },
  서다: {
    badge: {
      ko: '동모음 탈락',
      en: 'Same-Vowel Drop',
      vi: 'Lược nguyên âm trùng',
      bn: 'সমস্বর লোপ',
    },
    desc: {
      ko: "'서'와 '어'의 같은 모음 'ㅓ'가 겹쳐 하나가 줄어든 '서요'가 됩니다.",
      en: "Identical 'ㅓ' vowels in '서' and '어' merge into one, becoming '서요'.",
      vi: "Hai nguyên âm giống nhau 'ㅓ' ở '서' và '어' gộp làm một thành '서요'.",
      bn: "'서' ও '어'-এর একই 'ㅓ' স্বর মিলে গিয়ে সংক্ষেপে '서요' হয়।",
    },
  },
  아프다: {
    badge: {
      ko: 'ㅡ탈락 + ㅏ',
      en: 'ㅡ-Drop + ㅏ',
      vi: "Lược 'ㅡ' + ㅏ",
      bn: 'ㅡ লোপ + ㅏ',
    },
    desc: {
      ko: "'프'의 'ㅡ'가 탈락하고 앞 음절 '아'에 맞춰 '아파요'가 됩니다.",
      en: "'ㅡ' in '프' drops and matches the preceding vowel '아' to become '아파요'.",
      vi: "'ㅡ' trong '프' bị lược bỏ và theo âm trước '아' để thành '아파요'.",
      bn: "'프'-এর 'ㅡ' লোপ পায় এবং আগের '아' স্বর অনুযায়ী '아파요' হয়।",
    },
  },
  쓰다: {
    badge: {
      ko: 'ㅡ탈락 + ㅓ',
      en: 'ㅡ-Drop + ㅓ',
      vi: "Lược 'ㅡ' + ㅓ",
      bn: 'ㅡ লোপ + ㅓ',
    },
    desc: {
      ko: "'쓰'의 'ㅡ'가 탈락하고 기본 어미 '-어요'와 결합해 '써요'가 됩니다.",
      en: "'ㅡ' in '쓰' drops and merges cleanly with '-어요' to form '써요'.",
      vi: "'ㅡ' trong '쓰' bị lược bỏ rồi ghép với '-어요' tạo thành '써요'.",
      bn: "'쓰'-এর 'ㅡ' লোপ পেয়ে '-어요'-এর সাথে মিশে '써요' গঠিত হয়।",
    },
  },
  오다: {
    badge: {
      ko: '모음축약 (ㅗ+ㅏ)',
      en: 'Vowel Merge (ㅗ+ㅏ)',
      vi: 'Gộp âm (ㅗ+ㅏ)',
      bn: 'স্বরসন্ধি (ㅗ+ㅏ)',
    },
    desc: {
      ko: "어간 '오'와 어미 '아'가 하나로 합쳐져 '와요'로 축약됩니다.",
      en: "Stem '오' and ending '아' smoothly contract together into '와요'.",
      vi: "Gốc '오' và đuôi '아' rút gọn lại với nhau thành '와요'.",
      bn: "'오' এবং '아' একসাথে সংকুচিত হয়ে '와요' গঠিত হয়।",
    },
  },
  주다: {
    badge: {
      ko: '모음축약 (ㅜ+ㅓ)',
      en: 'Vowel Merge (ㅜ+ㅓ)',
      vi: 'Gộp âm (ㅜ+ㅓ)',
      bn: 'স্বরসন্ধি (ㅜ+ㅓ)',
    },
    desc: {
      ko: "어간 '주'와 어미 '어'가 하나로 합쳐져 '줘요'로 축약됩니다.",
      en: "Stem '주' and ending '어' smoothly contract together into '줘요'.",
      vi: "Gốc '주' và đuôi '어' rút gọn lại với nhau thành '줘요'.",
      bn: "'주' এবং '어' একসাথে সংকুচিত হয়ে '줘요' গঠিত হয়।",
    },
  },
  만들다: {
    badge: {
      ko: 'ㄹ탈락',
      en: 'ㄹ-Drop Rule',
      vi: "Quy tắc lược 'ㄹ'",
      bn: 'ㄹ লোপের নিয়ম',
    },
    desc: {
      ko: "'-세요'처럼 [ㄴ, ㅂ, ㅅ]으로 시작하는 어미 앞에서 받침 'ㄹ'이 탈락합니다.",
      en: "Final 'ㄹ' drops right before endings starting with [ㄴ, ㅂ, ㅅ] such as '-세요'.",
      vi: "Phụ âm cuối 'ㄹ' bị lược bỏ trước đuôi bắt đầu bằng [ㄴ, ㅂ, ㅅ] như '-세요'.",
      bn: "'-세요'-এর মতো [ㄴ, ㅂ, ㅅ] দিয়ে শুরু হওয়া প্রত্যয়ের আগে শেষের 'ㄹ' লোপ পায়।",
    },
  },
  하다: {
    badge: {
      ko: '여(하다) 활용',
      en: '하다 → 해요 Rule',
      vi: 'Biến đổi 하다 → 해요',
      bn: '하다 → 해요 নিয়ম',
    },
    desc: {
      ko: "'하 + 어요'는 규칙적으로 '하여요 → 해요'로 변신합니다.",
      en: "'하 + 어요' always transforms via '하여요' into '해요'.",
      vi: "'하 + 어요' luôn biến đổi qua dạng '하여요' thành '해요'.",
      bn: "'하 + 어요' সবসময় '하여요' হয়ে সংক্ষেপে '해요' রূপে বদলে যায়।",
    },
  },
};

const IRREGULAR_OVERVIEW_TIP: LocalizedVerbTip = {
  badge: {
    ko: '불규칙 7종',
    en: '7 Irregular Verb Patterns',
    vi: '7 dạng động từ bất quy tắc',
    bn: 'অনিয়মিত ক্রিয়ার ৭টি নিয়ম',
  },
  desc: {
    ko: '[ㅂ → 우], [ㄷ → ㄹ], [ㅅ 탈락], [르 → ㄹ라/러], [ㅎ 탈락], [러 첨가], [ㅜ 탈락]',
    en: '[ㅂ → 우], [ㄷ → ㄹ], [ㅅ drop], [르 → ㄹ라/러], [ㅎ drop], [러 add], [ㅜ drop]',
    vi: '[ㅂ → 우], [ㄷ → ㄹ], [Bỏ ㅅ], [르 → ㄹ라/러], [Bỏ ㅎ], [Thêm 러], [Bỏ ㅜ]',
    bn: '[ㅂ → 우], [ㄷ → ㄹ], [ㅅ লোপ], [르 → ㄹ라/러], [ㅎ লোপ], [러 যোগ], [ㅜ লোপ]',
  },
};

const IRREGULAR_VERB_TIPS: Record<IrregularKey, LocalizedVerbTip> = {
  춥다: {
    badge: {
      ko: 'ㅂ불규칙',
      en: 'ㅂ-Irregular',
      vi: 'Bất quy tắc ㅂ',
      bn: 'ㅂ-অনিয়মিত',
    },
    desc: {
      ko: "받침 'ㅂ'이 모음 '우'로 바뀌어 '추 + 우 + 어요 → 추워요'가 됩니다.",
      en: "Final 'ㅂ' turns into '우', combining with '어요' to form '추워요'.",
      vi: "Phụ âm cuối 'ㅂ' đổi thành '우', ghép với '어요' thành '추워요'.",
      bn: "শেষের 'ㅂ' বদলে '우' হয় এবং '어요'-এর সাথে যুক্ত হয়ে '추워요' গঠিত হয়।",
    },
  },
  듣다: {
    badge: {
      ko: 'ㄷ불규칙',
      en: 'ㄷ-Irregular',
      vi: 'Bất quy tắc ㄷ',
      bn: 'ㄷ-অনিয়মিত',
    },
    desc: {
      ko: "받침 'ㄷ'이 모음 앞에서 'ㄹ'로 바뀌어 '들어요'가 됩니다.",
      en: "Final 'ㄷ' changes to 'ㄹ' before a vowel, becoming '들어요'.",
      vi: "Phụ âm cuối 'ㄷ' đổi thành 'ㄹ' trước nguyên âm, tạo thành '들어요'.",
      bn: "স্বরবর্ণের আগে শেষের 'ㄷ' বদলে 'ㄹ' হয়ে '들어요' গঠিত হয়।",
    },
  },
  짓다: {
    badge: {
      ko: 'ㅅ불규칙',
      en: 'ㅅ-Irregular',
      vi: 'Bất quy tắc ㅅ',
      bn: 'ㅅ-অনিয়মিত',
    },
    desc: {
      ko: "받침 'ㅅ'이 모음 앞에서 탈락해 '지 + 어요 → 지어요'로 이어집니다.",
      en: "Final 'ㅅ' drops before a vowel, leaving '지 + 어요 → 지어요'.",
      vi: "Phụ âm cuối 'ㅅ' bị lược bỏ trước nguyên âm, còn lại '지어요'.",
      bn: "স্বরবর্ণের আগে শেষের 'ㅅ' লোপ পেয়ে '지 + 어요 → 지어요' হয়।",
    },
  },
  부르다: {
    badge: {
      ko: '르불규칙',
      en: '르-Irregular',
      vi: 'Bất quy tắc 르',
      bn: '르-অনিয়মিত',
    },
    desc: {
      ko: "'르'의 'ㅡ'가 탈락하고 앞 받침 'ㄹ'이 하나 더 생겨 '불러요'가 됩니다.",
      en: "'ㅡ' in '르' drops and an extra 'ㄹ' is added to the stem, forming '불러요'.",
      vi: "'ㅡ' trong '르' bị lược bỏ và thêm một 'ㄹ', tạo thành '불러요'.",
      bn: "'르'-এর 'ㅡ' লোপ পায় এবং একটি অতিরিক্ত 'ㄹ' যুক্ত হয়ে '불러요' হয়।",
    },
  },
  파랗다: {
    badge: {
      ko: 'ㅎ불규칙',
      en: 'ㅎ-Irregular',
      vi: 'Bất quy tắc ㅎ',
      bn: 'ㅎ-অনিয়মিত',
    },
    desc: {
      ko: "받침 'ㅎ'이 탈락하고 '라 + 아'가 합쳐져 '파래요'로 변합니다.",
      en: "Final 'ㅎ' drops and '라 + 아' merge together into '파래요'.",
      vi: "Phụ âm cuối 'ㅎ' bị lược bỏ, '라 + 아' gộp lại thành '파래요'.",
      bn: "শেষের 'ㅎ' লোপ পায় এবং '라 + 아' মিলে '파래요' তৈরি হয়।",
    },
  },
  푸르다: {
    badge: {
      ko: '러불규칙',
      en: '러-Irregular',
      vi: 'Bất quy tắc 러',
      bn: '러-অনিয়মিত',
    },
    desc: {
      ko: "어간 '푸르' 뒤에 '어' 대신 '러'가 붙어 '푸르러'가 됩니다.",
      en: "Instead of '어', '러' attaches right after stem '푸르', forming '푸르러'.",
      vi: "Thay vì '어', âm '러' gắn ngay sau gốc '푸르' tạo thành '푸르러'.",
      bn: "'푸르' ধাতুর পরে '어'-এর বদলে '러' যুক্ত হয়ে '푸르러' হয়।",
    },
  },
  푸다: {
    badge: {
      ko: '우불규칙',
      en: 'ㅜ-Irregular',
      vi: 'Bất quy tắc ㅜ',
      bn: 'ㅜ-অনিয়মিত',
    },
    desc: {
      ko: "모음 'ㅜ'가 탈락하고 어미 '어'와 합쳐져 '퍼'가 됩니다.",
      en: "Stem vowel 'ㅜ' drops and merges with '어' to become '퍼'.",
      vi: "Nguyên âm 'ㅜ' bị lược bỏ rồi kết hợp với '어' thành '퍼'.",
      bn: "ধাতুর স্বর 'ㅜ' লোপ পেয়ে '어'-এর সাথে মিশে '퍼' হয়।",
    },
  },
};

export const VerbGrammarTipText: React.FC<{
  mode: 'regular' | 'irregular';
  lang: VerbTipLang;
  isWalking: boolean;
  verbKey: string;
  completedWord: string;
}> = ({ mode, lang, isWalking, verbKey, completedWord }) => {
  const safeLang: VerbTipLang = lang === 'en' || lang === 'vi' || lang === 'bn' ? lang : 'ko';
  const entry =
    isWalking
      ? mode === 'regular'
        ? REGULAR_OVERVIEW_TIP
        : IRREGULAR_OVERVIEW_TIP
      : mode === 'regular'
      ? REGULAR_VERB_TIPS[verbKey as RegularVerbKey] ?? REGULAR_OVERVIEW_TIP
      : IRREGULAR_VERB_TIPS[verbKey as IrregularKey] ?? IRREGULAR_OVERVIEW_TIP;

  const accentColorClass = mode === 'regular' ? 'text-emerald-700' : 'text-indigo-700';

  return (
    <UnifiedStageTipBox
      badge={entry.badge[safeLang]}
      target={!isWalking ? `${verbKey} → ${completedWord}` : undefined}
      desc={entry.desc[safeLang]}
      accentColorClass={accentColorClass}
    />
  );
};
