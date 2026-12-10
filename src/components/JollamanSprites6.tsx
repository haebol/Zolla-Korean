import React from 'react';

export type Batchim2Key = 'ㄲ' | 'ㅅ' | 'ㅈ' | 'ㅊ' | 'ㅋ' | 'ㅌ' | 'ㅆ' | 'ㅍ';

/**
 * Dynamic Scenic Backdrop for Jollaman 6 — "끝소리 3대장 변신쇼 ([ㄱ] · [ㄷ] · [ㅂ])"
 * Features twilight city walk mode + 8 word-matched comic movie sets for ㅋ ~ ㅍ.
 */
export const Batchim2Backdrop: React.FC<{
  activeChar: Batchim2Key;
  isWalkingMode: boolean;
  walkTime: number;
  scrollOffset?: number;
  kkIndoorKitchen?: boolean;
  hideKieukSign?: boolean;
}> = ({
  activeChar,
  isWalkingMode,
  walkTime,
  scrollOffset = 0,
  kkIndoorKitchen = false,
  hideKieukSign = false,
}) => {
  const wrap = (x: number, span = 1100) => (((x - scrollOffset * 0.28) % span) + span) % span - 50;

  if (isWalkingMode) {
    return (
      <g>
        <defs>
          <linearGradient id="b6CitySky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#312E81" />
            <stop offset="65%" stopColor="#7E22CE" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
        </defs>
        <rect x="0" y="-80" width="1000" height="625" fill="url(#b6CitySky)" />

        {[95, 235, 415, 585, 730, 910].map((sx, idx) => (
          <circle
            key={sx}
            cx={sx}
            cy={108 + (idx % 3) * 22}
            r="2.2"
            fill="#FEF08A"
            opacity={0.45 + Math.abs(Math.sin(walkTime * 3 + idx)) * 0.5}
          />
        ))}
        <circle cx="875" cy="148" r="24" fill="#FEF08A" />
        <circle cx="886" cy="142" r="21" fill="#581C87" />

        {[
          { x: 30, w: 85, h: 155, fill: '#3B0764' },
          { x: 130, w: 96, h: 195, fill: '#1E1B4B' },
          { x: 245, w: 78, h: 135, fill: '#312E81' },
          { x: 350, w: 110, h: 175, fill: '#1E1B4B' },
          { x: 500, w: 88, h: 150, fill: '#3B0764' },
          { x: 610, w: 105, h: 205, fill: '#1E1B4B' },
          { x: 740, w: 84, h: 140, fill: '#312E81' },
          { x: 855, w: 105, h: 170, fill: '#3B0764' },
        ].map((b, idx) => (
          <g key={b.x}>
            <rect x={b.x} y={352 - b.h} width={b.w} height={b.h} rx="3" fill={b.fill} />
            {[0, 1, 2].map((row) =>
              [0, 1].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={b.x + 14 + col * 26}
                  y={352 - b.h + 18 + row * 28}
                  width="14"
                  height="16"
                  rx="2"
                  fill={(idx + row + col) % 3 === 0 ? '#94A3B8' : '#FDE047'}
                  opacity={(idx + row + col) % 3 === 0 ? 0.35 : 0.9}
                />
              ))
            )}
          </g>
        ))}

        {[215, 785].map((lx) => (
          <g key={lx} transform={`translate(${lx}, 352)`}>
            <rect x="-3.5" y="-125" width="7" height="125" fill="#475569" />
            <circle cx="0" cy="-128" r="10" fill="#FEF08A" />
            <circle cx="0" cy="-128" r="22" fill="#FDE047" opacity="0.22" />
          </g>
        ))}

        <rect x="0" y="346" width="1000" height="20" fill="#94A3B8" />
        <rect x="0" y="366" width="1000" height="182" fill="#334155" />
        <rect x="0" y="366" width="1000" height="46" fill="#475569" />
        <line x1="0" y1="366" x2="1000" y2="366" stroke="#CBD5E1" strokeWidth="2.5" />
        {[120, 260, 400, 540, 680, 820].map((cx) => (
          <rect key={cx} x={cx} y="384" width="68" height="10" rx="4" fill="#F8FAFC" opacity="0.82" />
        ))}
      </g>
    );
  }

  // ㄲ (밖) Outdoor Phase: Jollaman's Kitchen Cutaway on Left -> Snowy Winter Outside + Shortened Truck on Right
  if (activeChar === 'ㄲ' && !kkIndoorKitchen) {
    return (
      <g>
        <defs>
          <linearGradient id="b6FreezeSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="55%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#93C5FD" />
          </linearGradient>
        </defs>
        <rect x="0" y="-80" width="1000" height="448" fill="url(#b6FreezeSky)" />

        {/* Falling snowflakes outside (x > 335) */}
        {Array.from({ length: 24 }).map((_, idx) => {
          const sx = 340 + ((idx * 43 + walkTime * 85) % 650);
          const sy = ((idx * 53 + walkTime * 115) % 345);
          return (
            <circle
              key={idx}
              cx={sx}
              cy={sy}
              r={idx % 3 === 0 ? 4.2 : 2.6}
              fill="#FFFFFF"
              opacity={0.8}
            />
          );
        })}

        {/* LEFT FOREGROUND HOUSE: Jollaman's Cozy Kitchen Interior (x = 16..338) */}
        <g>
          <polygon points="4,182 178,154 348,182" fill="#EF4444" stroke="#991B1B" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M12 180 Q178 154 340 180" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />

          <rect x="16" y="182" width="322" height="186" fill="#F8FAFC" stroke="#475569" strokeWidth="3.5" />
          {[214, 246, 278, 310, 342].map((ty) => (
            <line key={`k2h-${ty}`} x1="18" y1={ty} x2="336" y2={ty} stroke="#E2E8F0" strokeWidth="1.5" />
          ))}
          {[68, 120, 172, 224, 276].map((tx) => (
            <line key={`k2v-${tx}`} x1={tx} y1="184" x2={tx} y2="366" stroke="#E2E8F0" strokeWidth="1.5" />
          ))}

          <g opacity="0.72">
            <rect x="28" y="216" width="96" height="7" rx="2" fill="#B45309" />
            <rect x="38" y="196" width="14" height="20" rx="3" fill="#EF4444" />
            <rect x="62" y="198" width="14" height="18" rx="3" fill="#38BDF8" />
            <rect x="86" y="194" width="16" height="22" rx="3" fill="#FACC15" />
            <rect x="26" y="294" width="84" height="74" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
            <rect x="22" y="288" width="92" height="8" rx="2" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
            <rect x="150" y="200" width="66" height="54" rx="5" fill="#BAE6FD" stroke="#64748B" strokeWidth="3" />
            <line x1="183" y1="200" x2="183" y2="254" stroke="#FFFFFF" strokeWidth="2.5" />
            <line x1="150" y1="227" x2="216" y2="227" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>
        </g>

        {/* Snowdrifts & Snowy Street Outside + Glossy Kitchen Floor Inside */}
        <path d="M338 358 Q510 330 690 350 T1000 340 L1000 368 L338 368 Z" fill="#E0F2FE" />
        <rect x="0" y="368" width="338" height="180" fill="#F0F9FF" />
        <rect x="338" y="368" width="662" height="180" fill="#BAE6FD" />
        <rect x="338" y="368" width="662" height="44" fill="#E0F2FE" />
        <line x1="0" y1="368" x2="1000" y2="368" stroke="#7DD3FC" strokeWidth="3.2" />

        {/* Unified Big Word Highlight: "밖" in right blue winter sky */}
        <g transform="translate(868, 206)">
          <BatchimWordHighlightSignSvg target="밖" fontSize={42} scale={1.12} />
        </g>
      </g>
    );
  }

  // ㅅ (옷): Sleek Black & White Chef Contest Waiting Locker & Dressing Room!
  if (activeChar === 'ㅅ') {
    return (
      <g>
        <defs>
          <linearGradient id="b6DressingWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#F8FAFC" />
          </linearGradient>
        </defs>
        <rect x="0" y="-80" width="1000" height="448" fill="url(#b6DressingWall)" />
        {/* Crisp B&W Vertical Studio Panels (y >= 182 so balloon zone stays clean) */}
        <g opacity="0.45">
          <rect x="42" y="188" width="150" height="180" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <line x1="92" y1="188" x2="92" y2="368" stroke="#475569" strokeWidth="2" />
          <line x1="142" y1="188" x2="142" y2="368" stroke="#475569" strokeWidth="2" />
          {/* Full-length Dressing Mirror on Right */}
          <g transform="translate(650, 186)">
            <rect x="-44" y="0" width="88" height="182" rx="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
            <rect x="-36" y="8" width="72" height="166" rx="8" fill="#E0F2FE" stroke="#94A3B8" strokeWidth="2" />
            <line x1="-22" y1="42" x2="14" y2="78" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
            <line x1="-22" y1="62" x2="-4" y2="80" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.75" />
          </g>
          {/* Contest Locker Sign (Right Open Space Next to Mirror/Door) */}
          <g transform="translate(835, 228)">
            <rect x="-74" y="-18" width="148" height="36" rx="8" fill="#0F172A" stroke="#FACC15" strokeWidth="2.5" />
            <text x="0" y="5.5" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFFFFF">
              흑백요리사 대기실
            </text>
          </g>
        </g>

        {/* Sleek Modern White & Slate Studio Floor */}
        <rect x="0" y="368" width="1000" height="180" fill="#F1F5F9" />
        {[140, 320, 500, 680, 860].map((fx) => (
          <line key={`sx-${fx}`} x1={fx} y1="368" x2={fx + (fx - 500) * 0.25} y2="548" stroke="#CBD5E1" strokeWidth="1.8" />
        ))}
        <line x1="0" y1="368" x2="1000" y2="368" stroke="#0F172A" strokeWidth="3.5" />
      </g>
    );
  }

  // Shared Black & White Culinary Contest Arena for ㅈ (빚다) -> ㅆ (있다) -> ㅍ (높다)!
  if (activeChar === 'ㅈ' || activeChar === 'ㅆ' || activeChar === 'ㅍ') {
    const isFinale = activeChar === 'ㅍ';
    const flamePulse = 1 + Math.sin(walkTime * 22) * 0.14;
    const renderGasFlame = (fx: number, fy: number) => (
      <g key={`gas-${fx}`} transform={`translate(${fx}, ${fy})`}>
        <rect x="-24" y="-6" width="48" height="6" rx="2" fill="#334155" stroke="#0F172A" strokeWidth="1.8" />
        <g transform={`scale(1, ${flamePulse})`}>
          {[-14, -5, 5, 14].map((bx) => (
            <path
              key={bx}
              d={`M${bx - 4} -6 Q${bx} -22 ${bx + 4} -6 Z`}
              fill="#38BDF8"
              stroke="#0284C7"
              strokeWidth="1.2"
            />
          ))}
          {[-10, 0, 10].map((bx) => (
            <path key={`c-${bx}`} d={`M${bx - 2.5} -6 Q${bx} -15 ${bx + 2.5} -6 Z`} fill="#FEF08A" />
          ))}
        </g>
      </g>
    );

    return (
      <g>
        <defs>
          <linearGradient id="b6ArenaBg" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="48%" stopColor="#1E293B" />
            <stop offset="52%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#F8FAFC" />
          </linearGradient>
        </defs>
        <rect x="0" y="-80" width="1000" height="448" fill="url(#b6ArenaBg)" />

        {/* Dramatic Arena Spotlights */}
        <polygon
          points={isFinale ? '260,-80 540,-80 640,368 180,368' : '220,-80 430,-80 520,368 140,368'}
          fill={isFinale ? '#FDE047' : '#FEF9C3'}
          opacity={isFinale ? 0.22 : 0.15}
        />

        {/* LARGE UPPER WALL MARGIN BANNERS: 백수저 & 흑수저 (translucent like ㅅ waiting-room banner) */}
        {activeChar !== 'ㅈ' && (
          <g opacity="0.45">
            <g transform="translate(242, 168)">
              <rect x="-98" y="-24" width="196" height="48" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
              <text x="0" y="9" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0F172A">
                백수저
              </text>
            </g>
            <g transform="translate(758, 168)">
              <rect x="-98" y="-24" width="196" height="48" rx="8" fill="#0F172A" stroke="#FACC15" strokeWidth="3.5" />
              <text x="0" y="9" textAnchor="middle" fontSize="24" fontWeight="900" fill="#FFFFFF">
                흑수저
              </text>
            </g>
          </g>
        )}

        {/* Distant Rival Black-Chef Station on Far Right */}
        <g opacity="0.46" transform="translate(868, 306)">
          <circle cx="0" cy="-42" r="13" fill="#0F172A" />
          <path d="M-12 -55 L12 -55 L10 -76 L-10 -76 Z" fill="#0F172A" />
          <path d="M-15 -28 L15 -28 L18 0 L-18 0 Z" fill="#0F172A" />
        </g>

        {/* FULL-WIDTH STAINLESS STEEL CONTEST PREP TABLE + LIT GAS BURNERS + S-BOX PROPS! */}
        <g>
          {/* Left counter span (present in ㅈ, ㅆ, ㅍ) */}
          <rect x="14" y="314" width={isFinale ? 302 : 972} height="54" rx="4" fill="#CBD5E1" stroke="#334155" strokeWidth="3" />
          <rect x="8" y="306" width={isFinale ? 314 : 984} height="12" rx="4" fill="#F8FAFC" stroke="#0F172A" strokeWidth="3" />
          {/* Control knobs on front stainless panel */}
          {(isFinale ? [48, 86, 124, 240, 278] : [48, 86, 190, 228, 560, 598, 760, 798, 910]).map((kx) => (
            <circle key={`knob-${kx}`} cx={kx} cy="334" r="5" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
          ))}

          {/* Right counter span for ㅍ (leaving clean runway x=322..566 for ㅍ -> ㅂ table) */}
          {isFinale && (
            <>
              <rect x="566" y="314" width="420" height="54" rx="4" fill="#CBD5E1" stroke="#334155" strokeWidth="3" />
              <rect x="560" y="306" width="432" height="12" rx="4" fill="#F8FAFC" stroke="#0F172A" strokeWidth="3" />
              {[604, 642, 740, 778, 890, 928].map((kx) => (
                <circle key={`rknob-${kx}`} cx={kx} cy="334" r="5" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
              ))}
            </>
          )}

          {/* Lit Gas Burners ("가스불") sizzling along the full-width counter */}
          {renderGasFlame(102, 306)}
          {activeChar === 'ㅈ' ? renderGasFlame(430, 306) : isFinale ? renderGasFlame(210, 306) : renderGasFlame(526, 306)}
          {renderGasFlame(765, 306)}
          {renderGasFlame(885, 306)}

          {/* Giant Radish from ㅌ & ㅊ Flower & Utensils from ㅅ Box Placed Prominently on Counter! */}
          {/* Left Counter Props: Giant Radish + Pink ㅊ Flower + Ladle & Spatula */}
          <g transform="translate(88, 294) rotate(-82) scale(0.46)">
            <path d="M-38 14 Q-52 66 0 104 Q52 66 38 14 Q0 -2 -38 14 Z" fill="#F8FAFC" stroke="#334155" strokeWidth="4.5" />
            <path d="M0 0 Q-28 -44 -50 -28 M0 0 Q28 -44 50 -28 M0 0 L0 -56" fill="none" stroke="#15803D" strokeWidth="8" strokeLinecap="round" />
            <circle cx="-44" cy="-30" r="14" fill="#22C55E" />
            <circle cx="44" cy="-30" r="14" fill="#22C55E" />
            <circle cx="0" cy="-54" r="15" fill="#4ADE80" />
          </g>
          {/* Pink ㅊ Flower in Vase/Tray on Counter */}
          <g transform="translate(154, 274)">
            <path d="M0 32 L0 0" stroke="#15803D" strokeWidth="5" strokeLinecap="round" />
            <rect x="-12" y="16" width="24" height="16" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.2" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={`cf-${deg}`}
                cx={Math.cos((deg * Math.PI) / 180) * 14}
                cy={Math.sin((deg * Math.PI) / 180) * 14}
                rx="9"
                ry="6.5"
                transform={`rotate(${deg}, ${Math.cos((deg * Math.PI) / 180) * 14}, ${Math.sin((deg * Math.PI) / 180) * 14})`}
                fill="#F43F5E"
                stroke="#881337"
                strokeWidth="1.8"
              />
            ))}
            <circle cx="0" cy="0" r="10.5" fill="#FEF08A" stroke="#B45309" strokeWidth="2" />
            <text x="0" y="4.5" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#E11D48">ㅊ</text>
          </g>

          {/* Right Counter Props: Ladle ("국자"), Spatula ("뒤집개"), Radish & Flower (Larva oversized!) */}
          <g transform="translate(658, 298) rotate(-18) scale(1.35)">
            <line x1="-26" y1="0" x2="10" y2="0" stroke="#334155" strokeWidth="4.8" strokeLinecap="round" />
            <path d="M8 -2 Q22 14 30 -2 Q22 -8 8 -2 Z" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2.4" />
          </g>
          <g transform="translate(742, 298) rotate(12) scale(1.35)">
            <line x1="-24" y1="0" x2="6" y2="0" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="6" y="-9" width="20" height="18" rx="3" fill="#F1F5F9" stroke="#0F172A" strokeWidth="2.4" />
            <line x1="12" y1="-5" x2="12" y2="5" stroke="#475569" strokeWidth="1.8" />
            <line x1="19" y1="-5" x2="19" y2="5" stroke="#475569" strokeWidth="1.8" />
          </g>
          {/* Decorative Steamer Pot on Right Counter during ㅆ (active steamer is used directly in ㅈ & ㅍ) */}
          {activeChar === 'ㅆ' && (
            <g transform="translate(848, 306)">
              <rect x="-36" y="-42" width="72" height="42" rx="6" fill="#E2E8F0" stroke="#0F172A" strokeWidth="3" />
              <rect x="-40" y="-48" width="80" height="8" rx="3" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2.6" />
              <ellipse cx="-42" cy="-30" rx="6" ry="4" fill="none" stroke="#0F172A" strokeWidth="2.5" />
              <ellipse cx="42" cy="-30" rx="6" ry="4" fill="none" stroke="#0F172A" strokeWidth="2.5" />
            </g>
          )}
        </g>

        {/* Sleek Checkered Contest Floor */}
        <rect x="0" y="368" width="1000" height="180" fill={isFinale ? '#1E293B' : '#F8FAFC'} />
        {isFinale ? (
          <>
            <rect x="0" y="368" width="1000" height="46" fill="#7F1D1D" />
            <line x1="0" y1="368" x2="1000" y2="368" stroke="#FACC15" strokeWidth="3.5" />
            <line x1="0" y1="414" x2="1000" y2="414" stroke="#FACC15" strokeWidth="3" />
          </>
        ) : (
          <>
            {Array.from({ length: 10 }).map((_, idx) => (
              <rect key={idx} x={idx * 100} y="368" width="50" height="180" fill="#1E293B" opacity="0.12" />
            ))}
            <line x1="0" y1="368" x2="1000" y2="368" stroke="#0F172A" strokeWidth="3.5" />
          </>
        )}
      </g>
    );
  }

  // ㅊ (꽃): Endless Blooming Flower Field Meadow!
  if (activeChar === 'ㅊ') {
    return (
      <g>
        <defs>
          <linearGradient id="b6GardenSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#FCE7F3" />
          </linearGradient>
        </defs>
        <rect x="0" y="-80" width="1000" height="440" fill="url(#b6GardenSky)" />
        {[165, 490, 815].map((cx, idx) => (
          <g key={cx} transform={`translate(${wrap(cx)}, ${186 + (idx % 2) * 14})`} opacity="0.72">
            <circle cx="-18" cy="6" r="15" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="21" fill="#FFFFFF" />
            <circle cx="20" cy="6" r="15" fill="#FFFFFF" />
          </g>
        ))}
        {/* Rolling green meadow hills filled with distant flower dots */}
        <path d="M0 320 Q250 264 520 318 T1000 300 L1000 368 L0 368 Z" fill="#86EFAC" />
        {[
          { x: 65, y: 312, c: '#F472B6' }, { x: 120, y: 302, c: '#FACC15' }, { x: 180, y: 315, c: '#FB7185' },
          { x: 245, y: 298, c: '#C084FC' }, { x: 310, y: 310, c: '#F472B6' }, { x: 380, y: 318, c: '#FACC15' },
          { x: 560, y: 316, c: '#FB7185' }, { x: 630, y: 308, c: '#C084FC' }, { x: 700, y: 314, c: '#FACC15' },
          { x: 775, y: 304, c: '#F472B6' }, { x: 845, y: 312, c: '#38BDF8' }, { x: 925, y: 306, c: '#FB7185' },
        ].map((dot, idx) => (
          <circle key={`hill-fl-${idx}`} cx={dot.x} cy={dot.y} r="5.5" fill={dot.c} opacity="0.34" />
        ))}
        {/* Lush Garden Grass Ground */}
        <rect x="0" y="346" width="1000" height="202" fill="#22C55E" />
        <rect x="0" y="366" width="1000" height="44" fill="#4ADE80" opacity="0.78" />
        <line x1="0" y1="368" x2="1000" y2="368" stroke="#15803D" strokeWidth="2.5" opacity="0.45" />
      </g>
    );
  }

  // ㅋ (부엌) & ㄲ Indoor Start: Upgraded Modern Kitchen! (Upper sky/wall y < 182 kept clean for balloons & ribbon knots)
  if (activeChar === 'ㅋ' || (activeChar === 'ㄲ' && kkIndoorKitchen)) {
    const showExitDoorway = activeChar === 'ㄲ' && kkIndoorKitchen;
    return (
      <g>
        <defs>
          <linearGradient id="b6KitchenUpperWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EFF6FF" />
            <stop offset="65%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#F1F5F9" />
          </linearGradient>
          <linearGradient id="b6KitchenFridge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
          <linearGradient id="b6KitchenFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="42%" stopColor="#F0F9FF" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
        </defs>

        {/* Clean Soft Kitchen Wall (top zone kept clear for floating balloons & ribbons) */}
        <rect x="0" y="-80" width={showExitDoorway ? 595 : 1000} height="292" fill="url(#b6KitchenUpperWall)" />
        {/* Glazed Tile Lower Backsplash (y = 212..368) */}
        <rect x="0" y="212" width={showExitDoorway ? 595 : 1000} height="156" fill="#FFFFFF" />
        {Array.from({ length: showExitDoorway ? 11 : 18 }).map((_, c) => (
          <line key={`kv-${c}`} x1={c * 58} y1="212" x2={c * 58} y2="368" stroke="#E2E8F0" strokeWidth="1.6" />
        ))}
        {[244, 276, 308, 340].map((ry) => (
          <line key={`kh-${ry}`} x1="0" y1={ry} x2={showExitDoorway ? 595 : 1000} y2={ry} stroke="#E2E8F0" strokeWidth="1.6" />
        ))}
        {/* Soft Modern Trim Rail separating Upper Wall & Tile Backsplash */}
        <rect x="0" y="207" width={showExitDoorway ? 595 : 1000} height="7" fill="#CBD5E1" opacity="0.65" />

        {/* Muted Background Kitchen Furniture & Appliances (opacity lowered so foreground action pops) */}
        <g opacity="0.42">
          {/* Left Kitchen Spice Shelf + Hanging Utensils (x = 58..228, y >= 184 -> safely below [ㄱ] ribbon!) */}
          <g transform="translate(58, 212)">
            <rect x="0" y="0" width="170" height="9" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            {/* Cute Spice Jars & Potted Herb */}
            <rect x="16" y="-26" width="20" height="26" rx="4" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
            <rect x="14" y="-30" width="24" height="5" rx="2" fill="#FDE047" stroke="#7F1D1D" strokeWidth="1.5" />
            <rect x="48" y="-22" width="18" height="22" rx="4" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
            <rect x="46" y="-26" width="22" height="5" rx="2" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.5" />
            <rect x="78" y="-28" width="24" height="28" rx="5" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
            {/* Little Herb Pot */}
            <polygon points="122,0 146,0 142,-16 126,-16" fill="#EA580C" stroke="#7C2D12" strokeWidth="2" />
            <circle cx="129" cy="-21" r="6" fill="#22C55E" />
            <circle cx="139" cy="-22" r="6" fill="#16A34A" />
            <circle cx="134" cy="-26" r="6" fill="#4ADE80" />
            {/* Under-shelf Utensil Rail with Ladle, Spatula & Whisk */}
            <line x1="14" y1="20" x2="156" y2="20" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
            <g transform="translate(38, 20)">
              <line x1="0" y1="0" x2="0" y2="30" stroke="#64748B" strokeWidth="3" />
              <circle cx="0" cy="35" r="8" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
            </g>
            <g transform="translate(86, 20)">
              <line x1="0" y1="0" x2="0" y2="28" stroke="#64748B" strokeWidth="3" />
              <rect x="-7" y="28" width="14" height="14" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
            </g>
            <g transform="translate(134, 20)">
              <line x1="0" y1="0" x2="0" y2="24" stroke="#64748B" strokeWidth="3" />
              <ellipse cx="0" cy="34" rx="7" ry="11" fill="none" stroke="#475569" strokeWidth="2.2" />
            </g>
          </g>

          {!showExitDoorway && (
            <>
              {/* Kitchen Range Hood & Stove Countertop */}
              <g transform="translate(630, 188)">
                <rect x="70" y="0" width="46" height="24" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
                <polygon points="40,24 146,24 174,52 12,52" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" />
                <rect x="26" y="42" width="134" height="5" rx="2" fill="#94A3B8" />
                <rect x="0" y="92" width="192" height="12" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
                <rect x="6" y="104" width="180" height="76" fill="#F1F5F9" stroke="#64748B" strokeWidth="2.5" />
                <rect x="22" y="112" width="148" height="14" rx="3" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
                {[42, 66, 126, 150].map((kx) => (
                  <circle key={kx} cx={kx} cy="119" r="4" fill="#64748B" />
                ))}
                <rect x="34" y="132" width="124" height="40" rx="5" fill="#334155" stroke="#64748B" strokeWidth="2" />
                <rect x="44" y="138" width="104" height="28" rx="3" fill="#F59E0B" opacity="0.28" />
                <line x1="48" y1="136" x2="144" y2="136" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
                <g transform="translate(132, 92)">
                  <path d="M-16 0 L-12 -22 L12 -22 L16 0 Z" fill="#F87171" stroke="#991B1B" strokeWidth="2" />
                  <path d="M-9 -22 Q0 -34 9 -22" fill="none" stroke="#475569" strokeWidth="2.5" />
                  <path d="M13 -14 L22 -20" stroke="#991B1B" strokeWidth="3" strokeLinecap="round" />
                  <circle cx={22 + Math.sin(walkTime * 4) * 3} cy={-29 - ((walkTime * 16) % 10)} r="3.5" fill="#FFFFFF" opacity="0.72" />
                </g>
              </g>

              {/* Retro Mint-Sky Refrigerator on Far Right */}
              <g transform="translate(842, 196)">
                <rect x="0" y="0" width="104" height="172" rx="14" fill="url(#b6KitchenFridge)" stroke="#64748B" strokeWidth="3" />
                <line x1="0" y1="58" x2="104" y2="58" stroke="#64748B" strokeWidth="2" />
                <rect x="12" y="20" width="6" height="24" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
                <rect x="12" y="74" width="6" height="36" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
                <rect x="46" y="76" width="34" height="28" rx="2" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" transform="rotate(-4, 63, 90)" />
                <circle cx="62" cy="78" r="4" fill="#EF4444" />
                <line x1="52" y1="88" x2="74" y2="88" stroke="#92400E" strokeWidth="1.8" />
                <line x1="52" y1="95" x2="68" y2="95" stroke="#92400E" strokeWidth="1.8" />
              </g>
            </>
          )}
        </g>

        {/* Frameless Interior Wall Lettering "J-man 부엌" (left start edge begins directly behind red [ㄷ] ribbon knot) */}
        {!showExitDoorway && !hideKieukSign && (
          <g transform="translate(502, 166)">
            <text
              x="2"
              y="2.5"
              textAnchor="start"
              fontSize="40"
              fontWeight="900"
              letterSpacing="1"
              fill="#CBD5E1"
              opacity="0.55"
            >
              J-man 부엌
            </text>
            <text
              x="0"
              y="0"
              textAnchor="start"
              fontSize="40"
              fontWeight="900"
              letterSpacing="1"
              stroke="#FFFFFF"
              strokeWidth="4.5"
              style={{ paintOrder: 'stroke fill' }}
            >
              <tspan fill="#1E293B">J-man 부</tspan>
              <tspan fill="#E11D48" fontSize="44">
                엌
              </tspan>
            </text>
          </g>
        )}

        {/* Snowy Winter Exterior Cutaway Behind Right Exit Doorway during ㄲ Indoor Start */}
        {showExitDoorway && (
          <g>
            <rect x="595" y="-80" width="405" height="448" fill="#1E3A8A" />
            <rect x="595" y="175" width="405" height="193" fill="#3B82F6" opacity="0.35" />
            {Array.from({ length: 14 }).map((_, idx) => {
              const sx = 610 + ((idx * 37 + walkTime * 75) % 380);
              const sy = ((idx * 47 + walkTime * 110) % 345);
              return <circle key={`kin-snow-${idx}`} cx={sx} cy={sy} r={idx % 2 === 0 ? 3.8 : 2.4} fill="#FFFFFF" opacity="0.82" />;
            })}
            <path d="M595 352 Q720 330 850 348 T1000 338 L1000 368 L595 368 Z" fill="#E0F2FE" />
            {/* Kitchen Right Cutaway Wall Header above Door */}
            <rect x="588" y="168" width="16" height="58" fill="#475569" stroke="#1E293B" strokeWidth="2.5" />
            {/* Large "밖" Sign Centered on Right Blue Winter Exterior */}
            <g transform="translate(795, 246)">
              <BatchimWordHighlightSignSvg target="밖" fontSize={54} scale={1.18} />
            </g>
          </g>
        )}

        {/* Sleek Modern White & Ice-Sky-Blue Glossy Kitchen Floor (+ Winter Snow Outside if Doorway Active) */}
        <rect x="0" y="368" width={showExitDoorway ? 595 : 1000} height="180" fill="url(#b6KitchenFloor)" />
        {showExitDoorway && (
          <>
            <rect x="595" y="368" width="405" height="180" fill="#BAE6FD" />
            <rect x="595" y="368" width="405" height="44" fill="#E0F2FE" />
          </>
        )}
        {/* Subtle Polished Tile Lines & Glossy Diagonal Reflections */}
        {[140, 320, 500, 680, 860]
          .filter((fx) => !showExitDoorway || fx < 595)
          .map((fx) => (
            <line key={`fvx-${fx}`} x1={fx} y1="368" x2={fx + (fx - 500) * 0.25} y2="548" stroke="#BAE6FD" strokeWidth="1.6" opacity="0.55" />
          ))}
        {[408, 458].map((fy) => (
          <line key={`fh-${fy}`} x1="0" y1={fy} x2={showExitDoorway ? 595 : 1000} y2={fy} stroke="#BAE6FD" strokeWidth="1.4" opacity="0.5" />
        ))}
        {/* Crisp Glossy Light Sheen Bands */}
        <polygon points="90,368 230,368 175,548 25,548" fill="#FFFFFF" opacity="0.62" />
        {!showExitDoorway && (
          <>
            <polygon points="560,368 655,368 615,548 515,548" fill="#FFFFFF" opacity="0.52" />
            <polygon points="815,368 880,368 855,548 790,548" fill="#FFFFFF" opacity="0.45" />
          </>
        )}
        {/* Clean Modern Baseboard Line */}
        <line x1="0" y1="368" x2="1000" y2="368" stroke="#7DD3FC" strokeWidth="3.5" />
        <line x1="0" y1="370.5" x2={showExitDoorway ? 595 : 1000} y2="370.5" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.9" />
      </g>
    );
  }

  // ㅌ (밭): Countryside Radish Farm Field!
  if (activeChar === 'ㅌ') {
    return (
      <g>
        <defs>
          <linearGradient id="b6FarmSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#FEF9C3" />
          </linearGradient>
        </defs>
        <rect x="0" y="-80" width="1000" height="440" fill="url(#b6FarmSky)" />
        <path d="M0 342 Q260 282 540 338 T1000 324 L1000 368 L0 368 Z" fill="#86EFAC" />
        {/* Wooden Farm Fence in Background (Softened) */}
        <g opacity="0.22">
          <rect x="40" y="324" width="920" height="6" rx="2" fill="#B45309" />
          {[70, 180, 290, 680, 790, 900].map((fx) => (
            <rect key={`ff-${fx}`} x={fx} y="304" width="10" height="48" rx="3" fill="#92400E" />
          ))}
        </g>
        {/* Scarecrow on Far Right (Softened) */}
        <g transform="translate(845, 352)" opacity="0.32">
          <line x1="0" y1="0" x2="0" y2="-115" stroke="#78350F" strokeWidth="6" />
          <line x1="-38" y1="-82" x2="38" y2="-82" stroke="#78350F" strokeWidth="5" />
          <rect x="-18" y="-84" width="36" height="40" rx="4" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <circle cx="0" cy="-102" r="14" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" />
          <polygon points="-24,-110 24,-110 0,-130" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
        </g>
        {/* Seamless Natural Plowed Soil Ground (no horizontal flowerpot-like rim/line) */}
        <rect x="0" y="352" width="1000" height="195" fill="#92400E" />
      </g>
    );
  }

  // Fallback (unexpected char)
  return null;
};

// ===========================================================================
// SHARED IN-STAGE TRANSFORMATION PLAQUE (Shows e.g. 밖 ➔ [박], 히읗 ➔ [히읃]!)
// ===========================================================================
export const BatchimTransformOverlaySvg: React.FC<{
  triggerWord: string;
  pronunciation: string;
  origBatchim: Batchim2Key;
  repSound: string;
  color: string;
  transformed: boolean;
  walkTime: number;
}> = ({ triggerWord, pronunciation, origBatchim, repSound, color, transformed, walkTime }) => {
  const pulse = transformed ? 1 + Math.sin(walkTime * 8) * 0.03 : 1;
  return (
    <g transform={`scale(${pulse})`}>
      {/* Soft Drop Shadow */}
      <rect x="-106" y="-26" width="212" height="58" rx="14" fill="#0F172A" opacity="0.24" />
      {/* Main Comic Plaque */}
      <rect
        x="-108"
        y="-30"
        width="216"
        height="58"
        rx="14"
        fill="#FFFFFF"
        stroke={transformed ? color : '#334155'}
        strokeWidth={transformed ? 3.5 : 2.8}
      />

      {!transformed ? (
        <g>
          <text x="-18" y="4" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0F172A">
            {triggerWord}
          </text>
          <g transform="translate(52, -1)">
            <rect x="-32" y="-13" width="64" height="26" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="900" fill="#B45309">
              {origBatchim} ➔ ?
            </text>
          </g>
        </g>
      ) : (
        <g>
          {/* Word -> [Pronunciation] */}
          <text x="-66" y="-2" textAnchor="middle" fontSize="17" fontWeight="900" fill="#64748B">
            {triggerWord}
          </text>
          <text x="-22" y="-2" textAnchor="middle" fontSize="16" fontWeight="900" fill="#94A3B8">
            ➔
          </text>
          <text x="48" y="0" textAnchor="middle" fontSize="22" fontWeight="900" fill={color}>
            [{pronunciation}]
          </text>
          {/* Team Pill below */}
          <g transform="translate(0, 21)">
            <rect x="-48" y="-10" width="96" height="20" rx="10" fill={color} stroke="#FFFFFF" strokeWidth="2" />
            <text x="0" y="3.8" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#FFFFFF">
              {origBatchim} ➔ [{repSound}] 변신!
            </text>
          </g>
        </g>
      )}
    </g>
  );
};

export const ComicExclaimSvg: React.FC<{ color?: string }> = ({ color = '#EF4444' }) => (
  <g>
    <path d="M-4 -22 L4 -22 L2 -6 L-2 -6 Z" fill={color} stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
    <circle cx="0" cy="1" r="3.2" fill={color} stroke="#0F172A" strokeWidth="1.8" />
  </g>
);

// ===========================================================================
// ㄲ (밖) — House Door Opens Outside -> Collides with Truck -> ㄲ Pinched into ㄱ!
// ===========================================================================
export const HouseFrontDoorSvg: React.FC<{ openRatio: number }> = ({ openRatio }) => {
  const swingW = 8 + Math.max(0, Math.min(1, openRatio)) * 46;
  return (
    <g>
      {/* Doorway Threshold & Frame */}
      <rect x="-8" y="-142" width="16" height="142" rx="3" fill="#78350F" stroke="#451A03" strokeWidth="3" />
      {openRatio < 0.08 ? (
        /* Closed Door inside frame */
        <g>
          <rect x="-6" y="-138" width="12" height="138" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
          <circle cx="0" cy="-64" r="3.8" fill="#FACC15" />
        </g>
      ) : (
        /* Door swung outward right toward parked truck! */
        <g>
          <polygon
            points={`0,-138 ${swingW},-128 ${swingW},-6 0,0`}
            fill="#92400E"
            stroke="#451A03"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <polygon
            points={`8,-120 ${swingW - 6},-114 ${swingW - 6},-68 8,-68`}
            fill="#B45309"
            stroke="#451A03"
            strokeWidth="1.8"
          />
          <circle cx={swingW - 7} cy="-56" r="4" fill="#FACC15" stroke="#451A03" strokeWidth="1.4" />
        </g>
      )}
    </g>
  );
};

export const WinterParkedTruckSvg: React.FC<{
  bumpShake?: number;
  walkTime?: number;
}> = ({ bumpShake = 0, walkTime = 0 }) => (
  <g transform={`translate(${bumpShake}, 0)`}>
    {/* Ground Shadow */}
    <ellipse cx="164" cy="3" rx="164" ry="10" fill="#0F172A" opacity="0.24" />
    {/* Rear Bumper (left edge where ㄲ gets pinched against open door!) */}
    <rect x="-12" y="-50" width="16" height="18" rx="4" fill="#475569" stroke="#0F172A" strokeWidth="3" />
    <rect x="-6" y="-76" width="9" height="20" rx="2" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />

    {/* Shortened Compact Main Cargo Box (x = 0..232, y = -182..-42) */}
    <rect x="0" y="-182" width="232" height="140" rx="10" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="4" />
    <rect x="8" y="-172" width="216" height="120" rx="6" fill="#DBEAFE" stroke="#60A5FA" strokeWidth="2.2" />

    {/* Snow Piled on Cargo Roof */}
    <path d="M-2 -182 Q58 -196 116 -184 Q174 -196 232 -182 Z" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2.2" />

    {/* CLEAN UNIFIED BLACK "흑백요리사 / 요리대회 개최!" SIGN ON TRUCK SIDE */}
    <g transform="translate(12, -168)">
      <rect x="3" y="4" width="208" height="114" rx="10" fill="#0F172A" opacity="0.22" />
      <rect x="0" y="0" width="208" height="114" rx="10" fill="#0F172A" stroke="#334155" strokeWidth="3" />
      <text x="104" y="49" textAnchor="middle" fontSize="27" fontWeight="900" fill="#FFFFFF">
        흑백요리사
      </text>
      <text x="104" y="84" textAnchor="middle" fontSize="18" fontWeight="900" fill="#FACC15">
        요리대회 개최!
      </text>
    </g>

    {/* Compact Front Truck Cab (x = 232..328) */}
    <path
      d="M232 -132 H288 L314 -84 V-42 H232 Z"
      fill="#2563EB"
      stroke="#0F172A"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />
    <polygon points="242,-122 282,-122 300,-86 242,-86" fill="#BAE6FD" stroke="#0F172A" strokeWidth="2.5" />
    <rect x="242" y="-76" width="46" height="22" rx="5" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="1.8" />
    <text x="265" y="-60" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#FFFFFF">트럭</text>

    <path d="M232 -132 Q260 -144 288 -132 Z" fill="#FFFFFF" />
    <rect x="307" y="-66" width="12" height="17" rx="3" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2" />
    <rect x="228" y="-44" width="92" height="12" rx="4" fill="#475569" stroke="#0F172A" strokeWidth="2.5" />

    {/* Heavy Truck Tires */}
    {[54, 182, 276].map((wx) => (
      <g key={wx} transform={`translate(${wx}, -23)`}>
        <circle cx="0" cy="0" r="24" fill="#1E293B" stroke="#0F172A" strokeWidth="3.5" />
        <circle cx="0" cy="0" r="11" fill="#CBD5E1" stroke="#475569" strokeWidth="2.2" />
        <circle cx="0" cy="0" r="4" fill="#334155" />
      </g>
    ))}
  </g>
);

export const PinchedSsangGiyeokSvg: React.FC<{
  pinchT: number;
  walkTime: number;
}> = ({ pinchT, walkTime }) => {
  const p = Math.max(0, Math.min(1, pinchT));
  const mergeEase = Math.min(1, p / 0.72);
  const fused = p >= 0.72;
  const gOffset = 20 * (1 - mergeEase);
  const squeezeScaleX = fused ? 1 : 1 - mergeEase * 0.28;
  const squeezeScaleY = fused ? 1 : 1 + mergeEase * 0.16;
  const vib = !fused && p > 0.05 ? Math.sin(walkTime * 65) * 3 : 0;

  return (
    /* Giant Exaggerated Larva-Scale ㄲ -> [ㄱ] Block! */
    <g transform={`translate(${vib}, 0) scale(1.38)`}>
      {/* Squeeze Arrows Pressing Inward from Door (Left) & Truck (Right) */}
      {!fused && p > 0.05 && (
        <g>
          <polygon points={`${-46 + mergeEase * 12},-10 ${-30 + mergeEase * 12},0 ${-46 + mergeEase * 12},10`} fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.8" />
          <polygon points={`${46 - mergeEase * 12},-10 ${30 - mergeEase * 12},0 ${46 - mergeEase * 12},10`} fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.8" />
        </g>
      )}

      {/* Letter Container Block being squeezed! */}
      <g transform={`scale(${squeezeScaleX}, ${squeezeScaleY})`}>
        <rect
          x="-38"
          y="-32"
          width="76"
          height="64"
          rx="14"
          fill={fused ? '#DBEAFE' : '#FFFFFF'}
          stroke="#0284C7"
          strokeWidth="4.2"
        />
        {!fused ? (
          <g>
            {/* Left ㄱ & Right ㄱ physically sliding together until they fuse! */}
            <path
              d={`M${-13 - gOffset} -16 H${7 - gOffset} V18`}
              fill="none"
              stroke="#0F172A"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={`M${-13 - gOffset} -16 H${7 - gOffset} V18`}
              fill="none"
              stroke="#0284C7"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={`M${-7 + gOffset} -16 H${13 + gOffset} V18`}
              fill="none"
              stroke="#0F172A"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={`M${-7 + gOffset} -16 H${13 + gOffset} V18`}
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ) : (
          /* Clean single giant fused [ㄱ]! */
          <g>
            <path
              d="M-16 -16 H16 V18"
              fill="none"
              stroke="#0F172A"
              strokeWidth="13.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M-16 -16 H16 V18"
              fill="none"
              stroke="#0284C7"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>

      {/* Fused Label Pill */}
      {fused && (
        <g transform="translate(0, -45)">
          <rect x="-38" y="-12" width="76" height="24" rx="12" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2.2" />
          <text x="0" y="4.5" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFFFFF">
            ㄲ ➔ [ㄱ]
          </text>
        </g>
      )}
    </g>
  );
};

// ===========================================================================
// ㅅ (옷) — Crisp White Chef Coat & Apron on Rack -> Worn & Belt Tied Tight!
// ===========================================================================
export const ChefGarmentRackSvg: React.FC<{ dressed: boolean }> = ({ dressed }) => (
  <g>
    {/* Steel Garment Stand */}
    <line x1="-38" y1="-124" x2="38" y2="-124" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
    <line x1="-30" y1="-124" x2="-30" y2="0" stroke="#475569" strokeWidth="4.5" />
    <line x1="30" y1="-124" x2="30" y2="0" stroke="#475569" strokeWidth="4.5" />
    <rect x="-38" y="-4" width="76" height="6" rx="3" fill="#334155" />
    {/* Hanger */}
    <path d="M0 -124 V-116 M-18 -106 L0 -116 L18 -106" fill="none" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
    {!dressed && (
      <g transform="translate(0, -82)">
        {/* Crisp White Chef Coat + Apron waiting to be put on */}
        <path
          d="M-16 -24 L-32 -8 L-24 6 L-14 -2 L-14 34 L14 34 L14 -2 L24 6 L32 -8 L16 -24 L0 -12 Z"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M-10 -20 L0 -10 L10 -20" fill="none" stroke="#E11D48" strokeWidth="3.8" strokeLinecap="round" />
        <text x="0" y="18" textAnchor="middle" fontSize="16" fontWeight="900" fill="#E11D48">ㅅ</text>
      </g>
    )}
  </g>
);

/**
 * Large Corner Crate in ㅅ Holding Collected Ingredients & Cookware (Radish, Flower, Steamer Pot, Ladle, Spatula)
 */
export const ChefIngredientsCrateSvg: React.FC = () => (
  <g>
    {/* Back rim of wooden/contest supply box */}
    <rect x="-78" y="-66" width="156" height="66" rx="6" fill="#92400E" stroke="#451A03" strokeWidth="3.5" />

    {/* 1. Giant White Radish from ㅌ sticking prominently out on left */}
    <g transform="translate(-44, -76) rotate(-18) scale(0.58)">
      <path d="M-38 14 Q-52 66 0 104 Q52 66 38 14 Q0 -2 -38 14 Z" fill="#F8FAFC" stroke="#334155" strokeWidth="4.2" />
      <path d="M0 0 Q-28 -44 -50 -28 M0 0 Q28 -44 50 -28 M0 0 L0 -54" fill="none" stroke="#15803D" strokeWidth="7" strokeLinecap="round" />
      <circle cx="-44" cy="-30" r="14" fill="#22C55E" />
      <circle cx="44" cy="-30" r="14" fill="#22C55E" />
      <circle cx="0" cy="-54" r="15" fill="#4ADE80" />
    </g>

    {/* 2. Pink ㅊ Flower sticking up beside radish */}
    <g transform="translate(-6, -104) rotate(12)">
      <path d="M0 44 L0 0" stroke="#15803D" strokeWidth="5.5" strokeLinecap="round" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={`crate-fl-${deg}`}
          cx={Math.cos((deg * Math.PI) / 180) * 15}
          cy={Math.sin((deg * Math.PI) / 180) * 15}
          rx="10"
          ry="7"
          transform={`rotate(${deg}, ${Math.cos((deg * Math.PI) / 180) * 15}, ${Math.sin((deg * Math.PI) / 180) * 15})`}
          fill="#F43F5E"
          stroke="#881337"
          strokeWidth="2"
        />
      ))}
      <circle cx="0" cy="0" r="11" fill="#FEF08A" stroke="#B45309" strokeWidth="2.2" />
      <text x="0" y="4.5" textAnchor="middle" fontSize="14" fontWeight="900" fill="#E11D48">ㅊ</text>
    </g>

    {/* 3. Large Stainless Ladle ("국자") & Slotted Spatula ("뒤집개") sticking out right */}
    <g transform="translate(52, -106) rotate(22) scale(1.3)">
      <line x1="0" y1="48" x2="0" y2="-10" stroke="#475569" strokeWidth="4.8" strokeLinecap="round" />
      <circle cx="0" cy="-14" r="11" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.5" />
    </g>
    <g transform="translate(24, -108) rotate(-8) scale(1.25)">
      <line x1="0" y1="48" x2="0" y2="-6" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="-9" y="-24" width="18" height="20" rx="3" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2.4" />
      <line x1="-4" y1="-19" x2="-4" y2="-9" stroke="#475569" strokeWidth="1.8" />
      <line x1="4" y1="-19" x2="4" y2="-9" stroke="#475569" strokeWidth="1.8" />
    </g>

    {/* 4. Stainless Steamer Pot ("냄비(찜기)") peeking prominently at front-right of box */}
    <g transform="translate(30, -68)">
      <rect x="-34" y="-32" width="68" height="36" rx="5" fill="#E2E8F0" stroke="#0F172A" strokeWidth="3" />
      <rect x="-38" y="-38" width="76" height="8" rx="3" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2.5" />
      <ellipse cx="-38" cy="-22" rx="6" ry="4" fill="none" stroke="#0F172A" strokeWidth="2.4" />
      <ellipse cx="38" cy="-22" rx="6" ry="4" fill="none" stroke="#0F172A" strokeWidth="2.4" />
      <path d="M-24 -38 Q0 -50 24 -38 Z" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.4" />
      <circle cx="0" cy="-49" r="4" fill="#0F172A" />
    </g>

    {/* Front Wooden Box Slats */}
    <rect x="-82" y="-56" width="164" height="56" rx="6" fill="#D97706" stroke="#451A03" strokeWidth="3.5" />
    <line x1="-80" y1="-38" x2="80" y2="-38" stroke="#78350F" strokeWidth="2.5" />
    <line x1="-80" y1="-19" x2="80" y2="-19" stroke="#78350F" strokeWidth="2.5" />
    <rect x="-46" y="-37" width="92" height="22" rx="5" fill="#FEF3C7" stroke="#78350F" strokeWidth="2" />
    <text x="0" y="-21.5" textAnchor="middle" fontSize="12" fontWeight="900" fill="#78350F">
      재료 · 조리도구
    </text>
  </g>
);

export const ChefUniformIconSvg: React.FC = () => (
  <g>
    <path
      d="M-16 -24 L-34 -8 L-24 6 L-14 -2 L-14 30 L14 30 L14 -2 L24 6 L34 -8 L16 -24 L0 -12 Z"
      fill="#FFFFFF"
      stroke="#0F172A"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M-10 -20 L0 -10 L10 -20" fill="none" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" />
    <rect x="-14" y="10" width="28" height="5" rx="1.5" fill="#0F172A" />
    <circle cx="-4" cy="2" r="1.8" fill="#0F172A" />
    <circle cx="4" cy="2" r="1.8" fill="#0F172A" />
  </g>
);

// ===========================================================================
// ㅈ (빚다) — Pizza-Flat Dough -> Kneaded Into GIANT 3D Clay-Like King Dumpling!
// ===========================================================================
export const GiantClayKingDumplingSvg: React.FC<{
  scale?: number;
  withFlowerGarnish?: boolean;
  label?: string;
}> = ({ scale = 1, withFlowerGarnish = false, label = '[ㄷ]' }) => (
  <g transform={`scale(${scale})`}>
    <defs>
      <radialGradient id="b6ClayDumplingGrad" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="48%" stopColor="#FEF3C7" />
        <stop offset="82%" stopColor="#FDE68A" />
        <stop offset="100%" stopColor="#D97706" />
      </radialGradient>
    </defs>
    {/* 3D Contact Shadow Beneath Giant Clay Dumpling */}
    <ellipse cx="0" cy="4" rx="52" ry="9" fill="#78350F" opacity="0.28" />
    {/* Huge Plump 3D Clay Sphere / Bun Dumpling (WAY larger than Jollaman's face!) */}
    <path
      d="M-50 0 Q-56 -56 0 -64 Q56 -56 50 0 Q24 8 0 8 Q-24 8 -50 0 Z"
      fill="url(#b6ClayDumplingGrad)"
      stroke="#92400E"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />
    {/* Soft 3D Clay Specular Highlight */}
    <ellipse cx="-18" cy="-40" rx="16" ry="9" transform="rotate(-22, -18, -40)" fill="#FFFFFF" opacity="0.72" />
    {/* Sculpted Clay Pleats at Top Crown */}
    <path
      d="M-24 -52 Q-12 -38 0 -46 Q12 -38 24 -52 M-10 -58 L0 -42 L10 -58"
      fill="none"
      stroke="#B45309"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Pink Edible Flower Garnish from Episode ㅊ (shown in ㅎ finale!) */}
    {withFlowerGarnish && (
      <g transform="translate(0, -68) scale(0.84)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx={Math.cos((deg * Math.PI) / 180) * 14}
            cy={Math.sin((deg * Math.PI) / 180) * 14}
            rx="10"
            ry="7.5"
            transform={`rotate(${deg}, ${Math.cos((deg * Math.PI) / 180) * 14}, ${Math.sin((deg * Math.PI) / 180) * 14})`}
            fill="#F472B6"
            stroke="#9D174D"
            strokeWidth="2.2"
          />
        ))}
        <circle cx="0" cy="0" r="8.5" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
      </g>
    )}
    {label && (
      <text x="0" y="-12" textAnchor="middle" fontSize="18" fontWeight="900" fill="#B91C1C">
        {label}
      </text>
    )}
  </g>
);

export const DumplingPrepStationSvg: React.FC<{
  kneadProgress: number;
  walkTime: number;
}> = ({ kneadProgress, walkTime }) => {
  const m = Math.max(0, Math.min(1, kneadProgress));
  // 10 dumplings total: #1 (0..0.14), #2 (0.14..0.28), then #3..#10 rapid-fire (0.28..0.92)!
  const thresholds = [0, 0.14, 0.28, 0.36, 0.44, 0.52, 0.60, 0.68, 0.76, 0.84, 0.92];
  let placedCount = 0;
  let activeStart = 0;
  let activeEnd = 0.14;
  for (let i = 0; i < 10; i++) {
    if (m >= thresholds[i + 1]) {
      placedCount = i + 1;
    } else {
      activeStart = thresholds[i];
      activeEnd = thresholds[i + 1];
      break;
    }
  }
  const localT = placedCount < 10 ? Math.max(0, Math.min(1, (m - activeStart) / (activeEnd - activeStart))) : 1;
  const isTossing = placedCount < 10 && localT >= 0.62;
  const tossT = isTossing ? (localT - 0.62) / 0.38 : 0;
  const shapeT = placedCount < 10 ? Math.min(1, localT / 0.62) : 1;

  // Inside stainless steamer pot (x = +96, base y = -82) -> 4 + 3 + 2 + 1 = 10 dumplings!
  const steamerSlots: { x: number; y: number }[] = [
    { x: 60, y: -82 },
    { x: 84, y: -82 },
    { x: 108, y: -82 },
    { x: 132, y: -82 },
    { x: 72, y: -100 },
    { x: 96, y: -100 },
    { x: 120, y: -100 },
    { x: 84, y: -118 },
    { x: 108, y: -118 },
    { x: 96, y: -136 },
  ];

  const targetSlot = steamerSlots[Math.min(9, placedCount)];
  const flyX = -10 + tossT * (targetSlot.x - -10);
  const flyY = -78 + tossT * (targetSlot.y - -78) - Math.sin(tossT * Math.PI) * 64;

  return (
    <g>
      <defs>
        <radialGradient id="b6MiniClayGrad" cx="38%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#FEF3C7" />
          <stop offset="88%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </radialGradient>
        <linearGradient id="b6SteelSteamerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="30%" stopColor="#F8FAFC" />
          <stop offset="70%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
      </defs>

      {/* Left Shaping Mat directly under Jollaman's kneading hands on the full-width counter */}
      <rect x="-56" y="-68" width="90" height="8" rx="3" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.6" />
      {placedCount < 10 && !isTossing && (
        <g transform={`translate(-10, -72) scale(${(1.28 - shapeT * 0.25)}, ${(0.72 + shapeT * 0.42)})`}>
          <ellipse cx="0" cy="2" rx="26" ry="5" fill="#78350F" opacity="0.22" />
          <path
            d="M-23 0 Q-25 -28 0 -32 Q25 -28 23 0 Q0 4 -23 0 Z"
            fill="url(#b6MiniClayGrad)"
            stroke="#B45309"
            strokeWidth="3"
          />
          <text x="0" y="-8" textAnchor="middle" fontSize="14" fontWeight="900" fill="#E11D48">
            {shapeT < 0.65 ? 'ㅈ' : '[ㄷ]'}
          </text>
        </g>
      )}

      {/* Right Side: Gleaming Stainless Steel Steamer Pot ("ㅅ 박스에서 나온 냄비(찜기)") Filling 1..10 Rapidly! */}
      <g>
        {/* Placed Plump Golden Clay Dumplings Resting Visible in Open Steamer Pot (1..10!) */}
        {steamerSlots.slice(0, placedCount).map((slot, idx) => (
          <g key={idx} transform={`translate(${slot.x}, ${slot.y}) scale(1.12)`}>
            <path
              d="M-13 0 Q-14 -17 0 -20 Q14 -17 13 0 Q0 3 -13 0 Z"
              fill="url(#b6MiniClayGrad)"
              stroke="#92400E"
              strokeWidth="2.4"
            />
            <path d="M-5 -16 Q0 -11 5 -16" fill="none" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        ))}

        {/* Stainless Steel Steamer Pot Body & Handles (front lip sits around dumpling base!) */}
        <path
          d="M42 -108 V-66 Q42 -62 48 -62 H144 Q150 -62 150 -66 V-108 Z"
          fill="url(#b6SteelSteamerGrad)"
          fillOpacity="0.88"
          stroke="#0F172A"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Rolled Steel Pot Rim */}
        <rect x="38" y="-113" width="116" height="9" rx="4" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2.8" />
        {/* Side Loop Handles */}
        <ellipse cx="36" cy="-86" rx="8" ry="5" fill="none" stroke="#0F172A" strokeWidth="3.2" />
        <ellipse cx="156" cy="-86" rx="8" ry="5" fill="none" stroke="#0F172A" strokeWidth="3.2" />
        {/* Crisp [ㄷ] Badge on Stainless Steamer Pot */}
        <rect x="74" y="-96" width="44" height="24" rx="7" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.5" />
        <text x="96" y="-78.5" textAnchor="middle" fontSize="15.5" fontWeight="900" fill="#E11D48">
          [ㄷ]
        </text>

        {/* Flying Newly Shaped Dumpling Arcing Into Steamer Pot */}
        {isTossing && (
          <g transform={`translate(${flyX}, ${flyY}) rotate(${tossT * 360}) scale(1.15)`}>
            <path
              d="M-14 0 Q-15 -18 0 -21 Q15 -18 14 0 Q0 3 -14 0 Z"
              fill="url(#b6MiniClayGrad)"
              stroke="#92400E"
              strokeWidth="2.6"
            />
          </g>
        )}

        {/* Rising Savory Steam */}
        {placedCount > 0 &&
          [68, 96, 124].map((sx, idx) => (
            <circle
              key={sx}
              cx={sx + Math.sin(walkTime * 6 + idx) * 4}
              cy={-148 - ((walkTime * 34 + idx * 11) % 30)}
              r="5.5"
              fill="#FFFFFF"
              opacity="0.72"
            />
          ))}
      </g>
    </g>
  );
};

export const DumplingPrepIconSvg: React.FC = () => (
  <g>
    <rect x="-36" y="4" width="72" height="24" rx="4" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.8" />
    <path d="M-30 4 Q-32 -22 0 -28 Q32 -22 30 4 Z" fill="#FEF3C7" stroke="#92400E" strokeWidth="3.2" />
    <path d="M-12 -20 Q0 -12 12 -20 M-6 -24 L0 -13 L6 -24" fill="none" stroke="#B45309" strokeWidth="2.4" strokeLinecap="round" />
    <text x="0" y="21" textAnchor="middle" fontSize="14" fontWeight="900" fill="#E11D48">[ㄷ] 찜기</text>
  </g>
);

// ===========================================================================
// ㅊ (꽃) — Dense Flower Field -> Find & Snap "ㅊ" Flower -> ㅊ loses top dot & ㅡ -> ㅅ -> wilts into ㄷ!
// ===========================================================================
const MEADOW_FLOWERS = [
  { x: 118, y: 8, h: 48, petal: '#F472B6', core: '#FACC15', s: 0.85 },
  { x: 158, y: 2, h: 56, petal: '#FACC15', core: '#EA580C', s: 0.9 },
  { x: 196, y: 12, h: 44, petal: '#C084FC', core: '#FDE047', s: 0.82 },
  { x: 238, y: -2, h: 62, petal: '#FB7185', core: '#FEF08A', s: 0.95 },
  { x: 278, y: 14, h: 46, petal: '#38BDF8', core: '#FACC15', s: 0.82 },
  { x: 318, y: 4, h: 58, petal: '#FDE047', core: '#F97316', s: 0.9 },
  { x: 356, y: 15, h: 42, petal: '#F472B6', core: '#FEF08A', s: 0.8 },
  { x: 506, y: 10, h: 50, petal: '#FB7185', core: '#FACC15', s: 0.88 },
  { x: 548, y: 0, h: 62, petal: '#FACC15', core: '#EA580C', s: 0.96 },
  { x: 590, y: 14, h: 46, petal: '#C084FC', core: '#FEF08A', s: 0.84 },
  { x: 632, y: 2, h: 58, petal: '#F472B6', core: '#FDE047', s: 0.92 },
  { x: 676, y: 12, h: 48, petal: '#38BDF8', core: '#FACC15', s: 0.86 },
  { x: 718, y: -2, h: 60, petal: '#FB7185', core: '#FEF08A', s: 0.94 },
  { x: 762, y: 10, h: 50, petal: '#FDE047', core: '#EA580C', s: 0.86 },
  { x: 806, y: 4, h: 56, petal: '#C084FC', core: '#FACC15', s: 0.9 },
  { x: 852, y: 14, h: 44, petal: '#F472B6', core: '#FEF08A', s: 0.82 },
];

export const FlowerMeadowFieldSvg: React.FC<{ walkTime: number }> = ({ walkTime }) => (
  <g opacity="0.36">
    {/* Lush Grass Tufts Across Meadow */}
    {[136, 214, 298, 378, 492, 572, 656, 742, 830].map((gx, i) => (
      <path
        key={`tuft-${gx}`}
        d={`M${gx - 10} 6 Q${gx - 6} -12 ${gx - 2} 6 M${gx} 6 Q${gx + 4} -16 ${gx + 8} 6`}
        fill="none"
        stroke="#15803D"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity={0.75 + (i % 2) * 0.15}
      />
    ))}
    {/* Softened Background Meadow Flowers (no harsh dark outlines) */}
    {MEADOW_FLOWERS.map((fl, idx) => {
      const sway = Math.sin(walkTime * 2.6 + idx * 0.9) * 3.5;
      return (
        <g key={fl.x} transform={`translate(${fl.x}, ${fl.y}) scale(${fl.s})`}>
          <path d={`M0 0 Q${sway * 0.6} ${-fl.h * 0.5} ${sway} ${-fl.h}`} fill="none" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="-8" cy={-fl.h * 0.38} rx="8" ry="4" transform={`rotate(-26, -8, ${-fl.h * 0.38})`} fill="#22C55E" />
          <ellipse cx="9" cy={-fl.h * 0.52} rx="8" ry="4" transform={`rotate(24, 9, ${-fl.h * 0.52})`} fill="#22C55E" />
          <g transform={`translate(${sway}, ${-fl.h})`}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx={Math.cos((deg * Math.PI) / 180) * 11}
                cy={Math.sin((deg * Math.PI) / 180) * 11}
                rx="8"
                ry="6"
                transform={`rotate(${deg}, ${Math.cos((deg * Math.PI) / 180) * 11}, ${Math.sin((deg * Math.PI) / 180) * 11})`}
                fill={fl.petal}
              />
            ))}
            <circle cx="0" cy="0" r="6.5" fill={fl.core} />
          </g>
        </g>
      );
    })}
  </g>
);

export const ChieutHeroFlowerSvg: React.FC<{
  picked: boolean;
  foundPulse?: boolean;
  walkTime: number;
}> = ({ picked, foundPulse = false, walkTime }) => {
  const sway = !picked ? Math.sin(walkTime * 3.2) * 3 : 0;
  return (
    <g>
      {!picked ? (
        <g>
          {/* Tall Hero Stem in Meadow */}
          <path d={`M0 8 Q${-6 + sway * 0.5} -36 ${sway} -84`} fill="none" stroke="#15803D" strokeWidth="6.5" strokeLinecap="round" />
          <ellipse cx="-14" cy="-26" rx="13" ry="6" transform="rotate(-28, -14, -26)" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          <ellipse cx="14" cy="-42" rx="13" ry="6" transform="rotate(24, 14, -42)" fill="#22C55E" stroke="#15803D" strokeWidth="2" />

          {/* Glowing Spotlight Halo when found! */}
          {foundPulse && <circle cx={sway} cy="-90" r="34" fill="#FEF08A" opacity="0.55" />}

          {/* Radiant Pink Hero Blossom with "ㅊ" RIGHT INSIDE the Yellow Center Circle! */}
          <g transform={`translate(${sway}, -90)`}>
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx={Math.cos((deg * Math.PI) / 180) * 21}
                cy={Math.sin((deg * Math.PI) / 180) * 21}
                rx="13.5"
                ry="9.5"
                transform={`rotate(${deg}, ${Math.cos((deg * Math.PI) / 180) * 21}, ${Math.sin((deg * Math.PI) / 180) * 21})`}
                fill="#F43F5E"
                stroke="#881337"
                strokeWidth="2.4"
              />
            ))}
            <circle cx="0" cy="0" r="16" fill="#FEF08A" stroke="#B45309" strokeWidth="2.6" />
            <text x="0" y="7" textAnchor="middle" fontSize="22" fontWeight="900" fill="#E11D48">ㅊ</text>
          </g>
        </g>
      ) : (
        /* Snapped Stem Stump Remaining in Soil */
        <g>
          <path d="M0 8 L-2 -24 L4 -28 L2 -22" fill="none" stroke="#15803D" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="-12" cy="-12" rx="11" ry="5" transform="rotate(-24, -12, -12)" fill="#22C55E" stroke="#15803D" strokeWidth="1.8" />
        </g>
      )}
    </g>
  );
};

export const PickedChieutFlowerSvg: React.FC<{ wiltT: number }> = ({ wiltT }) => {
  const w = Math.max(0, Math.min(1, wiltT));
  // As w goes 0 -> 1, upper stem & blossom visibly droop heavily downward ("축 쳐짐")!
  const bendX = w * 32;
  const bendY = -44 + w * 46;
  const headRot = w * 115;
  const petalDrop = w * 5;

  return (
    <g>
      {/* Lower stem gripped in Jollaman's hand at (0,0) */}
      <path d="M0 14 L0 -12" fill="none" stroke="#15803D" strokeWidth="5.5" strokeLinecap="round" />
      {/* Upper bending/drooping stem */}
      <path
        d={`M0 -12 Q${10 + w * 12} ${-34 + w * 10} ${bendX} ${bendY}`}
        fill="none"
        stroke={w > 0.5 ? '#65A30D' : '#16A34A'}
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Wilting Blossom Head with "ㅊ" Inside Center Circle */}
      <g transform={`translate(${bendX}, ${bendY}) rotate(${headRot})`}>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx={Math.cos((deg * Math.PI) / 180) * 16}
            cy={Math.sin((deg * Math.PI) / 180) * 16 + petalDrop}
            rx="11"
            ry={8 - w * 1.5}
            transform={`rotate(${deg}, ${Math.cos((deg * Math.PI) / 180) * 16}, ${Math.sin((deg * Math.PI) / 180) * 16 + petalDrop})`}
            fill={w > 0.5 ? '#FB7185' : '#F43F5E'}
            stroke="#881337"
            strokeWidth="2.2"
          />
        ))}
        <circle cx="0" cy="0" r="12.5" fill="#FEF08A" stroke="#B45309" strokeWidth="2.2" />
        <text x="0" y="5.5" textAnchor="middle" fontSize="15" fontWeight="900" fill="#E11D48">
          {w >= 0.7 ? 'ㄷ' : 'ㅅ'}
        </text>
      </g>
    </g>
  );
};

export const ChieutToSiotToDigeutSvg: React.FC<{
  snapT: number;
  wiltT: number;
}> = ({ snapT, wiltT }) => {
  const s = Math.max(0, Math.min(1, snapT));
  const w = Math.max(0, Math.min(1, wiltT));

  const lerpPt = (a: [number, number], b: [number, number], t: number): [number, number] => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
  ];

  // Continuous vector morph: ㅅ (w=0) -> wilting droop -> crisp ㄷ (w=1)!
  const p0 = lerpPt([0, -18], [18, -16], w);
  const p1 = lerpPt([-10, 0], [-18, -16], w);
  const p2 = lerpPt([-20, 18], [-18, 16], w);
  const q0 = w <= 0.5 ? lerpPt(p0, p1, w * 2) : lerpPt(p1, p2, (w - 0.5) * 2);
  const q1 = lerpPt([20, 18], [18, 16], w);

  const droopTilt = Math.sin(w * Math.PI) * 12;
  const droopDrop = Math.sin(w * Math.PI) * 6;
  const stageBadge =
    w >= 0.88
      ? 'ㅊ ➔ ㅅ ➔ [ㄷ]'
      : w > 0.08
      ? 'ㅅ ➔ [ㄷ]'
      : s >= 0.65
      ? 'ㅊ ➔ ㅅ'
      : 'ㅊ';

  return (
    <g>
      {/* Clean Soft Backdrop Card for Maximum Readability */}
      <rect x="-54" y="-44" width="108" height="86" rx="16" fill="#FFFFFF" fillOpacity="0.94" stroke="#E11D48" strokeWidth="3" />

      {/* Top Stage Pill */}
      <g transform="translate(0, -52)">
        <rect x="-58" y="-12" width="116" height="22" rx="11" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2" />
        <text x="0" y="3.5" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">
          {stageBadge}
        </text>
      </g>

      <g transform={`translate(0, ${6 + droopDrop}) rotate(${droopTilt})`}>
        {/* 1. Top Tick (윗꼭지 of ㅊ) — pops upward and vanishes on flower snap! */}
        {s < 0.95 && (
          <g transform={`translate(0, ${-s * 34})`} opacity={1 - s}>
            <line x1="0" y1="-34" x2="0" y2="-24" stroke="#0F172A" strokeWidth="11" strokeLinecap="round" />
            <line x1="0" y1="-34" x2="0" y2="-24" stroke="#E11D48" strokeWidth="6.8" strokeLinecap="round" />
          </g>
        )}

        {/* 2. Horizontal Crossbar (ㅡ of ㅊ) — shrinks & vanishes right after snap, leaving pure ㅅ! */}
        {s < 0.95 && (
          <g opacity={1 - s}>
            <line
              x1={-21 * (1 - s * 0.92)}
              y1="-18"
              x2={21 * (1 - s * 0.92)}
              y2="-18"
              stroke="#0F172A"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <line
              x1={-21 * (1 - s * 0.92)}
              y1="-18"
              x2={21 * (1 - s * 0.92)}
              y2="-18"
              stroke="#E11D48"
              strokeWidth="6.8"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* 3. Continuous ㅅ -> ㄷ Morphing Strokes! */}
        <path
          d={`M${p0[0]} ${p0[1]} L${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`}
          fill="none"
          stroke="#0F172A"
          strokeWidth="11.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M${q0[0]} ${q0[1]} L${q1[0]} ${q1[1]}`}
          fill="none"
          stroke="#0F172A"
          strokeWidth="11.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M${p0[0]} ${p0[1]} L${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`}
          fill="none"
          stroke="#E11D48"
          strokeWidth="7.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M${q0[0]} ${q0[1]} L${q1[0]} ${q1[1]}`}
          fill="none"
          stroke="#E11D48"
          strokeWidth="7.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Wilting "축~" curved motion lines while drooping into ㄷ */}
      {w > 0.1 && w < 0.92 && (
        <g stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M-36 -8 Q-42 6 -34 18" />
          <path d="M36 -8 Q42 6 34 18" />
        </g>
      )}
    </g>
  );
};

// ===========================================================================
// ㅋ (부엌) — Exaggerated Larva-Style Skillet Held by Left Handle + Giant ㅋ Dough Squash -> ㄱ!
// ===========================================================================
export const LarvaChefPanSvg: React.FC = () => (
  <g>
    {/* Handle anchored at (0,0) in Jollaman's hand, extending RIGHT into giant skillet bowl */}
    <rect x="-12" y="-5" width="76" height="12" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
    <circle cx="-4" cy="1" r="3.5" fill="#94A3B8" />
    {/* Exaggerated HUGE Cast-Iron Pan Bowl on the RIGHT */}
    <ellipse cx="132" cy="2" rx="68" ry="23" fill="#334155" stroke="#0F172A" strokeWidth="4.5" />
    <ellipse cx="132" cy="4" rx="54" ry="15" fill="#1E293B" />
    <path d="M92 -5 Q132 -14 172 -5" fill="none" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
  </g>
);

export const GiantCastIronSkilletSvg: React.FC = () => (
  <g>
    <rect x="36" y="-6" width="66" height="14" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
    <circle cx="94" cy="1" r="4" fill="#94A3B8" />
    <ellipse cx="0" cy="0" rx="48" ry="22" fill="#334155" stroke="#0F172A" strokeWidth="4" />
    <ellipse cx="0" cy="2" rx="36" ry="14" fill="#1E293B" />
    <path d="M-24 -6 Q0 -14 24 -6" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
  </g>
);

export const LarvaKieukDoughSvg: React.FC<{
  squashT: number;
  splatted: boolean;
}> = ({ squashT, splatted }) => {
  const s = Math.max(0, Math.min(1, squashT));
  const merge = Math.min(1, s / 0.68);
  const flattened = s >= 0.68;
  // Middle horizontal bar slides UP into top horizontal bar as dough flattens on head!
  const midBarY = -1 - merge * 14;

  return (
    <g>
      {!splatted ? (
        /* Exaggerated Larva-style Huge Plump Golden Dough in Pan / Midair */
        <g>
          <ellipse cx="0" cy="0" rx="54" ry="28" fill="#FDE68A" stroke="#D97706" strokeWidth="4" />
          <ellipse cx="-12" cy="-10" rx="26" ry="8" fill="#FEF3C7" opacity="0.7" />
        </g>
      ) : (
        /* Splatted Wide Gooey Dough Draped Over Chef Hat + Dripping Sides! */
        <g transform={`scale(${1 + merge * 0.14}, ${1 - merge * 0.22})`}>
          <path
            d="M-62 6 Q-64 -24 0 -26 Q64 -24 62 6 Q60 22 48 16 Q42 28 34 14 Q14 20 0 15 Q-18 20 -36 14 Q-44 28 -50 16 Q-60 22 -62 6 Z"
            fill="#FDE68A"
            stroke="#D97706"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <ellipse cx="-16" cy="-13" rx="28" ry="7" fill="#FEF3C7" opacity="0.72" />
        </g>
      )}

      {/* Giant Vector ㅋ -> ㄱ inside Dough! You literally watch the 2 horizontal bars flatten into 1! */}
      <g transform="translate(0, 1)">
        {/* Top bar + Right vertical stem (always stays crisp ㄱ frame) */}
        <path
          d="M-22 -15 H18 V17"
          fill="none"
          stroke="#0F172A"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M-22 -15 H18 V17"
          fill="none"
          stroke="#0284C7"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Middle horizontal stroke of ㅋ compressing upward into top bar -> vanishes into ㄱ! */}
        {!flattened && (
          <g opacity={1 - Math.max(0, (merge - 0.72) / 0.28)}>
            <line
              x1="-22"
              y1={midBarY}
              x2="15"
              y2={midBarY}
              stroke="#0F172A"
              strokeWidth={11.5 - merge * 4}
              strokeLinecap="round"
            />
            <line
              x1="-22"
              y1={midBarY}
              x2="15"
              y2={midBarY}
              stroke="#0EA5E9"
              strokeWidth={7 - merge * 3}
              strokeLinecap="round"
            />
          </g>
        )}
      </g>

      {/* Comic Squash Arrows while ㅋ's 2 horizontal bars are being pressed into ㄱ! */}
      {splatted && !flattened && (
        <g>
          <polygon points="-6,-38 6,-38 0,-26" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="-6,30 6,30 0,18" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
};

export const ChefHatSvg: React.FC = () => (
  <g>
    <path
      d="M-14 4 L-16 -10 Q-24 -18 -14 -26 Q0 -36 14 -26 Q24 -18 16 -10 L14 4 Z"
      fill="#FFFFFF"
      stroke="#334155"
      strokeWidth="2.5"
    />
    <rect x="-14" y="0" width="28" height="7" rx="2" fill="#F1F5F9" stroke="#334155" strokeWidth="2" />
  </g>
);

// ===========================================================================
// ㅌ (밭) — Giant ㅌ-Shaped Farm Soil Ridge + Colossal Radish Yank Crushes Middle Ridge -> ㄷ!
// ===========================================================================
export const GiantFarmRadishSvg: React.FC<{
  pulledOut: boolean;
  straining?: boolean;
  walkTime?: number;
}> = ({ pulledOut, straining = false, walkTime = 0 }) => {
  const vib = straining ? Math.sin(walkTime * 48) * 3.5 : 0;
  return (
    <g transform={`translate(${vib}, 0)`}>
      {/* Lush Green Radish Leaves */}
      <path d="M0 -8 Q-22 -42 -38 -28 M0 -8 Q22 -42 38 -28 M0 -8 L0 -46" fill="none" stroke="#16A34A" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="-34" cy="-30" r="11" fill="#22C55E" />
      <circle cx="34" cy="-30" r="11" fill="#22C55E" />
      <circle cx="0" cy="-48" r="12" fill="#4ADE80" />
      {straining && (
        <g>
          <circle cx={-34 - ((walkTime * 35) % 18)} cy={4 - ((walkTime * 25) % 14)} r="4" fill="#78350F" />
          <circle cx={34 + ((walkTime * 35) % 18)} cy={2 - ((walkTime * 28) % 14)} r="4.5" fill="#92400E" />
        </g>
      )}
      {pulledOut ? (
        <g>
          <path d="M-28 0 Q-34 36 0 64 Q34 36 28 0 Q0 -12 -28 0 Z" fill="#F8FAFC" stroke="#475569" strokeWidth="3.8" />
          <path d="M-26 2 Q0 -10 26 2 Q22 18 -22 18 Z" fill="#4ADE80" opacity="0.45" />
          <text x="0" y="34" textAnchor="middle" fontSize="22" fontWeight="900" fill="#D97706">ㄷ</text>
        </g>
      ) : (
        <g>
          <path d="M-28 10 Q0 -12 28 10 L32 26 L-32 26 Z" fill="#F8FAFC" stroke="#475569" strokeWidth="3.5" />
          <text x="0" y="18" textAnchor="middle" fontSize="18" fontWeight="900" fill="#D97706">ㅌ</text>
        </g>
      )}
    </g>
  );
};

export const ColossalFarmRadishSvg: React.FC<{
  pulledOut: boolean;
  straining?: boolean;
  walkTime?: number;
  subtleOutline?: boolean;
}> = ({ pulledOut, straining = false, walkTime = 0, subtleOutline = false }) => {
  const vib = straining ? Math.sin(walkTime * 52) * 2.5 : 0;
  const leafStroke = subtleOutline ? '#166534' : '#15803D';
  const leafStrokeW = subtleOutline ? 1.5 : 2.2;
  const bodyStroke = subtleOutline ? '#64748B' : '#334155';
  const bodyStrokeW = subtleOutline ? 2.4 : 4.2;
  return (
    /* (0, 0) = thick green leaf collar gripped directly by Jollaman's two hands! Enlarged Larva scale! */
    <g transform={`translate(${vib}, 0) scale(1.16)`}>
      {/* Giant Lush Leaf Plume Above Collar */}
      <path d="M0 0 Q-28 -44 -50 -28 M0 0 Q28 -44 50 -28 M0 0 L-10 -56 M0 0 L12 -52" fill="none" stroke="#15803D" strokeWidth="7" strokeLinecap="round" />
      <circle cx="-46" cy="-30" r="14" fill="#22C55E" stroke={leafStroke} strokeWidth={leafStrokeW} />
      <circle cx="46" cy="-30" r="14" fill="#22C55E" stroke={leafStroke} strokeWidth={leafStrokeW} />
      <circle cx="-10" cy="-58" r="15" fill="#4ADE80" stroke={leafStroke} strokeWidth={leafStrokeW} />
      <circle cx="14" cy="-54" r="14" fill="#22C55E" stroke={leafStroke} strokeWidth={leafStrokeW} />

      {/* Thick Leaf Grip Collar right at (0, 0) */}
      <rect x="-15" y="-9" width="30" height="16" rx="6" fill="#4ADE80" stroke={subtleOutline ? '#15803D' : '#14532D'} strokeWidth={subtleOutline ? 1.8 : 2.8} />

      {straining && (
        <g>
          <circle cx={-34 - ((walkTime * 42) % 22)} cy={20 - ((walkTime * 28) % 16)} r="5" fill="#78350F" />
          <circle cx={36 + ((walkTime * 42) % 22)} cy={18 - ((walkTime * 30) % 16)} r="5.5" fill="#92400E" />
        </g>
      )}

      {pulledOut ? (
        /* Colossal Plump White Radish Root (bigger than Jollaman!) */
        <g>
          <path
            d="M-38 14 Q-52 66 0 104 Q52 66 38 14 Q0 -2 -38 14 Z"
            fill="#F8FAFC"
            stroke={bodyStroke}
            strokeWidth={bodyStrokeW}
            strokeLinejoin="round"
          />
          <path d="M-35 16 Q0 0 35 16 Q30 34 -30 34 Z" fill="#4ADE80" opacity="0.58" />
          {/* Soil specks & tiny roots */}
          <path d="M-22 52 H-10 M12 68 H24 M0 104 L-4 118" fill="none" stroke={subtleOutline ? '#94A3B8' : '#64748B'} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="-18" cy="72" r="3" fill="#78350F" opacity="0.7" />
          <circle cx="16" cy="54" r="3.5" fill="#92400E" opacity="0.7" />
        </g>
      ) : (
        /* Exposed Radish Shoulder Emerging from Soil */
        <g>
          <path d="M-34 18 Q0 -2 34 18 L40 46 L-40 46 Z" fill="#F8FAFC" stroke={bodyStroke} strokeWidth={subtleOutline ? 1.5 : 3.8} />
          <path d="M-32 20 Q0 2 32 20 Q28 32 -28 32 Z" fill="#4ADE80" opacity="0.55" />
        </g>
      )}
    </g>
  );
};

export const TieutFarmRidgeSvg: React.FC<{
  flattenT: number;
  walkTime: number;
}> = ({ flattenT, walkTime }) => {
  const f = Math.max(0, Math.min(1, flattenT));
  const smash = Math.min(1, f / 0.72);
  const morphed = f >= 0.72;
  // Top horizontal bar of ㅌ slams DOWNWARD into middle horizontal bar -> fusing into ONE top bar of [ㄷ]!
  const topBarY = 4 + smash * 30;
  const spineTopY = 4 + smash * 30;

  return (
    /* Strictly BELOW ground surface y=0 (GROUND_Y): y = +4 .. +108 carved directly into the brown earth! */
    <g>
      {/* Ground Perspective Skewed Trench Channels Carved INTO the Earth */}
      <g transform="translate(0, 8) skewX(-12)">
        {/* 1. LEFT VERTICAL SUNKEN TRENCH (Top portion compresses down with crushed top bar -> [ㄷ] spine!) */}
        <rect
          x="-94"
          y={spineTopY}
          width="34"
          height={92 - spineTopY}
          rx="12"
          fill="#3B1603"
          stroke="#B45309"
          strokeWidth="2.8"
        />

        {/* 2. BOTTOM HORIZONTAL SUNKEN TRENCH (Anchor base of ㅌ and ㄷ) */}
        <rect x="-94" y="68" width="192" height="24" rx="11" fill="#3B1603" stroke="#B45309" strokeWidth="2.8" />

        {/* 3. MIDDLE HORIZONTAL SUNKEN TRENCH (Remains intact & absorbs crushed top bar to form [ㄷ]!) */}
        <rect x="-94" y="34" width="186" height="24" rx="11" fill="#3B1603" stroke="#B45309" strokeWidth="2.8" />

        {/* 4. TOP HORIZONTAL SUNKEN TRENCH OF ㅌ — Slammed DOWN onto middle bar & fused into [ㄷ]! */}
        {!morphed && (
          <rect
            x="-94"
            y={topBarY}
            width="186"
            height="22"
            rx="11"
            fill="#3B1603"
            stroke="#F59E0B"
            strokeWidth="2.8"
            opacity={1 - Math.max(0, (smash - 0.72) / 0.28)}
          />
        )}
      </g>

      {/* Downward Crush Arrow Emphasizing Top ㅡ Merging Into Middle ㅡ */}
      {f > 0.04 && !morphed && (
        <polygon points="-12,4 12,4 0,24" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.8" />
      )}

      {/* Dirt Splash Clods When Giant Radish Slams Down Onto Top Bar */}
      {f > 0.04 && !morphed && (
        <g>
          <circle cx={-52 - f * 48} cy={36 - Math.sin(f * Math.PI) * 58} r="7" fill="#78350F" stroke="#451A03" strokeWidth="1.8" />
          <circle cx={54 + f * 48} cy={34 - Math.sin(f * Math.PI) * 62} r="8" fill="#92400E" stroke="#451A03" strokeWidth="1.8" />
          <circle cx={Math.sin(walkTime * 22) * 14} cy={28 - Math.sin(f * Math.PI) * 68} r="6" fill="#B45309" />
        </g>
      )}
    </g>
  );
};

export const FarmDirtPitMoundSvg: React.FC = () => (
  <g>
    <ellipse cx="0" cy="2" rx="46" ry="11" fill="#451A03" />
    <path d="M-54 6 Q-34 -22 -14 -14 Q0 -26 16 -14 Q36 -22 54 6 Z" fill="#92400E" stroke="#451A03" strokeWidth="3.5" />
    <circle cx="-22" cy="-4" r="4" fill="#78350F" />
    <circle cx="24" cy="-5" r="4.5" fill="#B45309" />
  </g>
);

// ===========================================================================
// ㅍ (높다) — Finale! Sky-High King Dumpling Tower Crushes ㅍ Table Middle -> [ㅂ] Cradle + Scoreboard "우승!!"
// ===========================================================================
// Openable Stainless Steel Steamer Pot for ㅍ Finale (Jollaman physically lifts lid & pulls dumplings out!)
export const OpenableSteamerPotSvg: React.FC<{
  lidOpenT: number;
  remainingCount: number;
  walkTime: number;
}> = ({ lidOpenT, remainingCount, walkTime }) => {
  const open = Math.max(0, Math.min(1, lidOpenT));
  const lidRot = -open * 105;
  const lidLiftY = -open * 14;
  return (
    <g>
      {/* Steamed Dumplings visible inside pot when lid is open */}
      {open > 0.25 && remainingCount > 0 && (
        <g>
          {Array.from({ length: Math.min(5, remainingCount) }).map((_, idx) => (
            <g key={idx} transform={`translate(${-24 + idx * 12}, -56) scale(0.45)`}>
              <GiantClayKingDumplingSvg label="" />
            </g>
          ))}
        </g>
      )}

      {/* Stainless Steamer Pot Body */}
      <rect x="-46" y="-58" width="92" height="58" rx="7" fill="#CBD5E1" stroke="#0F172A" strokeWidth="3.2" />
      <rect x="-36" y="-54" width="22" height="48" rx="3" fill="#F8FAFC" opacity="0.55" />
      <rect x="-50" y="-64" width="100" height="9" rx="4" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2.8" />
      <ellipse cx="-52" cy="-38" rx="7" ry="5" fill="none" stroke="#0F172A" strokeWidth="3" />
      <ellipse cx="52" cy="-38" rx="7" ry="5" fill="none" stroke="#0F172A" strokeWidth="3" />
      <text x="0" y="-26" textAnchor="middle" fontSize="14" fontWeight="900" fill="#E11D48">찜통</text>

      {/* Hinged Round Domed Lid rotating open on left hinge! */}
      <g transform={`translate(-44, ${-64 + lidLiftY}) rotate(${lidRot})`}>
        <path d="M-2 0 Q44 -28 90 0 Z" fill="#E2E8F0" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
        <rect x="38" y="-24" width="12" height="7" rx="3" fill="#0F172A" />
      </g>

      {/* Steam Puffs pouring out when opened */}
      {open > 0.35 &&
        [-18, 4, 24].map((sx, idx) => (
          <circle
            key={`ps-${sx}`}
            cx={sx + Math.sin(walkTime * 6 + idx) * 5}
            cy={-78 - ((walkTime * 36 + idx * 10) % 28)}
            r="6.5"
            fill="#FFFFFF"
            opacity="0.72"
          />
        ))}
    </g>
  );
};

export const PieupHighTowerFinaleSvg: React.FC<{
  dumplingCount: number;
  scorePhase: number;
  collapseT: number;
  won: boolean;
  walkTime: number;
}> = ({ dumplingCount, scorePhase, collapseT, won, walkTime }) => {
  const cEase = Math.min(1, Math.max(0, collapseT) / 0.78);
  const collapsed = collapseT >= 0.78;
  // Exaggerated bold thick RED ㅍ table -> top tabletop sinks to mid-height y=-60 -> bold [ㅂ]!
  const barY = -122 + cEase * 62;
  const barHalfW = 112 - cEase * 34; // 112 (wide dramatic overhanging ㅍ top) -> 78 (flush inside ㅂ pillars!)
  const baseHalfW = 108 - cEase * 28; // 108 (wide bold ㅍ base) -> 80 (sturdy ㅂ bottom!)
  const shakeX = !collapsed && collapseT > 0.04 ? Math.sin(walkTime * 68) * 3.5 : 0;

  const count = Math.max(0, Math.min(10, dumplingCount));

  return (
    <g>
      {/* Crowd & Judges "높다!!" Shout Bubble (Emphasized with red "높") */}
      {scorePhase > 0.04 && (
        <g transform="translate(152, -238)">
          <BigShoutBubbleSvg prefix="" target="높" suffix="다!!" scale={1.36} tailSide="left" />
        </g>
      )}

      {/* Exaggerated Bold Thick Red ㅍ -> ㅂ Transforming Prep Table + Single-Column 10-Layer King Dumpling Tower */}
      <g transform={`translate(${shakeX}, 0)`}>
        {/* Table Structural Frame: Extra-Thick Red Left Pillar + Right Pillar + Bottom Beam */}
        <rect x="-78" y="-122" width="22" height="122" rx="5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="4" />
        <rect x="-73" y="-116" width="5" height="104" rx="2" fill="#FCA5A5" opacity="0.45" />
        <rect x="56" y="-122" width="22" height="122" rx="5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="4" />
        <rect x="61" y="-116" width="5" height="104" rx="2" fill="#FCA5A5" opacity="0.45" />
        <rect
          x={-baseHalfW}
          y="-20"
          width={baseHalfW * 2}
          height="20"
          rx="6"
          fill="#B91C1C"
          stroke="#7F1D1D"
          strokeWidth="4"
        />

        {/* Thick Sinking Top Beam of ㅍ -> Drops to Mid-Height (-60) Forming Bold [ㅂ]! */}
        <rect
          x={-barHalfW}
          y={barY}
          width={barHalfW * 2}
          height="22"
          rx="6"
          fill={collapsed ? '#EF4444' : '#F87171'}
          stroke="#7F1D1D"
          strokeWidth="4.2"
        />
        <line
          x1={-barHalfW + 10}
          y1={barY + 6}
          x2={barHalfW - 10}
          y2={barY + 6}
          stroke="#FECACA"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Highlighted Giant Letter Overlay (ㅍ before collapse -> [ㅂ] cradle after!) */}
        <text
          x="0"
          y={collapsed ? -27 : -54}
          textAnchor="middle"
          fontSize="21"
          fontWeight="900"
          fill="#FFFFFF"
          stroke="#7F1D1D"
          strokeWidth="3"
          style={{ paintOrder: 'stroke fill' }}
        >
          {collapsed ? 'ㅍ ➔ [ㅂ]' : 'ㅍ'}
        </text>

        {/* ALL 10 KING DUMPLINGS STACKED IN ONE SINGLE VERTICAL COLUMN UPWARD! */}
        <g transform={`translate(0, ${barY})`}>
          {Array.from({ length: count }).map((_, idx) => {
            const isTopCrown = idx === 9;
            const dy = -5 - idx * 17.5;
            const wobble = count >= 7 && !collapsed ? Math.sin(walkTime * 8 + idx * 0.6) * (idx * 0.28) : 0;
            return (
              <g key={idx} transform={`translate(${wobble}, ${dy}) scale(${isTopCrown ? 0.54 : 0.43})`}>
                <GiantClayKingDumplingSvg
                  withFlowerGarnish={isTopCrown}
                  label={isTopCrown && won ? '[ㅂ]' : `${idx + 1}`}
                />
              </g>
            );
          })}
        </g>

        {/* "우지직!" Comic Snap Indicator While ㅍ Top Collapses Into ㅂ */}
        {collapseT > 0.04 && !collapsed && (
          <g transform="translate(0, -98)">
            <rect x="-46" y="-15" width="92" height="30" rx="9" fill="#FEF08A" stroke="#DC2626" strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" fontSize="16" fontWeight="900" fill="#DC2626">
              우지직!!
            </text>
          </g>
        )}
      </g>
    </g>
  );
};

export const PieupTowerIconSvg: React.FC = () => (
  <g>
    {/* Compact [ㅂ] Cradle Table Holding Tall Golden Dumpling Tower */}
    <path d="M-28 -16 V24 H28 V-16 M-28 8 H28" fill="none" stroke="#059669" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="translate(-12, 4) scale(0.28)"><GiantClayKingDumplingSvg label="" /></g>
    <g transform="translate(12, 4) scale(0.28)"><GiantClayKingDumplingSvg label="" /></g>
    <g transform="translate(0, -14) scale(0.36)"><GiantClayKingDumplingSvg withFlowerGarnish={true} label="높다" /></g>
  </g>
);

// ===========================================================================
// ㅆ (있다) — Pulls [ㄷ] Broth From Behind Countertop Slab -> Jollaman Carries & Drops Into Pot!
// ===========================================================================
export const SecretBrothPackSvg: React.FC<{
  scale?: number;
  glowHalo?: boolean;
  walkTime?: number;
}> = ({ scale = 1, glowHalo = false, walkTime = 0 }) => (
  <g transform={`scale(${scale})`}>
    {glowHalo && (
      <circle cx="0" cy="0" r="34" fill="#FEF08A" opacity={0.55 + Math.sin(walkTime * 12) * 0.2} />
    )}
    <rect x="-26" y="-18" width="52" height="36" rx="8" fill="#FACC15" stroke="#92400E" strokeWidth="3.2" />
    <path d="M-26 -8 H26" stroke="#FEF08A" strokeWidth="3" />
    <text x="0" y="5.5" textAnchor="middle" fontSize="13" fontWeight="900" fill="#B91C1C">
      비법육수
    </text>
  </g>
);

export const SecretBrothHotpotSvg: React.FC<{
  reaching: boolean;
  emerging: boolean;
  pullT: number;
  splashProgress: number;
  walkTime: number;
}> = ({ reaching, emerging, pullT, splashProgress, walkTime }) => {
  const landed = splashProgress >= 0.72;
  const p = Math.max(0, Math.min(1, pullT));
  const shake = reaching && !emerging ? Math.sin(walkTime * 38) * 3 : 0;

  // Starts hidden BELOW countertop top edge (y = -62 -> starts at -28 clipped at -62), rises cleanly OVER the lip to -82!
  const emergeY = -28 - p * 54;

  return (
    <g>
      <defs>
        {/* Clips strictly ABOVE countertop top surface (local y <= -62) so broth emerges from BEHIND the counter slab! */}
        <clipPath id="b6AboveCounterClip">
          <rect x="-260" y="-320" width="520" height="258" />
        </clipPath>
      </defs>

      {/* Left: Behind-Counter Rear Gap Divider resting right on the countertop top edge (y = -62) */}
      <g transform={`translate(${-116 + shake}, -62)`}>
        {/* Rear counter gap / stash rim on top of the stainless slab */}
        <rect x="-46" y="-6" width="92" height="6" rx="2.5" fill="#475569" stroke="#0F172A" strokeWidth="2.2" />
        {!emerging && splashProgress === 0 && (
          <g opacity="0.55">
            <rect x="-26" y="-16" width="14" height="10" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
            <rect x="8" y="-18" width="16" height="12" rx="2" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
          </g>
        )}
      </g>

      {/* Broth Pack Physically Emerging UPWARD From Behind Countertop Slab (clipped cleanly along y = -62!) */}
      {emerging && (
        <g clipPath="url(#b6AboveCounterClip)">
          <g transform={`translate(-116, ${emergeY})`}>
            <SecretBrothPackSvg scale={0.95 + p * 0.22} glowHalo={p > 0.6} walkTime={walkTime} />
          </g>
        </g>
      )}

      {/* Right: Steaming Pot/Steamer-Kettle Sitting Flush on Countertop (y = -62) */}
      <g transform="translate(48, -62)">
        {/* Gas Burner Base */}
        <rect x="-38" y="-8" width="76" height="8" rx="2" fill="#334155" stroke="#0F172A" strokeWidth="2" />
        {/* Pot Body */}
        <path
          d="M-46 -44 H46 L38 -8 H-38 Z"
          fill={landed ? '#F59E0B' : '#CBD5E1'}
          stroke="#0F172A"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <ellipse cx="-49" cy="-32" rx="7" ry="4.5" fill="none" stroke="#0F172A" strokeWidth="3" />
        <ellipse cx="49" cy="-32" rx="7" ry="4.5" fill="none" stroke="#0F172A" strokeWidth="3" />
        {/* Broth Surface */}
        <ellipse cx="0" cy="-44" rx="43" ry="9" fill={landed ? '#FACC15' : '#94A3B8'} stroke="#0F172A" strokeWidth="2.4" />
        {splashProgress > 0.05 && splashProgress < 0.9 && (
          <g>
            <circle cx={-16 * splashProgress} cy={-50 - Math.sin(splashProgress * Math.PI) * 28} r="5.5" fill="#FDE047" />
            <circle cx={16 * splashProgress} cy={-50 - Math.sin(splashProgress * Math.PI) * 32} r="6" fill="#FACC15" />
            <circle cx="0" cy={-54 - Math.sin(splashProgress * Math.PI) * 36} r="7" fill="#FEF08A" />
          </g>
        )}
        {landed && (
          <>
            <text x="0" y="-19" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF" stroke="#92400E" strokeWidth="2" style={{ paintOrder: 'stroke fill' }}>
              비법육수!
            </text>
            {/* Savory Rising Golden Steam */}
            {[-20, 0, 20].map((sx, idx) => (
              <circle
                key={sx}
                cx={sx + Math.sin(walkTime * 6 + idx) * 4}
                cy={-60 - ((walkTime * 28 + idx * 9) % 26)}
                r="6"
                fill="#FEF08A"
                opacity="0.78"
              />
            ))}
          </>
        )}
      </g>
    </g>
  );
};

export const ChefVictoryTrophySvg: React.FC<{ walkTime: number }> = ({ walkTime }) => (
  <g transform={`translate(0, ${Math.sin(walkTime * 5) * 3}) scale(1.68)`}>
    <path d="M-15 -18 H15 L10 3 Q0 11 -10 3 Z" fill="#FACC15" stroke="#92400E" strokeWidth="2.4" />
    <path d="M-9 -14 L-6 1" stroke="#FEF08A" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
    <path d="M-15 -14 Q-23 -14 -21 -5 Q-19 2 -11 0" fill="none" stroke="#D97706" strokeWidth="2.5" />
    <path d="M15 -14 Q23 -14 21 -5 Q19 2 11 0" fill="none" stroke="#D97706" strokeWidth="2.5" />
    <rect x="-3.5" y="5" width="7" height="8.5" fill="#D97706" stroke="#92400E" strokeWidth="1.2" />
    <rect x="-11" y="13" width="22" height="5.5" rx="2" fill="#92400E" />
    <text x="0" y="-4" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#78350F">1위</text>
  </g>
);

export const BatchimWordHighlightSignSvg: React.FC<{
  prefix?: string;
  target: string;
  suffix?: string;
  arrowTo?: [number, number];
  scale?: number;
  fontSize?: number;
}> = ({ prefix, target, suffix, arrowTo, scale = 1, fontSize = 36 }) => {
  const fullLen = (prefix?.length ?? 0) + target.length + (suffix?.length ?? 0);
  const approxW = Math.max(82, fullLen * fontSize * 0.92 + 34);
  const boxH = fontSize * 1.48 + 14;
  const halfW = approxW / 2;
  const halfH = boxH / 2;

  let arrowEls: React.ReactNode = null;
  if (arrowTo) {
    const [tx, ty] = arrowTo;
    const angle = Math.atan2(ty, tx);
    const startX = Math.cos(angle) * (halfW * 0.68);
    const startY = Math.sin(angle) * (halfH * 0.86);
    const ux = Math.cos(angle);
    const uy = Math.sin(angle);
    const px = -uy;
    const py = ux;
    const tipBack = 14;
    const p1x = tx - ux * tipBack + px * 8;
    const p1y = ty - uy * tipBack + py * 8;
    const p2x = tx - ux * tipBack - px * 8;
    const p2y = ty - uy * tipBack - py * 8;
    const lineEndX = tx - ux * (tipBack - 3);
    const lineEndY = ty - uy * (tipBack - 3);
    arrowEls = (
      <g>
        <line x1={startX} y1={startY} x2={lineEndX} y2={lineEndY} stroke="#0F172A" strokeWidth="8" strokeLinecap="round" />
        <line x1={startX} y1={startY} x2={lineEndX} y2={lineEndY} stroke="#E11D48" strokeWidth="4.4" strokeLinecap="round" />
        <polygon points={`${tx},${ty} ${p1x},${p1y} ${p2x},${p2y}`} fill="#E11D48" stroke="#0F172A" strokeWidth="2.4" strokeLinejoin="round" />
      </g>
    );
  }

  return (
    <g transform={`scale(${scale})`}>
      {arrowEls}
      <rect x={-halfW + 3} y={-halfH + 4} width={approxW} height={boxH} rx="16" fill="#0F172A" opacity="0.24" />
      <rect
        x={-halfW}
        y={-halfH}
        width={approxW}
        height={boxH}
        rx="16"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="3.6"
      />
      <rect
        x={-halfW + 4}
        y={-halfH + 4}
        width={approxW - 8}
        height={boxH - 8}
        rx="12"
        fill="none"
        stroke="#FACC15"
        strokeWidth="2.2"
      />
      <text x="0" y={fontSize * 0.34} textAnchor="middle" fontSize={fontSize} fontWeight="900">
        {prefix && <tspan fill="#0F172A">{prefix}</tspan>}
        <tspan fill="#E11D48" fontSize={fontSize * 1.12}>
          {target}
        </tspan>
        {suffix && <tspan fill="#0F172A">{suffix}</tspan>}
      </text>
    </g>
  );
};

export const ThoughtCloudBubbleSvg: React.FC<{
  text?: string;
  prefix?: string;
  target?: string;
  suffix?: string;
  tailSide?: 'left' | 'right';
  scale?: number;
}> = ({ text, prefix, target, suffix, tailSide = 'left', scale = 1 }) => {
  const isLongText = !target && (text?.length ?? 0) >= 6;
  return (
    <g transform={`scale(${scale})`}>
      {/* Trailing Thought Dots */}
      {tailSide === 'right' ? (
        <>
          <circle cx="58" cy="46" r="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
          <circle cx="40" cy="31" r="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.6" />
        </>
      ) : (
        <>
          <circle cx="-26" cy="40" r="4.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="-16" cy="27" r="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
        </>
      )}
      {/* Drop Shadow */}
      <ellipse cx="4" cy="4" rx="88" ry="34" fill="#0F172A" opacity="0.22" />
      {/* Fluffy Cloud Bubble */}
      <path
        d="M-66 16 Q-92 12 -88 -10 Q-84 -32 -52 -30 Q-30 -48 0 -39 Q32 -48 54 -30 Q86 -30 88 -8 Q90 16 64 18 Q30 28 0 21 Q-32 28 -66 16 Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      <text x="0" y={isLongText ? 0 : 1} textAnchor="middle" fontSize={isLongText ? 20 : 24} fontWeight="900">
        {target ? (
          <>
            {prefix && <tspan fill="#0F172A">{prefix}</tspan>}
            <tspan fill="#E11D48" fontSize="27">
              {target}
            </tspan>
            {suffix && <tspan fill="#0F172A">{suffix}</tspan>}
          </>
        ) : (
          <tspan fill="#1E293B">{text}</tspan>
        )}
      </text>
    </g>
  );
};

export const BigShoutBubbleSvg: React.FC<{
  text?: string;
  prefix?: string;
  target?: string;
  suffix?: string;
  tailSide?: 'left' | 'right';
  scale?: number;
}> = ({ text, prefix, target, suffix, tailSide = 'left', scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    {/* Comic Shout Burst Tail */}
    {tailSide === 'right' ? (
      <polygon
        points="16,20 38,44 -4,22"
        fill="#FEF08A"
        stroke="#0F172A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
    ) : (
      <polygon
        points="-16,20 -34,42 4,22"
        fill="#FEF08A"
        stroke="#0F172A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
    )}
    {/* Spiky Comic Shout Starburst */}
    <path
      d="M-76 -16 L-58 -32 L-38 -20 L-14 -40 L12 -22 L38 -38 L56 -18 L80 -24 L72 0 L84 18 L58 20 L38 32 L14 20 L-12 34 L-36 20 L-64 26 L-60 4 Z"
      fill="#FEF08A"
      stroke="#0F172A"
      strokeWidth="3.6"
      strokeLinejoin="round"
    />
    <text x="2" y="8" textAnchor="middle" fontSize="28" fontWeight="900">
      {target ? (
        <>
          {prefix && <tspan fill="#0F172A">{prefix}</tspan>}
          <tspan fill="#E11D48" fontSize="32">
            {target}
          </tspan>
          {suffix && <tspan fill="#0F172A">{suffix}</tspan>}
        </>
      ) : (
        <tspan fill="#DC2626">{text}</tspan>
      )}
    </text>
  </g>
);

export const TossedKitchenClutterSvg: React.FC<{
  kind: 'ladle' | 'whisk' | 'spatula' | 'radish' | 'carrot';
}> = ({ kind }) => {
  switch (kind) {
    case 'ladle':
      return (
        <g>
          <line x1="-22" y1="-12" x2="10" y2="8" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M6 6 Q18 18 24 6 Q18 0 6 6 Z" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.4" />
        </g>
      );
    case 'whisk':
      return (
        <g>
          <rect x="-22" y="-3" width="16" height="6" rx="3" fill="#0F172A" />
          <ellipse cx="8" cy="0" rx="14" ry="8" fill="none" stroke="#94A3B8" strokeWidth="2.4" />
          <ellipse cx="8" cy="0" rx="14" ry="4" fill="none" stroke="#64748B" strokeWidth="2" />
        </g>
      );
    case 'spatula':
      return (
        <g>
          <line x1="-20" y1="0" x2="4" y2="0" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <rect x="4" y="-8" width="16" height="16" rx="3" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2.4" />
        </g>
      );
    case 'radish':
      return (
        <g>
          <path d="M-12 0 Q-14 -16 0 -20 Q14 -16 12 0 Q0 14 -12 0 Z" fill="#F8FAFC" stroke="#334155" strokeWidth="2.5" />
          <path d="M-8 -18 Q0 -30 8 -18" fill="none" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'carrot':
      return (
        <g>
          <polygon points="-16,-5 16,0 -16,5" fill="#F97316" stroke="#9A3412" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M-16 0 Q-26 -6 -24 -1 M-16 0 Q-26 6 -24 1" fill="none" stroke="#16A34A" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );
  }
};


