import React from 'react';

// ============================================================================
// SUPERMAN HERO CASCADE (표현 2: 빨간 망토 매고 하늘로 날아가며 주르륵~)
// ============================================================================

export const JollamanSupermanTakeoffSvg: React.FC<{
  walkTime: number;
  progress: number;
  baseForm: string;
  accentColor: string;
}> = ({ walkTime, progress, baseForm, accentColor }) => {
  const p = Math.max(0, Math.min(1, progress));
  const flutter = Math.sin(walkTime * 28) * 6;
  // 0..0.14: wearing glasses; 0.14..0.44: yank & toss glasses away; 0.40..1.0: both hands on hips hero pose!
  const tossT = p <= 0.14 ? 0 : Math.min(1, (p - 0.14) / 0.32);
  const heroLockT = p < 0.38 ? 0 : Math.min(1, (p - 0.38) / 0.22);
  const chestPuff = Math.sin(heroLockT * Math.PI * 0.5) * 3;
  const crouchDip = p > 0.86 ? Math.sin(((p - 0.86) / 0.14) * Math.PI) * 7 : 0;

  return (
    <g transform={`translate(0, ${crouchDip})`}>
      <ellipse cx="0" cy={50 - crouchDip} rx="23" ry="5.5" fill="#1E293B" opacity="0.25" />

      {/* Heroic golden burst rays once hands lock onto waist! */}
      {heroLockT > 0.2 && (
        <g stroke="#FACC15" strokeWidth="3.2" strokeLinecap="round" opacity={heroLockT * 0.85}>
          <line x1="-42" y1="-44" x2="-58" y2="-58" />
          <line x1="42" y1="-44" x2="58" y2="-58" />
          <line x1="-46" y1="-6" x2="-66" y2="-10" />
          <line x1="46" y1="-6" x2="66" y2="-10" />
          <line x1="0" y1="-60" x2="0" y2="-78" />
        </g>
      )}

      {/* Fluttering Red Superman Cape behind back */}
      <path
        d={`M-6 -14 Q${24 + flutter * 0.5} -2 ${38 + flutter} ${28 + flutter * 0.4} L${12 + flutter * 0.4} 33 Q4 12 -2 -10 Z`}
        fill="#EF4444"
        stroke="#0F172A"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d={`M-2 -12 Q20 2 ${28 + flutter * 0.7} 26`}
        fill="none"
        stroke="#FCA5A5"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Hero stance legs with bright red Superman boots */}
      <line x1="-6" y1="14" x2="-12" y2="46" stroke="#0F172A" strokeWidth="5.4" strokeLinecap="round" />
      <rect x="-19" y="34" width="14" height="14" rx="4" fill="#DC2626" stroke="#0F172A" strokeWidth="2.2" />
      <ellipse cx="-12" cy="48" rx="9" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <line x1="6" y1="14" x2="12" y2="46" stroke="#0F172A" strokeWidth="5.4" strokeLinecap="round" />
      <rect x="5" y="34" width="14" height="14" rx="4" fill="#DC2626" stroke="#0F172A" strokeWidth="2.2" />
      <ellipse cx="12" cy="48" rx="9" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      {/* Torso + Blue suit chest + Yellow/Red J-Hero Diamond Shield */}
      <g transform={`translate(0, ${-chestPuff * 0.5})`}>
        <line x1="0" y1="-18" x2="0" y2="15" stroke="#1D4ED8" strokeWidth="13.5" strokeLinecap="round" />
        <line x1="0" y1="-18" x2="0" y2="15" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" opacity="0.25" />
        <rect x="-7.5" y="9" width="15" height="5" rx="2" fill="#FACC15" stroke="#0F172A" strokeWidth="1.6" />
        <polygon
          points="0,-13 9,-5 0,4 -9,-5"
          fill="#FACC15"
          stroke="#0F172A"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text x="0" y="-1" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">
          J
        </text>

        {/* Left arm: rests on hip hero pose */}
        <path d="M-7 -10 L-22 1 L-8 11" fill="none" stroke="#0F172A" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-8" cy="11" r="4.3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

        {/* Right arm: first reaches up to pull off glasses -> snaps cleanly onto right hip ("양손으로 허리를 잡으며 히어로포즈") */}
        {tossT < 0.85 ? (
          <>
            <path
              d={`M7 -10 L${20 - tossT * 4} ${-22 - tossT * 10} L${13 + tossT * 8} ${-36 - tossT * 12}`}
              fill="none"
              stroke="#0F172A"
              strokeWidth="4.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx={13 + tossT * 8} cy={-36 - tossT * 12} r="4.3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          </>
        ) : (
          <>
            <path d="M7 -10 L22 1 L8 11" fill="none" stroke="#0F172A" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="8" cy="11" r="4.3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          </>
        )}

        {/* Head with Superman spit-curl & proud grin */}
        <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        <path
          d="M-3 -51 Q4 -57 9 -49 Q3 -45 0 -41 Q-4 -38 -1 -35"
          fill="none"
          stroke="#0F172A"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="-6" cy="-36" r="2.2" fill="#0F172A" />
        <circle cx="5" cy="-36" r="2.2" fill="#0F172A" />
        <path d="M-6 -28 Q0 -21 7 -28" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />

        {/* Clark Kent glasses: worn briefly, then flung spinning off upward-right! */}
        {tossT < 0.98 && (
          <g
            transform={`translate(${tossT * 74}, ${-tossT * 58 + tossT * tossT * 18}) rotate(${tossT * 420}) scale(${1 - tossT * 0.25})`}
            opacity={tossT < 0.72 ? 1 : Math.max(0, 1 - (tossT - 0.72) / 0.26)}
          >
            <rect x="-11.5" y="-41.5" width="9.5" height="7.5" rx="2" fill="#E0F2FE" fillOpacity="0.45" stroke="#0F172A" strokeWidth="2.3" />
            <rect x="1.5" y="-41.5" width="9.5" height="7.5" rx="2" fill="#E0F2FE" fillOpacity="0.45" stroke="#0F172A" strokeWidth="2.3" />
            <line x1="-2" y1="-38.5" x2="1.5" y2="-38.5" stroke="#0F172A" strokeWidth="2.2" />
          </g>
        )}
        {tossT > 0.15 && tossT < 0.75 && (
          <path
            d="M16 -40 Q42 -66 72 -74"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2.4"
            strokeDasharray="5 4"
            strokeLinecap="round"
          />
        )}
      </g>

      {/* Bilingual comic shout callout */}
      <g transform={`translate(0, ${-72 - heroLockT * 4})`}>
        <rect x="-58" y="-14" width="116" height="25" rx="12.5" fill="#FEF08A" stroke={accentColor} strokeWidth="2.5" />
        <text x="0" y="3" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#B91C1C">
          {tossT < 0.45 ? `🕶️ 변신! ${baseForm}!` : `🦸 슈퍼 ${baseForm}!`}
        </text>
      </g>
    </g>
  );
};

export const JollamanSupermanFlightSvg: React.FC<{
  walkTime: number;
  accentColor?: string;
  showHitSpark?: boolean;
}> = ({ walkTime, accentColor = '#EF4444', showHitSpark = false }) => {
  const flutter = Math.sin(walkTime * 38) * 7;

  return (
    <g>
      {/* Supersonic shock cone + white/gold speed streaks behind */}
      <g stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.88">
        <line x1="28" y1="-26" x2="88" y2="-26" />
        <line x1="36" y1="-8" x2="102" y2="-8" />
        <line x1="30" y1="10" x2="84" y2="10" />
      </g>
      <path
        d="M-46 -22 Q-66 0 -46 22"
        fill="none"
        stroke="#FEF08A"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.75"
      />

      {/* Horizontal flying Superman pose facing LEFT toward the speech bubbles! */}
      <g transform="rotate(-18)">
        {/* Billowing dramatic red cape trailing right */}
        <path
          d={`M-4 -8 Q26 ${-18 + flutter * 0.5} 62 ${-14 + flutter} Q48 ${2 + flutter * 0.4} 58 ${14 - flutter} Q24 ${10 - flutter * 0.4} 0 4 Z`}
          fill="#EF4444"
          stroke="#0F172A"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d={`M4 -4 Q32 ${-6 + flutter * 0.4} 52 ${-2 + flutter * 0.6}`}
          fill="none"
          stroke="#FCA5A5"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Trailing straight hero legs & red boots */}
        <line x1="16" y1="2" x2="48" y2="8" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
        <ellipse cx="51" cy="9" rx="9" ry="4.5" transform="rotate(10, 51, 9)" fill="#DC2626" stroke="#0F172A" strokeWidth="2.2" />
        <line x1="14" y1="7" x2="44" y2="17" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="47" cy="18" rx="8.5" ry="4.2" transform="rotate(14, 47, 18)" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

        {/* Horizontal blue suit torso + gold belt + chest shield */}
        <line x1="-14" y1="-2" x2="18" y2="5" stroke="#1D4ED8" strokeWidth="13" strokeLinecap="round" />
        <polygon points="-2,-7 6,-2 -2,5 -9,-1" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
        <rect x="8" y="-3" width="5" height="12" rx="2" transform="rotate(12, 10, 3)" fill="#FACC15" stroke="#0F172A" strokeWidth="1.4" />

        {/* Trailing left arm tucked */}
        <path d="M-4 3 L12 16 L24 14" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="25" cy="14" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

        {/* Forward stretched right fist punching straight LEFT! */}
        <line x1="-10" y1="-5" x2="-48" y2="-12" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
        <circle cx="-51" cy="-13" r="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />

        {/* Forward-looking hero head + spit curl */}
        <g transform="translate(-22, -16) rotate(18)">
          <circle cx="0" cy="0" r="15.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
          <path d="M-2 -15 Q4 -21 8 -14 Q3 -11 0 -8" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
          {/* Determined smiling eyes */}
          <path d="M-10 -3 L-4 -1 M1 -1 L7 -3" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="-6" cy="1" r="2.2" fill="#0F172A" />
          <circle cx="3" cy="1" r="2.2" fill="#0F172A" />
          <path d="M-7 6 Q-2 11 4 6" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>

      {/* Sonic punch spark right at the leading fist */}
      {showHitSpark && (
        <g transform="translate(-54, -4)">
          <polygon
            points="0,-16 4,-5 16,-7 7,2 13,13 2,7 -6,15 -5,4 -16,-1 -5,-5"
            fill="#FEF08A"
            stroke={accentColor}
            strokeWidth="2.4"
          />
        </g>
      )}
    </g>
  );
};

export const SonicBoomPopSvg: React.FC<{
  progress: number;
  scale?: number;
  showTag?: boolean;
}> = ({ progress, scale = 1, showTag = false }) => {
  const p = Math.max(0, Math.min(1, progress));
  const ease = 1 - Math.pow(1 - p, 2);
  const fade = p < 0.7 ? 1 : Math.max(0, 1 - (p - 0.7) / 0.3);

  return (
    <g transform={`scale(${scale})`} opacity={fade} className="pointer-events-none">
      <circle cx="0" cy="0" r={10 + ease * 36} fill="none" stroke="#38BDF8" strokeWidth="4" />
      <circle cx="0" cy="0" r={6 + ease * 24} fill="none" stroke="#FEF08A" strokeWidth="3" />
      <polygon
        points="0,-24 5,-7 22,-11 9,2 19,17 2,9 -10,21 -8,4 -23,-3 -6,-8"
        fill="#FEF08A"
        stroke="#EF4444"
        strokeWidth="2.2"
      />
      {showTag && p < 0.75 && (
        <g transform={`translate(22, ${-40 - ease * 14})`} opacity={1 - p / 0.75}>
          <rect x="-28" y="-12" width="56" height="22" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="0" y="3.5" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1D4ED8">
            슈웅! 쾅!
          </text>
        </g>
      )}
    </g>
  );
};

export const JollamanSupermanCrashBowSvg: React.FC<{
  elapsed: number;
  accentColor: string;
}> = ({ elapsed, accentColor }) => {
  // Crash impact on landing, then cheeky sheepish Superman peek + cape flourish
  const wobble = elapsed < 0.32 ? Math.sin(elapsed * 45) * 6 : 0;
  const dustOut = Math.min(1, elapsed / 0.45);
  const popUp = elapsed < 0.25 ? 0 : Math.min(1, (elapsed - 0.25) / 0.28);

  return (
    <g transform={`translate(${wobble}, 0)`}>
      {/* Comic ground crater & dust clouds */}
      <ellipse cx="0" cy="49" rx="34" ry="8" fill="#475569" opacity="0.35" />
      <path
        d="M-36 48 L-24 44 L-12 50 L0 45 L14 51 L26 44 L36 48"
        fill="none"
        stroke="#0F172A"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {elapsed < 0.65 && (
        <g opacity={1 - elapsed / 0.65}>
          <circle cx={-26 - dustOut * 18} cy={40 - dustOut * 10} r="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <circle cx={26 + dustOut * 18} cy={40 - dustOut * 10} r="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
        </g>
      )}

      {/* Funny Superman stuck-in-crater pose -> pops head up winking! */}
      <g transform={`translate(0, ${(1 - popUp) * 14})`}>
        {/* Cape spread behind */}
        <path
          d="M-10 -6 Q-34 10 -30 34 Q-10 38 14 34 Q28 14 8 -6 Z"
          fill="#EF4444"
          stroke="#0F172A"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Legs braced */}
        <line x1="-8" y1="18" x2="-12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
        <line x1="8" y1="18" x2="12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
        <ellipse cx="-12" cy="48" rx="9" ry="4.2" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
        <ellipse cx="12" cy="48" rx="9" ry="4.2" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

        {/* Torso + J shield */}
        <line x1="0" y1="-12" x2="0" y2="18" stroke="#1D4ED8" strokeWidth="12" strokeLinecap="round" />
        <polygon points="0,-9 8,-2 0,6 -8,-2" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />

        {/* Left hand rubbing back of head sheepishly, right hand doing peace sign */}
        <path d="M-5 -6 L-18 -18 L-10 -32" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-10" cy="-32" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <path d="M5 -6 L22 -14 L26 -28" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="26" cy="-28" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <line x1="25" y1="-32" x2="23" y2="-39" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="28" y1="-32" x2="31" y2="-39" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />

        {/* Grinning head + dizzy mini star */}
        <circle cx="0" cy="-29" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        <path d="M-3 -45 Q4 -51 8 -43 Q3 -40 0 -37" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
        {/* Playful wink & big grin */}
        <path d="M-9 -30 Q-5 -34 -2 -30" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="5" cy="-30" r="2.2" fill="#0F172A" />
        <path d="M-6 -22 Q0 -16 7 -22 Z" fill="#EF4444" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
      </g>

      <g transform="translate(0, -68)">
        <rect x="-58" y="-14" width="116" height="25" rx="12.5" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
        <text x="0" y="3" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#B91C1C">
          🦸 착지 완료! 쾅!
        </text>
      </g>
    </g>
  );
};

// ============================================================================
// SPIDER-MAN HERO CASCADE (표현 3: 거미줄 쏘며 내려오며 쉭! 찰싹!)
// ============================================================================

export const JollamanSpiderShootUpSvg: React.FC<{
  walkTime: number;
  progress: number;
  baseForm: string;
  accentColor: string;
  webTargetDx?: number;
  webTargetDy?: number;
}> = ({ progress, baseForm, accentColor, webTargetDx = -24, webTargetDy = -420 }) => {
  const p = Math.max(0, Math.min(1, progress));
  // Sequential multi-directional web barrage:
  // 1) left & right (0.04..0.34), 2) diagonals (0.20..0.52), 3) straight up (0.38..0.68), 4) forward at camera screen (0.56..1.0)
  const sideP = p < 0.04 ? 0 : Math.min(1, (p - 0.04) / 0.24);
  const diagP = p < 0.20 ? 0 : Math.min(1, (p - 0.20) / 0.24);
  const upP = p < 0.38 ? 0 : Math.min(1, (p - 0.38) / 0.26);
  const frontP = p < 0.56 ? 0 : Math.min(1, (p - 0.56) / 0.28);

  const crouchY = 8 - upP * 6;
  const upEndX = 10 + upP * (webTargetDx - 10);
  const upEndY = -22 + upP * (webTargetDy + 22);

  return (
    <g transform={`translate(0, ${crouchY})`}>
      <ellipse cx="0" cy={50 - crouchY} rx="22" ry="5.5" fill="#1E293B" opacity="0.24" />

      {/* 1. Side webs shooting LEFT & RIGHT */}
      {sideP > 0.02 && (
        <g stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round">
          <line x1="-22" y1="-8" x2={-22 - sideP * 115} y2="-16" stroke="#0F172A" strokeWidth="5.4" opacity="0.2" />
          <line x1="-22" y1="-8" x2={-22 - sideP * 115} y2="-16" />
          <line x1="22" y1="-8" x2={22 + sideP * 120} y2="-18" stroke="#0F172A" strokeWidth="5.4" opacity="0.2" />
          <line x1="22" y1="-8" x2={22 + sideP * 120} y2="-18" />
        </g>
      )}

      {/* 2. Diagonal webs shooting UP-LEFT & UP-RIGHT */}
      {diagP > 0.02 && (
        <g stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round">
          <line x1="-18" y1="-16" x2={-18 - diagP * 105} y2={-16 - diagP * 120} stroke="#0F172A" strokeWidth="5.4" opacity="0.2" />
          <line x1="-18" y1="-16" x2={-18 - diagP * 105} y2={-16 - diagP * 120} />
          <line x1="18" y1="-16" x2={18 + diagP * 105} y2={-16 - diagP * 120} stroke="#0F172A" strokeWidth="5.4" opacity="0.2" />
          <line x1="18" y1="-16" x2={18 + diagP * 105} y2={-16 - diagP * 120} />
        </g>
      )}

      {/* 3. Straight-UP web strand anchoring onto Seoul skyscraper rooftop */}
      {upP > 0.02 && (
        <g>
          <line x1="10" y1="-22" x2={upEndX} y2={upEndY} stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" opacity="0.22" />
          <line x1="10" y1="-22" x2={upEndX} y2={upEndY} stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          {upP > 0.85 && (
            <g transform={`translate(${upEndX}, ${upEndY})`}>
              <circle cx="0" cy="0" r="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
              <line x1="-8" y1="-4" x2="8" y2="4" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="-6" y1="6" x2="6" y2="-6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {/* Agile spider crouch legs */}
      <path d="M-4 10 L-22 22 L-16 44" fill="none" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="-14" cy="46" rx="8.5" ry="4.2" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <path d="M6 10 L22 24 L14 44" fill="none" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="14" cy="46" rx="8.5" ry="4.2" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      {/* Red & blue spider torso */}
      <line x1="0" y1="-16" x2="0" y2="12" stroke="#DC2626" strokeWidth="11" strokeLinecap="round" />
      <circle cx="0" cy="-4" r="3.5" fill="#0F172A" />

      {/* Dynamic dual wrist-shooting arms */}
      <path
        d={frontP > 0.05 ? 'M-5 -10 L-12 -14 L-6 -12' : 'M-5 -10 L-20 -6 L-24 -10'}
        fill="none"
        stroke="#0F172A"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={frontP > 0.05 ? -6 : -24} cy={frontP > 0.05 ? -12 : -10} r="4.2" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />

      <path
        d={frontP > 0.05 ? 'M5 -10 L14 -14 L8 -12' : 'M5 -10 L20 -16 L24 -18'}
        fill="none"
        stroke="#0F172A"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={frontP > 0.05 ? 8 : 24} cy={frontP > 0.05 ? -12 : -18} r="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />

      {/* 4. Web strand shooting FORWARD straight toward viewer camera! */}
      {frontP > 0.02 && (
        <g>
          <polygon
            points={`8,-12 ${8 + frontP * 165},${-12 - frontP * 118} ${8 + frontP * 195},${-12 - frontP * 92}`}
            fill="#FFFFFF"
            fillOpacity="0.88"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          <circle cx="8" cy="-12" r="5" fill="#FEF08A" opacity={1 - frontP * 0.5} />
        </g>
      )}

      {/* Spider-Man red head with expressive white comic mask lenses! */}
      <circle cx="0" cy="-32" r="16" fill="#EF4444" stroke="#0F172A" strokeWidth="4" />
      <line x1="0" y1="-48" x2="0" y2="-16" stroke="#7F1D1D" strokeWidth="1.2" opacity="0.45" />
      <line x1="-15" y1="-32" x2="15" y2="-32" stroke="#7F1D1D" strokeWidth="1.2" opacity="0.45" />
      <path d="M-11 -36 L-3 -32 L-7 -26 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M11 -36 L3 -32 L7 -26 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />

      <g transform="translate(0, -64)">
        <rect x="-58" y="-14" width="116" height="25" rx="12.5" fill="#FEF2F2" stroke={accentColor} strokeWidth="2.5" />
        <text x="0" y="3" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#DC2626">
          🕷️ 쉭! {baseForm}!
        </text>
      </g>
    </g>
  );
};

export const SpiderScreenWebOverlaySvg: React.FC<{
  appear: number; // 0 -> 1 splat growth onto viewer camera glass
  opacity?: number;
}> = ({ appear, opacity = 0.9 }) => {
  const s = Math.max(0.15, Math.min(1, appear));
  const rOuter = 74 * s;
  const rMid = 48 * s;
  const rInner = 24 * s;
  const angles = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324];

  return (
    <g transform="translate(650, 128)" opacity={opacity} className="pointer-events-none">
      {/* Semi-transparent sticky web glow on the front camera glass */}
      <circle cx="0" cy="0" r={rOuter * 0.95} fill="#FFFFFF" fillOpacity="0.14" />
      {angles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const len = rOuter * (deg % 72 === 0 ? 1.12 : 0.96);
        return (
          <line
            key={deg}
            x1="0"
            y1="0"
            x2={Math.cos(rad) * len}
            y2={Math.sin(rad) * len}
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
          />
        );
      })}
      {[rInner, rMid, rOuter * 0.85].map((ringR, idx) => (
        <polygon
          key={idx}
          points={angles
            .map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const wobbleR = ringR * (deg % 72 === 0 ? 1.04 : 0.92);
              return `${Math.cos(rad) * wobbleR},${Math.sin(rad) * wobbleR}`;
            })
            .join(' ')}
          fill="none"
          stroke="#F8FAFC"
          strokeWidth={idx === 2 ? '2.4' : '2'}
          strokeLinejoin="round"
        />
      ))}
      <circle cx="0" cy="0" r={7 * s} fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
    </g>
  );
};

export const JollamanSpiderRappelSvg: React.FC<{
  walkTime: number;
  kickPump: number;
  showHitSpark?: boolean;
  webAnchorDx?: number;
  webAnchorDy?: number;
}> = ({ walkTime, kickPump, showHitSpark = false, webAnchorDx = 8, webAnchorDy = -650 }) => {
  const swingDeg = Math.sin(walkTime * 16) * 8;
  const webLen = 30 + Math.sin(kickPump * Math.PI) * 28;
  const anchorY = Math.min(-36, webAnchorDy);

  return (
    <g>
      {/* Taut spider web anchored visibly onto the Seoul skyscraper rooftop */}
      <line x1="8" y1="-32" x2={webAnchorDx} y2={anchorY} stroke="#0F172A" strokeWidth="5.2" opacity="0.22" />
      <line x1="8" y1="-32" x2={webAnchorDx} y2={anchorY} stroke="#FFFFFF" strokeWidth="3" />
      <g transform={`translate(${webAnchorDx}, ${anchorY})`}>
        <circle cx="0" cy="0" r="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
        <line x1="-8" y1="-4" x2="8" y2="4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <line x1="-6" y1="6" x2="6" y2="-6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </g>

      <g transform={`rotate(${swingDeg})`}>
        {/* Agile inverted/hanging spider rappel body! */}
        {/* Right arm gripping vertical ceiling web */}
        <path d="M4 -12 L12 -22 L8 -34" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="8" cy="-34" r="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />

        {/* Left arm shooting crisp horizontal web strand LEFT at bubble! */}
        <path d="M-2 -8 L-24 -2" fill="none" stroke="#0F172A" strokeWidth="4.8" strokeLinecap="round" />
        <circle cx="-25" cy="-2" r="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />
        <line x1="-28" y1="-2" x2={-28 - webLen} y2="-2" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="-28" y1="-2" x2={-28 - webLen} y2="-2" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />

        {/* Bent springy spider legs */}
        <path d="M-2 12 L-18 22 L-10 38" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-8" cy="40" rx="8" ry="4" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />
        <path d="M5 12 L22 18 L18 36" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="18" cy="38" rx="8" ry="4" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />

        {/* Torso */}
        <line x1="2" y1="-14" x2="2" y2="13" stroke="#DC2626" strokeWidth="11" strokeLinecap="round" />
        <circle cx="2" cy="-2" r="3.2" fill="#0F172A" />

        {/* Upside-down playful Spider head! */}
        <g transform="translate(-4, -28) rotate(-14)">
          <circle cx="0" cy="0" r="15.5" fill="#EF4444" stroke="#0F172A" strokeWidth="4" />
          <path d="M-10 -4 L-3 -1 L-6 5 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M9 -4 L2 -1 L5 5 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
        </g>
      </g>

      {showHitSpark && (
        <g transform={`translate(${-34 - webLen * 0.75}, -2)`}>
          <circle cx="0" cy="0" r="12" fill="none" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="0" cy="0" r="5" fill="#FEF08A" stroke="#0F172A" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
};

export const WebSplatBurstSvg: React.FC<{
  progress: number;
  scale?: number;
  showTag?: boolean;
}> = ({ progress, scale = 1, showTag = false }) => {
  const p = Math.max(0, Math.min(1, progress));
  const ease = 1 - Math.pow(1 - p, 2);
  const fade = p < 0.7 ? 1 : Math.max(0, 1 - (p - 0.7) / 0.3);
  const r = 12 + ease * 24;

  return (
    <g transform={`scale(${scale})`} opacity={fade} className="pointer-events-none">
      {/* Radial octagonal spider-web splat! */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1="0"
            y1="0"
            x2={Math.cos(rad) * r}
            y2={Math.sin(rad) * r}
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        );
      })}
      <polygon
        points={`0,${-r * 0.65} ${r * 0.46},${-r * 0.46} ${r * 0.65},0 ${r * 0.46},${r * 0.46} 0,${r * 0.65} ${-r * 0.46},${r * 0.46} ${-r * 0.65},0 ${-r * 0.46},${-r * 0.46}`}
        fill="none"
        stroke="#E2E8F0"
        strokeWidth="2.2"
      />
      <circle cx="0" cy="0" r={6 + ease * 5} fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      {showTag && p < 0.75 && (
        <g transform={`translate(22, ${-38 - ease * 14})`} opacity={1 - p / 0.75}>
          <rect x="-28" y="-12" width="56" height="22" rx="8" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
          <text x="0" y="3.5" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#DC2626">
            찰싹! 🕸️
          </text>
        </g>
      )}
    </g>
  );
};

export const JollamanSpiderTangleBowSvg: React.FC<{
  elapsed: number;
  accentColor: string;
  webAnchorDx?: number;
  webAnchorDy?: number;
}> = ({ elapsed, accentColor, webAnchorDx = 0, webAnchorDy = -450 }) => {
  const bounce = Math.abs(Math.sin(elapsed * 8)) * 5;

  return (
    <g transform={`translate(0, ${-bounce})`}>
      <ellipse cx="0" cy={50 + bounce} rx="22" ry="5.5" fill="#1E293B" opacity="0.24" />
      {/* Top web thread anchored cleanly onto the Seoul skyscraper rooftop */}
      <line x1="0" y1="-50" x2={webAnchorDx} y2={webAnchorDy} stroke="#0F172A" strokeWidth="4.4" opacity="0.22" />
      <line x1="0" y1="-50" x2={webAnchorDx} y2={webAnchorDy} stroke="#FFFFFF" strokeWidth="2.6" opacity="0.92" />
      <circle cx={webAnchorDx} cy={webAnchorDy} r="5.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />

      {/* Legs */}
      <line x1="-6" y1="16" x2="-10" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <line x1="6" y1="16" x2="10" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-10" cy="48" rx="8.5" ry="4.2" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />
      <ellipse cx="10" cy="48" rx="8.5" ry="4.2" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />

      {/* Body wrapped humorously in zig-zag white web loops! */}
      <line x1="0" y1="-16" x2="0" y2="16" stroke="#DC2626" strokeWidth="11" strokeLinecap="round" />
      <path
        d="M-11 -10 L11 -4 L-11 3 L11 10 L-9 16"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M-11 -10 L11 -4 L-11 3 L11 10 L-9 16"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Cool peace-sign hand poking out of the web wrap! */}
      <path d="M6 -4 L22 -12 L26 -24" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="26" cy="-24" r="4" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />

      {/* Winking Spider mask head */}
      <circle cx="0" cy="-32" r="16" fill="#EF4444" stroke="#0F172A" strokeWidth="4" />
      <path d="M-10 -35 L-3 -32 L-6 -26 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
      {/* Winking right mask lens! */}
      <path d="M3 -32 L11 -32" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />

      <g transform="translate(0, -68)">
        <rect x="-58" y="-14" width="116" height="25" rx="12.5" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
        <text x="0" y="3" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#DC2626">
          🕷️ 거미줄 성공!
        </text>
      </g>
    </g>
  );
};

// ============================================================================
// DOCTOR STRANGE HERO CASCADE (표현 4: 주황 마법진 & 포탈 열고 통과하며 얍!)
// ============================================================================

const EldritchMandalaSvg: React.FC<{
  radius: number;
  spinDeg: number;
}> = ({ radius, spinDeg }) => {
  const s = radius * 0.68;
  return (
    <g transform={`rotate(${spinDeg})`}>
      <circle cx="0" cy="0" r={radius} fill="none" stroke="#F97316" strokeWidth="3" opacity="0.92" />
      <circle cx="0" cy="0" r={radius * 0.78} fill="none" stroke="#FACC15" strokeWidth="1.8" strokeDasharray="5 3" />
      <rect x={-s} y={-s} width={s * 2} height={s * 2} fill="none" stroke="#FB923C" strokeWidth="1.8" />
      <rect x={-s} y={-s} width={s * 2} height={s * 2} transform="rotate(45)" fill="none" stroke="#FDE047" strokeWidth="1.6" />
      <circle cx="0" cy="0" r={radius * 0.25} fill="#FEF08A" opacity="0.8" />
    </g>
  );
};

export const MysticSparkPortalSvg: React.FC<{
  rx: number;
  ry: number;
  spinDeg: number;
  color?: string;
}> = ({ rx, ry, spinDeg, color = '#F97316' }) => (
  <g>
    <ellipse cx="0" cy="0" rx={rx * 0.92} ry={ry * 0.92} fill="#1E1B4B" opacity="0.82" />
    <ellipse cx="0" cy="0" rx={rx * 0.65} ry={ry * 0.65} fill="#4338CA" opacity="0.65" />
    <ellipse cx="0" cy="0" rx={rx} ry={ry} fill="none" stroke={color} strokeWidth="4.5" />
    <ellipse
      cx="0"
      cy="0"
      rx={rx * 1.08}
      ry={ry * 1.08}
      fill="none"
      stroke="#FACC15"
      strokeWidth="2.5"
      strokeDasharray="8 6"
      strokeDashoffset={spinDeg * 0.3}
    />
  </g>
);

export const JollamanStrangePortalOpenSvg: React.FC<{
  walkTime: number;
  progress: number;
  baseForm: string;
  accentColor: string;
}> = ({ walkTime, progress, baseForm, accentColor }) => {
  const p = Math.max(0, Math.min(1, progress));
  const spin = walkTime * 200;
  // One arm circling continuously while casting -> glowing orange magic grows steadily larger!
  const circleTheta = p * Math.PI * 6.0;
  const castHandX = 14 + Math.cos(circleTheta) * 26;
  const castHandY = -12 + Math.sin(circleTheta) * 22;
  const castElbowX = 10 + Math.cos(circleTheta - 0.5) * 14;
  const castElbowY = -10 + Math.sin(circleTheta - 0.5) * 12;
  const magicRadius = 16 + p * 54;
  const portalOpen = Math.min(1, p / 0.55);

  return (
    <g>
      {/* Swirling orange spark portal opening beneath his boots */}
      <g transform="translate(0, 48)">
        <MysticSparkPortalSvg rx={46 * portalOpen} ry={14 * portalOpen} spinDeg={spin} />
      </g>

      {/* Growing huge Orange Eldritch Magic Mandala & Spark Aura behind/around him! */}
      <g transform="translate(8, -14)">
        <circle cx="0" cy="0" r={magicRadius * 1.15} fill="#FB923C" fillOpacity={0.14 + p * 0.14} />
        <EldritchMandalaSvg radius={magicRadius} spinDeg={spin} />
        <EldritchMandalaSvg radius={magicRadius * 0.62} spinDeg={-spin * 1.4} />
        {/* Orbiting golden sparks expanding with spell */}
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = ((deg + spin * 0.6) * Math.PI) / 180;
          return (
            <circle
              key={deg}
              cx={Math.cos(rad) * magicRadius * 1.08}
              cy={Math.sin(rad) * magicRadius * 1.08}
              r={2.5 + p * 2.5}
              fill="#FACC15"
            />
          );
        })}
      </g>

      <g>
        {/* High-collared Doctor Strange Red Cloak of Levitation */}
        <path
          d="M-12 -24 L-22 24 Q0 30 22 24 L12 -24 L6 -18 L-6 -18 Z"
          fill="#DC2626"
          stroke="#0F172A"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M-14 -20 L-18 -38 L-8 -28 M14 -20 L18 -38 L8 -28" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />

        {/* Legs */}
        <line x1="-5" y1="14" x2="-7" y2="44" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
        <line x1="5" y1="14" x2="7" y2="44" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="-7" cy="46" rx="8" ry="4" fill="#312E81" stroke="#0F172A" strokeWidth="2" />
        <ellipse cx="7" cy="46" rx="8" ry="4" fill="#312E81" stroke="#0F172A" strokeWidth="2" />

        {/* Blue mystic tunic + Eye of Agamotto golden pendant */}
        <line x1="0" y1="-16" x2="0" y2="15" stroke="#1E3A8A" strokeWidth="12" strokeLinecap="round" />
        <circle cx="0" cy="-6" r="5" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
        <circle cx="0" cy="-6" r="2.2" fill="#10B981" />

        {/* Left hand steady near chest holding mystic spell mudra */}
        <path d="M-5 -10 L-16 -4 L-9 -12" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-9" cy="-12" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

        {/* Right arm circling rapidly in glowing orange spell arc! */}
        <circle cx="14" cy="-12" r="25" fill="none" stroke="#F97316" strokeWidth="4" strokeDasharray="16 8" opacity="0.82" />
        <path
          d={`M6 -10 Q${castElbowX} ${castElbowY} ${castHandX} ${castHandY}`}
          fill="none"
          stroke="#0F172A"
          strokeWidth="4.8"
          strokeLinecap="round"
        />
        <circle cx={castHandX} cy={castHandY} r="5" fill="#FEF08A" stroke="#EA580C" strokeWidth="2.4" />

        {/* Sorcerer head with cool temples & neat goatee */}
        <circle cx="0" cy="-34" r="15.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
        <path d="M-14 -40 Q0 -52 14 -40" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <circle cx="-5.5" cy="-34" r="2.1" fill="#0F172A" />
        <circle cx="5.5" cy="-34" r="2.1" fill="#0F172A" />
        <path d="M-5 -24 Q0 -21 5 -24 M0 -21 L0 -18" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      <g transform="translate(0, -72)">
        <rect x="-58" y="-14" width="116" height="25" rx="12.5" fill="#FFF7ED" stroke={accentColor} strokeWidth="2.5" />
        <text x="0" y="3" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#C2410C">
          🌀 주문! {baseForm}!
        </text>
      </g>
    </g>
  );
};

export const JollamanStrangePortalDropSvg: React.FC<{
  walkTime: number;
  kickPump: number;
  showHitSpark?: boolean;
}> = ({ walkTime, kickPump, showHitSpark = false }) => {
  const spin = walkTime * 260;
  const floatTilt = Math.sin(walkTime * 14) * 5;
  const cloakWave = Math.sin(walkTime * 22) * 5;

  return (
    <g>
      {/* Overhead Portal Ring hovering behind top entry */}
      <g transform="translate(6, -54)">
        <MysticSparkPortalSvg rx={36} ry={10} spinDeg={spin} />
      </g>

      <g transform={`rotate(${floatTilt})`}>
        {/* Flowing Cloak of Levitation */}
        <path
          d={`M-10 -20 L${-18 + cloakWave} 28 Q0 34 ${24 + cloakWave} 26 L12 -20 Z`}
          fill="#DC2626"
          stroke="#0F172A"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M-12 -18 L-16 -34 L-7 -26 M12 -18 L16 -34 L7 -26" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />

        {/* Levitating crossed/relaxed wizard legs */}
        <path d="M-4 14 L-10 38 L-4 44" fill="none" stroke="#0F172A" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 14 L12 36 L14 44" fill="none" stroke="#0F172A" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />

        {/* Mystic tunic */}
        <line x1="0" y1="-15" x2="0" y2="15" stroke="#1E3A8A" strokeWidth="12" strokeLinecap="round" />
        <circle cx="0" cy="-6" r="4.5" fill="#FACC15" stroke="#0F172A" strokeWidth="1.6" />

        {/* Left hand casting golden Eldritch blast beam straight LEFT at the bubble! */}
        <path d="M-5 -8 L-28 -4" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
        <g transform="translate(-32, -4)">
          <EldritchMandalaSvg radius={16 + Math.sin(kickPump * Math.PI) * 4} spinDeg={spin} />
        </g>

        {/* Right hand raised balancing mystic rune */}
        <path d="M6 -8 L20 -20" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
        <g transform="translate(24, -22)">
          <EldritchMandalaSvg radius={11} spinDeg={-spin} />
        </g>

        {/* Sorcerer head */}
        <circle cx="0" cy="-32" r="15" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
        <path d="M-13 -38 Q0 -49 13 -38" fill="#1E293B" stroke="#0F172A" strokeWidth="1.8" />
        <circle cx="-5.5" cy="-32" r="2" fill="#0F172A" />
        <circle cx="4.5" cy="-32" r="2" fill="#0F172A" />
        <path d="M-5 -22 Q0 -19 5 -22" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
      </g>

      {showHitSpark && (
        <g transform="translate(-52, -4)">
          <EldritchMandalaSvg radius={15} spinDeg={spin * 1.4} />
        </g>
      )}
    </g>
  );
};

export const MysticPortalBurstSvg: React.FC<{
  progress: number;
  scale?: number;
  showTag?: boolean;
}> = ({ progress, scale = 1, showTag = false }) => {
  const p = Math.max(0, Math.min(1, progress));
  const ease = 1 - Math.pow(1 - p, 2);
  const fade = p < 0.7 ? 1 : Math.max(0, 1 - (p - 0.7) / 0.3);

  return (
    <g transform={`scale(${scale})`} opacity={fade} className="pointer-events-none">
      <EldritchMandalaSvg radius={12 + ease * 24} spinDeg={p * 260} />
      {showTag && p < 0.75 && (
        <g transform={`translate(22, ${-40 - ease * 14})`} opacity={1 - p / 0.75}>
          <rect x="-30" y="-12" width="60" height="22" rx="8" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2.2" />
          <text x="0" y="3.5" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#C2410C">
            포탈 얍! 🌀
          </text>
        </g>
      )}
    </g>
  );
};

export const JollamanStrangePortalLandSvg: React.FC<{
  elapsed: number;
  walkTime: number;
  accentColor: string;
}> = ({ elapsed, walkTime, accentColor }) => {
  const spin = walkTime * 200;
  const emerge = Math.min(1, elapsed / 0.32);
  const hover = Math.sin(walkTime * 6) * 4;
  const bowDeg = elapsed > 0.35 ? Math.min(1, (elapsed - 0.35) / 0.35) * 14 : 0;

  return (
    <g>
      {/* Closing ground portal beneath his floating boots! */}
      <g transform="translate(0, 50)">
        <MysticSparkPortalSvg rx={38 * Math.max(0.25, 1 - elapsed * 0.45)} ry={11 * Math.max(0.25, 1 - elapsed * 0.45)} spinDeg={spin} />
      </g>

      <g transform={`translate(0, ${(1 - emerge) * 36 - 4 + hover}) scale(${0.65 + emerge * 0.35}) rotate(${bowDeg}, 0, 14)`}>
        {/* High-collar Cloak of Levitation */}
        <path
          d="M-12 -22 L-22 26 Q0 32 22 26 L12 -22 Z"
          fill="#DC2626"
          stroke="#0F172A"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M-13 -19 L-17 -37 L-7 -27 M13 -19 L17 -37 L7 -27" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

        {/* Hovering legs */}
        <line x1="-5" y1="14" x2="-7" y2="42" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
        <line x1="5" y1="14" x2="7" y2="42" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="-7" cy="44" rx="8" ry="4" fill="#312E81" stroke="#0F172A" strokeWidth="2" />
        <ellipse cx="7" cy="44" rx="8" ry="4" fill="#312E81" stroke="#0F172A" strokeWidth="2" />

        <line x1="0" y1="-16" x2="0" y2="15" stroke="#1E3A8A" strokeWidth="12" strokeLinecap="round" />
        <circle cx="0" cy="-6" r="4.5" fill="#FACC15" stroke="#0F172A" strokeWidth="1.6" />

        {/* Graceful sorcerer flourish */}
        <path d="M-5 -10 L-16 2 L-2 6" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 -10 L22 -18" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" />
        <g transform="translate(26, -20)">
          <EldritchMandalaSvg radius={12} spinDeg={spin} />
        </g>

        <circle cx="0" cy="-34" r="15.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
        <path d="M-14 -40 Q0 -51 14 -40" fill="#1E293B" stroke="#0F172A" strokeWidth="1.8" />
        <path d="M-8 -35 Q-5 -39 -2 -35" fill="none" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M2 -35 Q5 -39 8 -35" fill="none" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M-5 -25 Q0 -20 5 -25" fill="none" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" />
      </g>

      <g transform="translate(0, -68)">
        <rect x="-60" y="-14" width="120" height="25" rx="12.5" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
        <text x="0" y="3" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#4338CA">
          🧙‍♂️ 마법 완성! ✨
        </text>
      </g>
    </g>
  );
};

// ============================================================================
// IRON MAN HERO CASCADE (표현 5: 아이언 아머 변신 -> 부스터 제트 비행 -> 3점 착지!)
// ============================================================================

export const JollamanIronTakeoffSvg: React.FC<{
  walkTime: number;
  progress: number;
  baseForm: string;
  accentColor: string;
}> = ({ walkTime, progress, baseForm, accentColor }) => {
  const p = Math.max(0, Math.min(1, progress));
  const reactorPulse = 1 + Math.sin(walkTime * 22) * 0.14;
  // 0..0.58: Erratic misfire zig-zag left/right/up/down at ~0.75x cadence
  // 0.58..1.0: Stabilizes wobble and hovers mid-air powered by flames under BOTH feet & BOTH hands!
  const isMisfire = p < 0.58;
  const calmT = isMisfire ? 0 : Math.min(1, (p - 0.58) / 0.18);
  const rampDown = 1 - calmT;

  const zipX =
    rampDown * (Math.sin(p * 26) * 84 + Math.cos(p * 38) * 28);
  const zipY =
    isMisfire
      ? -18 - Math.abs(Math.sin(p * 20)) * 68 + Math.sin(p * 32) * 18
      : -46 + Math.sin(walkTime * 9) * 4;
  const tiltDeg = rampDown * (Math.cos(p * 26) * 34);
  const flameFlicker = 18 + Math.sin(walkTime * 42) * 6;

  return (
    <g>
      <ellipse
        cx={zipX * 0.6}
        cy="50"
        rx={isMisfire ? 18 : 26}
        ry="5.5"
        fill="#0F172A"
        opacity="0.22"
      />

      {/* Hyper-speed motion streaks during erratic misfire */}
      {isMisfire && (
        <g stroke="#38BDF8" strokeWidth="3.2" strokeLinecap="round" opacity="0.72">
          <line x1={zipX - 42} y1={zipY - 22} x2={zipX + 42} y2={zipY - 22} />
          <line x1={zipX - 54} y1={zipY} x2={zipX + 54} y2={zipY} stroke="#FACC15" />
          <line x1={zipX - 38} y1={zipY + 24} x2={zipX + 38} y2={zipY + 24} />
        </g>
      )}

      <g transform={`translate(${zipX}, ${zipY}) rotate(${tiltDeg})`}>
        {/* Roaring Flames underneath BOTH feet (발 아래 화염) */}
        <g opacity="0.95">
          <polygon points={`-15,46 -11,${52 + flameFlicker} -7,46`} fill="#F97316" />
          <polygon points={`-13,46 -11,${48 + flameFlicker * 0.65} -9,46`} fill="#FEF08A" />
          <polygon points={`7,46 11,${52 + flameFlicker} 15,46`} fill="#F97316" />
          <polygon points={`9,46 11,${48 + flameFlicker * 0.65} 13,46`} fill="#FEF08A" />
          <ellipse cx="-11" cy="48" rx="6" ry="2.5" fill="#7DD3FC" opacity="0.8" />
          <ellipse cx="11" cy="48" rx="6" ry="2.5" fill="#7DD3FC" opacity="0.8" />
        </g>

        {/* Roaring Flames underneath BOTH palms (손 아래 화염) */}
        <g opacity="0.95">
          <polygon points={`-28,6 -24,${14 + flameFlicker * 0.85} -20,6`} fill="#F97316" />
          <polygon points={`-26,6 -24,${10 + flameFlicker * 0.55} -22,6`} fill="#FEF08A" />
          <polygon points={`20,6 24,${14 + flameFlicker * 0.85} 28,6`} fill="#F97316" />
          <polygon points={`22,6 24,${10 + flameFlicker * 0.55} 26,6`} fill="#FEF08A" />
        </g>

        {/* Iron armor legs & gold knee plates */}
        <line x1="-6" y1="14" x2="-11" y2="46" stroke="#B91C1C" strokeWidth="6.4" strokeLinecap="round" />
        <rect x="-15" y="25" width="9" height="8" rx="2.5" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
        <rect x="-18" y="37" width="14" height="10" rx="3.5" fill="#DC2626" stroke="#0F172A" strokeWidth="2.1" />

        <line x1="6" y1="14" x2="11" y2="46" stroke="#B91C1C" strokeWidth="6.4" strokeLinecap="round" />
        <rect x="6" y="25" width="9" height="8" rx="2.5" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
        <rect x="4" y="37" width="14" height="10" rx="3.5" fill="#DC2626" stroke="#0F172A" strokeWidth="2.1" />

        {/* Red & Gold Armor Torso + Glowing Cyan Arc Reactor */}
        <rect x="-11" y="-18" width="22" height="33" rx="7" fill="#DC2626" stroke="#0F172A" strokeWidth="2.6" />
        <path d="M-9 -14 L9 -14 L6 -3 L-6 -3 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="1.6" />
        <g transform={`translate(0, -8) scale(${reactorPulse})`}>
          <circle cx="0" cy="0" r="6" fill="#0F172A" stroke="#FDE047" strokeWidth="1.8" />
          <circle cx="0" cy="0" r="4" fill="#38BDF8" />
          <circle cx="0" cy="0" r="2" fill="#E0F2FE" />
        </g>

        {/* Both stabilizing arms angled downward firing palm thrusters */}
        <path d="M-10 -12 L-24 4" fill="none" stroke="#DC2626" strokeWidth="5.4" strokeLinecap="round" />
        <circle cx="-24" cy="5" r="5" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
        <circle cx="-24" cy="5" r="2.6" fill="#7DD3FC" />

        <path d="M10 -12 L24 4" fill="none" stroke="#DC2626" strokeWidth="5.4" strokeLinecap="round" />
        <circle cx="24" cy="5" r="5" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
        <circle cx="24" cy="5" r="2.6" fill="#7DD3FC" />

        {/* Iron Helmet with Gold Faceplate & Glowing Cyan Visor Eyes */}
        <circle cx="0" cy="-35" r="16.5" fill="#DC2626" stroke="#0F172A" strokeWidth="3.6" />
        <path
          d="M-11 -45 L-5 -41 L5 -41 L11 -45 L12 -27 Q0 -20 -12 -27 Z"
          fill="#FACC15"
          stroke="#0F172A"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <rect x="-8.5" y="-36.5" width="6.2" height="3.2" rx="1.2" fill="#38BDF8" stroke="#0F172A" strokeWidth="1" />
        <rect x="2.3" y="-36.5" width="6.2" height="3.2" rx="1.2" fill="#38BDF8" stroke="#0F172A" strokeWidth="1" />
        <line x1="-5" y1="-26" x2="5" y2="-26" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Suit-up Shout Callout */}
      <g transform={`translate(${zipX}, ${zipY - 68})`}>
        <rect x="-58" y="-14" width="116" height="25" rx="12.5" fill="#ECFEFF" stroke={accentColor} strokeWidth="2.5" />
        <text x="0" y="3" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#0369A1">
          {isMisfire ? `🔥 급발진!! ${baseForm}!` : `🤖 호버링! ${baseForm}!`}
        </text>
      </g>
    </g>
  );
};

export const JollamanIronFlySvg: React.FC<{
  walkTime: number;
  kickPump: number;
  showHitSpark: boolean;
}> = ({ walkTime, kickPump, showHitSpark }) => {
  const hoverBob = Math.sin(walkTime * 20) * 3;
  const jetLen = 22 + Math.sin(walkTime * 34) * 7;
  const firePulse = kickPump > 0 && kickPump < 0.7 ? 1 : 0;

  return (
    <g transform={`translate(0, ${hoverBob})`}>
      {/* Dual Boot Rocket Flames */}
      <g opacity="0.9">
        <polygon points={`-6,38 -11,${46 + jetLen} -1,38`} fill="#0284C7" />
        <polygon points={`-6,38 -9,${42 + jetLen * 0.65} -3,38`} fill="#BAE6FD" />
        <polygon points={`6,38 1,${46 + jetLen} 11,38`} fill="#0284C7" />
        <polygon points={`6,38 3,${42 + jetLen * 0.65} 9,38`} fill="#BAE6FD" />
      </g>

      {/* Hovering armored legs */}
      <line x1="-5" y1="12" x2="-6" y2="38" stroke="#B91C1C" strokeWidth="6" strokeLinecap="round" />
      <line x1="5" y1="12" x2="6" y2="38" stroke="#B91C1C" strokeWidth="6" strokeLinecap="round" />
      <rect x="-10" y="30" width="8" height="9" rx="2.5" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
      <rect x="2" y="30" width="8" height="9" rx="2.5" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />

      {/* Torso + Chest Arc Reactor */}
      <rect x="-10" y="-17" width="20" height="30" rx="6.5" fill="#DC2626" stroke="#0F172A" strokeWidth="2.5" />
      <path d="M-8 -13 L8 -13 L5 -4 L-5 -4 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
      <circle cx="0" cy="-7" r="5" fill="#0F172A" stroke="#FDE047" strokeWidth="1.6" />
      <circle cx="0" cy="-7" r="3.2" fill="#38BDF8" />

      {/* Left Arm firing cyan repulsor blast toward left bubble! */}
      <path d="M-9 -10 L-28 -10" fill="none" stroke="#DC2626" strokeWidth="5.4" strokeLinecap="round" />
      <circle cx="-30" cy="-10" r="5.5" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
      <circle cx="-30" cy="-10" r={3 + firePulse * 2.5} fill="#7DD3FC" />
      {(showHitSpark || firePulse > 0) && (
        <g>
          <line x1="-35" y1="-10" x2="-64" y2="-10" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
          <line x1="-35" y1="-10" x2="-62" y2="-10" stroke="#E0F2FE" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="-64" cy="-10" r="6" fill="#7DD3FC" opacity="0.85" />
        </g>
      )}

      {/* Stabilizer right arm with mini palm thruster */}
      <path d="M9 -10 L21 4" fill="none" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
      <circle cx="22" cy="5" r="4.8" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
      <polygon points="22,9 26,23 19,21" fill="#38BDF8" opacity="0.8" />

      {/* Helmet */}
      <circle cx="0" cy="-34" r="15.5" fill="#DC2626" stroke="#0F172A" strokeWidth="3.4" />
      <path
        d="M-10 -43 L-5 -39 L5 -39 L10 -43 L11 -26 Q0 -20 -11 -26 Z"
        fill="#FACC15"
        stroke="#0F172A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="-8" y="-35" width="5.5" height="3" rx="1" fill="#38BDF8" stroke="#0F172A" strokeWidth="1" />
      <rect x="2.5" y="-35" width="5.5" height="3" rx="1" fill="#38BDF8" stroke="#0F172A" strokeWidth="1" />
    </g>
  );
};

export const IronRepulsorBurstSvg: React.FC<{
  progress: number;
  scale?: number;
  showTag?: boolean;
}> = ({ progress, scale = 1, showTag = false }) => {
  const p = Math.max(0, Math.min(1, progress));
  const ease = 1 - Math.pow(1 - p, 2);
  const fade = p < 0.7 ? 1 : Math.max(0, 1 - (p - 0.7) / 0.3);

  return (
    <g transform={`scale(${scale})`} opacity={fade} className="pointer-events-none">
      <circle cx="0" cy="0" r={10 + ease * 24} fill="none" stroke="#38BDF8" strokeWidth="4" />
      <circle cx="0" cy="0" r={6 + ease * 15} fill="#BAE6FD" fillOpacity="0.45" stroke="#FACC15" strokeWidth="2.5" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <line
          key={deg}
          x1={Math.cos((deg * Math.PI) / 180) * (10 + ease * 10)}
          y1={Math.sin((deg * Math.PI) / 180) * (10 + ease * 10)}
          x2={Math.cos((deg * Math.PI) / 180) * (18 + ease * 22)}
          y2={Math.sin((deg * Math.PI) / 180) * (18 + ease * 22)}
          stroke="#FACC15"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      ))}
      {showTag && p < 0.75 && (
        <g transform={`translate(24, ${-40 - ease * 12})`} opacity={1 - p / 0.75}>
          <rect x="-32" y="-12" width="64" height="22" rx="8" fill="#ECFEFF" stroke="#0284C7" strokeWidth="2.2" />
          <text x="0" y="3.5" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#0369A1">
            빔 발사! ⚡
          </text>
        </g>
      )}
    </g>
  );
};

export const JollamanIronLandSvg: React.FC<{
  elapsed: number;
  walkTime: number;
  accentColor: string;
}> = ({ elapsed, walkTime, accentColor }) => {
  const standP = Math.min(1, elapsed / 0.45);
  const shockScale = Math.min(1, elapsed / 0.3);
  const shockFade = Math.max(0, 1 - elapsed / 0.45);
  const reactorGlow = 1 + Math.sin(walkTime * 20) * 0.12;
  const kneeBend = (1 - standP) * 14;

  return (
    <g>
      {/* Three-point landing floor shockwave */}
      {shockFade > 0 && (
        <ellipse
          cx="0"
          cy="50"
          rx={24 + shockScale * 42}
          ry={5 + shockScale * 8}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3.2"
          opacity={shockFade}
        />
      )}
      <ellipse cx="0" cy="50" rx="26" ry="5.5" fill="#0F172A" opacity="0.28" />

      <g transform={`translate(0, ${kneeBend})`}>
        {/* Kneeling -> Standing hero legs */}
        <line x1="-6" y1="14" x2="-15" y2={46 - kneeBend * 0.4} stroke="#B91C1C" strokeWidth="6.2" strokeLinecap="round" />
        <line x1="6" y1="14" x2="14" y2={46 - kneeBend * 0.4} stroke="#B91C1C" strokeWidth="6.2" strokeLinecap="round" />
        <rect x="-21" y={36 - kneeBend * 0.4} width="13" height="10" rx="3" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
        <rect x="8" y={36 - kneeBend * 0.4} width="13" height="10" rx="3" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />

        {/* Armor Chest */}
        <rect x="-11" y="-17" width="22" height="32" rx="7" fill="#DC2626" stroke="#0F172A" strokeWidth="2.5" />
        <path d="M-8 -13 L8 -13 L5 -3 L-5 -3 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
        <g transform={`translate(0, -7) scale(${reactorGlow})`}>
          <circle cx="0" cy="0" r="5.5" fill="#0F172A" stroke="#FDE047" strokeWidth="1.6" />
          <circle cx="0" cy="0" r="3.6" fill="#38BDF8" />
        </g>

        {/* Ground punch fist -> Victory pose */}
        <path
          d={`M-10 -10 L${-18 + standP * 6} ${12 - standP * 14} L${-14 + standP * 12} ${42 - standP * 38}`}
          fill="none"
          stroke="#DC2626"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <path d="M10 -10 L23 -4 L27 -18" fill="none" stroke="#DC2626" strokeWidth="5.2" strokeLinecap="round" />
        <circle cx="27" cy="-18" r="5" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />

        {/* Iron Helmet */}
        <circle cx="0" cy="-34" r="16" fill="#DC2626" stroke="#0F172A" strokeWidth="3.5" />
        <path
          d="M-11 -44 L-5 -40 L5 -40 L11 -44 L12 -26 Q0 -19 -12 -26 Z"
          fill="#FACC15"
          stroke="#0F172A"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="-8" y="-35.5" width="5.8" height="3.2" rx="1" fill="#38BDF8" stroke="#0F172A" strokeWidth="1" />
        <rect x="2.2" y="-35.5" width="5.8" height="3.2" rx="1" fill="#38BDF8" stroke="#0F172A" strokeWidth="1" />
      </g>

      <g transform="translate(0, -68)">
        <rect x="-58" y="-14" width="116" height="25" rx="12.5" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
        <text x="0" y="3" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#0369A1">
          🤖 착지 완료! ⚡
        </text>
      </g>
    </g>
  );
};

