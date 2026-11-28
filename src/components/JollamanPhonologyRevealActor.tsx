import React from 'react';
import { DizzyStarOrbitSvg } from './JollamanSprites';
import { PhonologyKey } from './JollamanSprites8';

interface JollamanPhonologyRevealActorProps {
  activeKey: PhonologyKey;
  revealTime: number;
  walkTime: number;
}

const ChickenDrumstickSvg: React.FC<{ angle?: number; scale?: number }> = ({
  angle = 0,
  scale = 1,
}) => (
  <g transform={`rotate(${angle}) scale(${scale})`}>
    {/* White bone handle */}
    <rect
      x="-4"
      y="4"
      width="8"
      height="16"
      rx="3.5"
      fill="#FEF3C7"
      stroke="#0F172A"
      strokeWidth="2.2"
    />
    <circle cx="-3.5" cy="19" r="4" fill="#FFFBEB" stroke="#0F172A" strokeWidth="2" />
    <circle cx="3.5" cy="19" r="4" fill="#FFFBEB" stroke="#0F172A" strokeWidth="2" />
    {/* Crispy golden-brown meaty drumstick */}
    <path
      d="M-12 -8 C-14 -20 14 -20 12 -8 C13 2 6 8 0 8 C-6 8 -13 2 -12 -8 Z"
      fill="#D97706"
      stroke="#0F172A"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    {/* Crispy highlight & batter bumps */}
    <path
      d="M-6 -12 Q-2 -15 3 -12"
      fill="none"
      stroke="#FDE68A"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="5" cy="-5" r="2.2" fill="#B45309" />
    <circle cx="-5" cy="-2" r="2" fill="#B45309" />
  </g>
);

const ChunkySneakerSvg: React.FC<{ color: string; flip?: boolean }> = ({
  color,
  flip = false,
}) => (
  <g transform={flip ? 'scale(-1, 1)' : undefined}>
    {/* Shoe body */}
    <path
      d="M-16 4 L-15 -10 Q-8 -13 -2 -7 L12 -3 Q20 0 18 7 L-15 7 Z"
      fill={color}
      stroke="#0F172A"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* White rubber sole */}
    <rect
      x="-16"
      y="5"
      width="35"
      height="5.5"
      rx="2.5"
      fill="#FFFFFF"
      stroke="#0F172A"
      strokeWidth="2.2"
    />
    {/* White toe cap & laces */}
    <path d="M10 -1 Q17 1 17 5 L9 5 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.6" />
    <line x1="-2" y1="-6" x2="3" y2="-3" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="2" y1="-4" x2="7" y2="-1" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
  </g>
);

export const JollamanPhonologyRevealActor: React.FC<JollamanPhonologyRevealActorProps> = ({
  activeKey,
  revealTime,
  walkTime,
}) => {
  const hoverX = Math.sin(walkTime * 3.1) * 4;
  const hoverBob = Math.abs(Math.sin(walkTime * 6.2)) * 2.5;

  const renderScene = () => {
    switch (activeKey) {
      case '먹어': {
        const isDizzyStage = revealTime < 0.85;
        if (isDizzyStage) {
          const wobble = Math.sin(walkTime * 15) * 8;
          return (
            <g transform={`translate(${hoverX}, 0) rotate(${wobble}, 0, 20)`}>
              <ellipse cx="0" cy="54" rx="22" ry="5.5" fill="#0F172A" opacity="0.22" />
              {/* Wobbly legs */}
              <path d="M-3 14 L-15 44" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
              <ellipse cx="-12" cy="47" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
              <path d="M3 14 L15 44" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
              <ellipse cx="18" cy="47" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
              {/* Drooped arms */}
              <path d="M-2 -11 Q-18 4 -15 20" fill="none" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="-15" cy="21" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <path d="M2 -11 Q18 4 15 20" fill="none" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="15" cy="21" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              {/* Torso */}
              <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />
              {/* Head with X eyes */}
              <circle cx="0" cy="-35" r="17" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
              <path d="M-2 -52 Q3 -61 8 -54" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
              {/* Left & right X eyes */}
              <path
                d="M-9 -41 L-3 -35 M-3 -41 L-9 -35 M3 -41 L9 -35 M9 -41 L3 -35"
                stroke="#0F172A"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Cheek bandage */}
              <rect
                x="5"
                y="-31"
                width="9"
                height="4.5"
                rx="1.5"
                transform="rotate(-14, 9, -29)"
                fill="#FCA5A5"
                stroke="#DC2626"
                strokeWidth="1.2"
              />
              {/* Wavy dizzy mouth */}
              <path
                d="M-6 -25 Q-2 -28 0 -25 Q2 -22 6 -25"
                fill="none"
                stroke="#0F172A"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <DizzyStarOrbitSvg walkTime={walkTime} />
            </g>
          );
        }

        // Stage 2: Stress binge-eating chicken in BOTH hands!
        const chompPhase = walkTime * 21;
        const leftUp = Math.max(0, Math.sin(chompPhase));
        const rightUp = Math.max(0, Math.sin(chompPhase + Math.PI));
        const mouthOpen = 3.5 + Math.abs(Math.sin(chompPhase)) * 7.5;
        const headBob = Math.sin(chompPhase * 2) * 2.2;
        const crumbOffset = (walkTime * 48) % 20;

        return (
          <g transform={`translate(${hoverX}, ${-Math.abs(Math.sin(walkTime * 11)) * 2.5})`}>
            <ellipse cx="0" cy="54" rx="26" ry="5.8" fill="#0F172A" opacity="0.22" />

            {/* Extra chicken bucket on floor ("스트레스 폭식!") */}
            <g transform="translate(-44, 34) rotate(-8)">
              <polygon
                points="-13,-12 13,-12 10,16 -10,16"
                fill="#EF4444"
                stroke="#0F172A"
                strokeWidth="2.2"
              />
              <rect x="-11" y="-4" width="22" height="6" fill="#FFFFFF" />
              <circle cx="-4" cy="-14" r="5.5" fill="#D97706" stroke="#0F172A" strokeWidth="1.8" />
              <circle cx="5" cy="-15" r="5.5" fill="#B45309" stroke="#0F172A" strokeWidth="1.8" />
            </g>

            {/* Grounded wide-stance legs */}
            <line x1="-2" y1="14" x2="-14" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
            <ellipse cx="-11" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
            <line x1="2" y1="14" x2="14" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
            <ellipse cx="17" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

            {/* Torso */}
            <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />

            {/* Left arm + Chicken Drumstick frantically alternating to mouth */}
            {(() => {
              const hx = -26 + leftUp * 17;
              const hy = -4 - leftUp * 20;
              return (
                <g>
                  <path
                    d={`M-1 -12 Q-24 -6 ${hx} ${hy}`}
                    fill="none"
                    stroke="#0F172A"
                    strokeWidth="4.6"
                    strokeLinecap="round"
                  />
                  <g transform={`translate(${hx}, ${hy - 7})`}>
                    <ChickenDrumstickSvg angle={38 - leftUp * 28} scale={0.95} />
                  </g>
                  <circle cx={hx} cy={hy} r="4.3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
                </g>
              );
            })()}

            {/* Right arm + Chicken Drumstick frantically alternating to mouth */}
            {(() => {
              const hx = 26 - rightUp * 17;
              const hy = -4 - rightUp * 20;
              return (
                <g>
                  <path
                    d={`M1 -12 Q24 -6 ${hx} ${hy}`}
                    fill="none"
                    stroke="#0F172A"
                    strokeWidth="4.6"
                    strokeLinecap="round"
                  />
                  <g transform={`translate(${hx}, ${hy - 7})`}>
                    <ChickenDrumstickSvg angle={-38 + rightUp * 28} scale={0.95} />
                  </g>
                  <circle cx={hx} cy={hy} r="4.3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
                </g>
              );
            })()}

            {/* Head & Stuffed Cheeks & Chomping Mouth */}
            <g transform={`translate(0, ${headBob})`}>
              <circle cx="0" cy="-35" r="17.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
              <path d="M-2 -52 Q3 -61 8 -54" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />

              {/* Stress comic vein mark 💢 */}
              <g transform="translate(17, -52) scale(0.9)" stroke="#EF4444" strokeWidth="2.4" fill="none" strokeLinecap="round">
                <path d="M-5 -2 Q-1 -2 -1 -6 M5 -2 Q1 -2 1 -6 M-5 4 Q-1 4 -1 8 M5 4 Q1 4 1 8" />
              </g>

              {/* Determined binge eyes + rosy stuffed cheeks */}
              <path d="M-11 -42 L-3 -39 M11 -42 L3 -39" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="-5.5" cy="-37" r="2.3" fill="#0F172A" />
              <circle cx="5.5" cy="-37" r="2.3" fill="#0F172A" />
              <circle cx="-11.5" cy="-29" r="4" fill="#FDA4AF" opacity="0.85" />
              <circle cx="11.5" cy="-29" r="4" fill="#FDA4AF" opacity="0.85" />

              {/* Wide chomping mouth */}
              <ellipse
                cx="0"
                cy="-26"
                rx="7.5"
                ry={mouthOpen * 0.55}
                fill="#991B1B"
                stroke="#0F172A"
                strokeWidth="2.2"
              />
              <ellipse cx="0" cy={-26 + mouthOpen * 0.28} rx="4" ry="1.8" fill="#FB7185" />
            </g>

            {/* Flying crispy crumbs */}
            <g fill="#F59E0B" stroke="#92400E" strokeWidth="1">
              <circle cx={-16 - crumbOffset * 0.8} cy={-32 - Math.sin(crumbOffset * 0.3) * 8} r="2.5" />
              <circle cx={18 + crumbOffset * 0.8} cy={-30 - Math.cos(crumbOffset * 0.3) * 8} r="2.3" />
              <rect
                x={-8 - crumbOffset * 0.5}
                y={-46 - crumbOffset * 0.4}
                width="3.5"
                height="3.5"
                transform={`rotate(${crumbOffset * 15})`}
              />
            </g>
          </g>
        );
      }

      case '앉아': {
        const sitBounce = Math.sin(walkTime * 6) * 1.5;
        return (
          <g transform={`translate(${hoverX}, ${sitBounce})`}>
            <ellipse cx="0" cy="54" rx="26" ry="5.5" fill="#0F172A" opacity="0.22" />
            {/* Wooden stool */}
            <rect x="-18" y="24" width="36" height="8" rx="3" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.5" />
            <line x1="-12" y1="32" x2="-15" y2="52" stroke="#92400E" strokeWidth="4.2" strokeLinecap="round" />
            <line x1="12" y1="32" x2="15" y2="52" stroke="#92400E" strokeWidth="4.2" strokeLinecap="round" />
            {/* Seated bent legs dangling */}
            <path d="M-2 22 L16 25 L19 46" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="23" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
            <path d="M-6 22 L8 29 L9 48" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="13" cy="50" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
            {/* Slumped torso */}
            <path d="M-4 -10 Q-8 6 -3 22" fill="none" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />
            {/* Resting arm on knee + arm wiping sweat */}
            <path d="M-4 -4 L12 10 L14 23" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" />
            <circle cx="14" cy="24" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <path d="M-5 -4 Q-20 -12 -14 -26" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" />
            <circle cx="-14" cy="-27" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            {/* Head */}
            <circle cx="-2" cy="-26" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
            <path d="M-4 -42 Q1 -51 6 -44" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
            <path d="M-9 -30 L-3 -27 M3 -27 L9 -30" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
            {/* Panting tongue */}
            <ellipse cx="0" cy="-18" rx="5.5" ry="3.8" fill="#991B1B" stroke="#0F172A" strokeWidth="1.8" />
            <path d="M-2 -17 Q0 -10 4 -15" fill="#FB7185" stroke="#0F172A" strokeWidth="1.4" />
            {/* Sweat drop */}
            <path
              d={`M15 ${-34 + ((walkTime * 18) % 10)} Q12 ${-28 + ((walkTime * 18) % 10)} 15 ${-25 + ((walkTime * 18) % 10)} Q18 ${-28 + ((walkTime * 18) % 10)} 15 ${-34 + ((walkTime * 18) % 10)} Z`}
              fill="#38BDF8"
              stroke="#0284C7"
              strokeWidth="1.2"
            />
          </g>
        );
      }

      case '축하': {
        const popCycle = (walkTime * 1.4) % 1;
        return (
          <g transform={`translate(${hoverX}, ${-hoverBob})`}>
            <ellipse cx="0" cy="54" rx="22" ry="5" fill="#0F172A" opacity="0.22" />
            <line x1="-2" y1="14" x2="-13" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
            <ellipse cx="-10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
            <line x1="2" y1="14" x2="13" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
            <ellipse cx="16" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
            <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />

            {/* Left arm holding party popper */}
            <path d="M-1 -12 L-22 -22" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
            <g transform="translate(-26, -24) rotate(-35)">
              <polygon points="-4,6 6,6 1,-12" fill="#F97316" stroke="#0F172A" strokeWidth="2.2" />
              <line x1="-2" y1="0" x2="4" y2="0" stroke="#FACC15" strokeWidth="2.2" />
            </g>
            <circle cx="-22" cy="-21" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

            {/* Right arm cheering up */}
            <path d="M1 -12 L21 -28" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
            <circle cx="22" cy="-29" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

            {/* Confetti burst */}
            <g transform={`translate(-34, -40) scale(${0.65 + popCycle * 0.6})`} opacity={1 - popCycle * 0.45}>
              <circle cx="-12" cy="-14" r="3.2" fill="#EC4899" />
              <circle cx="4" cy="-22" r="3" fill="#FACC15" />
              <rect x="-24" y="-6" width="6" height="3.5" rx="1" fill="#38BDF8" transform="rotate(25 -21 -4)" />
              <rect x="-4" y="-12" width="6" height="3.5" rx="1" fill="#22C55E" transform="rotate(-35 -1 -10)" />
              <path d="M-16 -22 Q-20 -30 -12 -32" fill="none" stroke="#A855F7" strokeWidth="2.2" strokeLinecap="round" />
            </g>

            {/* Head + Party Cone Hat */}
            <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
            <polygon points="-10,-49 10,-49 0,-74" fill="#EC4899" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="0" cy="-76" r="4.5" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
            <path d="M-8 -37 Q-5 -41 -2 -37 M2 -37 Q5 -41 8 -37" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M-7 -27 Q0 -20 7 -27 Z" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />
          </g>
        );
      }

      case '좋다': {
        const pulse = 1 + Math.sin(walkTime * 9) * 0.08;
        const heartY = -58 - ((walkTime * 22) % 18);
        return (
          <g transform={`translate(${hoverX}, ${-hoverBob})`}>
            <ellipse cx="0" cy="54" rx="22" ry="5" fill="#0F172A" opacity="0.22" />
            <line x1="-2" y1="14" x2="-13" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
            <ellipse cx="-10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
            <line x1="2" y1="14" x2="13" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
            <ellipse cx="16" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
            <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />

            {/* Giant double thumbs-up! */}
            <path d="M-1 -10 L-26 -14" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
            <g transform={`translate(-31, -15) scale(${pulse})`}>
              <rect x="-7" y="-5" width="13" height="11" rx="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
              <path d="M-1 -5 L-1 -15 Q2 -18 5 -14 L4 -5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" strokeLinejoin="round" />
            </g>
            <path d="M1 -10 L26 -14" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
            <g transform={`translate(31, -15) scale(${-pulse}, ${pulse})`}>
              <rect x="-7" y="-5" width="13" height="11" rx="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
              <path d="M-1 -5 L-1 -15 Q2 -18 5 -14 L4 -5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" strokeLinejoin="round" />
            </g>

            {/* Head */}
            <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
            <path d="M-2 -51 Q3 -60 8 -53" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
            <circle cx="-5.5" cy="-37" r="2.6" fill="#0F172A" />
            <circle cx="5.5" cy="-37" r="2.6" fill="#0F172A" />
            <circle cx="-6" cy="-38" r="1" fill="#FFFFFF" />
            <circle cx="5" cy="-38" r="1" fill="#FFFFFF" />
            <circle cx="-10.5" cy="-31" r="3" fill="#FDA4AF" />
            <circle cx="10.5" cy="-31" r="3" fill="#FDA4AF" />
            <path d="M-6 -28 Q0 -21 6 -28" fill="none" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />

            {/* Floating hearts */}
            <path
              d={`M-22 ${heartY} C-25 ${heartY - 5} -30 ${heartY} -22 ${heartY + 8} C-14 ${heartY} -19 ${heartY - 5} -22 ${heartY} Z`}
              fill="#F43F5E"
              stroke="#0F172A"
              strokeWidth="1.5"
            />
            <path
              d={`M22 ${heartY + 6} C19 ${heartY + 1} 14 ${heartY + 6} 22 ${heartY + 14} C30 ${heartY + 6} 25 ${heartY + 1} 22 ${heartY + 6} Z`}
              fill="#FB7185"
              stroke="#0F172A"
              strokeWidth="1.5"
            />
          </g>
        );
      }

      case '입학': {
        const march = Math.sin(walkTime * 9);
        return (
          <g transform={`translate(${hoverX}, ${-Math.abs(march) * 3.5})`}>
            <ellipse cx="0" cy="54" rx="22" ry="5" fill="#0F172A" opacity="0.22" />
            {/* Backpack behind torso */}
            <rect x="-15" y="-16" width="22" height="28" rx="6" fill="#EF4444" stroke="#0F172A" strokeWidth="2.8" />
            {/* Marching legs */}
            <line x1="-2" y1="14" x2={march * 13} y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
            <ellipse cx={march * 13 + 4} cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
            <line x1="2" y1="14" x2={-march * 13} y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
            <ellipse cx={-march * 13 + 4} cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
            {/* Torso + yellow name badge */}
            <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />
            <rect x="-4" y="-8" width="12" height="10" rx="2" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
            {/* Swinging marching arms */}
            <line x1="0" y1="-12" x2={-march * 14} y2="6" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
            <circle cx={-march * 14} cy="7" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <line x1="0" y1="-12" x2={march * 14} y2="6" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
            <circle cx={march * 14} cy="7" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            {/* Head + bright yellow school cap */}
            <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
            <path d="M-15 -42 Q0 -62 15 -42 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2.8" />
            <path d="M-15 -42 L24 -40 Q25 -36 14 -39 Z" fill="#EAB308" stroke="#0F172A" strokeWidth="2.2" />
            <circle cx="-4" cy="-35" r="2.2" fill="#0F172A" />
            <circle cx="6.5" cy="-35" r="2.2" fill="#0F172A" />
            <path d="M-4 -27 Q2 -22 7 -27" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        );
      }

      case '잊히다': {
        const tilt = Math.sin(walkTime * 4.5) * 7;
        const qBounce = Math.abs(Math.sin(walkTime * 5)) * 5;
        return (
          <g transform={`translate(${hoverX}, 0)`}>
            <ellipse cx="0" cy="54" rx="22" ry="5" fill="#0F172A" opacity="0.22" />
            <line x1="-2" y1="14" x2="-12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
            <ellipse cx="-9" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
            <line x1="2" y1="14" x2="12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
            <ellipse cx="15" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
            <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />

            {/* Left arm scratching head */}
            <path d="M-1 -12 Q-26 -24 -14 -45" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
            <circle cx="-13" cy="-46" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            {/* Right arm shrugging */}
            <path d="M1 -12 L18 -2 L27 -10" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
            <circle cx="28" cy="-11" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

            {/* Tilted confused head */}
            <g transform={`rotate(${tilt}, 0, -35)`}>
              <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
              <path d="M-2 -51 Q3 -60 8 -53" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
              <circle cx="-5.5" cy="-36" r="2.2" fill="#0F172A" />
              <circle cx="5.5" cy="-36" r="2.2" fill="#0F172A" />
              <circle cx="0" cy="-26" r="2.8" fill="none" stroke="#0F172A" strokeWidth="2.2" />
            </g>

            {/* Floating question marks */}
            <text
              x="-24"
              y={-60 - qBounce}
              fontSize="20"
              fontWeight="900"
              fill="#DC2626"
              stroke="#FFFFFF"
              strokeWidth="4"
              paintOrder="stroke fill"
            >
              ?
            </text>
            <text
              x="18"
              y={-64 + qBounce * 0.6}
              fontSize="24"
              fontWeight="900"
              fill="#EA580C"
              stroke="#FFFFFF"
              strokeWidth="4"
              paintOrder="stroke fill"
            >
              ?
            </text>
          </g>
        );
      }

      case '학교': {
        const jogA = Math.sin(walkTime * 11);
        const jogB = Math.sin(walkTime * 11 + 1.2);
        const bellSwing = Math.sin(walkTime * 16) * 14;
        return (
          <g transform={`translate(${hoverX * 0.8}, 0)`}>
            {/* Ringing school bell top-right */}
            <g transform={`translate(40, -64) rotate(${bellSwing})`}>
              <path
                d="M-10 8 Q-10 -8 0 -10 Q10 -8 10 8 L13 13 L-13 13 Z"
                fill="#FACC15"
                stroke="#0F172A"
                strokeWidth="2.4"
              />
              <circle cx="0" cy="15" r="3" fill="#B45309" stroke="#0F172A" strokeWidth="1.6" />
            </g>

            {/* Twin 1 */}
            <g transform={`translate(-27, ${-Math.abs(jogA) * 4}) scale(0.84)`}>
              <ellipse cx="0" cy="54" rx="19" ry="4.8" fill="#0F172A" opacity="0.2" />
              <rect x="-15" y="-16" width="20" height="26" rx="5" fill="#FACC15" stroke="#0F172A" strokeWidth="2.8" />
              <line x1="-2" y1="14" x2={jogA * 12} y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
              <ellipse cx={jogA * 12 + 4} cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
              <line x1="2" y1="14" x2={-jogA * 12} y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
              <ellipse cx={-jogA * 12 + 4} cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
              <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />
              <line x1="0" y1="-12" x2="-18" y2="-24" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
              <circle cx="-19" cy="-25" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <line x1="0" y1="-12" x2="18" y2="2" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
              <circle cx="18" cy="3" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
              <path d="M-2 -51 Q3 -60 8 -53" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
              <circle cx="-4" cy="-36" r="2.2" fill="#0F172A" />
              <circle cx="6" cy="-36" r="2.2" fill="#0F172A" />
              <path d="M-4 -28 Q1 -23 6 -28" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
            </g>

            {/* Twin 2 */}
            <g transform={`translate(24, ${-Math.abs(jogB) * 4}) scale(0.84)`}>
              <ellipse cx="0" cy="54" rx="19" ry="4.8" fill="#0F172A" opacity="0.2" />
              <rect x="-15" y="-16" width="20" height="26" rx="5" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.8" />
              <line x1="-2" y1="14" x2={jogB * 12} y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
              <ellipse cx={jogB * 12 + 4} cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
              <line x1="2" y1="14" x2={-jogB * 12} y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
              <ellipse cx={-jogB * 12 + 4} cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
              <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />
              <line x1="0" y1="-12" x2="18" y2="-24" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
              <circle cx="19" cy="-25" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <line x1="0" y1="-12" x2="-18" y2="2" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
              <circle cx="-18" cy="3" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
              <path d="M-2 -51 Q3 -60 8 -53" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
              <circle cx="-4" cy="-36" r="2.2" fill="#0F172A" />
              <circle cx="6" cy="-36" r="2.2" fill="#0F172A" />
              <path d="M-4 -28 Q1 -23 6 -28" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>
        );
      }

      case '국밥': {
        const slurpA = Math.sin(walkTime * 9);
        const slurpB = Math.sin(walkTime * 9 + Math.PI * 0.6);
        const steam = (walkTime * 16) % 14;
        return (
          <g transform={`translate(${hoverX * 0.7}, 0)`}>
            {[
              { x: -29, slurp: slurpA, flip: 1 },
              { x: 29, slurp: slurpB, flip: -1 },
            ].map((twin, idx) => (
              <g key={idx} transform={`translate(${twin.x}, 0) scale(${twin.flip * 0.84}, 0.84)`}>
                <ellipse cx="0" cy="54" rx="20" ry="4.8" fill="#0F172A" opacity="0.2" />
                <line x1="-2" y1="14" x2="-12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
                <ellipse cx="-9" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
                <line x1="2" y1="14" x2="12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
                <ellipse cx="15" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
                <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />

                {/* Arm holding steaming ttukbaegi bowl */}
                <path d="M-1 -10 L14 4" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
                <g transform="translate(17, 4)">
                  <path d="M-13 -4 L13 -4 Q11 10 0 11 Q-11 10 -13 -4 Z" fill="#334155" stroke="#0F172A" strokeWidth="2.2" />
                  <ellipse cx="0" cy="-4" rx="12" ry="3.5" fill="#F97316" stroke="#0F172A" strokeWidth="1.6" />
                  {/* Steam wisps */}
                  <path
                    d={`M-4 ${-9 - steam * 0.5} Q-7 ${-14 - steam * 0.5} -3 ${-18 - steam * 0.5}`}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M4 ${-10 - steam * 0.6} Q7 ${-15 - steam * 0.6} 3 ${-19 - steam * 0.6}`}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Arm lifting spoon toward mouth */}
                <path
                  d={`M1 -12 L${10 - slurpA * 3} ${-22 + twin.slurp * 5}`}
                  stroke="#0F172A"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                />
                <circle cx={10 - slurpA * 3} cy={-22 + twin.slurp * 5} r="3.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

                {/* Head */}
                <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
                <path d="M-2 -51 Q3 -60 8 -53" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
                <path d="M-8 -37 Q-5 -40 -2 -37 M2 -37 Q5 -40 8 -37" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="-10" cy="-31" r="3" fill="#FDA4AF" />
                <circle cx="10" cy="-31" r="3" fill="#FDA4AF" />
                <circle cx="2" cy="-26" r="3.2" fill="#991B1B" stroke="#0F172A" strokeWidth="1.8" />
              </g>
            ))}
          </g>
        );
      }

      case '잡자': {
        const leapA = Math.abs(Math.sin(walkTime * 9)) * 7;
        const leapB = Math.abs(Math.sin(walkTime * 9 + 1.1)) * 7;
        const starX = Math.sin(walkTime * 5) * 6;
        const starY = -68 + Math.cos(walkTime * 7) * 4;
        return (
          <g transform={`translate(${hoverX * 0.7}, 0)`}>
            {/* Target fluttering golden star */}
            <polygon
              points="0,-10 3,-3 10,-3 4,2 6,9 0,5 -6,9 -4,2 -10,-3 -3,-3"
              fill="#FACC15"
              stroke="#0F172A"
              strokeWidth="2"
              transform={`translate(${starX}, ${starY}) rotate(${Math.sin(walkTime * 8) * 18})`}
            />

            {/* Twin 1 swinging net upward */}
            <g transform={`translate(-28, ${-leapA}) scale(0.84)`}>
              <ellipse cx="0" cy="54" rx="19" ry="4.8" fill="#0F172A" opacity="0.2" />
              <line x1="-2" y1="14" x2="-12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
              <ellipse cx="-9" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
              <line x1="2" y1="14" x2="12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
              <ellipse cx="15" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
              <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />
              <line x1="0" y1="-12" x2="-16" y2="4" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
              <circle cx="-16" cy="5" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <line x1="1" y1="-12" x2="18" y2="-32" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
              {/* Butterfly net */}
              <line x1="18" y1="-32" x2="26" y2="-56" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
              <ellipse cx="27" cy="-64" rx="10" ry="6" fill="#E0F2FE" fillOpacity="0.7" stroke="#0284C7" strokeWidth="2.5" />
              <circle cx="18" cy="-32" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
              <path d="M-2 -51 Q3 -60 8 -53" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
              <circle cx="-4" cy="-36" r="2.2" fill="#0F172A" />
              <circle cx="6" cy="-36" r="2.2" fill="#0F172A" />
              <path d="M-5 -27 Q1 -21 6 -27" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
            </g>

            {/* Twin 2 reaching out to catch */}
            <g transform={`translate(28, ${-leapB}) scale(-0.84, 0.84)`}>
              <ellipse cx="0" cy="54" rx="19" ry="4.8" fill="#0F172A" opacity="0.2" />
              <line x1="-2" y1="14" x2="-12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
              <ellipse cx="-9" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
              <line x1="2" y1="14" x2="12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
              <ellipse cx="15" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
              <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />
              <line x1="0" y1="-12" x2="-16" y2="4" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
              <circle cx="-16" cy="5" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <line x1="1" y1="-12" x2="20" y2="-36" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
              <circle cx="21" cy="-37" r="4.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
              <path d="M-2 -51 Q3 -60 8 -53" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
              <circle cx="-4" cy="-36" r="2.2" fill="#0F172A" />
              <circle cx="6" cy="-36" r="2.2" fill="#0F172A" />
              <path d="M-5 -27 Q1 -21 6 -27" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>
        );
      }

      case '신고': {
        // Twin cloned J-men putting on / lacing bright chunky sneakers!
        const tugA = Math.sin(walkTime * 8) * 4;
        const tugB = Math.cos(walkTime * 8) * 4;
        return (
          <g transform={`translate(${hoverX * 0.7}, 0)`}>
            {/* Twin 1 (Left): pulling a bright RED sneaker onto his raised foot */}
            <g transform="translate(-31, 2) scale(0.84)">
              <ellipse cx="0" cy="54" rx="22" ry="5" fill="#0F172A" opacity="0.22" />
              {/* Grounded foot already wearing sneaker */}
              <line x1="-4" y1="14" x2="-12" y2="45" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
              <g transform="translate(-8, 45) scale(0.75)">
                <ChunkySneakerSvg color="#EF4444" />
              </g>
              {/* Raised leg slipping on shoe */}
              <path d="M2 14 L18 22 L14 34" fill="none" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
              <g transform={`translate(${18 + tugA * 0.4}, ${35 - Math.abs(tugA) * 0.6}) rotate(-12) scale(0.95)`}>
                <ChunkySneakerSvg color="#EF4444" />
              </g>
              {/* Slight forward lean torso */}
              <path d="M-3 -18 Q4 -2 0 15" fill="none" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />
              {/* Both hands reaching down to pull shoe on */}
              <path d="M1 -10 L12 10 L14 25" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" />
              <circle cx="14" cy="26" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <path d="M-2 -10 L2 12 L7 28" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" />
              <circle cx="7" cy="29" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              {/* Head */}
              <circle cx="-2" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
              <path d="M-4 -51 Q1 -60 6 -53" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
              <circle cx="-4" cy="-35" r="2.2" fill="#0F172A" />
              <circle cx="6" cy="-35" r="2.2" fill="#0F172A" />
              <path d="M-4 -27 Q2 -22 7 -27" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
              {/* Motion arcs around sneaker */}
              <path d="M35 28 Q41 33 36 40" fill="none" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
            </g>

            {/* Twin 2 (Right): putting on a bright BLUE sneaker */}
            <g transform="translate(31, 2) scale(-0.84, 0.84)">
              <ellipse cx="0" cy="54" rx="22" ry="5" fill="#0F172A" opacity="0.22" />
              <line x1="-4" y1="14" x2="-12" y2="45" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
              <g transform="translate(-8, 45) scale(0.75)">
                <ChunkySneakerSvg color="#2563EB" />
              </g>
              <path d="M2 14 L18 22 L14 34" fill="none" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
              <g transform={`translate(${18 + tugB * 0.4}, ${35 - Math.abs(tugB) * 0.6}) rotate(-12) scale(0.95)`}>
                <ChunkySneakerSvg color="#2563EB" />
              </g>
              <path d="M-3 -18 Q4 -2 0 15" fill="none" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />
              <path d="M1 -10 L12 10 L14 25" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" />
              <circle cx="14" cy="26" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <path d="M-2 -10 L2 12 L7 28" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" />
              <circle cx="7" cy="29" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <circle cx="-2" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
              <path d="M-4 -51 Q1 -60 6 -53" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
              <circle cx="-4" cy="-35" r="2.2" fill="#0F172A" />
              <circle cx="6" cy="-35" r="2.2" fill="#0F172A" />
              <path d="M-4 -27 Q2 -22 7 -27" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M35 28 Q41 33 36 40" fill="none" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          </g>
        );
      }

      case '갈등': {
        const pull = Math.sin(walkTime * 14) * 3.5;
        return (
          <g transform={`translate(${hoverX * 0.6}, 0)`}>
            {/* Tug-of-war rope */}
            <line
              x1={-20 + pull}
              y1="-2"
              x2={20 + pull}
              y2="-2"
              stroke="#B45309"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Electric conflict lightning bolt between them */}
            <polygon
              points="0,-58 -8,-40 -1,-40 -6,-22 9,-44 1,-44"
              fill="#FACC15"
              stroke="#0F172A"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {[
              { x: -32 + pull, flip: 1 },
              { x: 32 + pull, flip: -1 },
            ].map((twin, idx) => (
              <g key={idx} transform={`translate(${twin.x}, 0) scale(${twin.flip * 0.84}, 0.84)`}>
                <ellipse cx="0" cy="54" rx="20" ry="4.8" fill="#0F172A" opacity="0.2" />
                <line x1="-2" y1="14" x2="-15" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
                <ellipse cx="-12" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
                <line x1="2" y1="14" x2="14" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
                <ellipse cx="17" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
                {/* Leaning back pulling rope */}
                <line x1="-6" y1="-18" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />
                <line x1="-4" y1="-8" x2="18" y2="-2" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
                <circle cx="18" cy="-2" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
                <circle cx="-7" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
                <path d="M-9 -51 Q-4 -60 1 -53" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
                {/* Angry glare */}
                <path d="M-11 -42 L-2 -38 M4 -38 L10 -42" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="-5" cy="-35" r="2.2" fill="#0F172A" />
                <circle cx="5" cy="-35" r="2.2" fill="#0F172A" />
                <path d="M-7 -25 Q0 -30 7 -25" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
              </g>
            ))}
          </g>
        );
      }

      case '할 수': {
        const pump = Math.abs(Math.sin(walkTime * 8)) * 5;
        return (
          <g transform={`translate(${hoverX * 0.7}, ${-pump * 0.5})`}>
            {[
              { x: -29, cape: '#7C3AED', flip: 1 },
              { x: 29, cape: '#F59E0B', flip: -1 },
            ].map((twin, idx) => (
              <g key={idx} transform={`translate(${twin.x}, 0) scale(${twin.flip * 0.84}, 0.84)`}>
                <ellipse cx="0" cy="54" rx="20" ry="4.8" fill="#0F172A" opacity="0.2" />
                {/* Hero cape */}
                <path
                  d={`M-2 -14 L-22 ${20 + pump * 0.5} L0 14 Z`}
                  fill={twin.cape}
                  stroke="#0F172A"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <line x1="-2" y1="14" x2="-12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
                <ellipse cx="-9" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
                <line x1="2" y1="14" x2="12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
                <ellipse cx="15" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
                <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />

                {/* Flexing superhero arms */}
                <path d="M-1 -12 L-16 -10 L-18 -28" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="-18" cy="-29" r="4.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
                <path d="M1 -12 L16 -10 L18 -28" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="18" cy="-29" r="4.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

                {/* Confident smiling head */}
                <circle cx="0" cy="-35" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
                <path d="M-2 -51 Q3 -60 8 -53" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
                <circle cx="-4.5" cy="-36" r="2.3" fill="#0F172A" />
                <circle cx="5.5" cy="-36" r="2.3" fill="#0F172A" />
                <path d="M-6 -28 Q0 -21 6 -28" fill="none" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
              </g>
            ))}
            {/* Star burst overhead */}
            <polygon
              points="0,-74 4,-64 14,-64 6,-57 9,-47 0,-53 -9,-47 -6,-57 -14,-64 -4,-64"
              fill="#FACC15"
              stroke="#0F172A"
              strokeWidth="2"
              transform={`scale(${0.85 + Math.sin(walkTime * 10) * 0.12})`}
            />
          </g>
        );
      }
    }
  };

  return (
    <svg
      viewBox="-92 -92 184 156"
      className="w-full h-full overflow-visible drop-shadow-[0_6px_12px_rgba(15,23,42,0.28)]"
      aria-hidden="true"
    >
      {renderScene()}
    </svg>
  );
};
