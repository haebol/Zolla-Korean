import React from 'react';
import { playCutePop, BgmTrackId, startBgm } from '../utils/audio';
import { SimPhaseLike } from '../hooks/useShortsController';
import { JollamanStageFrame } from './JollamanStageFrame';
import { JollamanFlashcardCard, JollamanFlashcardConfig } from './JollamanFlashcardCard';
import { BgmCompactButton } from './BgmCompactButton';
import { useShortsStudio } from '../context/ShortsStudioContext';
import { useAdminCatalog } from '../context/AdminCatalogContext';
import { useI18n } from '../context/I18nContext';

export interface BgmButtonConfig {
  track: BgmTrackId;
  enabled: boolean;
  audioEnabled: boolean;
  onToggle: () => void;
  activeClass: string;
  activeLabel: string;
  mutedLabel?: string;
  title: string;
}

export interface StageTabGroup<K extends string> {
  prefixLabel?: string;
  anchorChar?: string;
  anchorTitle?: string;
  keys: K[];
}

export interface BalloonFamilyKnot<K extends string = string> {
  keys: K[];
  knotX: number;
  knotY: number;
  label?: string;
  color: string;
}

interface JollamanStageShellProps<T, K extends string> {
  icon: string;
  title: string;
  accentButtonClass: string;
  stageBgClass: string;
  ariaLabel: string;
  cameraViewBox: string;
  phase: SimPhaseLike;
  walkTime: number;
  shorts: {
    shortsAspect: boolean;
    autoplayActive: boolean;
    hideSkyTokens: boolean;
    cleanRecordMode?: boolean;
    celebrationActive?: boolean;
    triggerCelebration?: () => void;
    dismissCelebration?: () => void;
    viralHookEnabled?: boolean;
    comicBubbleEnabled?: boolean;
    globalRomanization?: boolean;
    globalAudienceMode?: boolean;
    simpleWhiteShorts?: boolean;
    isHookWindow?: boolean;
    revealReady?: boolean;
    viralHookTag?: string;
    viralHookQuestion?: string;
    viralHookEn?: string;
    comicBubbleText?: string;
    romanized?: string;
    englishBadge?: string;
    getFocusPos?: () => { x: number; y: number };
    startFullAutoplay: () => void;
    stopFullAutoplay: () => void;
    isPaused?: boolean;
    togglePause?: () => void;
    studioOpen?: boolean;
  };
  bgmConfig?: BgmButtonConfig;
  slowListenControl?: {
    enabled: boolean;
    onToggle: () => void;
    label?: string;
    title?: string;
  };
  items: T[];
  selectedItem: T;
  learnedKeys: K[];
  getKey: (item: T) => K;
  getSkyX: (item: T) => number;
  getSkyY: (item: T) => number;
  getColor: (item: T) => string;
  onSelectItem: (item: T) => void;
  onResetToWalking: () => void;
  skyTokenStyle?: 'orb' | 'pill' | 'balloon' | 'leftBubble';
  orbRadius?: number;
  orbFontSize?: number;
  pillWidth?: number;
  pillHeight?: number;
  getTokenText: (item: T) => string;
  getTokenSubText?: (item: T) => string | undefined;
  highlightedKey?: K | null;
  getTabLabel?: (item: T) => string;
  tabGroups?: StageTabGroup<K>[];
  getSkyTokenBadge?: (item: T) => string | undefined;
  isSkyTokenGolden?: (item: T) => boolean;
  balloonFamilyKnots?: BalloonFamilyKnot<K>[];
  softBalloonStyle?: boolean;
  hideComicBubble?: boolean;
  captionBarWidth?: number;
  walkingHint: string;
  activeCaption: string;
  revealAriaLabel: string;
  revealGlyph: string;
  revealGlyphSize?: 'large' | 'medium';
  revealHeadline: React.ReactNode;
  revealSubtitle?: string;
  revealCardSlot?: React.ReactNode;
  flashcard?: JollamanFlashcardConfig;
  pcBottomRightTip?: React.ReactNode;
  unifiedExternalCaptionBar?: boolean;
  externalTipNode?: React.ReactNode;
  defsSlot?: React.ReactNode;
  backdropSlot: React.ReactNode;
  foregroundOverlaySlot?: React.ReactNode;
  children: React.ReactNode;
}

function splitBubbleLines(text: string): string[] {
  const trimmed = text.trim();
  if (trimmed.length <= 15) return [trimmed];
  const words = trimmed.split(' ');
  let line1 = '';
  let line2 = '';
  for (const w of words) {
    if (!line1 || (line1 + ' ' + w).length <= 15) {
      line1 = line1 ? `${line1} ${w}` : w;
    } else {
      line2 = line2 ? `${line2} ${w}` : w;
    }
  }
  if (!line2) {
    const mid = Math.ceil(trimmed.length / 2);
    return [trimmed.slice(0, mid), trimmed.slice(mid)];
  }
  return [line1, line2.length > 18 ? `${line2.slice(0, 17)}…` : line2];
}

function estimateLeftBubbleTextWidth(text: string, fontSize: number): number {
  let units = 0;
  for (const ch of text) {
    if (ch === ' ') units += 0.34;
    else if (/[?!.,·\-~()]/.test(ch)) units += 0.55;
    else if (/[\uAC00-\uD7A3\u3131-\u318E]/.test(ch)) units += 1.04;
    else units += 0.65;
  }
  return units * fontSize;
}

export function getLeftBubbleWidth(text: string, subText?: string, compactShorts = false): number {
  const mainFontSize = compactShorts ? 14.5 : 18;
  const subFontSize = compactShorts ? 9.5 : 11.5;
  const subPad = compactShorts ? 7 : 10;
  const leftPad = compactShorts ? 10 : 14;
  const rightPad = compactShorts ? 12 : 16;
  const minW = compactShorts ? 58 : 72;
  const mainW = estimateLeftBubbleTextWidth(text, mainFontSize);
  const subW = subText ? estimateLeftBubbleTextWidth(subText, subFontSize) + subPad : 0;
  return Math.max(minW, Math.round(mainW + subW + leftPad + rightPad));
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

export function JollamanStageShell<T, K extends string = string>({
  icon,
  title,
  accentButtonClass,
  stageBgClass,
  ariaLabel,
  cameraViewBox,
  phase,
  walkTime,
  shorts,
  bgmConfig,
  slowListenControl,
  items,
  selectedItem,
  learnedKeys,
  getKey,
  getSkyX,
  getSkyY,
  getColor,
  onSelectItem,
  onResetToWalking,
  skyTokenStyle = 'orb',
  orbRadius = 30,
  orbFontSize = 36,
  pillWidth = 84,
  pillHeight = 44,
  getTokenText,
  getTokenSubText,
  highlightedKey = null,
  getTabLabel,
  tabGroups,
  getSkyTokenBadge,
  isSkyTokenGolden,
  balloonFamilyKnots,
  softBalloonStyle = false,
  hideComicBubble = false,
  captionBarWidth = 560,
  walkingHint,
  activeCaption,
  revealAriaLabel,
  revealGlyph,
  revealGlyphSize = 'large',
  revealHeadline,
  revealCardSlot,
  flashcard,
  pcBottomRightTip,
  unifiedExternalCaptionBar = false,
  externalTipNode,
  defsSlot,
  backdropSlot,
  foregroundOverlaySlot,
  children,
}: JollamanStageShellProps<T, K>) {
  const { bgmVolumeLevel, setBgmVolumeLevel, learnerFullscreen, toggleLearnerFullscreen } =
    useShortsStudio();
  const { currentViewSeriesId, getOrderedItems } = useAdminCatalog();
  const { t } = useI18n();
  const isLeftBubbleMode = skyTokenStyle === 'leftBubble';
  const orderedTabItems = React.useMemo(
    () => getOrderedItems(currentViewSeriesId, items, (it) => String(getKey(it))),
    [getOrderedItems, currentViewSeriesId, items, getKey]
  );
  const activeKey = getKey(selectedItem);
  const celebrationActive = Boolean(shorts.celebrationActive);
  const focusPos = shorts.getFocusPos?.() ?? { x: 320, y: 316 };
  const bubbleText = shorts.comicBubbleText ?? '';
  const showComicBubble = Boolean(
    !hideComicBubble &&
      !celebrationActive &&
      shorts.shortsAspect &&
      shorts.comicBubbleEnabled &&
      phase !== 'walking' &&
      phase !== 'reveal' &&
      bubbleText
  );

  // Position comic speech bubble smoothly near Jollaman without leaving SVG stage bounds
  const bubbleLines = showComicBubble ? splitBubbleLines(bubbleText) : [];
  const maxChars = bubbleLines.reduce((acc, s) => Math.max(acc, s.length), 5);
  const bubbleW = Math.max(108, Math.min(208, maxChars * 13.2 + 28));
  const bubbleH = bubbleLines.length > 1 ? 48 : 36;
  const bubbleSideOffset = focusPos.x < 460 ? -38 : 38;
  const bubbleX = Math.max(
    bubbleW / 2 + 18,
    Math.min(1000 - bubbleW / 2 - 18, focusPos.x + bubbleSideOffset)
  );
  const minBubbleY = shorts.hideSkyTokens ? 56 : 148;
  const bubbleY = Math.max(minBubbleY, Math.min(238, focusPos.y - 102));
  const tailTipX = Math.max(-bubbleW / 2 + 18, Math.min(bubbleW / 2 - 18, focusPos.x - bubbleX));
  const isSeriesCompleted = learnedKeys.length >= items.length && items.length > 0;

  const renderTabButton = (item: T) => {
    const k = getKey(item);
    const isCurrent = k === activeKey && phase !== 'walking';
    const isLearned = learnedKeys.includes(k);
    const color = getColor(item);
    const labelText = getTabLabel ? getTabLabel(item) : getTokenText(item);
    return (
      <button
        key={k}
        onClick={() => {
          playCutePop();
          onSelectItem(item);
        }}
        style={{
          color: isCurrent ? color : undefined,
          borderBottomColor: isCurrent ? color : 'transparent',
        }}
        className={`px-[2.5px] sm:px-1.5 md:px-1 lg:px-1.5 py-0.5 border-b-2 bg-transparent whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
          isCurrent
            ? 'font-extrabold'
            : isLearned
            ? 'text-slate-800 border-transparent hover:text-slate-900'
            : 'text-slate-500 border-transparent hover:text-slate-900'
        }`}
      >
        <span className="inline-block scale-x-[1.05] tracking-[0.02em] origin-center">
          {labelText}
        </span>
      </button>
    );
  };

  const showHeader = !shorts.simpleWhiteShorts || !shorts.studioOpen;

  return (
    <div className="w-full max-w-[1200px] mx-auto flex flex-col select-none font-body">
      {/* Row 3 Unified Stage Header */}
      {showHeader && (
      <div className="pt-4 pb-3 border-b-2 border-slate-900 flex flex-wrap md:flex-nowrap items-center justify-between gap-y-2.5 gap-x-3 lg:gap-x-4">
        <div className="w-full flex items-center justify-between gap-1.5 sm:gap-2 md:contents">
          {!shorts.simpleWhiteShorts ? (
            <div className="flex items-baseline gap-1 sm:gap-1.5 min-w-0 md:order-1 md:shrink-0">
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  if (shorts.autoplayActive) {
                    shorts.stopFullAutoplay();
                  } else {
                    onResetToWalking();
                  }
                }}
                title="단원 처음으로 (중앙 버튼 보기)"
                className="font-game text-xl sm:text-2xl text-slate-900 hover:text-[#DC2626] tracking-tight whitespace-nowrap truncate font-normal cursor-pointer bg-transparent border-0 p-0 text-left transition-colors"
              >
                {title.replace(/\s*\([^)]*\)\s*$/, '')}
              </button>
              <span className="font-game text-base sm:text-lg text-[#DC2626] tabular-nums whitespace-nowrap shrink-0 font-normal">
                ({items.length})
              </span>
            </div>
          ) : (
            <div className="flex items-baseline gap-1.5 min-w-0 md:order-1 md:shrink-0">
              <span className="font-game text-base sm:text-lg text-[#DC2626] tabular-nums whitespace-nowrap shrink-0 font-normal">
                ({items.length})
              </span>
            </div>
          )}

          <div className="flex items-center justify-end gap-1 sm:gap-2 shrink-0 md:order-3">
            {bgmConfig && (
              <BgmCompactButton
                enabled={bgmConfig.audioEnabled && bgmConfig.enabled}
                volumeLevel={bgmVolumeLevel}
                onToggleEnabled={bgmConfig.onToggle}
                onSelectVolume={setBgmVolumeLevel}
                onStartBgm={() => {
                  if (bgmConfig.audioEnabled) {
                    startBgm(bgmConfig.track);
                  }
                }}
              />
            )}

            {!shorts.shortsAspect && (
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  toggleLearnerFullscreen();
                }}
                title={learnerFullscreen ? t.stage.exitFullscreenTitle : t.stage.fullscreenTitle}
                aria-label={learnerFullscreen ? t.stage.exitFullscreenTitle : t.stage.fullscreenTitle}
                className={`w-7 h-7 flex items-center justify-center border border-slate-900 transition-colors shrink-0 cursor-pointer ${
                  learnerFullscreen
                    ? 'bg-rose-50 text-[#DC2626]'
                    : 'bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                >
                  <path d="M3 8V3h5" />
                  <path d="M21 8V3h-5" />
                  <path d="M3 16v5h5" />
                  <path d="M21 16v5h-5" />
                </svg>
              </button>
            )}

            {slowListenControl && (
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  slowListenControl.onToggle();
                }}
                aria-pressed={slowListenControl.enabled}
                title={slowListenControl.title ?? '느리게 듣기'}
                aria-label={slowListenControl.title ?? '느리게 듣기'}
                className={`h-7 px-1.5 sm:px-2 flex items-center gap-1 border border-slate-900 text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  slowListenControl.enabled
                    ? 'bg-rose-50 text-[#DC2626]'
                    : 'bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span aria-hidden="true">🐢</span>
                <span>{slowListenControl.label ?? '느리게'}</span>
              </button>
            )}

            <div className="inline-flex items-stretch border border-slate-900 bg-white divide-x divide-slate-900 shrink-0">
              <button
                onClick={() => {
                  playCutePop();
                  if (bgmConfig && bgmConfig.audioEnabled && bgmConfig.enabled) {
                    startBgm(bgmConfig.track);
                  }
                  if (shorts.autoplayActive) shorts.stopFullAutoplay();
                  else shorts.startFullAutoplay();
                }}
                title={shorts.autoplayActive ? t.stage.stopAllTitle : t.stage.playAllTitle}
                aria-label={shorts.autoplayActive ? t.stage.stopAllTitle : t.stage.playAllTitle}
                className={`h-7 px-2 sm:px-3 flex items-center justify-center text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  shorts.autoplayActive
                    ? 'bg-rose-50 text-[#DC2626]'
                    : 'bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span>{shorts.autoplayActive ? t.stage.stopAllButton : t.stage.playAllButton}</span>
              </button>

              <button
                onClick={() => {
                  playCutePop();
                  shorts.togglePause?.();
                }}
                title={shorts.isPaused ? t.stage.resumeTitle : t.stage.pauseTitle}
                aria-label={shorts.isPaused ? t.stage.resumeTitle : t.stage.pauseTitle}
                className={`h-7 w-7 px-0 flex items-center justify-center text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  shorts.isPaused
                    ? 'bg-rose-50 text-[#DC2626]'
                    : 'bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center justify-center" aria-hidden="true">
                  {shorts.isPaused ? (
                    <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current">
                      <polygon points="4,2.5 13.5,8 4,13.5" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current">
                      <rect x="3.5" y="3" width="3" height="10" />
                      <rect x="9.5" y="3" width="3" height="10" />
                    </svg>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>

        {!shorts.simpleWhiteShorts && (() => {
          const isSingleCharLongList = !tabGroups && orderedTabItems.length >= 13;
          const isSingleCharMediumList =
            !tabGroups && orderedTabItems.length >= 9 && orderedTabItems.length <= 12;
          const tabGapClasses = isSingleCharLongList
            ? 'gap-x-[3.5px] sm:gap-x-3 md:gap-x-1 lg:gap-x-2.5 xl:gap-x-3.5'
            : isSingleCharMediumList
            ? 'gap-x-2 sm:gap-x-3.5 md:gap-x-2 lg:gap-x-3 xl:gap-x-4'
            : 'gap-x-2.5 sm:gap-x-4 md:gap-x-2.5 lg:gap-x-3.5 xl:gap-x-4';

          return (
            <div
              className={`w-full md:w-auto md:flex-1 md:min-w-0 md:order-2 md:pl-3 lg:pl-5 md:pr-2 flex flex-wrap items-center justify-start ${tabGapClasses} gap-y-1 text-[12.5px] sm:text-[14px] md:text-[13px] lg:text-[15px] font-bold`}
              role="list"
              aria-label={t.stage.itemQuickSelectAria}
            >
            {tabGroups && tabGroups.length > 0
              ? tabGroups.map((grp, gIdx) => (
                  <React.Fragment key={`${grp.prefixLabel ?? grp.anchorChar ?? gIdx}-${gIdx}`}>
                    {gIdx > 0 && (
                      <span
                        className="pb-0.5 text-slate-300 font-bold select-none shrink-0"
                        aria-hidden="true"
                      >
                        /
                      </span>
                    )}
                    {grp.prefixLabel && (
                      <>
                        <span className="pb-0.5 font-bold text-slate-900 whitespace-nowrap shrink-0 select-none">
                          {grp.prefixLabel}
                        </span>
                        <span
                          className="pb-0.5 text-slate-300 font-bold select-none shrink-0"
                          aria-hidden="true"
                        >
                          /
                        </span>
                      </>
                    )}
                    {grp.anchorChar && (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        title={grp.anchorTitle ?? `대표음 [${grp.anchorChar}] (받침1에서 학습)`}
                        className="mb-0.5 px-1.5 py-0.5 bg-slate-100 text-slate-900 font-black whitespace-nowrap shrink-0 cursor-default select-none leading-none"
                      >
                        {grp.anchorChar}
                      </button>
                    )}
                    {grp.keys
                      .map((k) => items.find((it) => getKey(it) === k))
                      .filter((it): it is T => Boolean(it))
                      .map(renderTabButton)}
                  </React.Fragment>
                ))
              : orderedTabItems.map(renderTabButton)}
            </div>
          );
        })()}
      </div>
      )}

      {/* Main 2D Stage */}
      <div className={showHeader ? 'mt-3 sm:mt-4' : 'mt-2'}>
      <JollamanStageFrame stageBgClass={stageBgClass}>
        <svg
          viewBox={cameraViewBox}
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
          role="img"
          aria-label={ariaLabel}
        >
          <defs>
            <radialGradient id="shellGoldBalloonBody" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="30%" stopColor="#FEF08A" />
              <stop offset="70%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
            <radialGradient id="shellGoldBalloonGlow" cx="50%" cy="50%" r="50%">
              <stop offset="25%" stopColor="#FEF08A" stopOpacity="0.88" />
              <stop offset="68%" stopColor="#FACC15" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
          </defs>
          {defsSlot}

          {/* 1. Dynamic Backdrop */}
          {backdropSlot}

          {/* 1.5. During reveal phase, clicking empty sky around floating tokens also cancels the card */}
          {phase === 'reveal' && !shorts.cleanRecordMode && (
            <rect
              x="0"
              y="-60"
              width="1000"
              height="185"
              fill="transparent"
              className="cursor-pointer"
              onClick={() => {
                playCutePop();
                onResetToWalking();
              }}
            />
          )}

          {/* 1.6. Left-band click backdrop behind vertical bubbles so gaps remain clickable */}
          {isLeftBubbleMode && !shorts.hideSkyTokens && !shorts.cleanRecordMode && !(shorts.shortsAspect && phase !== 'walking') && (
            <rect
              x="0"
              y="-60"
              width="215"
              height="640"
              fill="transparent"
              className="cursor-pointer"
              onClick={() => {
                if (phase === 'reveal') {
                  playCutePop();
                  onResetToWalking();
                } else if (shorts.togglePause) {
                  shorts.togglePause();
                } else {
                  playCutePop();
                }
              }}
            />
          )}

          {/* 2. Floating Sky Tokens */}
          {!shorts.hideSkyTokens && (
            <g>
              {/* Tied string bundles uniting same-sound balloon families with synchronized float + giant ribbon medallion */}
              {skyTokenStyle === 'balloon' && balloonFamilyKnots && balloonFamilyKnots.length > 0 && (
                <g className="pointer-events-none">
                  {balloonFamilyKnots.map((grp, gIdx) => {
                    const groupFloatY = Math.sin(walkTime * 2.2 + gIdx * 1.15) * 5.2;
                    const groupSwayX = Math.sin(walkTime * 1.5 + gIdx * 1.15) * 2.2;
                    const kx = grp.knotX + groupSwayX;
                    const ky = grp.knotY + groupFloatY;
                    const tieY = ky - 16;

                    const members = grp.keys
                      .map((k) => {
                        const idx = items.findIndex((it) => getKey(it) === k);
                        if (idx === -1) return null;
                        const item = items[idx];
                        const isCurrentMember =
                          (k === activeKey && phase !== 'walking') ||
                          (highlightedKey != null && k === highlightedKey);
                        const memberScale = isCurrentMember ? 1.2 : 1;
                        const ry = orbRadius * 1.06;
                        return {
                          k,
                          x: getSkyX(item) + groupSwayX,
                          y: getSkyY(item) + groupFloatY + (ry + 5.5) * memberScale,
                        };
                      })
                      .filter((m): m is { k: K; x: number; y: number } => Boolean(m));

                    if (members.length === 0) return null;

                    return (
                      <g key={`balloon-knot-${gIdx}`}>
                        {/* Taut converging bouquet strings */}
                        {members.map((m) => {
                          const dx = kx - m.x;
                          const dy = tieY - m.y;
                          const ctrlX = m.x + dx * 0.28;
                          const ctrlY = m.y + dy * 0.62;
                          return (
                            <path
                              key={String(m.k)}
                              d={`M${m.x} ${m.y} Q${ctrlX} ${ctrlY}, ${kx} ${tieY}`}
                              fill="none"
                              stroke={grp.color}
                              strokeOpacity={softBalloonStyle ? 0.34 : 0.78}
                              strokeWidth={softBalloonStyle ? 1.25 : 2.1}
                              strokeLinecap="round"
                            />
                          );
                        })}

                        {/* Shapely Bow-Ribbon + Downward Dangling Balloon Strings + Crisp Medallion */}
                        <g transform={`translate(${kx}, ${ky})`}>
                          {(() => {
                            const stringSway = Math.sin(walkTime * 2.4 + gIdx * 1.3) * 4.5;
                            return (
                              <g opacity={softBalloonStyle ? 0.42 : 0.88}>
                                {/* Primary long wavy balloon string hanging down below ribbon */}
                                <path
                                  d={`M -1 12 Q ${-6 + stringSway} 28 ${2 - stringSway * 0.7} 44 Q ${-3 + stringSway * 0.5} 58 ${1 - stringSway * 0.3} 70`}
                                  fill="none"
                                  stroke={grp.color}
                                  strokeWidth={softBalloonStyle ? 1.3 : 2.2}
                                  strokeLinecap="round"
                                />
                                {/* Secondary shorter trailing string */}
                                <path
                                  d={`M 2 12 Q ${7 - stringSway * 0.7} 26 ${-2 + stringSway * 0.5} 40 Q ${3 - stringSway * 0.4} 50 ${0} 58`}
                                  fill="none"
                                  stroke="#475569"
                                  strokeOpacity={softBalloonStyle ? 0.28 : 0.65}
                                  strokeWidth={softBalloonStyle ? 1.0 : 1.6}
                                  strokeLinecap="round"
                                />
                              </g>
                            );
                          })()}

                          {/* Long Graceful Swallowtail Ribbon Tails */}
                          <path
                            d="M -5 7 L -25 36 L -14 31 L -9 39 L -1 11 Z"
                            fill={grp.color}
                            fillOpacity={softBalloonStyle ? 0.78 : 1}
                            stroke={softBalloonStyle ? grp.color : '#0F172A'}
                            strokeOpacity={softBalloonStyle ? 0.45 : 1}
                            strokeWidth={softBalloonStyle ? 0.9 : 1.6}
                            strokeLinejoin="round"
                          />
                          <path
                            d="M 5 7 L 25 36 L 14 31 L 9 39 L 1 11 Z"
                            fill={grp.color}
                            fillOpacity={softBalloonStyle ? 0.78 : 1}
                            stroke={softBalloonStyle ? grp.color : '#0F172A'}
                            strokeOpacity={softBalloonStyle ? 0.45 : 1}
                            strokeWidth={softBalloonStyle ? 0.9 : 1.6}
                            strokeLinejoin="round"
                          />

                          {/* Wide Sculpted Left & Right Bow Loops */}
                          <path
                            d="M -6 -2.5 C -19 -18, -44 -16, -42 0 C -44 16, -19 18, -6 2.5 Z"
                            fill={grp.color}
                            fillOpacity={softBalloonStyle ? 0.8 : 1}
                            stroke={softBalloonStyle ? grp.color : '#0F172A'}
                            strokeOpacity={softBalloonStyle ? 0.45 : 1}
                            strokeWidth={softBalloonStyle ? 0.9 : 1.7}
                            strokeLinejoin="round"
                          />
                          <path
                            d="M -16 -6 C -26 -11, -36 -8, -36 -1 C -36 5, -26 7, -16 4"
                            fill="#FFFFFF"
                            fillOpacity="0.28"
                          />
                          <path
                            d="M -11 0 L -25 -2 M -11 1 L -24 3"
                            stroke="#0F172A"
                            strokeOpacity={softBalloonStyle ? 0.18 : 0.32}
                            strokeWidth="1.3"
                            strokeLinecap="round"
                          />

                          <path
                            d="M 6 -2.5 C 19 -18, 44 -16, 42 0 C 44 16, 19 18, 6 2.5 Z"
                            fill={grp.color}
                            fillOpacity={softBalloonStyle ? 0.8 : 1}
                            stroke={softBalloonStyle ? grp.color : '#0F172A'}
                            strokeOpacity={softBalloonStyle ? 0.45 : 1}
                            strokeWidth={softBalloonStyle ? 0.9 : 1.7}
                            strokeLinejoin="round"
                          />
                          <path
                            d="M 16 -6 C 26 -11, 36 -8, 36 -1 C 36 5, 26 7, 16 4"
                            fill="#FFFFFF"
                            fillOpacity="0.28"
                          />
                          <path
                            d="M 11 0 L 25 -2 M 11 1 L 24 3"
                            stroke="#0F172A"
                            strokeOpacity={softBalloonStyle ? 0.18 : 0.32}
                            strokeWidth="1.3"
                            strokeLinecap="round"
                          />

                          {/* Crisp Center Knot Medallion sized cleanly relative to the wide bow */}
                          <circle cx="1" cy="1.8" r={grp.label ? 15.5 : 7.5} fill="#0F172A" opacity={softBalloonStyle ? 0.08 : 0.16} />
                          <circle
                            cx="0"
                            cy="0"
                            r={grp.label ? 15.5 : 7.5}
                            fill="#FFFFFF"
                            stroke={grp.color}
                            strokeOpacity={softBalloonStyle ? 0.65 : 1}
                            strokeWidth={softBalloonStyle ? 1.8 : 3}
                          />
                          <circle
                            cx="0"
                            cy="0"
                            r={grp.label ? 12.6 : 4.8}
                            fill="none"
                            stroke="#0F172A"
                            strokeOpacity="0.12"
                            strokeWidth="0.9"
                          />
                          {grp.label ? (
                            <text
                              x="0"
                              y="5"
                              textAnchor="middle"
                              fontSize="14.5"
                              fontWeight="900"
                              fill={grp.color}
                            >
                              {grp.label}
                            </text>
                          ) : (
                            <circle cx="0" cy="0" r="3.2" fill={grp.color} />
                          )}
                        </g>
                      </g>
                    );
                  })}
                </g>
              )}

              {items.map((item, idx) => {
                const k = getKey(item);
                const familyGroupIdx =
                  skyTokenStyle === 'balloon' && balloonFamilyKnots && balloonFamilyKnots.length > 0
                    ? balloonFamilyKnots.findIndex((g) => g.keys.includes(k))
                    : -1;
                const floatAmp = isLeftBubbleMode ? 1.5 : 5.8;
                const floatY =
                  familyGroupIdx !== -1
                    ? getSkyY(item) + Math.sin(walkTime * 2.2 + familyGroupIdx * 1.15) * 5.2
                    : getSkyY(item) + Math.sin(walkTime * 2.2 + idx * 0.78) * floatAmp;
                const floatX =
                  familyGroupIdx !== -1
                    ? getSkyX(item) + Math.sin(walkTime * 1.5 + familyGroupIdx * 1.15) * 2.2
                    : getSkyX(item);
                const isCurrent =
                  (k === activeKey && phase !== 'walking') ||
                  (highlightedKey != null && k === highlightedKey);
                const isLearned = learnedKeys.includes(k);
                const color = getColor(item);
                const tokenText = getTokenText(item);

                if (skyTokenStyle === 'leftBubble') {
                  if (shorts.shortsAspect && phase !== 'walking') return null;
                  const compact = shorts.shortsAspect;
                  const bubbleFontSize = compact ? 14.5 : 18;
                  const subFontSize = compact ? 9.5 : 11.5;
                  const leftPad = compact ? 10 : 14;
                  const subGap = compact ? 5 : 7;
                  const bubbleH = compact ? 31 : 38;
                  const subText = getTokenSubText?.(item);
                  const dynamicBubbleW = getLeftBubbleWidth(tokenText, subText, compact);
                  const mainTextW = estimateLeftBubbleTextWidth(tokenText, bubbleFontSize);
                  const bubblePath = buildLeftSpeechBubblePath(dynamicBubbleW, bubbleH, leftPad);
                  const activeScale = isCurrent ? (compact ? 1.06 : 1.12) : 1;
                  return (
                    <g
                      key={k}
                      transform={`translate(${getSkyX(item)}, ${floatY}) scale(${activeScale})`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectItem(item);
                      }}
                      className="cursor-pointer"
                    >
                      <path
                        d={bubblePath}
                        transform="translate(2, 2.5)"
                        fill="#0F172A"
                        fillOpacity={isCurrent ? 0.2 : 0.1}
                      />
                      <path
                        d={bubblePath}
                        fill="#FFFFFF"
                        fillOpacity={isCurrent ? 0.99 : 0.93}
                        stroke={color}
                        strokeOpacity={isCurrent ? 1 : 0.55}
                        strokeWidth={isCurrent ? 3.2 : 2}
                        strokeLinejoin="round"
                      />
                      <text
                        x="0"
                        y={compact ? 5 : 6}
                        textAnchor="start"
                        fontSize={bubbleFontSize}
                        fontWeight="900"
                        fill={color}
                      >
                        {tokenText}
                      </text>
                      {subText && (
                        <text
                          x={mainTextW + subGap}
                          y={compact ? 3.8 : 4.5}
                          textAnchor="start"
                          fontSize={subFontSize}
                          fontWeight="800"
                          fill="#475569"
                        >
                          {subText}
                        </text>
                      )}
                      {isLearned && (
                        <circle
                          cx={dynamicBubbleW - leftPad - 3}
                          cy={-bubbleH / 2 + 4}
                          r={compact ? 4.4 : 5.2}
                          fill="#10B981"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                      )}
                    </g>
                  );
                }

                if (skyTokenStyle === 'pill') {
                  const rx = pillHeight / 2;
                  const badgeText = getSkyTokenBadge?.(item);
                  return (
                    <g
                      key={k}
                      transform={`translate(${getSkyX(item)}, ${floatY}) scale(${isCurrent ? 1.18 : 1})`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectItem(item);
                      }}
                      className="cursor-pointer"
                    >
                      <rect
                        x={-pillWidth / 2}
                        y={-pillHeight / 2}
                        width={pillWidth}
                        height={pillHeight}
                        rx={rx}
                        fill="#FFFFFF"
                        fillOpacity={isCurrent ? 0.98 : 0.78}
                        stroke={isCurrent ? color : '#E2E8F0'}
                        strokeWidth={isCurrent ? 3.5 : 2}
                      />
                      <text
                        x="0"
                        y="6"
                        textAnchor="middle"
                        fontSize={tokenText.length >= 4 ? '15.5' : tokenText.length >= 3 ? '18.5' : '23'}
                        fontWeight="900"
                        fill={color}
                      >
                        {tokenText}
                      </text>
                      {badgeText && (
                        <g transform={`translate(${-pillWidth / 2 + 22}, ${-pillHeight / 2 - 4})`}>
                          <rect
                            x="-22"
                            y="-8"
                            width="44"
                            height="16"
                            rx="8"
                            fill="#FEF08A"
                            stroke="#DC2626"
                            strokeWidth="1.6"
                          />
                          <text
                            x="0"
                            y="3.2"
                            textAnchor="middle"
                            fontSize="9.5"
                            fontWeight="900"
                            fill="#B91C1C"
                          >
                            {badgeText}
                          </text>
                        </g>
                      )}
                      {isLearned && (
                        <circle cx={pillWidth / 2 - 8} cy={-pillHeight / 2 + 6} r="5.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
                      )}
                    </g>
                  );
                }

                if (skyTokenStyle === 'balloon') {
                  const isGolden = isSkyTokenGolden?.(item) ?? false;
                  const rx = tokenText.length >= 2 ? orbRadius * 0.98 : orbRadius * 0.88;
                  const ry = orbRadius * 1.06;
                  const sway = Math.sin(walkTime * 2.1 + idx * 0.9) * 3.5;
                  const hasFamilyKnot = Boolean(balloonFamilyKnots && balloonFamilyKnots.length > 0);
                  const textFontSize =
                    tokenText.length >= 3
                      ? orbFontSize * 0.48
                      : tokenText.length === 2
                      ? orbFontSize * 0.62
                      : orbFontSize * 0.92;
                  const glowPulse = 0.72 + Math.sin(walkTime * 4.2 + idx * 1.1) * 0.25;
                  return (
                    <g
                      key={k}
                      transform={`translate(${floatX}, ${floatY}) scale(${isCurrent ? 1.2 : 1})`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectItem(item);
                      }}
                      className="cursor-pointer"
                    >
                      {/* Golden aura & twinkling light rays for exception balloons */}
                      {isGolden && (
                        <g className="pointer-events-none">
                          <ellipse
                            cx="0"
                            cy="0"
                            rx={rx * 1.72}
                            ry={ry * 1.6}
                            fill="url(#shellGoldBalloonGlow)"
                            opacity={glowPulse}
                          />
                          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, rIdx) => {
                            const rad = (deg * Math.PI) / 180;
                            const rayLen = 8 + Math.sin(walkTime * 5 + idx + rIdx) * 3;
                            const x1 = Math.cos(rad) * (rx + 4);
                            const y1 = Math.sin(rad) * (ry + 4);
                            const x2 = Math.cos(rad) * (rx + 4 + rayLen);
                            const y2 = Math.sin(rad) * (ry + 4 + rayLen);
                            return (
                              <line
                                key={deg}
                                x1={x1}
                                y1={y1}
                                x2={x2}
                                y2={y2}
                                stroke="#FDE047"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                opacity={0.65 + Math.sin(walkTime * 5 + rIdx) * 0.3}
                              />
                            );
                          })}
                          {[
                            { sx: -rx * 0.92, sy: -ry * 0.78, phaseShift: 0 },
                            { sx: rx * 0.96, sy: -ry * 0.56, phaseShift: 2.1 },
                            { sx: rx * 0.85, sy: ry * 0.72, phaseShift: 4.0 },
                          ].map((sp, sIdx) => {
                            const sScale = 0.7 + Math.abs(Math.sin(walkTime * 4.5 + idx + sp.phaseShift)) * 0.55;
                            return (
                              <polygon
                                key={sIdx}
                                transform={`translate(${sp.sx}, ${sp.sy}) scale(${sScale})`}
                                points="0,-6 1.6,-1.6 6,0 1.6,1.6 0,6 -1.6,1.6 -6,0 -1.6,-1.6"
                                fill="#FFFBEB"
                                stroke="#F59E0B"
                                strokeWidth="0.9"
                              />
                            );
                          })}
                        </g>
                      )}
                      {/* Wavy party balloon string (omitted when tied into shared family bundle) */}
                      {!hasFamilyKnot && (
                        <path
                          d={`M0 ${ry + 5} Q${sway} ${ry + 19} ${-sway * 0.7} ${ry + 34}`}
                          fill="none"
                          stroke={isGolden ? '#D97706' : '#64748B'}
                          strokeWidth={softBalloonStyle ? 1.25 : 2}
                          strokeLinecap="round"
                          opacity={softBalloonStyle ? 0.42 : 0.85}
                        />
                      )}
                      {/* Balloon knot */}
                      <polygon
                        points={`-4,${ry + 6} 4,${ry + 6} 0,${ry - 1}`}
                        fill={isGolden ? '#F59E0B' : color}
                        fillOpacity={softBalloonStyle && !isGolden ? 0.65 : 1}
                        stroke={isGolden ? '#92400E' : softBalloonStyle ? color : '#0F172A'}
                        strokeOpacity={softBalloonStyle ? (isGolden ? 0.55 : 0.45) : 1}
                        strokeWidth={softBalloonStyle ? 0.7 : 1.4}
                      />
                      {/* Glossy party balloon body */}
                      <ellipse
                        cx="0"
                        cy="0"
                        rx={rx}
                        ry={ry}
                        fill={isGolden ? 'url(#shellGoldBalloonBody)' : '#FFFFFF'}
                        fillOpacity={
                          isGolden ? 1 : softBalloonStyle ? (isCurrent ? 0.96 : 0.82) : isCurrent ? 0.98 : 0.92
                        }
                        stroke={isGolden ? '#B45309' : color}
                        strokeOpacity={softBalloonStyle ? (isCurrent ? 0.8 : isGolden ? 0.48 : 0.36) : 1}
                        strokeWidth={softBalloonStyle ? (isCurrent ? 1.8 : 0.95) : isCurrent ? 4 : 3}
                      />
                      {!isGolden && (
                        <ellipse
                          cx="0"
                          cy="0"
                          rx={rx - 2}
                          ry={ry - 2}
                          fill={color}
                          fillOpacity={softBalloonStyle ? (isCurrent ? 0.14 : 0.06) : isCurrent ? 0.22 : 0.13}
                        />
                      )}
                      {/* Balloon specular shine */}
                      <ellipse
                        cx={-rx * 0.42}
                        cy={-ry * 0.38}
                        rx={rx * 0.18}
                        ry={ry * 0.28}
                        transform={`rotate(-22, ${-rx * 0.42}, ${-ry * 0.38})`}
                        fill="#FFFFFF"
                        opacity={isGolden ? '0.94' : '0.88'}
                      />
                      <text
                        x="0"
                        y={tokenText.length >= 2 ? 8 : 11}
                        textAnchor="middle"
                        fontSize={textFontSize}
                        fontWeight="900"
                        fill={isGolden ? '#78350F' : color}
                        stroke={isGolden ? '#FFFBEB' : '#FFFFFF'}
                        strokeWidth={tokenText.length >= 2 ? '3' : '3.5'}
                        style={{ paintOrder: 'stroke fill' }}
                      >
                        {tokenText}
                      </text>
                      {isLearned && (
                        <circle cx={rx * 0.72} cy={-ry * 0.65} r="5.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.6" />
                      )}
                    </g>
                  );
                }

                return (
                  <g
                    key={k}
                    transform={`translate(${getSkyX(item)}, ${floatY}) scale(${isCurrent ? 1.24 : 1})`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectItem(item);
                    }}
                    className="cursor-pointer"
                  >
                    <circle cx="0" cy="0" r={orbRadius} fill="#FFFFFF" fillOpacity={isCurrent ? 0.96 : 0.73} />
                    <text
                      x="0"
                      y="12"
                      textAnchor="middle"
                      fontSize={orbFontSize}
                      fontWeight="900"
                      fill={color}
                      stroke="#FFFFFF"
                      strokeWidth="4"
                      style={{ paintOrder: 'stroke fill' }}
                    >
                      {tokenText}
                    </text>
                    {isLearned && (
                      <circle cx={orbRadius * 0.67} cy={-orbRadius * 0.6} r="5.2" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {/* 3. Series-specific Scenario Props + Jollaman + Foreground Overlays */}
          {children}

          {/* 3.4. Full lower-stage click layer: cancels reveal card during reveal, toggles pause/play otherwise */}
          {!shorts.cleanRecordMode && (
            <rect
              x={isLeftBubbleMode && !shorts.hideSkyTokens ? 215 : 0}
              y={shorts.hideSkyTokens || isLeftBubbleMode ? -60 : 124}
              width={isLeftBubbleMode && !shorts.hideSkyTokens ? 785 : 1000}
              height={shorts.hideSkyTokens || isLeftBubbleMode ? 640 : 456}
              fill="transparent"
              className="cursor-pointer"
              onClick={() => {
                if (phase === 'reveal') {
                  playCutePop();
                  onResetToWalking();
                } else if (shorts.togglePause) {
                  shorts.togglePause();
                } else {
                  playCutePop();
                }
              }}
            />
          )}

          {foregroundOverlaySlot}

          {/* 3.5. Mute-Friendly Cartoon Comic Speech Bubble (follows Jollaman!) */}
          {showComicBubble && (
            <g
              transform={`translate(${bubbleX}, ${bubbleY})`}
              className="pointer-events-none"
            >
              {/* Comic drop shadow */}
              <rect
                x={-bubbleW / 2 + 3}
                y={-bubbleH / 2 + 3}
                width={bubbleW}
                height={bubbleH}
                rx="14"
                fill="#0F172A"
                fillOpacity="0.22"
              />
              {/* Bubble body */}
              <rect
                x={-bubbleW / 2}
                y={-bubbleH / 2}
                width={bubbleW}
                height={bubbleH}
                rx="14"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="3"
              />
              {/* Speech tail pointing toward Jollaman */}
              <polygon
                points={`${Math.max(-bubbleW / 2 + 16, tailTipX - 9)},${bubbleH / 2 - 2} ${Math.min(bubbleW / 2 - 16, tailTipX + 9)},${bubbleH / 2 - 2} ${tailTipX},${bubbleH / 2 + 13}`}
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Mask tail top border seamlessly */}
              <rect
                x={Math.max(-bubbleW / 2 + 12, tailTipX - 11)}
                y={bubbleH / 2 - 5}
                width="22"
                height="6"
                fill="#FFFFFF"
              />
              {bubbleLines.map((line, i) => (
                <text
                  key={i}
                  x="0"
                  y={
                    bubbleLines.length === 1
                      ? 5
                      : i === 0
                      ? -4
                      : 14
                  }
                  textAnchor="middle"
                  fontSize="14.5"
                  fontWeight="900"
                  fill="#0F172A"
                >
                  {line}
                </text>
              ))}
            </g>
          )}

          {/* 4. SVG 무대 하단 고정 통합 자막 바 (16:9 가로 무대 전용 — unifiedExternalCaptionBar 사용 시 또는 9:16 쇼츠에서는 무대 내부 가림 방지를 위해 숨김) */}
          {!unifiedExternalCaptionBar && !shorts.shortsAspect && (() => {
            const rawBarText = celebrationActive
              ? shorts.globalRomanization
                ? '참 잘했어요! · Great Job!'
                : t.stage.celebrationComplete
              : phase === 'walking'
              ? walkingHint
              : shorts.globalRomanization && shorts.romanized
              ? `${activeCaption} · [${shorts.romanized}]`
              : activeCaption;
            const barText = rawBarText.length > 56 ? `${rawBarText.slice(0, 55)}…` : rawBarText;
            const useRightShiftedBar = isLeftBubbleMode && !shorts.hideSkyTokens;
            const maxBarWidth = useRightShiftedBar ? 730 : 880;
            const minBarWidth = useRightShiftedBar ? Math.min(captionBarWidth, 540) : captionBarWidth;
            const dynamicBarWidth = Math.max(minBarWidth, Math.min(maxBarWidth, barText.length * 13.5 + 48));
            const barCenterX = useRightShiftedBar ? 605 : 500;
            const barFontSize = barText.length > 42 ? 12.5 : barText.length > 32 ? 13.5 : 15;
            return (
              <g transform={`translate(${barCenterX}, 434)`} className="pointer-events-none">
                <rect
                  x={-dynamicBarWidth / 2}
                  y="-18"
                  width={dynamicBarWidth}
                  height="32"
                  rx="16"
                  fill="#0F172A"
                  fillOpacity="0.82"
                  stroke="#FFFFFF"
                  strokeOpacity="0.25"
                  strokeWidth="1.5"
                />
                <text x="0" y="3" textAnchor="middle" fontSize={barFontSize} fontWeight="800" fill="#FFFFFF">
                  {barText}
                </text>
              </g>
            );
          })()}
        </svg>

        {/* TRANSPARENT REVEAL OVERLAY */}
        {phase === 'reveal' && (flashcard ? (
          <div
            style={{ containerType: 'size' }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-transparent pointer-events-none"
            role="dialog"
            aria-label={revealAriaLabel}
          >
            <JollamanFlashcardCard
              {...flashcard}
              shortsAspect={shorts.shortsAspect}
              isPaused={shorts.isPaused}
              onClose={() => {
                if (!shorts.isPaused && shorts.togglePause) {
                  shorts.togglePause();
                } else {
                  playCutePop();
                  onResetToWalking();
                }
              }}
            />
          </div>
        ) : revealCardSlot ? (
          <div
            style={{ containerType: 'size' }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-transparent pointer-events-none"
            role="dialog"
            aria-label={revealAriaLabel}
          >
            {revealCardSlot}
          </div>
        ) : (() => {
          const glyphCharLen = revealGlyph.replace(/\s+/g, '').length;
          const glyphFontSize =
            revealGlyphSize === 'large' && glyphCharLen <= 2
              ? shorts.shortsAspect
                ? 'clamp(1.95rem, 24cqh, 4.8rem)'
                : 'clamp(2rem, 25cqh, 7.5rem)'
              : glyphCharLen <= 2
              ? shorts.shortsAspect
                ? 'clamp(1.7rem, 21cqh, 4.2rem)'
                : 'clamp(1.8rem, 22cqh, 6.2rem)'
              : glyphCharLen <= 4
              ? shorts.shortsAspect
                ? 'clamp(1.3rem, 16.5cqh, 2.9rem)'
                : 'clamp(1.4rem, 17cqh, 4.4rem)'
              : shorts.shortsAspect
              ? 'clamp(1.05rem, 13cqh, 2.2rem)'
              : 'clamp(1.1rem, 13.5cqh, 3.2rem)';

          return (
            <div
              style={{ containerType: 'size' }}
              className={`absolute inset-0 z-20 flex flex-col items-center justify-center bg-transparent pointer-events-none ${
                shorts.shortsAspect
                  ? 'p-2 sm:p-3.5'
                  : 'px-3 sm:px-6 pt-3 sm:pt-5 pb-10 sm:pb-12'
              }`}
              role="dialog"
              aria-label={revealAriaLabel}
            >
              <button
                onClick={() => {
                  if (!shorts.isPaused && shorts.togglePause) {
                    shorts.togglePause();
                  } else {
                    playCutePop();
                    onResetToWalking();
                  }
                }}
                className={`pointer-events-auto group focus:outline-none cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98] backdrop-blur-[2px] border-2 border-white/95 bg-white/88 shadow-lg flex flex-col items-center justify-center text-center ${
                  shorts.shortsAspect
                    ? 'w-[88%] max-h-[90%] rounded-2xl sm:rounded-3xl px-4 sm:px-7 py-[4.2cqh] sm:py-[5.2cqh]'
                    : 'w-[86%] max-w-[780px] max-h-[86%] rounded-2xl sm:rounded-3xl px-5 sm:px-10 py-[4.2cqh] sm:py-[5.4cqh]'
                }`}
                title={shorts.isPaused ? t.stage.cardClickToClose : t.stage.cardClickToPause}
              >
                <div
                  className={`shrink-0 font-black leading-[1.1] select-none whitespace-nowrap max-w-full w-full text-center flex items-center justify-center ${
                    shorts.shortsAspect
                      ? '-mt-[0.5cqh] mb-[3.4cqh]'
                      : '-mt-[0.5cqh] mb-[3.6cqh]'
                  }`}
                  style={{
                    fontSize: glyphFontSize,
                    color: getColor(selectedItem),
                    fontFamily: "'Hakgyoansim Badasseugi', 'NanumBarunGothic', sans-serif",
                    WebkitTextStroke: glyphCharLen > 3 ? '3px #FFFFFF' : '5px #FFFFFF',
                    paintOrder: 'stroke fill',
                    textShadow: '0 6px 18px rgba(15, 23, 42, 0.3)',
                  }}
                >
                  {revealGlyph}
                </div>
                <div
                  className={`font-black tracking-tight leading-tight text-center max-w-full w-full flex items-center justify-center ${
                    shorts.shortsAspect ? 'mt-0 mb-[3cqh]' : 'mt-0 mb-[3.2cqh]'
                  }`}
                  style={{
                    fontSize: shorts.shortsAspect
                      ? 'clamp(0.95rem, 11.5cqh, 1.55rem)'
                      : 'clamp(1rem, 11cqh, 2.35rem)',
                    color: '#0F172A',
                    WebkitTextStroke: '5px #FFFFFF',
                    paintOrder: 'stroke fill',
                    textShadow: '0 4px 14px rgba(15, 23, 42, 0.22)',
                  }}
                >
                  {revealHeadline}
                </div>
                {(shorts.globalRomanization || shorts.simpleWhiteShorts || !shorts.shortsAspect) &&
                  shorts.romanized && (
                    <div
                      style={{
                        fontSize: shorts.shortsAspect
                          ? 'clamp(0.68rem, 7cqh, 0.9rem)'
                          : 'clamp(0.75rem, 5.4cqh, 1.05rem)',
                      }}
                      className="w-full flex flex-wrap items-center justify-center text-center font-black text-emerald-700 tracking-wider leading-tight max-w-full"
                    >
                      <span>[{shorts.romanized}]</span>
                      {shorts.englishBadge && shorts.englishBadge !== shorts.romanized && (
                        <>
                          <span aria-hidden="true" className="mx-2.5 sm:mx-3.5 text-emerald-500">
                            ·
                          </span>
                          <span>{shorts.englishBadge}</span>
                        </>
                      )}
                    </div>
                  )}
              </button>
            </div>
          );
        })())}

        {/* PC 16:9 ONLY BOTTOM-RIGHT GRAMMAR TIP (Disabled when unifiedExternalCaptionBar is enabled) */}
        {!unifiedExternalCaptionBar && !shorts.shortsAspect && !shorts.cleanRecordMode && pcBottomRightTip && (
          <div className="pointer-events-none absolute right-2 sm:right-3 bottom-1.5 sm:bottom-2 z-[25] max-w-[46%]">
            {pcBottomRightTip}
          </div>
        )}
      </JollamanStageFrame>

      {/* UNIFIED EXTERNAL GRAMMAR TIP BOX (Row 1 removed; clean plain text only inside outer box) */}
      {unifiedExternalCaptionBar && !shorts.shortsAspect && !shorts.cleanRecordMode && !learnerFullscreen && externalTipNode && (
        <div className="mt-2 w-[min(100%,880px)] mx-auto bg-white border-2 border-[#141B29] px-3.5 py-2.5 text-left">
          {externalTipNode}
        </div>
      )}
      </div>
    </div>
  );
}
