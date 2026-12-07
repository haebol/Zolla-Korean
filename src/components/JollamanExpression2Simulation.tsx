import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BGM_TRACK_LABELS,
  cancelKoreanSpeech,
  isKoreanSpeechActive,
  isKoreanSpeechEnabled,
  playCartoonImpact,
  playCartoonSplat,
  playCutePop,
  playIrregularSfx,
  playIrregularStepSfx,
  playSuccessChime,
  speakKorean,
  speakKoreanQueue,
  startBgm,
} from '../utils/audio';
import { getBgmTrackForSeries } from '../constants/seriesCatalog';
import { useJollamanStageEngine } from '../hooks/useJollamanStageEngine';
import { getLeftBubbleWidth, JollamanStageShell, StageTabGroup } from './JollamanStageShell';
import { tRevealSubtitle, tWordMeaning } from '../utils/i18nSlot';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { useShortsStudio } from '../context/ShortsStudioContext';
import { useI18n } from '../context/I18nContext';
import { UnifiedStageTipBox } from './UnifiedStageTipBox';
import { getExpressionTip } from '../utils/seriesGrammarTips';
import {
  DEFAULT_EXPRESSION2_PREDICATE,
  EXPRESSION2_PREDICATES,
  Expr2SlotId,
  Expression2Group,
  Expression2Item,
  Expression2PredicateId,
  Expression2PredicateSpec,
  getExpression2PredicateById,
} from '../constants/expressionPredicates2';
import {
  GiantHangulSvg,
  JollamanCharacterSvg,
  JollamanFaceMode,
  SparkleBurstSvg,
} from './JollamanSprites';
import { BlinkHighlightRingSvg, StepProgressHudSvg } from './JollamanSprites10';
import {
  IntroClickableButtonSvg,
  TaekwondoBoardBreakSvg,
} from './JollamanExpressionSimulation';
import { STAGE_GROUND_Y } from './ExpressionPredicateScenes';
import {
  JollamanSupermanCrashBowSvg,
  JollamanSupermanFlightSvg,
  JollamanSupermanTakeoffSvg,
  SonicBoomPopSvg,
} from './ExpressionHeroCascades';
import {
  getPredicate2CornerIcon,
  getPredicate2ShortEn,
  PowerFlexJollamanSvg,
  Predicate2SituationPropSvg,
  RefuseCrossArmsJollamanSvg,
  WarningGuardJollamanSvg,
} from './Expression2PredicateScenes';

const SPACE2_PALETTE: Record<
  Expression2Group,
  { spaceTop: string; spaceMid: string; twilight: string; nebula: string }
> = {
  negative: {
    spaceTop: '#020617',
    spaceMid: '#0A1026',
    twilight: '#2C4A70',
    nebula: '#BE123C',
  },
  ability: {
    spaceTop: '#020617',
    spaceMid: '#09152B',
    twilight: '#274C77',
    nebula: '#0D9488',
  },
  social: {
    spaceTop: '#030712',
    spaceMid: '#0F172A',
    twilight: '#334E7B',
    nebula: '#6366F1',
  },
};

const SPACE2_STARS = [
  { x: 110, y: -22, r: 1.8 },
  { x: 245, y: 38, r: 2.2 },
  { x: 315, y: -30, r: 1.4 },
  { x: 385, y: 82, r: 2.1 },
  { x: 432, y: 18, r: 1.5 },
  { x: 495, y: -24, r: 2.3 },
  { x: 548, y: 54, r: 1.4 },
  { x: 618, y: -12, r: 1.9 },
  { x: 662, y: 110, r: 1.6 },
  { x: 705, y: -32, r: 2.0 },
  { x: 865, y: -18, r: 2.2 },
  { x: 922, y: 58, r: 1.7 },
  { x: 964, y: 145, r: 2.1 },
  { x: 878, y: 188, r: 1.5 },
  { x: 342, y: 195, r: 1.6 },
  { x: 472, y: 215, r: 1.3 },
  { x: 678, y: 205, r: 1.8 },
  { x: 812, y: 225, r: 1.4 },
  { x: 282, y: 142, r: 2.0 },
  { x: 942, y: -36, r: 1.6 },
];

const MOON2_CRATERS = [140, 310, 495, 680, 860, 1040, 1220];

const Expression2StaticSkyAndMoon = React.memo<{ group: Expression2Group }>(({ group }) => {
  const p = SPACE2_PALETTE[group];
  return (
    <>
      <defs>
        <linearGradient id={`p19SpaceSky-${group}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={p.spaceTop} />
          <stop offset="30%" stopColor={p.spaceMid} />
          <stop offset="52%" stopColor={p.twilight} />
          <stop offset="68%" stopColor="#7BA4CA" />
          <stop offset="84%" stopColor="#B4CBE0" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <radialGradient id={`p19EarthGlow-${group}`} cx="50%" cy="50%" r="50%">
          <stop offset="52%" stopColor="#38BDF8" stopOpacity="0.45" />
          <stop offset="78%" stopColor="#0284C7" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="p19EarthOcean" cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="42%" stopColor="#0284C7" />
          <stop offset="82%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </radialGradient>
        <radialGradient id="p19EarthShadow" cx="28%" cy="28%" r="74%">
          <stop offset="55%" stopColor="#020617" stopOpacity="0" />
          <stop offset="85%" stopColor="#020617" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#020617" stopOpacity="0.82" />
        </radialGradient>
        <linearGradient id="p19MoonGround" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F1F5F9" />
          <stop offset="28%" stopColor="#CBD5E1" />
          <stop offset="72%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
        <clipPath id="p19EarthClip">
          <circle cx="0" cy="0" r="64" />
        </clipPath>
        <clipPath id="p19MoonClip">
          <path d="M-80 416 Q500 322 1080 416 L1080 560 L-80 560 Z" />
        </clipPath>
      </defs>

      {/* Deep Space at top fading smoothly into Sky-Blue / Cool Gray near the Moon horizon */}
      <rect x="-80" y="-80" width="1160" height="630" fill={`url(#p19SpaceSky-${group})`} />

      {/* Soft sky-blue / silver atmospheric horizon glow behind Jollaman */}
      <ellipse cx="500" cy="368" rx="640" ry="86" fill="#BAE6FD" opacity="0.22" />

      {/* Subtle distant cosmic nebula glow */}
      <ellipse cx="420" cy="110" rx="280" ry="120" fill={p.nebula} opacity="0.1" />
      <ellipse cx="780" cy="210" rx="220" ry="90" fill="#38BDF8" opacity="0.09" />
    </>
  );
});

const Expression2StaticMoonSurface = React.memo(() => (
  <>
    {/* Gently Curved Lunar Surface Horizon (살짝 둥근 달 바닥) */}
    <path d="M-80 416 Q500 322 1080 416 L1080 560 L-80 560 Z" fill="url(#p19MoonGround)" />
    {/* Crisp Moon Horizon Rim Glow */}
    <path d="M-80 416 Q500 322 1080 416" fill="none" stroke="#FFFFFF" strokeWidth="2.6" opacity="0.72" />
  </>
));

export const Expression2Backdrop: React.FC<{
  group: Expression2Group;
  walkTime: number;
  scrollOffset: number;
}> = React.memo(({ group, walkTime, scrollOffset }) => {
  const cloudShift = (walkTime * 6) % 120;

  return (
    <g>
      <Expression2StaticSkyAndMoon group={group} />

      {/* Twinkling Starfield */}
      {SPACE2_STARS.map((st, idx) => {
        const tw = 0.45 + 0.55 * Math.abs(Math.sin(walkTime * (1.8 + (idx % 4) * 0.6) + idx));
        return (
          <g key={idx}>
            <circle cx={st.x} cy={st.y} r={st.r} fill="#FFFFFF" opacity={tw} />
            {idx % 5 === 0 && (
              <polygon
                transform={`translate(${st.x}, ${st.y}) scale(${0.7 + tw * 0.4})`}
                points="0,-5 1.3,-1.3 5,0 1.3,1.3 0,5 -1.3,1.3 -5,0 -1.3,-1.3"
                fill="#FEF9C3"
                opacity={tw * 0.85}
              />
            )}
          </g>
        );
      })}

      {/* Beautiful Detailed Earth rising in the Cosmic Sky */}
      <g transform="translate(772, 88)">
        <circle cx="0" cy="0" r="88" fill={`url(#p19EarthGlow-${group})`} />
        <g clipPath="url(#p19EarthClip)">
          <circle cx="0" cy="0" r="64" fill="url(#p19EarthOcean)" />
          <path
            d="M-46 -28 Q-30 -44 -12 -32 Q2 -20 -6 -4 Q-16 6 -28 2 Q-42 -4 -46 -28 Z"
            fill="#22C55E"
            opacity="0.9"
          />
          <path
            d="M-24 10 Q-8 4 6 18 Q10 38 -6 48 Q-22 44 -26 24 Z"
            fill="#16A34A"
            opacity="0.88"
          />
          <path
            d="M12 -46 Q36 -38 48 -18 Q54 4 38 14 Q22 10 14 -12 Q6 -28 12 -46 Z"
            fill="#4ADE80"
            opacity="0.86"
          />
          <path
            d="M26 18 Q44 16 52 28 Q44 46 28 42 Q18 32 26 18 Z"
            fill="#22C55E"
            opacity="0.85"
          />
          <ellipse cx="-8" cy="-58" rx="28" ry="10" fill="#F8FAFC" opacity="0.72" />
          <g transform={`translate(${cloudShift - 60}, 0)`} opacity="0.72">
            <path d="M-40 -22 Q-10 -30 24 -18 Q46 -10 68 -20" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M-55 8 Q-16 18 18 4 Q48 -6 84 6" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M-30 32 Q4 24 38 34" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          </g>
          <circle cx="0" cy="0" r="64" fill="url(#p19EarthShadow)" />
        </g>
        <path
          d="M-46 -44 A64 64 0 0 1 46 -44"
          fill="none"
          stroke="#BAE6FD"
          strokeWidth="2.4"
          opacity="0.7"
        />
      </g>

      <Expression2StaticMoonSurface />

      {/* Lunar Craters & Moon Regolith Details clipped inside the curved Moon */}
      <g clipPath="url(#p19MoonClip)">
        <path
          d="M-80 434 Q500 340 1080 434 L1080 490 Q500 396 -80 490 Z"
          fill="#E2E8F0"
          opacity="0.52"
        />
        <g transform={`translate(${-(scrollOffset * 0.35) % 480}, 0)`}>
          {MOON2_CRATERS.map((cx, idx) => {
            const cy = 412 + (idx % 3) * 28;
            const rx = 26 + (idx % 3) * 10;
            const ry = 8.5 + (idx % 2) * 3.5;
            return (
              <g key={cx} transform={`translate(${cx}, ${cy})`}>
                <ellipse cx="0" cy="0" rx={rx} ry={ry} fill="#94A3B8" stroke="#64748B" strokeWidth="1.6" />
                <ellipse cx="2" cy="1.5" rx={rx * 0.78} ry={ry * 0.72} fill="#64748B" opacity="0.45" />
                <path
                  d={`M${-rx * 0.72} ${-ry * 0.35} Q0 ${-ry * 0.95} ${rx * 0.72} ${-ry * 0.35}`}
                  fill="none"
                  stroke="#F8FAFC"
                  strokeWidth="1.4"
                  opacity="0.65"
                />
              </g>
            );
          })}
        </g>
      </g>
    </g>
  );
});

interface JollamanExpression2SimulationProps {
  audioEnabled?: boolean;
}

const LEFT_EDGE_X = 270;
const RIGHT_EDGE_X = 875;
const ACTION_SPOT_X = 290;
const GROUND_Y = STAGE_GROUND_Y;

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

/**
 * Splits a Series-17 expression key into optional leading modifier ('안', '못', '조금', '많이'),
 * pre-merge ending cue, and Step-4 blink-merge stem/ending pair across all 9 predicates × 10 slots.
 */
function parseExpr2MorphParts(
  predId: Expression2PredicateId,
  stem: string,
  slotId: Expr2SlotId,
  key: string,
  endingText: string
): {
  prefix: string;
  preEnding: string;
  morphStem: string;
  morphEnding: string;
} {
  let prefix = '';
  let rest = key;
  for (const cand of ['안 ', '못 ', '조금 ', '많이 ']) {
    if (key.startsWith(cand)) {
      prefix = cand.trim();
      rest = key.slice(cand.length);
      break;
    }
  }

  const cleanedEnd = endingText
    .replace(/^-/, '')
    .replace(/\s*(\([^)]*\)|\[[^\]]*\])\s*$/g, '')
    .trim();

  let preEnding = cleanedEnd;
  if (prefix) {
    if (slotId === 'neg_an' || slotId === 'neg_mot') {
      const brightVowel = predId === 'mannada' || predId === 'sada' || predId === 'nolda' || predId === 'apeuda';
      preEnding = brightVowel ? '아요' : '어요';
    } else if (cleanedEnd.startsWith(prefix + ' ')) {
      preEnding = cleanedEnd.slice(prefix.length + 1).trim();
    } else if (cleanedEnd.startsWith(prefix + ' -')) {
      preEnding = cleanedEnd.slice(prefix.length + 2).trim();
    }
  }

  let morphStem = stem;
  let morphEnding = preEnding;

  switch (slotId) {
    case 'neg_an':
      if (predId === 'ikda' || predId === 'mandeulda' || predId === 'geotda' || predId === 'nolda') {
        morphStem = rest.slice(0, -2); // 읽, 만들, 걸, 놀
        morphEnding = rest.slice(-2); // 어요 / 아요
      } else {
        morphStem = rest.slice(0, -1); // 만나, 사, 배워, 써, 아파
        morphEnding = '요';
      }
      break;
    case 'neg_mot':
      if (predId === 'apeuda') {
        morphStem = '아프';
        morphEnding = '지 않아요';
      } else if (predId === 'ikda' || predId === 'mandeulda' || predId === 'geotda' || predId === 'nolda') {
        morphStem = rest.slice(0, -2);
        morphEnding = rest.slice(-2);
      } else {
        morphStem = rest.slice(0, -1);
        morphEnding = '요';
      }
      break;
    case 'dont':
      morphStem = stem;
      morphEnding = '지 마세요';
      break;
    case 'can': {
      const parts = rest.split(' ');
      morphStem = parts[0];
      morphEnding = parts.slice(1).join(' ');
      break;
    }
    case 'cant': {
      const parts = rest.split(' ');
      morphStem = parts[0];
      morphEnding = parts.slice(1).join(' ');
      break;
    }
    case 'try': {
      const parts = rest.split(' ');
      morphStem = parts[0];
      morphEnding = parts.slice(1).join(' ');
      break;
    }
    case 'must':
      morphStem = rest.slice(0, -4);
      morphEnding = rest.slice(-4); // '야 해요'
      break;
    case 'may':
      morphStem = rest.slice(0, -4);
      morphEnding = rest.slice(-4); // '도 돼요'
      break;
    case 'shall':
      morphStem = rest.slice(0, -3);
      morphEnding = rest.slice(-3); // '까요?'
      break;
    case 'context':
      if (predId === 'apeuda') {
        morphStem = '아픈';
        morphEnding = '데요';
      } else {
        morphStem = rest.slice(0, -2);
        morphEnding = '는데';
      }
      break;
  }

  return { prefix, preEnding, morphStem, morphEnding };
}

const Expression2VerbStage: React.FC<{
  predicate: Expression2PredicateSpec;
  audioEnabled: boolean;
}> = ({ predicate, audioEnabled }) => {
  const { expressionSlowListen, toggleExpressionSlowListen, shortsAspect } = useShortsStudio();
  const slowListenRef = useRef(expressionSlowListen);
  slowListenRef.current = expressionSlowListen;
  const effectiveActionSpotX = shortsAspect ? 335 : ACTION_SPOT_X;

  const stepSfxRef = useRef<{ key: string | null; maxStep: number }>({
    key: null,
    maxStep: 0,
  });

  const stageItems = predicate.items;

  const stageIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    stageItems.forEach((it, idx) => map.set(it.key, idx));
    return map;
  }, [stageItems]);

  const tabGroups = useMemo<StageTabGroup<string>[]>(() => {
    return [
      { prefixLabel: '부정·금지', keys: stageItems.slice(0, 3).map((it) => it.key) },
      { prefixLabel: '가능·의무', keys: stageItems.slice(3, 7).map((it) => it.key) },
      { prefixLabel: '허락·제안', keys: stageItems.slice(7, 10).map((it) => it.key) },
    ];
  }, [stageItems]);

  type CascadeStep = 'idle' | 'salute' | 'leapTop' | 'sliding' | 'bow';
  const { lang } = useI18n();
  const [showIntroCta, setShowIntroCta] = useState(true);
  const [cascadeStep, setCascadeStep] = useState<CascadeStep>('idle');
  const [cascadeBubbleIdx, setCascadeBubbleIdx] = useState<number>(-1);
  const [waitingCascade, setWaitingCascade] = useState(false);
  const waitingCascadeRef = useRef(false);
  const onBeforeAutoplayRef = useRef<() => boolean>(() => false);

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
    saluteSfxStage: number;
    queueGen: number;
    lastStartIdx: number;
    lastEndIdx: number;
    queueComplete: boolean;
    lastTs: number;
    nextBreakId: number;
    boardBreaks: { id: number; x: number; y: number; elapsed: number; scale: number; showTag: boolean }[];
  }>({
    step: 'idle',
    elapsed: 0,
    bubbleIdx: -1,
    startX: 485,
    startY: GROUND_Y - 52,
    fromX: 485,
    fromY: GROUND_Y - 52,
    toX: 485,
    toY: GROUND_Y - 52,
    touchTriggered: false,
    touchBurstElapsed: 0,
    voiceDone: false,
    saluteSfxStage: 0,
    queueGen: 0,
    lastStartIdx: -1,
    lastEndIdx: -1,
    queueComplete: false,
    lastTs: performance.now(),
    nextBreakId: 1,
    boardBreaks: [],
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
  } = useJollamanStageEngine<Expression2Item, string>({
    seriesNum: 19,
    seriesTitle: `17. J-표현맨 · 부정·가능 (${predicate.baseForm} ${stageItems.length}종)`,
    items: stageItems,
    audioEnabled,
    bgmTrack: getBgmTrackForSeries('expressions2'),
    deferAutoplayStart: waitingCascade,
    onBeforeAutoplayStart: () => onBeforeAutoplayRef.current(),
    speakRate: expressionSlowListen ? 0.76 : 1.04,
    initialWalkX: 310,
    leftEdgeX: LEFT_EDGE_X,
    rightEdgeX: RIGHT_EDGE_X,
    actionSpotX: effectiveActionSpotX,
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
    getTargetStartX: () => effectiveActionSpotX,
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
      if (audioOn && (item.slotId === 'dont' || item.slotId === 'neg_mot' || item.slotId === 'cant')) {
        playCartoonSplat();
      }
    },
  });

  const getBubbleY = useCallback(
    (idx: number) => {
      const count = Math.max(1, stageItems.length - 1);
      const topY = shorts.shortsAspect ? 12 : -28;
      const botY = shorts.shortsAspect ? 440 : 482;
      return topY + (idx / count) * (botY - topY);
    },
    [stageItems.length, shorts.shortsAspect]
  );

  const getBubbleKickX = useCallback(
    (idx: number) => {
      const item = stageItems[idx] ?? stageItems[0];
      const subText = getPredicate2ShortEn(predicate.id, item.slotId);
      const w = getLeftBubbleWidth(item.skyLabel, subText, shortsAspect);
      const skyX = shortsAspect ? 18 : 28;
      const leftPad = shortsAspect ? 10 : 14;
      const scale = shortsAspect ? 1.06 : 1.12;
      const scaledRightEdge = skyX + (w - leftPad) * scale;
      return shortsAspect ? Math.min(235, scaledRightEdge + 26) : scaledRightEdge + 46;
    },
    [stageItems, predicate.id, shortsAspect]
  );

  const audioEnabledRef = useRef(audioEnabled);
  audioEnabledRef.current = audioEnabled;
  const pausedRef = useRef(Boolean(shorts.isPaused));
  pausedRef.current = Boolean(shorts.isPaused);

  const cancelCascade = useCallback(() => {
    cascadeRef.current.queueGen += 1;
    cascadeRef.current.lastStartIdx = -1;
    cascadeRef.current.lastEndIdx = -1;
    cascadeRef.current.queueComplete = false;
    cascadeRef.current.saluteSfxStage = 0;
    if (cascadeRef.current.step !== 'idle') {
      cancelKoreanSpeech();
      cascadeRef.current.step = 'idle';
      cascadeRef.current.bubbleIdx = -1;
      cascadeRef.current.boardBreaks = [];
      setCascadeStep('idle');
      setCascadeBubbleIdx(-1);
    }
  }, []);

  const enterSlideVisual = useCallback(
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

      c.boardBreaks.push({
        id: c.nextBreakId++,
        x: c.toX - 36,
        y: c.toY,
        elapsed: 0,
        scale: idx === 0 ? 1.06 : 0.8,
        showTag: idx === 0,
      });

      setCascadeStep('sliding');
      setCascadeBubbleIdx(idx);

      if (audioEnabledRef.current) {
        if (idx === 0) {
          playCartoonImpact();
        }
        playCutePop();
      }
    },
    [stageItems, getBubbleKickX, getBubbleY]
  );

  const beginCascadeQueue = useCallback(() => {
    const c = cascadeRef.current;
    c.queueGen += 1;
    const myGen = c.queueGen;
    c.lastStartIdx = -1;
    c.lastEndIdx = -1;
    c.queueComplete = false;

    const canSpeak = audioEnabledRef.current && isKoreanSpeechEnabled();
    if (!canSpeak) {
      c.queueComplete = true;
      return;
    }

    const isSlow = slowListenRef.current;
    speakKoreanQueue(
      stageItems.map((it, idx) => ({
        text: it.key,
        rate: isSlow ? 0.90 : 1.46,
        pitch: isSlow ? 1.02 : 1.06,
        onStart: () => {
          if (cascadeRef.current.queueGen === myGen) {
            cascadeRef.current.lastStartIdx = Math.max(cascadeRef.current.lastStartIdx, idx);
          }
        },
        onEnd: () => {
          if (cascadeRef.current.queueGen === myGen) {
            cascadeRef.current.lastEndIdx = Math.max(cascadeRef.current.lastEndIdx, idx);
          }
        },
      })),
      () => {
        if (cascadeRef.current.queueGen === myGen) {
          cascadeRef.current.queueComplete = true;
        }
      },
      true
    );
  }, [stageItems]);

  const startCascadeIntro = useCallback(() => {
    if (cascadeRef.current.step !== 'idle') return;
    cancelKoreanSpeech();
    const canSpeak = audioEnabledRef.current && isKoreanSpeechEnabled();
    if (audioEnabledRef.current) {
      playCutePop();
      playIrregularStepSfx('verbEnter');
      if (bgmEnabled) {
        startBgm(getBgmTrackForSeries('expressions2'));
      }
    }
    const walkDisplayX = shortsAspect
      ? 230 + ((anim.walkX - LEFT_EDGE_X) / (RIGHT_EDGE_X - LEFT_EDGE_X)) * 185
      : anim.walkX;
    const saluteX = shortsAspect
      ? Math.min(395, Math.max(265, walkDisplayX))
      : Math.min(550, Math.max(380, anim.walkX));
    const c = cascadeRef.current;
    c.queueGen += 1;
    c.lastStartIdx = -1;
    c.lastEndIdx = -1;
    c.queueComplete = false;
    c.saluteSfxStage = 0;
    c.step = 'salute';
    c.elapsed = 0;
    c.bubbleIdx = -1;
    c.startX = saluteX;
    c.startY = GROUND_Y - 52;
    c.fromX = saluteX;
    c.fromY = GROUND_Y - 52;
    c.toX = saluteX;
    c.toY = GROUND_Y - 52;
    c.touchTriggered = true;
    c.touchBurstElapsed = 0;
    c.voiceDone = !canSpeak;
    c.boardBreaks = [];
    c.lastTs = performance.now();
    if (canSpeak) {
      const isSlow = slowListenRef.current;
      speakKorean(
        predicate.baseForm,
        isSlow ? 0.88 : 1.32,
        isSlow ? 1.02 : 1.06,
        () => {
          if (cascadeRef.current.step === 'salute') {
            cascadeRef.current.voiceDone = true;
          }
        },
        true
      );
    }
    setShowIntroCta(false);
    setCascadeStep('salute');
    setCascadeBubbleIdx(-1);
  }, [anim.walkX, bgmEnabled, predicate.baseForm]);

  onBeforeAutoplayRef.current = () => {
    cancelCascade();
    resetToWalking();
    waitingCascadeRef.current = true;
    setWaitingCascade(true);
    setShowIntroCta(false);
    startCascadeIntro();
    return true;
  };

  const handleSelectStageItem = useCallback(
    (item: Expression2Item) => {
      if (waitingCascadeRef.current) {
        waitingCascadeRef.current = false;
        setWaitingCascade(false);
        shorts.stopFullAutoplay();
      }
      cancelCascade();
      setShowIntroCta(false);
      handleItemClick(item);
    },
    [cancelCascade, handleItemClick, shorts]
  );

  const handleResetStage = useCallback(() => {
    cancelCascade();
    if (waitingCascadeRef.current) {
      waitingCascadeRef.current = false;
      setWaitingCascade(false);
    }
    resetToWalking();
    setShowIntroCta(true);
  }, [cancelCascade, resetToWalking]);

  useEffect(() => {
    if (!shorts.autoplayActive && waitingCascadeRef.current) {
      waitingCascadeRef.current = false;
      setWaitingCascade(false);
      cancelCascade();
      setShowIntroCta(true);
    }
  }, [shorts.autoplayActive, cancelCascade]);

  useEffect(() => {
    if (phase === 'walking' && !shorts.autoplayActive && cascadeStep === 'idle' && !waitingCascade) {
      setShowIntroCta(true);
    }
  }, [phase, shorts.autoplayActive, cascadeStep, waitingCascade]);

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
        if (c.boardBreaks.length > 0) {
          c.boardBreaks = c.boardBreaks
            .map((b) => ({ ...b, elapsed: b.elapsed + dt }))
            .filter((b) => b.elapsed < 0.36);
        }

        if (c.step === 'salute') {
          const isSlow = slowListenRef.current;
          const saluteVisualDur = isSlow ? 1.72 : 1.48;
          const saluteP = c.elapsed / saluteVisualDur;
          if (audioEnabledRef.current) {
            if (saluteP >= 0.14 && c.saluteSfxStage < 1) {
              c.saluteSfxStage = 1;
              playCutePop();
            }
            if (saluteP >= 0.42 && c.saluteSfxStage < 2) {
              c.saluteSfxStage = 2;
              playIrregularStepSfx('complete');
            }
          }
          const baseSyllables = predicate.baseForm.replace(/[^가-힣a-zA-Z0-9]/g, '').length;
          const saluteCap = isSlow
            ? Math.max(3.6, baseSyllables * 0.65 + 1.8)
            : Math.max(2.6, baseSyllables * 0.45 + 1.4);
          if (
            c.elapsed >= saluteVisualDur &&
            (c.voiceDone || (c.elapsed >= saluteCap && (!isKoreanSpeechActive() || c.elapsed >= saluteCap + 1.8)))
          ) {
            c.step = 'leapTop';
            c.elapsed = 0;
            c.fromX = c.startX;
            c.fromY = GROUND_Y - 52;
            c.toX = getBubbleKickX(0);
            c.toY = getBubbleY(0);
            setCascadeStep('leapTop');
            if (audioEnabledRef.current) {
              playIrregularStepSfx('kickDa');
            }
            beginCascadeQueue();
          }
        } else if (c.step === 'leapTop') {
          const leapDur = slowListenRef.current ? 0.14 : 0.09;
          if (c.elapsed >= 0.05 && (c.elapsed >= leapDur || c.lastStartIdx >= 0)) {
            enterSlideVisual(0, c.toX, c.toY);
          }
        } else if (c.step === 'sliding') {
          const isSlow = slowListenRef.current;
          const curIdx = c.bubbleIdx;
          const nextIdx = curIdx + 1;
          const curItem = stageItems[curIdx];
          const syllables = (curItem?.key ?? '').replace(/[^가-힣a-zA-Z0-9]/g, '').length;
          const canSpeak = audioEnabledRef.current && isKoreanSpeechEnabled();
          const maxHold = isSlow
            ? Math.max(4.5, syllables * 0.65 + 2.2)
            : Math.max(3.2, syllables * 0.45 + 1.8);

          if (nextIdx < stageItems.length) {
            const readyNext = canSpeak
              ? c.lastStartIdx >= nextIdx ||
                (c.lastEndIdx >= curIdx && (c.elapsed >= (isSlow ? 0.35 : 0.22) || !isKoreanSpeechActive())) ||
                c.elapsed >= maxHold
              : c.elapsed >= (isSlow ? 0.56 : 0.26);
            if (readyNext) {
              enterSlideVisual(nextIdx, c.toX, c.toY);
            }
          } else {
            const minLast = isSlow ? 0.24 : 0.16;
            const readyBow = canSpeak
              ? c.elapsed >= minLast &&
                (c.queueComplete ||
                  c.lastEndIdx >= curIdx ||
                  (c.elapsed >= 1.1 && !isKoreanSpeechActive()) ||
                  c.elapsed >= maxHold)
              : c.elapsed >= (isSlow ? 0.58 : 0.30);
            if (readyBow) {
              c.step = 'bow';
              c.elapsed = 0;
              c.bubbleIdx = -1;
              c.fromX = c.toX;
              c.fromY = c.toY;
              c.toX = 380;
              c.toY = GROUND_Y - 52;
              setCascadeStep('bow');
              setCascadeBubbleIdx(-1);
              if (audioEnabledRef.current) {
                playSuccessChime();
              }
            }
          }
        } else if (c.step === 'bow') {
          if (c.elapsed - dt < 0.18 && c.elapsed >= 0.18 && audioEnabledRef.current) {
            playCartoonSplat();
          }
          const bowDur = waitingCascadeRef.current ? 0.78 : 1.15;
          if (c.elapsed >= bowDur) {
            c.step = 'idle';
            c.bubbleIdx = -1;
            c.boardBreaks = [];
            anim.walkX = 380;
            anim.walkDir = 1;
            setCascadeStep('idle');
            setCascadeBubbleIdx(-1);
            if (waitingCascadeRef.current) {
              waitingCascadeRef.current = false;
              setWaitingCascade(false);
            } else {
              setShowIntroCta(true);
            }
            return;
          }
        }
      }

      rafId = requestAnimationFrame(stepLoop);
    };

    rafId = requestAnimationFrame(stepLoop);
    return () => cancelAnimationFrame(rafId);
  }, [
    cascadeStep,
    stageItems,
    predicate.baseForm,
    getBubbleKickX,
    getBubbleY,
    enterSlideVisual,
    beginCascadeQueue,
    anim,
  ]);

  useEffect(() => {
    return () => {
      cancelKoreanSpeech();
    };
  }, []);

  const actionT = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
  const currentStep = getCurrentStep(phase, actionT);

  const slotId = selectedItem.slotId;
  const predId = predicate.id;
  const isKickingDash = phase === 'action' && actionT >= STEP_3_T && actionT < 0.52;
  const isActingSpecial =
    phase !== 'walking' &&
    actionT >= STEP_4_T &&
    (slotId === 'neg_an' || slotId === 'dont' || slotId === 'can');
  const isWalkTarget =
    phase !== 'walking' &&
    actionT >= 0.52 &&
    !(phase === 'aftermath' && anim.aftermathT >= 0.35) &&
    phase !== 'reveal' &&
    slotId !== 'dont';

  const isWalkingMotion =
    phase === 'walking' || phase === 'approaching' || (isWalkTarget && !isActingSpecial);
  const legSwing =
    phase === 'walking' || phase === 'approaching'
      ? Math.sin(walkCycle) * 18
      : isWalkingMotion
      ? Math.sin(anim.walkTime * 10.5) * 17
      : 0;
  const armSwing =
    phase === 'walking' || phase === 'approaching'
      ? Math.sin(walkCycle + Math.PI) * 16
      : isWalkingMotion
      ? -Math.sin(anim.walkTime * 10.5) * 16
      : 0;
  const bounceY =
    phase === 'walking' || phase === 'approaching'
      ? Math.abs(Math.sin(walkCycle)) * 4
      : 0;

  // Unrestricted ground stage acting travel (x: 320 -> 645)
  const getStageTravelX = (t: number, aftermathProg: number): number => {
    if (slotId === 'dont') return 585;
    const walkStart = 340;
    if (t < 0.52) return walkStart;
    const p = Math.min(1, (t - 0.52) / 0.48);
    if (slotId === 'shall') {
      return walkStart + p * 270 + Math.min(1, aftermathProg / 0.3) * 20;
    }
    if (slotId === 'neg_mot' || slotId === 'cant') {
      const bumpX = walkStart + p * 285;
      const bounceBack = predId !== 'apeuda' && aftermathProg > 0 ? Math.sin(Math.min(1, aftermathProg) * Math.PI) * 24 : 0;
      return bumpX - bounceBack;
    }
    return walkStart + p * 280 + Math.min(1, aftermathProg / 0.35) * 35;
  };

  // Morph metrics at MORPH_Y = 144 (transparent background, zero white rectangle)
  const MORPH_Y = 144;
  const morphCenterX = shortsAspect ? 505 : 560;
  const isBlinkStep = phase === 'action' && actionT >= STEP_4_T && actionT < STEP_5_T;
  const blinkOn = isBlinkStep ? Math.floor((actionT - STEP_4_T) * 28) % 2 === 0 : false;
  const blinkPhase = isBlinkStep
    ? (actionT - STEP_4_T) / (STEP_5_T - STEP_4_T)
    : actionT >= STEP_5_T
    ? 1
    : 0;
  const mergeP = isBlinkStep && blinkPhase >= 0.42 ? Math.min(1, (blinkPhase - 0.42) / 0.45) : 0;

  const { prefix, preEnding, morphStem: rawMorphStem, morphEnding: rawMorphEnding } = parseExpr2MorphParts(
    predId,
    predicate.stem,
    slotId,
    selectedItem.key,
    selectedItem.endingText
  );

  const stem = predicate.stem;
  const preEndingNoSpaceLen = preEnding.replace(/\s+/g, '').length;
  const prefixLen = prefix.length;
  const totalUnitLen = Math.max(
    2.4,
    (prefixLen > 0 ? prefixLen + 0.45 : 0) + stem.length + preEndingNoSpaceLen
  );
  const baseSize =
    totalUnitLen <= 3.3
      ? 112
      : totalUnitLen <= 4.5
      ? 94
      : totalUnitLen <= 5.8
      ? 76
      : totalUnitLen <= 7.2
      ? 64
      : 52;
  const unitW = baseSize * 1.06;
  const prefixUnitSpan = prefixLen > 0 ? (prefixLen + 0.45) * unitW : 0;
  const combinedW =
    prefixUnitSpan + (stem.length + preEndingNoSpaceLen) * unitW;
  const leftEdgeX = morphCenterX - combinedW / 2;
  const prefixTargetX = leftEdgeX + (prefixLen * unitW) / 2;
  const stemX = leftEdgeX + prefixUnitSpan + (stem.length * unitW) / 2;
  const daX = leftEdgeX + prefixUnitSpan + stem.length * unitW + unitW / 2;

  const keyNoSpaceLen = selectedItem.key.replace(/\s+/g, '').length;
  const finalSize =
    keyNoSpaceLen <= 3
      ? 124
      : keyNoSpaceLen === 4
      ? 104
      : keyNoSpaceLen === 5
      ? 86
      : keyNoSpaceLen === 6
      ? 72
      : keyNoSpaceLen === 7
      ? 62
      : 54;

  let jollaX = anim.walkX;
  let jollaY = GROUND_Y - 52 - bounceY;
  let jollaRot = 0;
  const jollaFacing: 1 | -1 = phase === 'walking' ? anim.walkDir : 1;
  let jollaFaceMode: JollamanFaceMode = 'happy';

  if (phase === 'action') {
    const t = anim.actionT;
    if (t < STEP_2_T) {
      jollaX = effectiveActionSpotX;
      jollaY = GROUND_Y - 52;
      jollaFaceMode = 'happy';
    } else if (t < STEP_3_T) {
      const windP = (t - STEP_2_T) / (STEP_3_T - STEP_2_T);
      jollaX = effectiveActionSpotX - Math.sin(windP * Math.PI) * 24;
      jollaY = GROUND_Y - 52;
      jollaRot = -Math.sin(windP * Math.PI) * 10;
      jollaFaceMode = 'happy';
    } else if (isKickingDash) {
      const daKickX = Math.max(410, Math.min(585, daX));
      const kickArcH = 114;
      const landX = slotId === 'dont' ? 585 : 340;
      if (t < 0.43) {
        const dash = (t - STEP_3_T) / (0.43 - STEP_3_T);
        jollaX = effectiveActionSpotX + dash * (daKickX - effectiveActionSpotX);
        jollaY = GROUND_Y - 52 - Math.sin(dash * Math.PI) * kickArcH;
        jollaRot = dash * 16;
      } else {
        const back = (t - 0.43) / (0.52 - 0.43);
        jollaX = daKickX + back * (landX - daKickX);
        jollaY = GROUND_Y - 52 - Math.sin(back * Math.PI) * 44;
        jollaRot = (1 - back) * 12;
      }
      jollaFaceMode = 'panic';
    } else {
      jollaX = getStageTravelX(t, 0);
      jollaY = isWalkingMotion
        ? GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 10.5)) * 5
        : GROUND_Y - 52;
      jollaFaceMode =
        (slotId === 'neg_mot' || slotId === 'cant') && predId !== 'apeuda' ? 'panic' : 'happy';
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    const afterProgress = phase === 'aftermath' ? anim.aftermathT : 1;
    jollaX = getStageTravelX(1, afterProgress);
    jollaY =
      slotId === 'neg_an' && predId === 'apeuda'
        ? GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 8)) * 12
        : GROUND_Y - 52;
    jollaFaceMode =
      (slotId === 'neg_mot' || slotId === 'cant') && predId !== 'apeuda' ? 'panic' : 'happy';
  }

  const cState = cascadeRef.current;
  const isCascadeActive = cascadeStep !== 'idle' && phase === 'walking';

  let cascadeX = anim.walkX;
  let cascadeY = GROUND_Y - 52;

  if (isCascadeActive) {
    if (cascadeStep === 'salute') {
      cascadeX = cState.startX;
      cascadeY = GROUND_Y - 52;
    } else if (cascadeStep === 'leapTop') {
      const dur = expressionSlowListen ? 0.14 : 0.09;
      const p = Math.min(1, cState.elapsed / dur);
      const eased = 1 - Math.pow(1 - p, 2);
      cascadeX = cState.fromX + (cState.toX - cState.fromX) * eased;
      cascadeY = cState.fromY + (cState.toY - cState.fromY) * eased - Math.sin(p * Math.PI) * 58;
    } else if (cascadeStep === 'sliding') {
      const slideP = Math.min(1, cState.elapsed / 0.07);
      const eased = 1 - Math.pow(1 - slideP, 2);
      cascadeX = cState.fromX + (cState.toX - cState.fromX) * eased;
      cascadeY = cState.fromY + (cState.toY - cState.fromY) * eased;
    } else if (cascadeStep === 'bow') {
      const bowTargetX = shortsAspect ? 345 : 380;
      const t = cState.elapsed;
      if (t < 0.22) {
        const p = t / 0.22;
        cascadeX = cState.fromX + (bowTargetX - cState.fromX) * p;
        cascadeY = cState.fromY + (GROUND_Y - 52 - cState.fromY) * p;
      } else {
        cascadeX = bowTargetX;
        cascadeY = GROUND_Y - 52;
      }
    }
  }

  const displayWalkX =
    phase === 'walking' && !isCascadeActive && shortsAspect
      ? 230 + ((jollaX - LEFT_EDGE_X) / (RIGHT_EDGE_X - LEFT_EDGE_X)) * 185
      : jollaX;

  const cameraFocusX = isCascadeActive
    ? cascadeStep === 'salute'
      ? cState.startX
      : cascadeStep === 'leapTop' || cascadeStep === 'sliding'
      ? 230
      : shortsAspect
      ? 230
      : 380
    : phase === 'walking' && shorts.shortsAspect
    ? 230
    : phase === 'action' || phase === 'aftermath'
    ? shorts.shortsAspect
      ? actionT < 0.52
        ? 505
        : Math.max(505, Math.min(685, jollaX))
      : Math.max(jollaX, 540)
    : jollaX;
  const cameraFocusY = isCascadeActive ? cascadeY : jollaY;
  const cameraViewBox = shorts.computeViewBox(
    cameraFocusX,
    cameraFocusY,
    shorts.shortsAspect
      ? phase === 'walking'
        ? { lockLeftX: 0 }
        : phase === 'approaching' || phase === 'action' || phase === 'aftermath'
        ? { exactAnchor: true }
        : undefined
      : undefined
  );

  const activeCascadeItem =
    isCascadeActive && cascadeStep === 'sliding' && cascadeBubbleIdx >= 0
      ? stageItems[cascadeBubbleIdx] ?? null
      : null;

  const stepHudTextMap: Record<1 | 2 | 3 | 4 | 5, string> = {
    1: `1단계: 기본형 '${predicate.baseForm}' 출발!`,
    2: `2단계: 생활 패턴 '${selectedItem.endingText}' 등장!`,
    3: `3단계: '다' 떼어내고 '${selectedItem.endingText}' 결합!`,
    4: `4단계: ${selectedItem.situationKo}`,
    5: `5단계 완성! "${selectedItem.exampleSentence}"`,
  };

  const revealSubtitle = tRevealSubtitle(
    19,
    selectedItem.key,
    `${selectedItem.ruleBadge} · ${selectedItem.exampleSentence}`
  );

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

  const introCtaVisible =
    phase === 'walking' && showIntroCta && !shorts.autoplayActive && !isCascadeActive;

  const activeCascadeHint = isCascadeActive
    ? cascadeStep === 'salute'
      ? `🦸 빨간 망토 장착! 슈퍼-${predicate.baseForm} 출동!!`
      : cascadeStep === 'leapTop'
      ? `💨 음속 비행 상승! "${predicate.baseForm}!"`
      : cascadeStep === 'sliding' && activeCascadeItem
      ? `💥 슈퍼맨 음속 돌파! ${predicate.baseForm} → "${activeCascadeItem.key}!"`
      : `🦸 쿵! 크레이터 착지 성공! '${predicate.baseForm}' ${stageItems.length}종 마스터!`
    : `Tap '${predicate.baseForm} (${predicate.englishBase})' bubbles or the red button! · 왼쪽 말풍선이나 빨간 버튼을 눌러보세요!`;

  const displayStem = isBlinkStep && mergeP >= 0.5 ? rawMorphStem : stem;
  const displayEnding = isBlinkStep && mergeP >= 0.5 ? rawMorphEnding : preEnding;
  const stemDeltaPx = (displayStem.length - stem.length) * unitW;
  const displayStemX = isBlinkStep ? stemX - stemDeltaPx * 0.45 : stemX;
  const endVisualUnits = Math.max(1, displayEnding.replace(/\s+/g, '').length);
  const endHalfSpan = ((endVisualUnits - 1) * baseSize * 1.02) / 2;
  const endTargetCenterX =
    daX + stemDeltaPx * 0.55 + (endVisualUnits <= 1.1 ? 0 : (endVisualUnits - 1) * unitW * 0.5);
  const endStartCenterX = Math.max(765, endTargetCenterX + 125);
  const endCurX =
    endStartCenterX -
    (endStartCenterX - endTargetCenterX) * Math.min(1, endingEnterP * 0.72 + attachP * 0.28);
  const endCurY =
    MORPH_Y - Math.sin(endingEnterP * Math.PI) * 20 * (actionT < STEP_3_T ? 1 : 0);

  const prefixCurX = prefixTargetX - (1 - endingEnterP) * 140;

  return (
    <JollamanStageShell
      icon={predicate.emoji}
      title={`17. J-표현맨 · 부정·가능 · ${predicate.baseForm} — ${predicate.englishBase}`}
      accentButtonClass="bg-rose-600 hover:bg-rose-700"
      stageBgClass="bg-rose-50"
      ariaLabel={`J-man ${predicate.baseForm} ${stageItems.length}종 생활 표현 시뮬레이션 무대`}
      cameraViewBox={cameraViewBox}
      phase={phase}
      walkTime={anim.walkTime}
      shorts={shorts}
      bgmConfig={{
        track: getBgmTrackForSeries('expressions2'),
        enabled: bgmEnabled,
        audioEnabled,
        onToggle: () => setBgmEnabled((v) => !v),
        activeClass: 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100',
        activeLabel: BGM_TRACK_LABELS[getBgmTrackForSeries('expressions2')].badge,
        title: BGM_TRACK_LABELS[getBgmTrackForSeries('expressions2')].title,
      }}
      slowListenControl={{
        enabled: expressionSlowListen,
        onToggle: toggleExpressionSlowListen,
        label: '느리게',
        title: expressionSlowListen
          ? '느리게 듣기 켜짐 (누르면 기본 빠르기로)'
          : '느리게 듣기 (천천히 또박또박 듣기)',
      }}
      items={stageItems}
      selectedItem={selectedItem}
      learnedKeys={learnedKeys}
      getKey={(item) => item.key}
      getSkyX={() => (shorts.shortsAspect ? 18 : 28)}
      getSkyY={(item) => getBubbleY(stageIndexMap.get(item.key) ?? 0)}
      getColor={(item) => item.color}
      skyTokenStyle="leftBubble"
      getTokenText={(item) => item.skyLabel}
      getTokenSubText={(item) => getPredicate2ShortEn(predicate.id, item.slotId)}
      highlightedKey={activeCascadeItem?.key ?? null}
      getTabLabel={(item) => item.tabLabel}
      tabGroups={tabGroups}
      onSelectItem={handleSelectStageItem}
      onResetToWalking={handleResetStage}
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
      unifiedExternalCaptionBar={true}
      externalTipNode={
        <UnifiedStageTipBox
          {...getExpressionTip(lang, {
            seriesPart: 2,
            isWalking: phase === 'walking',
            baseForm: predicate.baseForm,
            slotId: selectedItem.slotId,
            key: selectedItem.key,
            ruleBadge: selectedItem.ruleBadge,
            formula: selectedItem.formula,
            exampleSentence: selectedItem.exampleSentence,
            accentColorClass: 'text-emerald-700',
          })}
        />
      }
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
        meaning: tWordMeaning(19, selectedItem.key, selectedItem.englishMeaning),
        romanization: romanizeKorean(selectedItem.pronunciation),
        cornerIcon: getPredicate2CornerIcon(predicate, selectedItem.slotId, anim.walkTime),
      }}
      backdropSlot={
        <Expression2Backdrop
          group={
            isCascadeActive && activeCascadeItem
              ? activeCascadeItem.group
              : phase === 'walking'
              ? 'negative'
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
            englishBase={predicate.englishBase}
            themeColor={predicate.themeColor}
            walkTime={anim.walkTime}
            onTrigger={startCascadeIntro}
            itemCount={stageItems.length}
            durationSecLabel="4초"
            shortsAspect={shorts.shortsAspect}
          />
        ) : undefined
      }
    >
      {/* Active expression stage rendered strictly back-to-front: Props -> Break -> Characters -> Raised Transparent Morph Text */}
      {phase !== 'walking' && (
        <g opacity={phase === 'approaching' ? Math.min(1, anim.objectAppear * 1.25) : 1}>
          {/* 1. Meaning-matched situational prop behind text (hidden on reveal card so icons never double up) */}
          {actionT >= STEP_2_T && phase !== 'reveal' && (
            <g opacity={Math.min(1, (actionT - STEP_2_T) / 0.16)}>
              <Predicate2SituationPropSvg
                item={selectedItem}
                predicate={predicate}
                walkTime={anim.walkTime}
                actionT={actionT}
                aftermathT={phase === 'aftermath' ? anim.aftermathT : 0}
                isComplete={currentStep === 5}
              />
            </g>
          )}

          {/* 2. Brief pine board break ('송판격파') when kicking '다' at Step 3 (aligned to MORPH_Y = 144) */}
          {kickP > 0.02 && kickP < 0.85 && (
            <g transform={`translate(${daX}, ${MORPH_Y})`} className="pointer-events-none">
              <TaekwondoBoardBreakSvg
                progress={(kickP - 0.02) / 0.83}
                scale={0.92}
                direction="right"
                showTag={true}
              />
            </g>
          )}

          {/* 3. Full-stage character acting across open ground stage */}
          {(() => {
            if (phase === 'reveal') return null;
            if (isActingSpecial) {
              return (
                <g transform={`translate(${jollaX}, ${jollaY})`} onClick={toggleJollaPause} className="cursor-pointer">
                  <rect x="-48" y="-76" width="96" height="132" fill="transparent" />
                  {slotId === 'neg_an' && predId !== 'apeuda' && (
                    <RefuseCrossArmsJollamanSvg walkTime={anim.walkTime} callout="안 해요! ❌" />
                  )}
                  {slotId === 'neg_an' && predId === 'apeuda' && (
                    <PowerFlexJollamanSvg walkTime={anim.walkTime} callout="안 아파! 💪" />
                  )}
                  {slotId === 'dont' && (
                    <WarningGuardJollamanSvg
                      walkTime={anim.walkTime}
                      phrase={predId === 'apeuda' ? '아프지 마세요! 💝' : '하지 마세요! 🛑'}
                      isCareMode={predId === 'apeuda'}
                    />
                  )}
                  {slotId === 'can' && (
                    <PowerFlexJollamanSvg
                      walkTime={anim.walkTime}
                      callout={predId === 'apeuda' ? '무리 주의! ⚠️' : '할 수 있어요! 💪'}
                      cautious={predId === 'apeuda'}
                    />
                  )}
                </g>
              );
            }

            return (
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
                {slotId === 'neg_mot' && actionT >= STEP_4_T && predId !== 'apeuda' && (
                  <g transform="translate(0, -68)">
                    <rect x="-48" y="-12" width="96" height="22" rx="11" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2.2" />
                    <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#C2410C">
                      어쩔 수 없어! 🚫
                    </text>
                  </g>
                )}
                {slotId === 'cant' && actionT >= STEP_4_T && (
                  <g transform="translate(0, -68)">
                    <rect
                      x="-48"
                      y="-12"
                      width="96"
                      height="22"
                      rx="11"
                      fill={predId === 'apeuda' ? '#EEF2FF' : '#F8FAFC'}
                      stroke={predId === 'apeuda' ? '#4F46E5' : '#475569'}
                      strokeWidth="2.2"
                    />
                    <text
                      x="0"
                      y="3"
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="900"
                      fill={predId === 'apeuda' ? '#4338CA' : '#334155'}
                    >
                      {predId === 'apeuda' ? '절대 안 아파! 🛡️' : '수 없어요 🔒'}
                    </text>
                  </g>
                )}
                {slotId === 'may' && actionT >= STEP_4_T && (
                  <g transform="translate(0, -68)">
                    <rect x="-46" y="-12" width="92" height="22" rx="11" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2.2" />
                    <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#15803D">
                      괜찮아요! 🙆
                    </text>
                  </g>
                )}
              </g>
            );
          })()}

          {/* 4. Raised Transparent Morph Board Letters & Top Step HUD leaving full ground floor open! */}
          {currentStep === 5 ? (
            <g>
              <g transform={`translate(${morphCenterX}, ${MORPH_Y})`}>
                <SparkleBurstSvg color={selectedItem.color} progress={anim.aftermathT} />
              </g>
              <g transform={`translate(${morphCenterX}, ${MORPH_Y}) scale(${completePop})`}>
                <GiantHangulSvg
                  text={selectedItem.key}
                  size={finalSize}
                  fill={selectedItem.color}
                  stroke="#FFFFFF"
                  strokeWidth={keyNoSpaceLen >= 6 ? 8 : 11}
                />
              </g>
            </g>
          ) : (
            <g transform={`translate(${morphCenterX}, ${MORPH_Y}) scale(${verbPopScale}) translate(${-morphCenterX}, ${-MORPH_Y})`}>
              {/* Optional Leading Modifier ('안', '못', '조금', '많이') entering from left at Step 2 */}
              {prefix && actionT >= STEP_2_T && (
                <g transform={`translate(${prefixCurX}, ${endCurY})`}>
                  {isBlinkStep && (
                    <BlinkHighlightRingSvg
                      blinkOn={blinkOn}
                      color={selectedItem.color}
                      rx={Math.max(36, prefix.length * baseSize * 0.45)}
                      ry={baseSize * 0.4}
                    />
                  )}
                  <GiantHangulSvg
                    text={prefix}
                    size={baseSize}
                    fill={isBlinkStep && blinkOn ? '#EA580C' : selectedItem.color}
                    stroke={isBlinkStep && blinkOn ? '#FEF08A' : '#FFFFFF'}
                    strokeWidth={baseSize >= 90 ? 10 : 8}
                  />
                </g>
              )}

              {/* Stem */}
              {!isBlinkStep ? (
                <g transform={`translate(${stemX}, ${MORPH_Y})`}>
                  <GiantHangulSvg text={stem} size={baseSize} fill="#1E293B" />
                </g>
              ) : (
                <g transform={`translate(${displayStemX}, ${MORPH_Y})`}>
                  <BlinkHighlightRingSvg
                    blinkOn={blinkOn}
                    color={selectedItem.color}
                    rx={Math.max(40, displayStem.length * baseSize * 0.48)}
                    ry={baseSize * 0.4}
                  />
                  <GiantHangulSvg
                    text={displayStem}
                    size={baseSize}
                    fill={blinkOn ? '#EA580C' : '#0F172A'}
                    stroke={blinkOn ? '#FEF08A' : '#FFFFFF'}
                    strokeWidth={baseSize >= 90 ? 10 : 8}
                  />
                </g>
              )}

              {/* '-다' kicked away at Step 3 */}
              {kickP < 0.96 && (
                <g
                  transform={`translate(${daX + kickP * 380}, ${
                    MORPH_Y - kickP * 170 + kickP * kickP * 75
                  }) rotate(${kickP * 680})`}
                  opacity={1 - kickP}
                >
                  <GiantHangulSvg text="다" size={baseSize} fill="#64748B" />
                </g>
              )}

              {/* Transparent ending flying in from right & morphing cleanly at Step 4 */}
              {actionT >= STEP_2_T && (
                <g transform={`translate(${endCurX}, ${endCurY})`}>
                  {isBlinkStep && (
                    <BlinkHighlightRingSvg
                      blinkOn={blinkOn}
                      color={selectedItem.color}
                      rx={Math.max(46, endHalfSpan + baseSize * 0.42)}
                      ry={baseSize * 0.42}
                    />
                  )}
                  <GiantHangulSvg
                    text={displayEnding}
                    size={baseSize}
                    fill={isBlinkStep && blinkOn ? '#EA580C' : '#0F172A'}
                    stroke={isBlinkStep && blinkOn ? '#FEF08A' : '#FFFFFF'}
                    strokeWidth={baseSize >= 90 ? 10 : 8}
                  />
                </g>
              )}
            </g>
          )}

          <StepProgressHudSvg
            step={currentStep}
            stepText={stepHudTextMap[currentStep]}
            accentColor={selectedItem.color}
            centerX={shorts.shortsAspect ? 505 : 590}
            y={28}
          />
        </g>
      )}

      {/* Golden Hero Spark Burst when starting the Proud Salute */}
      {isCascadeActive && cState.touchTriggered && cState.touchBurstElapsed < 0.55 && (
        <g transform={`translate(${cState.startX}, ${GROUND_Y - 70})`} className="pointer-events-none">
          <SparkleBurstSvg
            color={predicate.themeColor}
            progress={Math.min(1, cState.touchBurstElapsed / 0.5)}
          />
        </g>
      )}

      {/* Superman Sonic Boom Pop Bursts during Intro Cascade */}
      {isCascadeActive &&
        cState.boardBreaks.map((brk) => (
          <g key={brk.id} transform={`translate(${brk.x}, ${brk.y})`}>
            <SonicBoomPopSvg
              progress={brk.elapsed / 0.36}
              scale={brk.scale}
              showTag={brk.showTag}
            />
          </g>
        ))}

      {/* J-man Character (Superman Takeoff -> Cape Flight -> Crater Crash Bow OR Normal Walking) */}
      {isCascadeActive ? (
        <g
          transform={`translate(${cascadeX}, ${cascadeY})`}
          onClick={toggleJollaPause}
          className="cursor-pointer"
        >
          {cascadeStep === 'salute' && (
            <JollamanSupermanTakeoffSvg
              walkTime={anim.walkTime}
              progress={Math.min(1, cState.elapsed / (expressionSlowListen ? 1.72 : 1.48))}
              baseForm={predicate.baseForm}
              accentColor={predicate.themeColor}
            />
          )}
          {(cascadeStep === 'leapTop' || cascadeStep === 'sliding') && (
            <JollamanSupermanFlightSvg
              walkTime={anim.walkTime}
              showHitSpark={cascadeStep === 'sliding' && cState.elapsed < 0.16}
              accentColor={activeCascadeItem?.color ?? predicate.themeColor}
            />
          )}
          {cascadeStep === 'bow' && (
            <JollamanSupermanCrashBowSvg
              elapsed={Math.max(0, cState.elapsed - 0.22)}
              accentColor={predicate.themeColor}
            />
          )}
        </g>
      ) : phase === 'walking' ? (
        <g
          transform={`translate(${displayWalkX}, ${jollaY}) rotate(${jollaRot}, 0, 0) scale(${jollaFacing}, 1)`}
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
            clarkGlasses={true}
          />
        </g>
      ) : null}

      {/* Live Rapid-Read Shout Banner rendered last so text is always in front of graphics */}
      {isCascadeActive && cascadeStep === 'sliding' && activeCascadeItem && (
        <g
          transform={shorts.shortsAspect ? 'translate(346, 192)' : 'translate(575, 195)'}
          className="pointer-events-none"
        >
          <rect
            x={shorts.shortsAspect ? -106 : -160}
            y={shorts.shortsAspect ? -40 : -44}
            width={shorts.shortsAspect ? 212 : 320}
            height={shorts.shortsAspect ? 80 : 88}
            rx={shorts.shortsAspect ? 20 : 24}
            fill="#FFFFFF"
            fillOpacity="0.95"
            stroke={activeCascadeItem.color}
            strokeWidth={shorts.shortsAspect ? 4 : 4.5}
          />
          <text
            x="0"
            y={shorts.shortsAspect ? -16 : -18}
            textAnchor="middle"
            fontSize={shorts.shortsAspect ? 11 : 13.5}
            fontWeight="900"
            fill="#64748B"
          >
            {`${predicate.baseForm} → ${activeCascadeItem.ruleBadge}`}
          </text>
          <text
            x="0"
            y={shorts.shortsAspect ? 21 : 24}
            textAnchor="middle"
            fontSize={
              shorts.shortsAspect
                ? activeCascadeItem.key.length >= 8
                  ? 18
                  : activeCascadeItem.key.length >= 6
                  ? 22
                  : 26
                : activeCascadeItem.key.length >= 8
                ? 24
                : activeCascadeItem.key.length >= 6
                ? 29
                : 36
            }
            fontWeight="900"
            fill={activeCascadeItem.color}
          >
            {activeCascadeItem.key}
          </text>
        </g>
      )}
    </JollamanStageShell>
  );
};

export const JollamanExpression2Simulation: React.FC<JollamanExpression2SimulationProps> = ({
  audioEnabled = true,
}) => {
  const [activeVerbId, setActiveVerbId] = useState<Expression2PredicateId>(
    DEFAULT_EXPRESSION2_PREDICATE.id
  );
  const [verbResetTick, setVerbResetTick] = useState(0);
  const { cleanRecordMode, simpleWhiteShorts, studioOpen, stopAutoplay } = useShortsStudio();

  const activePredicate = useMemo(() => getExpression2PredicateById(activeVerbId), [activeVerbId]);
  const showVerbBar = !cleanRecordMode && !(simpleWhiteShorts && studioOpen);

  return (
    <div className="w-full max-w-[1200px] mx-auto flex flex-col font-body">
      {showVerbBar && (
        <div className="pb-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-[11px] font-black text-slate-500 tracking-wide uppercase mr-1">
              생활 용언 9종
            </span>
            {EXPRESSION2_PREDICATES.map((pred) => {
              const isSelected = pred.id === activeVerbId;
              const isAdj = pred.partOfSpeech === '형용사';
              return (
                <button
                  key={pred.id}
                  type="button"
                  onClick={() => {
                    cancelKoreanSpeech();
                    stopAutoplay();
                    playCutePop();
                    setActiveVerbId(pred.id);
                    setVerbResetTick((k) => k + 1);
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
                    <span className="text-[9px] font-black text-rose-600 bg-rose-50 px-1 border border-rose-200">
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
            <span>
              {activePredicate.ruleHint} · {activePredicate.englishBase}
            </span>
          </div>
        </div>
      )}

      <Expression2VerbStage
        key={`${activePredicate.id}-${verbResetTick}`}
        predicate={activePredicate}
        audioEnabled={audioEnabled}
      />
    </div>
  );
};
