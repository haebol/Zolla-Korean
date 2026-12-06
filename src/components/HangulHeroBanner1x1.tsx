import React, { useEffect, useRef, useState } from 'react';
import {
  estimateLeftBubbleWidth,
  HeroStageScenePayload,
  StageSkyToken,
} from '../utils/blogImageUtils';
import { JollamanCharacterSvg } from './JollamanSprites';
import { RedShoesJollamanLogoSvg } from './RedShoesJollamanLogoSvg';

export const ResponsiveSquarePreview: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(360);

  useEffect(() => {
    if (!ref.current) return;
    const update = () => {
      const w = ref.current?.clientWidth || 360;
      setSize(Math.min(460, Math.max(260, w)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const scale = size / 640;

  return (
    <div ref={ref} className="w-full max-w-[460px] mx-auto">
      <div style={{ width: size, height: size }} className="relative overflow-hidden mx-auto">
        <div
          style={{
            width: 640,
            height: 640,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

function buildLeftSpeechBubbleSvgPath(w: number, h: number, leftPad: number): string {
  const left = -leftPad;
  const right = left + w;
  const top = -h / 2;
  const bottom = h / 2;
  const r = Math.min(13, h / 2 - 2);
  const tx = Math.max(left + r + 2, Math.min(right - r - 14, 14));
  return [
    `M ${left + r},${top}`,
    `L ${right - r},${top}`,
    `A ${r} ${r} 0 0 1 ${right},${top + r}`,
    `L ${right},${bottom - r}`,
    `A ${r} ${r} 0 0 1 ${right - r},${bottom}`,
    `L ${tx + 10},${bottom}`,
    `L ${tx + 14},${bottom + 6.5}`,
    `L ${tx + 1},${bottom}`,
    `L ${left + r},${bottom}`,
    `A ${r} ${r} 0 0 1 ${left},${bottom - r}`,
    `L ${left},${top + r}`,
    `A ${r} ${r} 0 0 1 ${left + r},${top}`,
    'Z',
  ].join(' ');
}

const SkyTokensOverlaySvg: React.FC<{ scene: HeroStageScenePayload }> = ({ scene }) => {
  const pillW = scene.pillWidth ?? 84;
  const pillH = scene.pillHeight ?? 44;
  const orbR = scene.orbRadius ?? 28;
  const orbFs = scene.orbFontSize ?? 34;

  const renderToken = (tok: StageSkyToken) => {
    const isSel = tok.key === scene.itemKey;

    if (scene.skyTokenStyle === 'leftBubble') {
      const bw = estimateLeftBubbleWidth(tok.text, tok.subText);
      const bh = 38;
      const scale = isSel ? 1.1 : 0.96;
      const pathD = buildLeftSpeechBubbleSvgPath(bw, bh, 14);
      return (
        <g key={tok.key} transform={`translate(${tok.skyX}, ${tok.skyY + 4}) scale(${scale})`}>
          <path
            d={pathD}
            transform="translate(2, 2.5)"
            fill={isSel ? 'rgba(15,23,42,0.22)' : 'rgba(15,23,42,0.1)'}
          />
          <path
            d={pathD}
            fill={isSel ? 'rgba(255,255,255,0.99)' : 'rgba(255,255,255,0.92)'}
            stroke={tok.color}
            strokeWidth={isSel ? 3.2 : 2}
            strokeOpacity={isSel ? 1 : 0.6}
          />
          <text
            x="0"
            y="1"
            textAnchor="start"
            dominantBaseline="central"
            fontSize="18"
            fontWeight="900"
            fill={tok.color}
            style={{ fontFamily: "'Jua', 'Gowun Dodum', sans-serif" }}
          >
            {tok.text}
            {tok.subText && (
              <tspan dx="6" fontSize="11.5" fontWeight="800" fill="#475569">
                {tok.subText}
              </tspan>
            )}
          </text>
        </g>
      );
    }

    if (scene.skyTokenStyle === 'pill') {
      const scale = isSel ? 1.16 : 1;
      const fs = tok.text.length >= 4 ? 15.5 : tok.text.length >= 3 ? 18.5 : 23;
      return (
        <g key={tok.key} transform={`translate(${tok.skyX}, ${tok.skyY + 4}) scale(${scale})`}>
          <rect
            x={-pillW / 2}
            y={-pillH / 2}
            width={pillW}
            height={pillH}
            rx={pillH / 2}
            fill={isSel ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.82)'}
            stroke={isSel ? tok.color : '#E2E8F0'}
            strokeWidth={isSel ? 3.5 : 2}
          />
          <text
            x="0"
            y="1.5"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={fs}
            fontWeight="900"
            fill={tok.color}
            style={{ fontFamily: "'Jua', 'Gowun Dodum', sans-serif" }}
          >
            {tok.text}
          </text>
        </g>
      );
    }

    if (scene.skyTokenStyle === 'balloon') {
      const scale = isSel ? 1.18 : 1;
      const rx = tok.text.length >= 2 ? orbR * 0.98 : orbR * 0.88;
      const ry = orbR * 1.06;
      const fs =
        tok.text.length >= 3
          ? Math.round(orbFs * 0.56)
          : tok.text.length >= 2
          ? Math.round(orbFs * 0.72)
          : orbFs;
      return (
        <g key={tok.key} transform={`translate(${tok.skyX}, ${tok.skyY + 4}) scale(${scale})`}>
          <path
            d={`M 0,${ry + 5} Q 4,${ry + 18} -2,${ry + 28}`}
            fill="none"
            stroke="#64748B"
            strokeWidth="2"
          />
          <polygon
            points={`-5,${ry + 1} 5,${ry + 1} 0,${ry + 6}`}
            fill={isSel ? tok.color : '#FFFFFF'}
            stroke={tok.color}
            strokeWidth="2"
          />
          <ellipse
            cx="0"
            cy="0"
            rx={rx}
            ry={ry}
            fill={isSel ? 'rgba(255,255,255,0.99)' : 'rgba(255,255,255,0.88)'}
            stroke={tok.color}
            strokeWidth={isSel ? 3.5 : 2.2}
          />
          <text
            x="0"
            y="2"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={fs}
            fontWeight="900"
            fill={tok.color}
            style={{ fontFamily: "'Jua', 'Gowun Dodum', sans-serif" }}
          >
            {tok.text}
          </text>
        </g>
      );
    }

    // Default: 'orb' (soft cloud circles)
    const scale = isSel ? 1.24 : 1;
    return (
      <g key={tok.key} transform={`translate(${tok.skyX}, ${tok.skyY + 4}) scale(${scale})`}>
        <circle
          cx="0"
          cy="0"
          r={orbR}
          fill="#FFFFFF"
          fillOpacity={isSel ? 0.98 : 0.8}
          stroke={isSel ? tok.color : 'none'}
          strokeWidth={isSel ? 3.2 : 0}
        />
        <text
          x="0"
          y="2"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={orbFs}
          fontWeight="900"
          fill={tok.color}
          stroke="#FFFFFF"
          strokeWidth="4"
          style={{
            paintOrder: 'stroke fill',
            fontFamily: "'Jua', 'Gowun Dodum', sans-serif",
          }}
        >
          {tok.text}
        </text>
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 1000 564"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 w-full h-full block"
      aria-hidden="true"
    >
      {scene.skyTokens.map(renderToken)}
    </svg>
  );
};

const UnifiedStageHeroWindow: React.FC<{
  scene: HeroStageScenePayload;
  backdropSvgRef?: React.RefObject<SVGSVGElement | null>;
  cornerIconSvgRef?: React.RefObject<SVGSVGElement | null>;
}> = ({ scene, backdropSvgRef, cornerIconSvgRef }) => {
  const gLen = scene.glyph.replace(/\s+/g, '').length;
  const glyphPx = gLen <= 2 ? 56 : gLen <= 4 ? 40 : gLen <= 6 ? 30 : 24;

  const prefix = scene.headlinePrefix ?? '';
  const highlight = scene.headlineHighlight;
  const suffix = scene.headlineSuffix ?? '';
  const totalChars = prefix.length + highlight.length + suffix.length;
  const headPx = totalChars <= 3 ? 36 : totalChars <= 6 ? 30 : totalChars <= 10 ? 23 : 19;

  return (
    <div className="relative w-[564px] h-[318px] bg-white border-[3.5px] border-slate-900 shadow-[6px_6px_0_#0F172A] overflow-hidden">
      {/* Layer 1: Pure Unit Cartoon Backdrop + Walking Jollaman (Rasterized directly for PNG) */}
      <svg
        ref={backdropSvgRef}
        viewBox="0 0 1000 564"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        {scene.renderBackdrop()}

        <g transform="translate(228, 342) scale(2.05)">
          <ellipse cx="0" cy="50" rx="20" ry="5.5" fill="#0F172A" opacity="0.22" />
          <JollamanCharacterSvg
            faceMode="happy"
            isWalking={true}
            legSwing={13}
            armSwing={-18}
            walkTime={0.8}
            activeChar={scene.charForJollaman}
            taekwondoDobok={Boolean(scene.taekwondoDobok)}
          />
        </g>
      </svg>

      {/* Layer 2: Floating Sky Tokens */}
      <SkyTokensOverlaySvg scene={scene} />

      {/* Layer 3: Crisp White Hangul Card + Top-Left 3 Rays + Bottom-Right Comic Corner Icon & 2 Rays */}
      <div
        style={{ left: '48.5%', top: '26.9%', width: '45.2%', height: '63.1%' }}
        className="absolute bg-white/95 backdrop-blur-[2px] border-[3px] border-white rounded-[16px] shadow-[0_10px_24px_rgba(15,23,42,0.28)] flex flex-col items-center justify-center text-center px-3 py-2"
      >
        {/* Top-Left 3 Yellow Comic Rays */}
        <svg
          viewBox="-4 -4 64 64"
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 -left-4 w-10 h-10 drop-shadow-[0_2px_4px_rgba(15,23,42,0.22)]"
        >
          <polygon
            points="12,34 2,21 13,15 21,29"
            fill="#FACC15"
            stroke="#0F172A"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <polygon
            points="25,24 19,5 32,4 33,22"
            fill="#FACC15"
            stroke="#0F172A"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <polygon
            points="38,26 45,10 56,18 44,31"
            fill="#FACC15"
            stroke="#0F172A"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>

        <span
          className="font-black leading-none select-none max-w-full truncate"
          style={{
            fontSize: `${glyphPx}px`,
            color: scene.accentColor,
            fontFamily: "'Hakgyoansim Badasseugi', 'Jua', sans-serif",
          }}
        >
          {scene.glyph}
        </span>

        <span className="mt-1 text-[15px] font-black text-slate-800 leading-tight max-w-full truncate">
          {scene.subLabel}
        </span>

        <div
          className="w-[78%] h-[2px] rounded-full my-1.5"
          style={{ backgroundColor: scene.accentColor, opacity: 0.55 }}
        />

        <div
          className="font-game font-bold leading-none text-slate-900 max-w-full truncate"
          style={{ fontSize: `${headPx}px` }}
        >
          {prefix && <span>{prefix}</span>}
          <span style={{ color: scene.accentColor }}>{highlight}</span>
          {suffix && <span>{suffix}</span>}
        </div>

        <span className="mt-1 text-[13.5px] font-extrabold text-slate-800 leading-tight max-w-full truncate">
          {scene.meaning}
        </span>

        {scene.romanized && (
          <span className="mt-0.5 text-[12px] font-black text-emerald-700 leading-tight max-w-full truncate">
            {scene.romanized}
          </span>
        )}

        {/* Bottom-Right Overhanging Comic Illustration + 2 Yellow Rays */}
        {scene.cornerIcon && (
          <div
            className="pointer-events-none absolute -right-[20px] -bottom-[14px] w-[76px] h-[76px] z-20 drop-shadow-[0_3px_5px_rgba(15,23,42,0.28)]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 32 32" className="absolute -top-[6px] -right-[8px] w-[26px] h-[26px]">
              <polygon
                points="4,15 17,4 22,12 7,20"
                fill="#FACC15"
                stroke="#0F172A"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <polygon
                points="9,24 25,20 27,28 11,29"
                fill="#FACC15"
                stroke="#0F172A"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              ref={cornerIconSvgRef}
              viewBox={scene.cornerIcon.viewBox}
              className="w-full h-full overflow-visible"
            >
              {scene.cornerIcon.svg}
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

export const HangulHeroBanner1x1: React.FC<{
  badge: string;
  title: string;
  photoUrl?: string | null;
  enhancePhoto?: boolean;
  leftTag: string;
  rightTag: string;
  stageScene?: HeroStageScenePayload | null;
  backdropSvgRef?: React.RefObject<SVGSVGElement | null>;
  cornerIconSvgRef?: React.RefObject<SVGSVGElement | null>;
}> = ({
  badge,
  title,
  photoUrl,
  enhancePhoto = true,
  leftTag,
  rightTag,
  stageScene = null,
  backdropSvgRef,
  cornerIconSvgRef,
}) => {
  return (
    <div
      style={{
        width: 640,
        height: 640,
        backgroundColor: '#FFFFFF',
        backgroundImage:
          'linear-gradient(to right, rgba(15,23,42,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.12) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
      className="relative overflow-hidden px-7 py-5 flex flex-col justify-between box-border border-4 border-slate-900 select-none"
    >
      {/* Top Bar */}
      <div className="pb-3 border-b-[3px] border-slate-900 flex items-center justify-between">
        <div className="inline-flex items-center gap-2">
          <span className="font-game text-[30px] font-bold text-slate-900 leading-none">
            J-man한글
          </span>
          <RedShoesJollamanLogoSvg className="w-8 h-9 shrink-0" />
        </div>
        {badge.trim() && (
          <span className="px-4 py-2 bg-[#DC2626] text-white text-[20px] font-bold border-2 border-slate-900 shadow-[3px_3px_0px_#0F172A] leading-none">
            {badge}
          </span>
        )}
      </div>

      {/* Main Left-Aligned Title */}
      <h2 className="pt-2 pb-1 text-[44px] font-bold leading-[1.15] text-slate-900 whitespace-pre-line break-keep">
        {title}
      </h2>

      {/* Center Uploaded Photo OR Unified Stage Scene across all 21 units */}
      <div className="flex-1 min-h-0 flex items-center justify-center">
        {photoUrl ? (
          <div className="w-[446px] h-[318px] bg-white p-1.5 border-[3.5px] border-slate-900 shadow-[6px_6px_0_#0F172A] overflow-hidden">
            <img
              src={photoUrl}
              alt="대표 실물 사진"
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover ${
                enhancePhoto ? 'brightness-[1.07] contrast-[1.09] saturate-[1.12]' : ''
              }`}
            />
          </div>
        ) : stageScene ? (
          <UnifiedStageHeroWindow
            scene={stageScene}
            backdropSvgRef={backdropSvgRef}
            cornerIconSvgRef={cornerIconSvgRef}
          />
        ) : null}
      </div>

      {/* Bottom Twin Boxes */}
      <div className="pt-2 flex items-center justify-center gap-8">
        {leftTag.trim() && (
          <span className="px-7 py-2.5 bg-white text-slate-900 text-[22px] font-bold border-2 border-slate-900 shadow-[4px_4px_0_#0F172A] leading-none">
            {leftTag}
          </span>
        )}
        {rightTag.trim() && (
          <span className="px-7 py-2.5 bg-white text-slate-900 text-[22px] font-bold border-2 border-slate-900 shadow-[4px_4px_0_#0F172A] leading-none">
            {rightTag}
          </span>
        )}
      </div>
    </div>
  );
};
