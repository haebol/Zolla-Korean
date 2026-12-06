import type { ReactNode } from 'react';

export type SkyTokenStyle = 'orb' | 'pill' | 'balloon' | 'leftBubble';

export interface StageSkyToken {
  key: string;
  text: string;
  subText?: string;
  color: string;
  skyX: number;
  skyY: number;
}

export interface HeroStageCornerIcon {
  viewBox: string;
  svg: ReactNode;
}

export interface HeroStageScenePayload {
  unitId: string;
  itemKey: string;
  charForJollaman: string;
  glyph: string;
  subLabel: string;
  headlinePrefix?: string;
  headlineHighlight: string;
  headlineSuffix?: string;
  meaning: string;
  romanized: string;
  accentColor: string;
  skyTokenStyle: SkyTokenStyle;
  pillWidth?: number;
  pillHeight?: number;
  orbRadius?: number;
  orbFontSize?: number;
  skyTokens: StageSkyToken[];
  cornerIcon?: HeroStageCornerIcon | null;
  taekwondoDobok?: boolean;
  renderBackdrop: () => ReactNode;
}

export interface HeroBannerCardRenderItem {
  id: string;
  chip: string;
  word: string;
  sub: string;
  note: string;
  accentHex: string;
  pastelHex: string;
}

export interface HeroBannerExportPayload {
  badge: string;
  title: string;
  photoUrl?: string | null;
  enhancePhoto: boolean;
  leftTag: string;
  rightTag: string;
  stageScene?: HeroStageScenePayload | null;
  backdropSvgEl?: SVGSVGElement | null;
  cornerIconSvgEl?: SVGSVGElement | null;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawMiniStickman(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Top hair tuft
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.moveTo(-2, -18);
  ctx.quadraticCurveTo(1, -22, 4, -18);
  ctx.closePath();
  ctx.fill();

  // Head
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, -10, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Eyes & smile
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.arc(-2.6, -10.8, 1.1, 0, Math.PI * 2);
  ctx.arc(2.6, -10.8, 1.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -9, 3, 0.2, Math.PI - 0.2);
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Body & raised arms & legs
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -2);
  ctx.lineTo(0, 9);
  ctx.moveTo(0, 1);
  ctx.lineTo(-10, -4);
  ctx.moveTo(0, 1);
  ctx.lineTo(10, -4);
  ctx.moveTo(0, 9);
  ctx.lineTo(-6, 18);
  ctx.moveTo(0, 9);
  ctx.lineTo(6, 18);
  ctx.stroke();

  // White round hands
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(-11, -4.5, 2.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(11, -4.5, 2.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Red shoes
  ctx.fillStyle = '#DC2626';
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(-7, 19, 4.2, 2.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(7, 19, 4.2, 2.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const out: string[] = [];
  for (const para of text.split('\n')) {
    const trimmed = para.trim();
    if (!trimmed) continue;
    let cur = '';
    for (const ch of trimmed) {
      const test = cur + ch;
      if (ctx.measureText(test).width > maxW && cur.length > 0) {
        out.push(cur);
        cur = ch === ' ' ? '' : ch;
      } else {
        cur = test;
      }
    }
    if (cur) out.push(cur);
  }
  return out;
}

export function estimateLeftBubbleWidth(text: string, subText?: string): number {
  const estimate = (str: string, fs: number) => {
    let units = 0;
    for (const ch of str) {
      if (ch === ' ') units += 0.34;
      else if (/[?!.,·\-~()]/.test(ch)) units += 0.55;
      else if (/[\uAC00-\uD7A3\u3131-\u318E]/.test(ch)) units += 1.04;
      else units += 0.65;
    }
    return units * fs;
  };
  const mainW = estimate(text, 18);
  const subW = subText ? estimate(subText, 11.5) + 10 : 0;
  return Math.max(72, Math.round(mainW + subW + 14 + 16));
}

function buildLeftSpeechBubblePath(w: number, h: number, leftPad: number): string {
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

function drawSkyToken(
  ctx: CanvasRenderingContext2D,
  tok: StageSkyToken,
  style: SkyTokenStyle,
  isSelected: boolean,
  pillWidth: number,
  pillHeight: number,
  orbRadius: number,
  orbFontSize: number
) {
  ctx.save();
  ctx.translate(tok.skyX, tok.skyY + 4);

  if (style === 'leftBubble') {
    const bubbleFontSize = 18;
    const leftPad = 14;
    const bubbleH = 38;
    const dynamicW = estimateLeftBubbleWidth(tok.text, tok.subText);
    const scaleFactor = isSelected ? 1.1 : 0.96;
    ctx.scale(scaleFactor, scaleFactor);

    const pathD = buildLeftSpeechBubblePath(dynamicW, bubbleH, leftPad);
    // Shadow
    ctx.save();
    ctx.translate(2, 2.5);
    ctx.fillStyle = isSelected ? 'rgba(15, 23, 42, 0.22)' : 'rgba(15, 23, 42, 0.1)';
    ctx.fill(new Path2D(pathD));
    ctx.restore();

    // Fill & border
    const bubblePath = new Path2D(pathD);
    ctx.fillStyle = isSelected ? 'rgba(255,255,255,0.99)' : 'rgba(255,255,255,0.92)';
    ctx.fill(bubblePath);
    ctx.strokeStyle = tok.color;
    ctx.lineWidth = isSelected ? 3.2 : 2;
    ctx.globalAlpha = isSelected ? 1 : 0.6;
    ctx.stroke(bubblePath);
    ctx.globalAlpha = 1;

    ctx.font = `900 ${bubbleFontSize}px "Jua", "Gowun Dodum", sans-serif`;
    ctx.fillStyle = tok.color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(tok.text, 0, 1);

    if (tok.subText) {
      const mainW = ctx.measureText(tok.text).width;
      ctx.font = '800 11.5px "Gowun Dodum", sans-serif';
      ctx.fillStyle = '#475569';
      ctx.fillText(tok.subText, mainW + 6, 0.5);
    }
    ctx.restore();
    return;
  }

  if (style === 'pill') {
    const scaleFactor = isSelected ? 1.16 : 1;
    ctx.scale(scaleFactor, scaleFactor);
    const rx = pillHeight / 2;
    ctx.fillStyle = isSelected ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.82)';
    drawRoundedRect(ctx, -pillWidth / 2, -pillHeight / 2, pillWidth, pillHeight, rx);
    ctx.fill();
    ctx.strokeStyle = isSelected ? tok.color : '#E2E8F0';
    ctx.lineWidth = isSelected ? 3.5 : 2;
    ctx.stroke();

    const fs = tok.text.length >= 4 ? 15.5 : tok.text.length >= 3 ? 18.5 : 23;
    ctx.font = `900 ${fs}px "Jua", "Gowun Dodum", sans-serif`;
    ctx.fillStyle = tok.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tok.text, 0, 1.5, pillWidth - 10);
    ctx.restore();
    return;
  }

  if (style === 'balloon') {
    const scaleFactor = isSelected ? 1.18 : 1;
    ctx.scale(scaleFactor, scaleFactor);
    const rx = tok.text.length >= 2 ? orbRadius * 0.98 : orbRadius * 0.88;
    const ry = orbRadius * 1.06;

    // Balloon string
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, ry + 5);
    ctx.quadraticCurveTo(4, ry + 18, -2, ry + 28);
    ctx.stroke();

    // Knot
    ctx.fillStyle = isSelected ? tok.color : '#FFFFFF';
    ctx.strokeStyle = tok.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-5, ry + 1);
    ctx.lineTo(5, ry + 1);
    ctx.lineTo(0, ry + 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Balloon body
    ctx.fillStyle = isSelected ? 'rgba(255,255,255,0.99)' : 'rgba(255,255,255,0.88)';
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = tok.color;
    ctx.lineWidth = isSelected ? 3.5 : 2.2;
    ctx.stroke();

    const fs =
      tok.text.length >= 3
        ? Math.round(orbFontSize * 0.56)
        : tok.text.length >= 2
        ? Math.round(orbFontSize * 0.72)
        : orbFontSize;
    ctx.font = `900 ${fs}px "Jua", "Gowun Dodum", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = tok.color;
    ctx.fillText(tok.text, 0, 2);
    ctx.restore();
    return;
  }

  // Default: 'orb' (Soft cloud circles)
  const scaleFactor = isSelected ? 1.24 : 1;
  ctx.scale(scaleFactor, scaleFactor);

  ctx.fillStyle = isSelected ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.80)';
  ctx.beginPath();
  ctx.arc(0, 0, orbRadius, 0, Math.PI * 2);
  ctx.fill();

  if (isSelected) {
    ctx.strokeStyle = tok.color;
    ctx.lineWidth = 3.2;
    ctx.stroke();
  }

  ctx.font = `900 ${orbFontSize}px "Jua", "Gowun Dodum", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FFFFFF';
  ctx.strokeText(tok.text, 0, 2);
  ctx.fillStyle = tok.color;
  ctx.fillText(tok.text, 0, 2);

  ctx.restore();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function rasterizeSvgElement(
  svgEl: SVGSVGElement | null | undefined,
  logicalW: number,
  logicalH: number,
  scale: number,
  bleedRatio = 0
): Promise<HTMLImageElement | null> {
  if (!svgEl) return null;
  try {
    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');

    if (bleedRatio > 0) {
      const vbAttr = clone.getAttribute('viewBox');
      if (vbAttr) {
        const parts = vbAttr
          .trim()
          .split(/[\s,]+/)
          .map(Number);
        if (parts.length === 4 && parts.every((n) => Number.isFinite(n))) {
          const [vx, vy, vw, vh] = parts;
          const padX = vw * bleedRatio;
          const padY = vh * bleedRatio;
          clone.setAttribute(
            'viewBox',
            `${vx - padX} ${vy - padY} ${vw + padX * 2} ${vh + padY * 2}`
          );
        }
      }
    }

    const outW = Math.max(1, Math.round(logicalW * (1 + bleedRatio * 2) * scale));
    const outH = Math.max(1, Math.round(logicalH * (1 + bleedRatio * 2) * scale));
    clone.setAttribute('width', String(outW));
    clone.setAttribute('height', String(outH));

    const xml = new XMLSerializer().serializeToString(clone);
    const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`;
    return await loadImage(dataUrl);
  } catch {
    return null;
  }
}

async function drawUnifiedStageScene(
  ctx: CanvasRenderingContext2D,
  scene: HeroStageScenePayload,
  backdropImg: HTMLImageElement | null,
  cornerIconImg: HTMLImageElement | null,
  bx: number,
  by: number,
  bw: number,
  bh: number
) {
  // Outer shadow & frame
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(bx + 6, by + 6, bw, bh);

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(bx, by, bw, bh);

  ctx.save();
  ctx.beginPath();
  ctx.rect(bx + 3, by + 3, bw - 6, bh - 6);
  ctx.clip();

  // 1) Draw exact rasterized unit backdrop + walking Jollaman SVG
  if (backdropImg) {
    ctx.drawImage(backdropImg, bx, by, bw, bh);
  }

  // Map 1000 x 564 virtual coordinates onto (bx, by, bw, bh)
  const sx = bw / 1000;
  const sy = bh / 564;
  ctx.translate(bx, by);
  ctx.scale(sx, sy);

  // 2) Floating sky tokens across the top sky
  scene.skyTokens.forEach((tok) => {
    drawSkyToken(
      ctx,
      tok,
      scene.skyTokenStyle,
      tok.key === scene.itemKey,
      scene.pillWidth ?? 84,
      scene.pillHeight ?? 44,
      scene.orbRadius ?? 28,
      scene.orbFontSize ?? 34
    );
  });

  // 3) One Crisp White Hangul Card on Right Side
  const cardX = 485;
  const cardY = 152;
  const cardW = 452;
  const cardH = 356;

  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
  drawRoundedRect(ctx, cardX + 6, cardY + 8, cardW, cardH, 28);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 28);
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Top-left 3 comic rays
  ctx.save();
  ctx.translate(cardX - 18, cardY - 22);
  ctx.fillStyle = '#FACC15';
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 3;
  const topLeftRays = [
    [
      [14, 42],
      [2, 26],
      [16, 18],
      [26, 36],
    ],
    [
      [32, 30],
      [24, 6],
      [40, 5],
      [42, 28],
    ],
    [
      [48, 33],
      [56, 12],
      [70, 22],
      [56, 39],
    ],
  ];
  topLeftRays.forEach((pts) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });
  ctx.restore();

  // Top Large Glyph (auto-scaled)
  const midX = cardX + cardW / 2;
  const gLen = scene.glyph.replace(/\s+/g, '').length;
  const glyphPx = gLen <= 2 ? 104 : gLen <= 4 ? 72 : gLen <= 6 ? 54 : 44;
  ctx.fillStyle = scene.accentColor;
  ctx.font = `900 ${glyphPx}px "Hakgyoansim Badasseugi", "Jua", "Gowun Dodum", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(scene.glyph, midX, cardY + 80, cardW - 44);

  // Sub-label
  ctx.fillStyle = '#1E293B';
  ctx.font = '800 30px "Gowun Dodum", "Malgun Gothic", sans-serif';
  ctx.fillText(scene.subLabel, midX, cardY + 148, cardW - 42);

  // Horizontal divider bar
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = scene.accentColor;
  drawRoundedRect(ctx, cardX + 54, cardY + 178, cardW - 108, 4, 2);
  ctx.fill();
  ctx.restore();

  // Highlighted Main Headline (prefix + highlight + suffix)
  const prefix = scene.headlinePrefix ?? '';
  const highlight = scene.headlineHighlight;
  const suffix = scene.headlineSuffix ?? '';
  const totalChars = prefix.length + highlight.length + suffix.length;
  const headPx = totalChars <= 3 ? 66 : totalChars <= 6 ? 54 : totalChars <= 10 ? 42 : 34;

  ctx.font = `900 ${headPx}px "Jua", "Gowun Dodum", sans-serif`;
  const pW = prefix ? ctx.measureText(prefix).width : 0;
  const hW = highlight ? ctx.measureText(highlight).width : 0;
  const sW = suffix ? ctx.measureText(suffix).width : 0;
  const fullW = pW + hW + sW;
  const maxHeadW = cardW - 42;
  const headScale = fullW > maxHeadW ? maxHeadW / fullW : 1;

  ctx.save();
  ctx.translate(midX, cardY + 232);
  ctx.scale(headScale, headScale);
  let cursorX = -fullW / 2;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  if (prefix) {
    ctx.fillStyle = '#0F172A';
    ctx.fillText(prefix, cursorX, 0);
    cursorX += pW;
  }
  if (highlight) {
    ctx.fillStyle = scene.accentColor;
    ctx.fillText(highlight, cursorX, 0);
    cursorX += hW;
  }
  if (suffix) {
    ctx.fillStyle = '#0F172A';
    ctx.fillText(suffix, cursorX, 0);
  }
  ctx.restore();

  // Meaning + Romanized pronunciation
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#1E293B';
  const mPx = scene.meaning.length > 24 ? 23 : 27;
  ctx.font = `800 ${mPx}px "Gowun Dodum", "Malgun Gothic", sans-serif`;
  ctx.fillText(scene.meaning, midX, cardY + 288, cardW - 44);

  if (scene.romanized) {
    ctx.fillStyle = '#047857';
    ctx.font = '800 23px "Gowun Dodum", "Malgun Gothic", sans-serif';
    ctx.fillText(scene.romanized, midX, cardY + 324, cardW - 60);
  }

  // 4) Bottom-Right Corner Icon + 2 Yellow Comic Rays (matching JollamanFlashcardCard!)
  if (cornerIconImg) {
    const bleed = 0.25;
    const iconSizeV = 76 * (1000 / 564); // 134.75 virtual units
    const iconX = cardX + cardW + 20 * (1000 / 564) - iconSizeV; // ~837.7
    const iconY = cardY + cardH + 14 * (1000 / 564) - iconSizeV; // ~398.1

    // 2 yellow rays popping above-right of cornerIcon
    const raySizeV = 26 * (1000 / 564);
    const raysLeft = iconX + iconSizeV + 8 * (1000 / 564) - raySizeV;
    const raysTop = iconY - 6 * (1000 / 564);
    const rayScale = raySizeV / 32;

    ctx.save();
    ctx.translate(raysLeft, raysTop);
    ctx.scale(rayScale, rayScale);
    ctx.fillStyle = '#FACC15';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.2;
    ctx.lineJoin = 'round';
    const cornerRays = [
      [
        [4, 15],
        [17, 4],
        [22, 12],
        [7, 20],
      ],
      [
        [9, 24],
        [25, 20],
        [27, 28],
        [11, 29],
      ],
    ];
    cornerRays.forEach((pts) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });
    ctx.restore();

    // Rasterized comic corner illustration (with drop-shadow)
    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.28)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 5;
    const drawPad = iconSizeV * bleed;
    ctx.drawImage(
      cornerIconImg,
      iconX - drawPad,
      iconY - drawPad,
      iconSizeV + drawPad * 2,
      iconSizeV + drawPad * 2
    );
    ctx.restore();
  }

  ctx.restore();
  ctx.restore();

  // Crisp inner border around scene window
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 3.5;
  ctx.strokeRect(bx, by, bw, bh);
}

/**
 * Renders the exact 640x640 graph-paper HangulHeroBanner1x1 at scale (default 3 -> 1920x1920px)
 * directly to a PNG download, guaranteeing identical output across Samsung Browser, iOS, and Desktop.
 */
export async function exportHangulHeroBannerPng(
  payload: HeroBannerExportPayload,
  filename: string,
  scale = 3
): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready.catch(() => {});
  }

  const [backdropImg, cornerIconImg] = await Promise.all([
    payload.stageScene && !payload.photoUrl
      ? rasterizeSvgElement(payload.backdropSvgEl, 564, 318, scale, 0)
      : Promise.resolve(null),
    payload.stageScene && !payload.photoUrl && payload.stageScene.cornerIcon
      ? rasterizeSvgElement(payload.cornerIconSvgEl, 76, 76, scale, 0.25)
      : Promise.resolve(null),
  ]);

  const baseSize = 640;
  const canvas = document.createElement('canvas');
  canvas.width = baseSize * scale;
  canvas.height = baseSize * scale;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(scale, scale);

  // 1) White graph paper background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, baseSize, baseSize);

  ctx.strokeStyle = 'rgba(15, 23, 42, 0.12)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= baseSize; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, baseSize);
    ctx.stroke();
  }
  for (let y = 0; y <= baseSize; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(baseSize, y);
    ctx.stroke();
  }

  // Outer 4px slate-900 border
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 8;
  ctx.strokeRect(0, 0, baseSize, baseSize);

  // 2) Top Header Bar (Brand + stickman left, BRAND RED #DC2626 badge right)
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 30px "Jua", "Gowun Dodum", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('J-man한글', 28, 44);
  const brandW = ctx.measureText('J-man한글').width;
  drawMiniStickman(ctx, 28 + brandW + 22, 42, 1.05);

  if (payload.badge.trim()) {
    ctx.font = '700 20px "Gowun Dodum", "Malgun Gothic", sans-serif';
    const bw = ctx.measureText(payload.badge.trim()).width + 32;
    const bh = 42;
    const bx = baseSize - 28 - bw;
    const by = 22;

    ctx.fillStyle = '#0F172A';
    ctx.fillRect(bx + 3, by + 3, bw, bh);
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, bw, bh);

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(payload.badge.trim(), bx + bw / 2, by + bh / 2 + 1);
  }

  // Header bottom divider
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(28, 76, baseSize - 56, 3);

  // 3) Main Left-Aligned Title (1-2 lines)
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 44px "Jua", "Gowun Dodum", "Malgun Gothic", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  const titleLines = wrapLines(ctx, payload.title, baseSize - 56).slice(0, 2);
  titleLines.forEach((line, idx) => {
    ctx.fillText(line, 28, 92 + idx * 52, baseSize - 56);
  });

  // 4) Center Area: Uploaded Photo OR Live Stage Scene across all 21 units
  const centerY = titleLines.length > 1 ? 368 : 346;
  if (payload.photoUrl) {
    try {
      const img = await loadImage(payload.photoUrl);
      const pw = 446;
      const ph = 318;
      const px = (baseSize - pw) / 2;
      const py = centerY - ph / 2;

      ctx.fillStyle = '#0F172A';
      ctx.fillRect(px + 6, py + 6, pw, ph);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(px, py, pw, ph);
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3.5;
      ctx.strokeRect(px, py, pw, ph);

      const inset = 6;
      const iw = pw - inset * 2;
      const ih = ph - inset * 2;
      ctx.save();
      ctx.beginPath();
      ctx.rect(px + inset, py + inset, iw, ih);
      ctx.clip();
      if (payload.enhancePhoto) {
        ctx.filter = 'brightness(1.07) contrast(1.09) saturate(1.12)';
      }
      const imgRatio = img.width / Math.max(1, img.height);
      const boxRatio = iw / ih;
      let dw = iw;
      let dh = ih;
      let dx = px + inset;
      let dy = py + inset;
      if (imgRatio > boxRatio) {
        dh = ih;
        dw = ih * imgRatio;
        dx = px + inset + (iw - dw) / 2;
      } else {
        dw = iw;
        dh = iw / imgRatio;
        dy = py + inset + (ih - dh) / 2;
      }
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    } catch {
      // Ignore image decode failure
    }
  } else if (payload.stageScene) {
    const sw = 564;
    const sh = 318;
    const sx = (baseSize - sw) / 2;
    const sy = centerY - sh / 2;
    await drawUnifiedStageScene(
      ctx,
      payload.stageScene,
      backdropImg,
      cornerIconImg,
      sx,
      sy,
      sw,
      sh
    );
  }

  // 5) Bottom Twin White Boxes
  ctx.font = '700 22px "Jua", "Gowun Dodum", "Malgun Gothic", sans-serif';
  const tags = [payload.leftTag.trim(), payload.rightTag.trim()].filter(Boolean);
  if (tags.length > 0) {
    const boxH = 48;
    const widths = tags.map((t) => Math.max(184, ctx.measureText(t).width + 52));
    const gap = 32;
    const totalW = widths.reduce((a, b) => a + b, 0) + gap * (tags.length - 1);
    let cursorX = (baseSize - totalW) / 2;
    const by = baseSize - 24 - boxH;

    tags.forEach((tag, i) => {
      const bw = widths[i];
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(cursorX + 4, by + 4, bw, boxH);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(cursorX, by, bw, boxH);
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2;
      ctx.strokeRect(cursorX, by, bw, boxH);

      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tag, cursorX + bw / 2, by + boxH / 2 + 1);
      cursorX += bw + gap;
    });
  }

  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
