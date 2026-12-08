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
}> = ({ activeChar, isWalkingMode, walkTime, scrollOffset = 0 }) => {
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

  // ㄲ (밖): Jollaman's Kitchen on Left -> Snowy Winter Outside + Giant Truck on Right (No neighbor house!)
  if (activeChar === 'ㄲ') {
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

        {/* LEFT FOREGROUND HOUSE: Jollaman's Cozy Kitchen Interior (x = 16..338, roof below y=156 balloons!) */}
        <g>
          {/* Snowy roof above house wall */}
          <polygon points="4,182 178,154 348,182" fill="#EF4444" stroke="#991B1B" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M12 180 Q178 154 340 180" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />

          {/* Kitchen Wall Interior Cutaway */}
          <rect x="16" y="182" width="322" height="186" fill="#F8FAFC" stroke="#475569" strokeWidth="3.5" />
          {[214, 246, 278, 310, 342].map((ty) => (
            <line key={`k2h-${ty}`} x1="18" y1={ty} x2="336" y2={ty} stroke="#E2E8F0" strokeWidth="1.5" />
          ))}
          {[68, 120, 172, 224, 276].map((tx) => (
            <line key={`k2v-${tx}`} x1={tx} y1="184" x2={tx} y2="366" stroke="#E2E8F0" strokeWidth="1.5" />
          ))}

          {/* Kitchen Counter, Window & Spice Shelf on Left (matches Ep 1 kitchen!) */}
          <g opacity="0.72">
            <rect x="28" y="216" width="96" height="7" rx="2" fill="#B45309" />
            <rect x="38" y="196" width="14" height="20" rx="3" fill="#EF4444" />
            <rect x="62" y="198" width="14" height="18" rx="3" fill="#38BDF8" />
            <rect x="86" y="194" width="16" height="22" rx="3" fill="#FACC15" />
            <rect x="26" y="294" width="84" height="74" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
            <rect x="22" y="288" width="92" height="8" rx="2" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
            {/* Small kitchen window */}
            <rect x="150" y="200" width="66" height="54" rx="5" fill="#BAE6FD" stroke="#64748B" strokeWidth="3" />
            <line x1="183" y1="200" x2="183" y2="254" stroke="#FFFFFF" strokeWidth="2.5" />
            <line x1="150" y1="227" x2="216" y2="227" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>

          {/* Indoor Kitchen Sign */}
          <rect x="228" y="196" width="96" height="28" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
          <text x="276" y="215" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0284C7">
            우리집 부엌 ➔
          </text>
        </g>

        {/* Snowdrifts & Snowy Street Outside + Glossy Kitchen Floor Inside */}
        <path d="M338 358 Q510 330 690 350 T1000 340 L1000 368 L338 368 Z" fill="#E0F2FE" />
        <rect x="0" y="368" width="338" height="180" fill="#F0F9FF" />
        <rect x="338" y="368" width="662" height="180" fill="#BAE6FD" />
        <rect x="338" y="368" width="662" height="44" fill="#E0F2FE" />
        <line x1="0" y1="368" x2="1000" y2="368" stroke="#7DD3FC" strokeWidth="3.2" />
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
          {/* Contest Locker Sign */}
          <g transform="translate(495, 206)">
            <rect x="-86" y="-18" width="172" height="36" rx="8" fill="#0F172A" stroke="#FACC15" strokeWidth="2.5" />
            <text x="0" y="6" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFFFFF">
              흑백요리사 · 결승 대기실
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

  // ㅈ (빚다): Black & White Chef Contest Arena!
  if (activeChar === 'ㅈ') {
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
        {/* Dramatic Arena Spotlight Cone over Jollaman Prep Zone */}
        <polygon points="240,-80 420,-80 510,368 150,368" fill="#FEF9C3" opacity="0.16" />

        {/* Muted Arena Banners & Rival Black-Chef Station (y >= 188 so balloons stay clear) */}
        <g opacity="0.52">
          <g transform="translate(500, 204)">
            <rect x="-126" y="-20" width="126" height="40" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="0" y="-20" width="126" height="40" rx="6" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="-63" y="6" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0F172A">백수저</text>
            <text x="63" y="6" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF">흑수저</text>
          </g>
          {/* Distant Rival Black-Chef Counter on Right */}
          <g transform="translate(770, 368)">
            <rect x="-80" y="-68" width="160" height="68" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="-86" y="-74" width="172" height="10" rx="3" fill="#475569" />
            {/* Rival Silhouette */}
            <circle cx="0" cy="-108" r="13" fill="#0F172A" />
            <path d="M-12 -121 L12 -121 L10 -142 L-10 -142 Z" fill="#0F172A" />
            <path d="M-14 -94 L14 -94 L16 -74 L-16 -74 Z" fill="#0F172A" />
          </g>
        </g>

        {/* Sleek Black & White Checkered Contest Floor */}
        <rect x="0" y="368" width="1000" height="180" fill="#F8FAFC" />
        {Array.from({ length: 10 }).map((_, idx) => (
          <rect
            key={idx}
            x={idx * 100}
            y="368"
            width="50"
            height="180"
            fill="#1E293B"
            opacity="0.12"
          />
        ))}
        <line x1="0" y1="368" x2="1000" y2="368" stroke="#0F172A" strokeWidth="3.5" />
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
          <circle key={`hill-fl-${idx}`} cx={dot.x} cy={dot.y} r="5.5" fill={dot.c} opacity="0.75" />
        ))}
        {/* Lush Garden Grass Ground */}
        <rect x="0" y="346" width="1000" height="202" fill="#22C55E" />
        <rect x="0" y="366" width="1000" height="44" fill="#4ADE80" opacity="0.78" />
        <line x1="0" y1="368" x2="1000" y2="368" stroke="#15803D" strokeWidth="2.5" opacity="0.45" />
      </g>
    );
  }

  // ㅋ (부엌) & Walking Start: Upgraded Modern Kitchen! (Upper sky/wall y < 182 kept clean for balloons & ribbon knots)
  if (activeChar === 'ㅋ') {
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
        <rect x="0" y="-80" width="1000" height="292" fill="url(#b6KitchenUpperWall)" />
        {/* Glazed Tile Lower Backsplash (y = 212..368) */}
        <rect x="0" y="212" width="1000" height="156" fill="#FFFFFF" />
        {Array.from({ length: 18 }).map((_, c) => (
          <line key={`kv-${c}`} x1={c * 58} y1="212" x2={c * 58} y2="368" stroke="#E2E8F0" strokeWidth="1.6" />
        ))}
        {[244, 276, 308, 340].map((ry) => (
          <line key={`kh-${ry}`} x1="0" y1={ry} x2="1000" y2={ry} stroke="#E2E8F0" strokeWidth="1.6" />
        ))}
        {/* Soft Modern Trim Rail separating Upper Wall & Tile Backsplash */}
        <rect x="0" y="207" width="1000" height="7" fill="#CBD5E1" opacity="0.65" />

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

          {/* Center-Right Sunny Kitchen Window with Gingham Curtains (x = 455..595, y = 186..284 -> below [ㄷ] ribbon!) */}
          <g transform="translate(455, 186)">
            <rect x="0" y="0" width="140" height="96" rx="8" fill="#BAE6FD" stroke="#64748B" strokeWidth="4.5" />
            <path d="M4 76 Q36 56 72 72 T136 66 L136 92 L4 92 Z" fill="#86EFAC" />
            <circle cx="106" cy="28" r="11" fill="#FEF08A" />
            <line x1="70" y1="0" x2="70" y2="96" stroke="#FFFFFF" strokeWidth="4" />
            <line x1="0" y1="48" x2="140" y2="48" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M4 4 L34 4 L22 48 L30 92 L4 92 Z" fill="#FCA5A5" opacity="0.78" />
            <path d="M136 4 L106 4 L118 48 L110 92 L136 92 Z" fill="#FCA5A5" opacity="0.78" />
            <rect x="-8" y="94" width="156" height="9" rx="3" fill="#94A3B8" stroke="#64748B" strokeWidth="1.8" />
          </g>

          {/* Kitchen Range Hood & Stove Countertop (x = 630..820, y = 188..368 -> cleanly below [ㅂ]!) */}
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

          {/* Retro Mint-Sky Refrigerator on Far Right (x = 842..946, y = 196..368) */}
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
        </g>

        {/* Sleek Modern White & Ice-Sky-Blue Glossy Kitchen Floor */}
        <rect x="0" y="368" width="1000" height="180" fill="url(#b6KitchenFloor)" />
        {/* Subtle Polished Tile Lines & Glossy Diagonal Reflections */}
        {[140, 320, 500, 680, 860].map((fx) => (
          <line key={`fvx-${fx}`} x1={fx} y1="368" x2={fx + (fx - 500) * 0.25} y2="548" stroke="#BAE6FD" strokeWidth="1.6" opacity="0.55" />
        ))}
        {[408, 458].map((fy) => (
          <line key={`fh-${fy}`} x1="0" y1={fy} x2="1000" y2={fy} stroke="#BAE6FD" strokeWidth="1.4" opacity="0.5" />
        ))}
        {/* Crisp Glossy Light Sheen Bands */}
        <polygon points="90,368 230,368 175,548 25,548" fill="#FFFFFF" opacity="0.62" />
        <polygon points="560,368 655,368 615,548 515,548" fill="#FFFFFF" opacity="0.52" />
        <polygon points="815,368 880,368 855,548 790,548" fill="#FFFFFF" opacity="0.45" />
        {/* Clean Modern Baseboard Line */}
        <line x1="0" y1="368" x2="1000" y2="368" stroke="#7DD3FC" strokeWidth="3.5" />
        <line x1="0" y1="370.5" x2="1000" y2="370.5" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.9" />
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
        {/* Wooden Farm Fence in Background */}
        <g opacity="0.55">
          <rect x="40" y="324" width="920" height="6" rx="2" fill="#B45309" />
          {[70, 180, 290, 680, 790, 900].map((fx) => (
            <rect key={`ff-${fx}`} x={fx} y="304" width="10" height="48" rx="3" fill="#92400E" />
          ))}
        </g>
        {/* Scarecrow on Far Right */}
        <g transform="translate(845, 352)">
          <line x1="0" y1="0" x2="0" y2="-115" stroke="#78350F" strokeWidth="6" />
          <line x1="-38" y1="-82" x2="38" y2="-82" stroke="#78350F" strokeWidth="5" />
          <rect x="-18" y="-84" width="36" height="40" rx="4" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <circle cx="0" cy="-102" r="14" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" />
          <polygon points="-24,-110 24,-110 0,-130" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
        </g>
        {/* Rich Plowed Soil Ground */}
        <rect x="0" y="352" width="1000" height="195" fill="#92400E" />
        <rect x="0" y="366" width="1000" height="48" fill="#78350F" />
        <line x1="0" y1="368" x2="1000" y2="368" stroke="#451A03" strokeWidth="2.5" opacity="0.6" />
      </g>
    );
  }

  // ㅆ (있다): Exact Same Black & White Chef Arena & Spotlight as ㅈ!
  if (activeChar === 'ㅆ') {
    return (
      <g>
        <defs>
          <linearGradient id="b6ArenaClimaxBg" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="48%" stopColor="#1E293B" />
            <stop offset="52%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#F8FAFC" />
          </linearGradient>
        </defs>
        <rect x="0" y="-80" width="1000" height="448" fill="url(#b6ArenaClimaxBg)" />
        {/* Same Dramatic Arena Spotlight Cone as ㅈ */}
        <polygon points="240,-80 420,-80 510,368 150,368" fill="#FEF9C3" opacity="0.16" />

        {/* Same Muted Arena Banners & Rival Black-Chef Station as ㅈ */}
        <g opacity="0.52">
          <g transform="translate(500, 204)">
            <rect x="-126" y="-20" width="126" height="40" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="0" y="-20" width="126" height="40" rx="6" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="-63" y="6" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0F0F0F">백수저</text>
            <text x="63" y="6" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF">흑수저</text>
          </g>
          <g transform="translate(770, 368)">
            <rect x="-80" y="-68" width="160" height="68" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="-86" y="-74" width="172" height="10" rx="3" fill="#475569" />
            <circle cx="0" cy="-108" r="13" fill="#0F172A" />
            <path d="M-12 -121 L12 -121 L10 -142 L-10 -142 Z" fill="#0F172A" />
            <path d="M-14 -94 L14 -94 L16 -74 L-16 -74 Z" fill="#0F172A" />
          </g>
        </g>

        {/* Same Sleek Black & White Checkered Contest Floor as ㅈ */}
        <rect x="0" y="368" width="1000" height="180" fill="#F8FAFC" />
        {Array.from({ length: 10 }).map((_, idx) => (
          <rect
            key={idx}
            x={idx * 100}
            y="368"
            width="50"
            height="180"
            fill="#1E293B"
            opacity="0.12"
          />
        ))}
        <line x1="0" y1="368" x2="1000" y2="368" stroke="#0F172A" strokeWidth="3.5" />
      </g>
    );
  }

  // ㅍ (높다): Black & White Chef Grand Finale & Judges/Crowd Arena!
  return (
    <g>
      <defs>
        <linearGradient id="b6FinaleBg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="55%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
      </defs>
      <rect x="0" y="-80" width="1000" height="448" fill="url(#b6FinaleBg)" />
      {/* Grand Golden Center Spotlight */}
      <polygon points="270,-80 510,-80 610,368 180,368" fill="#FDE047" opacity="0.22" />

      {/* Cheering Audience Silhouettes on Far Right & Back Left */}
      <g opacity="0.46">
        {[90, 145, 200, 620, 675, 730, 785, 840, 895].map((cx, idx) => (
          <g key={cx} transform={`translate(${cx}, ${348 + (idx % 2) * 6})`}>
            <circle cx="0" cy="-26" r="11" fill="#020617" />
            <path d="M-14 20 Q-14 -12 0 -12 Q14 -12 14 20 Z" fill="#020617" />
          </g>
        ))}
      </g>

      {/* Judges Tasting Desk on Right (y >= 260 so scoreboard & sky balloons stay crystal clear) */}
      <g opacity="0.72">
        <g transform="translate(745, 368)">
          {[-68, 0, 68].map((jx, idx) => (
            <g key={jx} transform={`translate(${jx}, -86)`}>
              <circle cx="0" cy="-16" r="14" fill="#0F172A" stroke="#FACC15" strokeWidth="1.5" />
              <path d="M-18 16 Q-18 -2 0 -2 Q18 -2 18 16 Z" fill="#0F172A" />
              {idx === 1 && <rect x="-12" y="-20" width="24" height="6" rx="2" fill="#FACC15" opacity="0.78" />}
            </g>
          ))}
          <rect x="-112" y="-72" width="224" height="72" rx="6" fill="#1E293B" stroke="#FACC15" strokeWidth="2.5" />
          <text x="0" y="-32" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FDE047">
            FINAL JUDGES ★ ★ ★
          </text>
        </g>
      </g>

      {/* Polished Golden Championship Runway Floor */}
      <rect x="0" y="368" width="1000" height="180" fill="#1E293B" />
      <rect x="0" y="368" width="1000" height="46" fill="#7F1D1D" />
      <line x1="0" y1="368" x2="1000" y2="368" stroke="#FACC15" strokeWidth="3.5" />
      <line x1="0" y1="414" x2="1000" y2="414" stroke="#FACC15" strokeWidth="3" />
    </g>
  );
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
          {/* Clear "문" label badge */}
          <g transform={`translate(${swingW * 0.52}, -150)`}>
            <rect x="-15" y="-11" width="30" height="22" rx="6" fill="#78350F" stroke="#FFFFFF" strokeWidth="2" />
            <text x="0" y="4.5" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FEF3C7">문</text>
          </g>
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
    <ellipse cx="228" cy="3" rx="224" ry="10" fill="#0F172A" opacity="0.24" />
    {/* Rear Bumper (left edge where ㄲ gets pinched against open door!) */}
    <rect x="-12" y="-50" width="16" height="18" rx="4" fill="#475569" stroke="#0F172A" strokeWidth="3" />
    {/* Red Rear Impact Tail Light */}
    <rect x="-6" y="-76" width="9" height="20" rx="2" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />

    {/* ENORMOUS Main Cargo Box (x = 0..346, y = -182..-42) */}
    <rect x="0" y="-182" width="346" height="140" rx="10" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="4" />
    <rect x="10" y="-172" width="326" height="120" rx="6" fill="#DBEAFE" stroke="#60A5FA" strokeWidth="2.2" />

    {/* Snow Piled on Giant Cargo Roof */}
    <path d="M-2 -182 Q84 -198 174 -184 Q260 -198 346 -182 Z" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2.2" />

    {/* GIANT "흑백요리사" CONTEST FLYER PASTED ON THE TRUCK CARGO SIDE! */}
    <g transform="translate(22, -168)">
      {/* Poster Drop Shadow */}
      <rect x="4" y="4" width="300" height="114" rx="10" fill="#0F172A" opacity="0.22" />
      {/* Split Black & White Poster Base */}
      <rect x="0" y="0" width="300" height="114" rx="10" fill="#FFFFFF" stroke="#FACC15" strokeWidth="4" />
      <path d="M10 0 H148 V114 H10 Q0 114 0 104 V10 Q0 0 10 0 Z" fill="#0F172A" />

      {/* Masking Tape Corners */}
      <rect x="-5" y="4" width="22" height="8" rx="2" fill="#FDE68A" transform="rotate(-24, 6, 8)" opacity="0.92" />
      <rect x="283" y="4" width="22" height="8" rx="2" fill="#FDE68A" transform="rotate(24, 294, 8)" opacity="0.92" />

      {/* Top Bold Gold Header: 흑백요리사 */}
      <rect x="24" y="8" width="252" height="32" rx="7" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" />
      <text x="150" y="31" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0F172A">
        흑백요리사
      </text>

      {/* Left Emblem: Golden King Dumpling Badge */}
      <g transform="translate(72, 74)">
        <circle cx="0" cy="0" r="26" fill="#1E293B" stroke="#FACC15" strokeWidth="2.5" />
        <path d="M-15 11 Q-16 -9 0 -13 Q16 -9 15 11 Z" fill="#FDE047" stroke="#B45309" strokeWidth="2" />
        <path d="M-6 -8 Q0 -3 6 -8" fill="none" stroke="#B45309" strokeWidth="1.8" />
        <text x="0" y="7" textAnchor="middle" fontSize="11" fontWeight="900" fill="#92400E">왕만두</text>
      </g>

      {/* Right Contest Callout */}
      <text x="220" y="61" textAnchor="middle" fontSize="15.5" fontWeight="900" fill="#E11D48">
        요리대회 개최!
      </text>
      <text x="220" y="80" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#0F172A">
        전설의 만두왕 도전
      </text>
      <rect x="160" y="86" width="120" height="21" rx="10" fill="#E11D48" />
      <text x="220" y="101" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#FFFFFF">
        우승 트로피 🏆
      </text>

      {/* Twinkle Sparkles on Truck Flyer */}
      <circle cx="284" cy="20" r={3 + Math.abs(Math.sin(walkTime * 6)) * 2.5} fill="#FEF08A" />
      <circle cx="16" cy="96" r={2.5 + Math.abs(Math.cos(walkTime * 5)) * 2.5} fill="#FACC15" />
    </g>

    {/* Front Truck Cab (facing right, x = 346..458) */}
    <path
      d="M346 -136 H414 L444 -86 V-42 H346 Z"
      fill="#2563EB"
      stroke="#0F172A"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />
    <polygon points="358,-126 406,-126 428,-88 358,-88" fill="#BAE6FD" stroke="#0F172A" strokeWidth="2.5" />
    {/* Cab Door Label: 트럭 */}
    <rect x="360" y="-76" width="52" height="24" rx="5" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="1.8" />
    <text x="386" y="-59" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#FFFFFF">트럭</text>

    {/* Snow on Cab Roof */}
    <path d="M346 -136 Q380 -148 414 -136 Z" fill="#FFFFFF" />
    {/* Front Bumper & Headlight */}
    <rect x="436" y="-66" width="13" height="17" rx="3" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2" />
    <rect x="342" y="-44" width="108" height="12" rx="4" fill="#475569" stroke="#0F172A" strokeWidth="2.5" />

    {/* Heavy Truck Tires */}
    {[72, 272, 396].map((wx) => (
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
  const gOffset = 14 * (1 - mergeEase);
  const squeezeScaleX = fused ? 1 : 1 - mergeEase * 0.28;
  const squeezeScaleY = fused ? 1 : 1 + mergeEase * 0.16;
  const vib = !fused && p > 0.05 ? Math.sin(walkTime * 65) * 2.5 : 0;

  return (
    <g transform={`translate(${vib}, 0)`}>
      {/* Squeeze Arrows Pressing Inward from Door (Left) & Truck (Right) */}
      {!fused && p > 0.05 && (
        <g>
          <polygon points={`${-36 + mergeEase * 10},-8 ${-24 + mergeEase * 10},0 ${-36 + mergeEase * 10},8`} fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points={`${36 - mergeEase * 10},-8 ${24 - mergeEase * 10},0 ${36 - mergeEase * 10},8`} fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}

      {/* Letter Container Block being squeezed! */}
      <g transform={`scale(${squeezeScaleX}, ${squeezeScaleY})`}>
        <rect
          x="-32"
          y="-26"
          width="64"
          height="52"
          rx="12"
          fill={fused ? '#DBEAFE' : '#FFFFFF'}
          stroke="#0284C7"
          strokeWidth="3.8"
        />
        {!fused ? (
          <g>
            {/* Left ㄱ & Right ㄱ physically sliding together until they fuse! */}
            <path
              d={`M${-11 - gOffset} -12 H${5 - gOffset} V14`}
              fill="none"
              stroke="#0284C7"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={`M${-5 + gOffset} -12 H${11 + gOffset} V14`}
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ) : (
          /* Clean single fused [ㄱ]! */
          <g>
            <path
              d="M-12 -13 H12 V14"
              fill="none"
              stroke="#0284C7"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>

      {/* Fused Label Pill */}
      {fused && (
        <g transform="translate(0, -37)">
          <rect x="-36" y="-11" width="72" height="22" rx="11" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
          <text x="0" y="4" textAnchor="middle" fontSize="12" fontWeight="900" fill="#FFFFFF">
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

  // Pyramid slots inside the steamer basket (x = +96, base y = -74) -> 4 + 3 + 2 + 1 = 10 dumplings!
  const steamerSlots: { x: number; y: number }[] = [
    { x: 64, y: -74 },
    { x: 85, y: -74 },
    { x: 106, y: -74 },
    { x: 127, y: -74 },
    { x: 74, y: -90 },
    { x: 95, y: -90 },
    { x: 116, y: -90 },
    { x: 85, y: -106 },
    { x: 106, y: -106 },
    { x: 95, y: -122 },
  ];

  const targetSlot = steamerSlots[Math.min(9, placedCount)];
  const flyX = -10 + tossT * (targetSlot.x - -10);
  const flyY = -74 + tossT * (targetSlot.y - -74) - Math.sin(tossT * Math.PI) * 58;

  return (
    <g>
      <defs>
        <radialGradient id="b6MiniClayGrad" cx="38%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#FEF3C7" />
          <stop offset="88%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </radialGradient>
      </defs>

      {/* Wide Stainless Steel Chef Prep Counter spanning Shaping Mat (-68..+32) + Steamer Zone (+38..+154) */}
      <rect x="-68" y="-54" width="222" height="54" rx="4" fill="#CBD5E1" stroke="#334155" strokeWidth="3" />
      <rect x="-74" y="-62" width="234" height="12" rx="4" fill="#F8FAFC" stroke="#0F172A" strokeWidth="3" />

      {/* Left Shaping Mat directly under Jollaman's kneading hands */}
      <rect x="-56" y="-68" width="88" height="7" rx="3" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.4" />
      {placedCount < 10 && !isTossing && (
        <g transform={`translate(-10, -70) scale(${1.15 - shapeT * 0.25}, ${0.65 + shapeT * 0.4})`}>
          <ellipse cx="0" cy="2" rx="22" ry="4.5" fill="#78350F" opacity="0.22" />
          <path
            d="M-20 0 Q-22 -24 0 -28 Q22 -24 20 0 Q0 4 -20 0 Z"
            fill="url(#b6MiniClayGrad)"
            stroke="#B45309"
            strokeWidth="2.8"
          />
          <text x="0" y="-7" textAnchor="middle" fontSize="12" fontWeight="900" fill="#E11D48">
            {shapeT < 0.65 ? 'ㅈ' : '[ㄷ]'}
          </text>
        </g>
      )}

      {/* Right Side: Wide [ㄷ] Bamboo Steamer ("찜통") Filling 1 -> 2 -> 3..10 Rapidly! */}
      <g>
        {/* Steamer Pot Base & Burner */}
        <rect x="52" y="-72" width="88" height="10" rx="2" fill="#475569" stroke="#0F172A" strokeWidth="2.2" />
        {/* [ㄷ] Bamboo Steamer Rim */}
        <path
          d="M44 -106 V-66 H148 V-106"
          fill="none"
          stroke="#B45309"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="46" y="-74" width="100" height="9" rx="2" fill="#F59E0B" stroke="#78350F" strokeWidth="2.2" />

        {/* Placed Plump Golden Clay Dumplings Inside Steamer (1..10!) */}
        {steamerSlots.slice(0, placedCount).map((slot, idx) => (
          <g key={idx} transform={`translate(${slot.x}, ${slot.y})`}>
            <path
              d="M-13 0 Q-14 -17 0 -20 Q14 -17 13 0 Q0 3 -13 0 Z"
              fill="url(#b6MiniClayGrad)"
              stroke="#92400E"
              strokeWidth="2.3"
            />
            <path d="M-5 -16 Q0 -11 5 -16" fill="none" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        ))}

        {/* Flying Newly Shaped Dumpling Arcing Into Steamer */}
        {isTossing && (
          <g transform={`translate(${flyX}, ${flyY}) rotate(${tossT * 360})`}>
            <path
              d="M-14 0 Q-15 -18 0 -21 Q15 -18 14 0 Q0 3 -14 0 Z"
              fill="url(#b6MiniClayGrad)"
              stroke="#92400E"
              strokeWidth="2.4"
            />
          </g>
        )}

        {/* Rising Savory Steam */}
        {placedCount > 0 &&
          [68, 95, 122].map((sx, idx) => (
            <circle
              key={sx}
              cx={sx + Math.sin(walkTime * 6 + idx) * 4}
              cy={-136 - ((walkTime * 34 + idx * 11) % 30)}
              r="5"
              fill="#FFFFFF"
              opacity="0.72"
            />
          ))}

        {/* Live Count Badge: 1개 -> 2개 -> 3..10개!! */}
        <g transform="translate(96, -152)">
          <rect
            x="-42"
            y="-14"
            width="84"
            height="26"
            rx="13"
            fill={placedCount >= 10 ? '#E11D48' : '#0F172A'}
            stroke="#FACC15"
            strokeWidth="2.4"
          />
          <text x="0" y="4" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#FFFFFF">
            {placedCount >= 10 ? '10개 완성! [ㄷ]' : `${Math.max(1, placedCount)}개 빚기!`}
          </text>
        </g>
      </g>
    </g>
  );
};

export const DumplingPrepIconSvg: React.FC = () => (
  <g>
    <path d="M-40 16 V26 H40 V16" fill="none" stroke="#B45309" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-30 16 Q-32 -18 0 -24 Q32 -18 30 16 Z" fill="#FEF3C7" stroke="#92400E" strokeWidth="3.2" />
    <path d="M-12 -18 Q0 -10 12 -18 M-6 -22 L0 -11 L6 -22" fill="none" stroke="#B45309" strokeWidth="2.4" strokeLinecap="round" />
    <text x="0" y="6" textAnchor="middle" fontSize="15" fontWeight="900" fill="#E11D48">빚다</text>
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
  <g>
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
    {/* Dense Colorful Blooming Flowers */}
    {MEADOW_FLOWERS.map((fl, idx) => {
      const sway = Math.sin(walkTime * 2.6 + idx * 0.9) * 3.5;
      return (
        <g key={fl.x} transform={`translate(${fl.x}, ${fl.y}) scale(${fl.s})`}>
          <path d={`M0 0 Q${sway * 0.6} ${-fl.h * 0.5} ${sway} ${-fl.h}`} fill="none" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" />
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
                stroke="#0F172A"
                strokeWidth="1.5"
              />
            ))}
            <circle cx="0" cy="0" r="6.5" fill={fl.core} stroke="#0F172A" strokeWidth="1.5" />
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
      ? '축 쳐져서 ➔ ㄷ!'
      : s >= 0.65
      ? '윗꼭지·ㅡ 쏙 ➔ ㅅ!'
      : s > 0.05
      ? '뚝! 윗꼭지·ㅡ 사라짐!'
      : 'ㅊ 꽃 발견!';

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
}> = ({ pulledOut, straining = false, walkTime = 0 }) => {
  const vib = straining ? Math.sin(walkTime * 52) * 2.5 : 0;
  return (
    /* (0, 0) = thick green leaf collar gripped directly by Jollaman's two hands! */
    <g transform={`translate(${vib}, 0)`}>
      {/* Giant Lush Leaf Plume Above Collar */}
      <path d="M0 0 Q-28 -44 -50 -28 M0 0 Q28 -44 50 -28 M0 0 L-10 -56 M0 0 L12 -52" fill="none" stroke="#15803D" strokeWidth="7" strokeLinecap="round" />
      <circle cx="-46" cy="-30" r="14" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />
      <circle cx="46" cy="-30" r="14" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />
      <circle cx="-10" cy="-58" r="15" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" />
      <circle cx="14" cy="-54" r="14" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />

      {/* Thick Leaf Grip Collar right at (0, 0) */}
      <rect x="-15" y="-9" width="30" height="16" rx="6" fill="#4ADE80" stroke="#14532D" strokeWidth="2.8" />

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
            stroke="#334155"
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <path d="M-35 16 Q0 0 35 16 Q30 34 -30 34 Z" fill="#4ADE80" opacity="0.58" />
          {/* Soil specks & tiny roots */}
          <path d="M-22 52 H-10 M12 68 H24 M0 104 L-4 118" fill="none" stroke="#64748B" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-18" cy="72" r="3" fill="#78350F" opacity="0.7" />
          <circle cx="16" cy="54" r="3.5" fill="#92400E" opacity="0.7" />
        </g>
      ) : (
        /* Exposed Radish Shoulder Emerging from Soil */
        <g>
          <path d="M-34 18 Q0 -2 34 18 L40 46 L-40 46 Z" fill="#F8FAFC" stroke="#334155" strokeWidth="3.8" />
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
  const midFill = Math.min(1, f / 0.72);
  const morphed = f >= 0.72;
  const midOpacity = f > 0.52 ? Math.max(0, 1 - (f - 0.52) / 0.24) : 1;

  return (
    /* Strictly BELOW ground surface y=0 (GROUND_Y): y = +6 .. +106 inside the brown earth! */
    <g>
      {/* Flat Earth Patch Surrounding Sunken ㅌ -> ㄷ Ground Furrow */}
      <rect x="-126" y="4" width="248" height="106" rx="18" fill="#78350F" stroke="#5C2406" strokeWidth="2.5" opacity="0.92" />

      {/* Ground Perspective Skewed Trench Channels Carved INTO the Earth */}
      <g transform="translate(0, 8) skewX(-12)">
        {/* 1. LEFT VERTICAL SUNKEN TRENCH (Spine of ㅌ / ㄷ) */}
        <rect x="-94" y="4" width="32" height="88" rx="12" fill="#3B1603" stroke="#B45309" strokeWidth="2.6" />
        {/* 2. TOP HORIZONTAL SUNKEN TRENCH */}
        <rect x="-94" y="4" width="184" height="24" rx="11" fill="#3B1603" stroke="#B45309" strokeWidth="2.6" />
        {/* 3. BOTTOM HORIZONTAL SUNKEN TRENCH */}
        <rect x="-94" y="68" width="188" height="24" rx="11" fill="#3B1603" stroke="#B45309" strokeWidth="2.6" />

        {/* 4. MIDDLE HORIZONTAL SUNKEN TRENCH OF ㅌ — Smashed & Filled Flat by Falling Giant Radish -> [ㄷ]! */}
        {midOpacity > 0.01 && (
          <g opacity={midOpacity}>
            <rect
              x="-72"
              y={36 + midFill * 6}
              width="148"
              height={Math.max(3, 24 * (1 - midFill * 0.88))}
              rx="10"
              fill="#3B1603"
              stroke="#B45309"
              strokeWidth="2.4"
            />
          </g>
        )}
      </g>

      {/* Dirt Splash Clods When Giant Radish Slams Down Into Ground Furrow */}
      {f > 0.04 && !morphed && (
        <g>
          <circle cx={-48 - f * 48} cy={46 - Math.sin(f * Math.PI) * 58} r="6.5" fill="#78350F" stroke="#451A03" strokeWidth="1.8" />
          <circle cx={52 + f * 48} cy={44 - Math.sin(f * Math.PI) * 62} r="7.5" fill="#92400E" stroke="#451A03" strokeWidth="1.8" />
          <circle cx={Math.sin(walkTime * 22) * 14} cy={38 - Math.sin(f * Math.PI) * 68} r="5.5" fill="#B45309" />
        </g>
      )}

      {/* Ground-Plane Badge Placed Below the Trench (inside earth, never sticking above ground!) */}
      <g transform="translate(-8, 122)">
        <rect x="-46" y="-12" width="92" height="24" rx="12" fill={morphed ? '#E11D48' : '#451A03'} stroke="#FDE68A" strokeWidth="2" />
        <text x="0" y="4.5" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#FFFFFF">
          {morphed ? 'ㅌ ➔ [ㄷ] 고랑!' : 'ㅌ 모양 땅고랑'}
        </text>
      </g>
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
export const PieupHighTowerFinaleSvg: React.FC<{
  towerProgress: number;
  scorePhase: number;
  collapseT: number;
  won: boolean;
  walkTime: number;
}> = ({ towerProgress, scorePhase, collapseT, won, walkTime }) => {
  const cEase = Math.min(1, Math.max(0, collapseT) / 0.78);
  const collapsed = collapseT >= 0.78;
  // Top horizontal tabletop of ㅍ sinks down between the 2 legs from y=-96 to mid-height y=-46 -> perfect ㅂ!
  const barY = -96 + cEase * 50;
  const barHalfW = 86 - cEase * 34; // 86 (wide overhanging ㅍ top) -> 52 (flush inside ㅂ pillars!)
  const baseHalfW = 84 - cEase * 24; // 84 (wide ㅍ foot) -> 60 (neat ㅂ bottom!)
  const shakeX = !collapsed && collapseT > 0.04 ? Math.sin(walkTime * 68) * 3.5 : 0;

  // Live Scoreboard Number Climbs: 85 -> 90 -> 99 -> 100 -> 999+ -> 우승!!
  const liveScore =
    scorePhase <= 0
      ? 85
      : scorePhase < 0.25
      ? Math.round(85 + (scorePhase / 0.25) * 14) // 85..99
      : scorePhase < 0.50
      ? 100
      : Math.min(999, Math.round(100 + ((scorePhase - 0.50) / 0.50) * 899));

  const t = Math.max(0, Math.min(1, towerProgress));
  const tiers = [
    { at: 0.08, items: [-28, 0, 28], y: -12, s: 0.44 },
    { at: 0.26, items: [-22, 0, 22], y: -36, s: 0.42 },
    { at: 0.44, items: [-16, 16], y: -60, s: 0.40 },
    { at: 0.62, items: [-13, 13], y: -82, s: 0.38 },
  ];

  return (
    <g>
      {/* Digital Arena Scoreboard ("전광판") on Upper Right */}
      <g transform="translate(225, -182)">
        <rect x="-86" y="-42" width="172" height="84" rx="12" fill="#020617" stroke={won ? '#FACC15' : '#38BDF8'} strokeWidth="4" />
        <rect x="-78" y="-34" width="156" height="68" rx="8" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
        <text x="0" y="-14" textAnchor="middle" fontSize="12" fontWeight="900" fill="#94A3B8">
          BLACK & WHITE SCORE
        </text>
        {won ? (
          <text
            x="0"
            y="20"
            textAnchor="middle"
            fontSize="26"
            fontWeight="900"
            fill="#FACC15"
            transform={`scale(${1 + Math.sin(walkTime * 10) * 0.05})`}
          >
            🏆 우승!! 🏆
          </text>
        ) : (
          <text
            x="0"
            y="20"
            textAnchor="middle"
            fontSize={liveScore >= 100 ? 27 : 24}
            fontWeight="900"
            fill={liveScore >= 100 ? '#F43F5E' : '#FDE047'}
          >
            {liveScore}점{liveScore >= 100 ? '!!' : ''}
          </text>
        )}
      </g>

      {/* Crowd & Judges "높다!" Shout Bubble during Sky-High Stacking */}
      {scorePhase > 0.08 && !won && (
        <g transform="translate(172, -104)">
          <BigShoutBubbleSvg text="높다!" />
        </g>
      )}

      {/* ㅍ -> ㅂ Transforming Prep Table + King Dumpling Tower */}
      <g transform={`translate(${shakeX}, 0)`}>
        {/* Table Structural Frame: Left Pillar + Right Pillar + Bottom Beam */}
        <rect x="-56" y="-96" width="14" height="96" rx="4" fill="#059669" stroke="#022C22" strokeWidth="3" />
        <rect x="42" y="-96" width="14" height="96" rx="4" fill="#059669" stroke="#022C22" strokeWidth="3" />
        <rect
          x={-baseHalfW}
          y="-13"
          width={baseHalfW * 2}
          height="13"
          rx="5"
          fill="#047857"
          stroke="#022C22"
          strokeWidth="3"
        />

        {/* Sinking Top Shelf of ㅍ -> Drops to Mid-Height (-46) Forming Perfect [ㅂ]! */}
        <rect
          x={-barHalfW}
          y={barY}
          width={barHalfW * 2}
          height="14"
          rx="5"
          fill={collapsed ? '#10B981' : '#34D399'}
          stroke="#022C22"
          strokeWidth="3.2"
        />

        {/* Highlighted Giant Letter Overlay (ㅍ before collapse -> [ㅂ] cradle after!) */}
        <text
          x="0"
          y={collapsed ? -20 : -36}
          textAnchor="middle"
          fontSize="15"
          fontWeight="900"
          fill="#ECFDF5"
        >
          {collapsed ? 'ㅍ ➔ [ㅂ] 테이블!' : 'ㅍ 조리 테이블'}
        </text>

        {/* Towering Golden King Dumpling Stack Riding Straight Down With Shelf! */}
        <g transform={`translate(0, ${barY})`}>
          {tiers.map((tier, ti) =>
            t >= tier.at ? (
              <g key={ti}>
                {tier.items.map((dx, ii) => (
                  <g key={ii} transform={`translate(${dx}, ${tier.y}) scale(${tier.s})`}>
                    <GiantClayKingDumplingSvg label="" />
                  </g>
                ))}
              </g>
            ) : null
          )}
          {/* Tier 5: Crowning Colossal Golden King Dumpling With Flower Garnish */}
          {t >= 0.78 && (
            <g transform="translate(0, -104)">
              <GiantClayKingDumplingSvg scale={0.72} withFlowerGarnish={true} label={won ? '[ㅂ]' : ''} />
            </g>
          )}
        </g>

        {/* "우지직!" Comic Snap Indicator While ㅍ Top Collapses Into ㅂ */}
        {collapseT > 0.04 && !collapsed && (
          <g transform="translate(0, -76)">
            <rect x="-42" y="-14" width="84" height="28" rx="8" fill="#FEF08A" stroke="#DC2626" strokeWidth="2.8" />
            <text x="0" y="6" textAnchor="middle" fontSize="15" fontWeight="900" fill="#DC2626">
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
// ㅆ (있다) — Secret Ingredient Chest + Golden [ㄷ] Broth Pack Flying Into Hotpot!
// ===========================================================================
export const SecretBrothHotpotSvg: React.FC<{
  opened: boolean;
  teasing: boolean;
  splashProgress: number;
  walkTime: number;
}> = ({ opened, teasing, splashProgress, walkTime }) => {
  const shake = teasing && !opened ? Math.sin(walkTime * 36) * 3.5 : 0;
  const landed = splashProgress >= 0.85;
  // Broth pack arc from chest (x = -95, y = -35) into hotpot center (x = 42, y = -62)
  const flyX = -95 + splashProgress * 137;
  const flyY = -35 - Math.sin(splashProgress * Math.PI) * 95 - splashProgress * 22;

  return (
    <g>
      {/* Left: Secret Ingredient Box with ㅆ Lock */}
      <g transform={`translate(${-95 + shake}, -24)`}>
        <rect x="-32" y="-14" width="64" height="38" rx="6" fill="#1E293B" stroke="#FACC15" strokeWidth="3" />
        <rect x="-32" y="-2" width="64" height="7" fill="#FACC15" />
        {!opened ? (
          <>
            <path d="M-34 -14 Q0 -34 34 -14 Z" fill="#0F172A" stroke="#FACC15" strokeWidth="3" />
            <text x="0" y="15" textAnchor="middle" fontSize="20" fontWeight="900" fill="#FEF08A">ㅆ</text>
          </>
        ) : (
          <g transform="translate(26, -16) rotate(56)">
            <path d="M-56 0 Q-28 -22 0 0 Z" fill="#0F172A" stroke="#FACC15" strokeWidth="3" />
          </g>
        )}
      </g>

      {/* Right: Steaming Jeon-gol Hotpot on Counter Burner */}
      <g transform="translate(42, 0)">
        {/* Portable Chef Table + Burner */}
        <rect x="-54" y="-44" width="108" height="44" rx="4" fill="#CBD5E1" stroke="#334155" strokeWidth="2.8" />
        <rect x="-58" y="-52" width="116" height="10" rx="3" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2.6" />
        <rect x="-36" y="-60" width="72" height="8" rx="2" fill="#334155" />
        {/* Hotpot Body */}
        <path d="M-40 -90 H40 L34 -60 H-34 Z" fill={landed ? '#F59E0B' : '#475569'} stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="-43" cy="-82" rx="6" ry="4" fill="none" stroke="#0F172A" strokeWidth="2.8" />
        <ellipse cx="43" cy="-82" rx="6" ry="4" fill="none" stroke="#0F172A" strokeWidth="2.8" />
        {/* Broth Surface */}
        <ellipse cx="0" cy="-90" rx="38" ry="8" fill={landed ? '#FACC15' : '#94A3B8'} stroke="#0F172A" strokeWidth="2" />
        {landed && (
          <>
            <text x="0" y="-69" textAnchor="middle" fontSize="16" fontWeight="900" fill="#FFFFFF">
              [ㄷ] 육수!
            </text>
            {/* Savory Rising Golden Steam */}
            {[-18, 0, 18].map((sx, idx) => (
              <circle
                key={sx}
                cx={sx + Math.sin(walkTime * 6 + idx) * 4}
                cy={-106 - ((walkTime * 28 + idx * 9) % 24)}
                r="5.5"
                fill="#FEF08A"
                opacity="0.72"
              />
            ))}
          </>
        )}
      </g>

      {/* Flying Golden [ㄷ] Broth Pack */}
      {opened && !landed && (
        <g transform={`translate(${flyX}, ${flyY}) rotate(${splashProgress * 360})`}>
          <rect x="-20" y="-14" width="40" height="28" rx="6" fill="#FACC15" stroke="#92400E" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontSize="18" fontWeight="900" fill="#B91C1C">[ㄷ]</text>
        </g>
      )}
    </g>
  );
};

export const ChefVictoryTrophySvg: React.FC<{ walkTime: number }> = ({ walkTime }) => (
  <g transform={`translate(0, ${Math.sin(walkTime * 5) * 3})`}>
    <path d="M-14 -16 H14 L10 2 Q0 10 -10 2 Z" fill="#FACC15" stroke="#92400E" strokeWidth="2.6" />
    <path d="M-14 -12 Q-22 -12 -20 -4 Q-18 2 -11 0" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
    <path d="M14 -12 Q22 -12 20 -4 Q18 2 11 0" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
    <rect x="-3" y="4" width="6" height="8" fill="#D97706" />
    <rect x="-10" y="12" width="20" height="5" rx="2" fill="#92400E" />
    <text x="0" y="-4" textAnchor="middle" fontSize="9" fontWeight="900" fill="#78350F">1위</text>
  </g>
);

export const ThoughtCloudBubbleSvg: React.FC<{ text: string }> = ({ text }) => (
  <g>
    {/* Trailing Thought Dots */}
    <circle cx="-26" cy="40" r="4.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
    <circle cx="-16" cy="27" r="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
    {/* Drop Shadow */}
    <ellipse cx="4" cy="4" rx="74" ry="30" fill="#0F172A" opacity="0.22" />
    {/* Fluffy Cloud Bubble */}
    <path
      d="M-56 14 Q-78 10 -74 -8 Q-70 -28 -44 -26 Q-26 -42 0 -34 Q28 -42 46 -26 Q74 -26 76 -6 Q78 14 54 16 Q26 24 0 18 Q-28 24 -56 14 Z"
      fill="#FFFFFF"
      stroke="#0F172A"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <text x="0" y="-2" textAnchor="middle" fontSize="20" fontWeight="900" fill="#E11D48">
      {text}
    </text>
  </g>
);

export const BigShoutBubbleSvg: React.FC<{ text: string }> = ({ text }) => (
  <g>
    {/* Comic Shout Burst Tail */}
    <polygon
      points="-16,20 -34,42 4,22"
      fill="#FEF08A"
      stroke="#0F172A"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    {/* Spiky Comic Shout Starburst */}
    <path
      d="M-68 -14 L-52 -28 L-34 -18 L-12 -36 L10 -20 L34 -34 L50 -16 L72 -22 L64 0 L76 16 L52 18 L34 28 L12 18 L-10 30 L-32 18 L-58 24 L-54 4 Z"
      fill="#FEF08A"
      stroke="#0F172A"
      strokeWidth="3.4"
      strokeLinejoin="round"
    />
    <text x="2" y="6" textAnchor="middle" fontSize="25" fontWeight="900" fill="#DC2626">
      {text}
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


