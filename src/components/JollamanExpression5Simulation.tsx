import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BGM_TRACK_LABELS,
  cancelKoreanSpeech,
  isKoreanSpeechActive,
  isKoreanSpeechEnabled,
  playCartoonImpact,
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
  DEFAULT_EXPRESSION5_PREDICATE,
  EXPRESSION5_PREDICATES,
  Expr5SlotId,
  Expression5Group,
  Expression5Item,
  Expression5PredicateId,
  Expression5PredicateSpec,
  getExpression5PredicateById,
} from '../constants/expressionPredicates5';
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
  IronRepulsorBurstSvg,
  JollamanIronFlySvg,
  JollamanIronLandSvg,
  JollamanIronTakeoffSvg,
} from './ExpressionHeroCascades';
import {
  getPredicate5CornerIcon,
  getPredicate5ShortEn,
  GuessScannerJollamanSvg,
  LogicPointerJollamanSvg,
  PowerUpDashJollamanSvg,
  Predicate5SituationPropSvg,
} from './Expression5PredicateScenes';

const STARK5_PALETTE: Record<
  Expression5Group,
  { skyTop: string; skyMid: string; skyBot: string; aura: string; floor: string; path: string }
> = {
  guess_think: {
    skyTop: '#082F49',
    skyMid: '#0369A1',
    skyBot: '#38BDF8',
    aura: '#22D3EE',
    floor: '#0F172A',
    path: '#E0F2FE',
  },
  time_logic: {
    skyTop: '#1E1B4B',
    skyMid: '#1D4ED8',
    skyBot: '#60A5FA',
    aura: '#FACC15',
    floor: '#1E293B',
    path: '#F0F9FF',
  },
  change_degree: {
    skyTop: '#064E3B',
    skyMid: '#0F766E',
    skyBot: '#2DD4BF',
    aura: '#34D399',
    floor: '#0F172A',
    path: '#ECFEFF',
  },
};

const STARK5_HUD_RINGS = [
  { x: 350, y: 66, r: 42, dir: 1 },
  { x: 810, y: 74, r: 50, dir: -1 },
];
const STARK5_DATA_MOTES = [240, 385, 495, 645, 745, 875, 955];
const STARK5_TILE_INDICES = Array.from({ length: 12 }, (_, idx) => idx);

const Expression5StaticCyberSkyAndFloor = React.memo<{ group: Expression5Group }>(({ group }) => {
  const p = STARK5_PALETTE[group];
  return (
    <>
      <defs>
        <linearGradient id={`p22CyberSky-${group}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="56%" stopColor={p.skyMid} />
          <stop offset="100%" stopColor={p.skyBot} />
        </linearGradient>
        <radialGradient id={`p22CyberGlow-${group}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.48" />
          <stop offset="48%" stopColor={p.aura} stopOpacity="0.22" />
          <stop offset="100%" stopColor="#082F49" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Stark Future Tech Skyline Sky */}
      <rect x="-80" y="-80" width="1160" height="445" fill={`url(#p22CyberSky-${group})`} />

      {/* Center Arc-Reactor Core Ambient Halo */}
      <circle cx="570" cy="148" r="240" fill={`url(#p22CyberGlow-${group})`} />

      {/* Iconic Central Stark Tower + Neon Future City Skyline Silhouettes */}
      <g opacity="0.34" fill="#0F172A">
        <rect x="130" y="235" width="46" height="120" rx="2" />
        <rect x="184" y="205" width="52" height="150" rx="2" />
        <rect x="246" y="255" width="38" height="100" rx="2" />
        {/* Central A-frame High-Tech Stark Spire */}
        <polygon points="526,355 544,172 570,136 596,172 614,355" />
        <rect x="556" y="196" width="28" height="28" rx="14" fill="#38BDF8" opacity="0.65" />
        <rect x="752" y="218" width="50" height="137" rx="2" />
        <rect x="812" y="190" width="56" height="165" rx="2" />
        <rect x="878" y="244" width="44" height="111" rx="2" />
      </g>

      {/* Subtle Horizon Grid Lines */}
      <g opacity="0.2" stroke="#BAE6FD" strokeWidth="1.2">
        <line x1="-80" y1="240" x2="1080" y2="240" />
        <line x1="-80" y1="295" x2="1080" y2="295" />
      </g>

      {/* Luminous Cyber Lab Platform & Bright Walkway (high-contrast against J-man black legs) */}
      <rect x="-80" y="352" width="1160" height="200" fill={p.floor} />
      <rect x="-80" y="366" width="1160" height="52" fill={p.path} />
      <line x1="-80" y1="352" x2="1080" y2="352" stroke="#38BDF8" strokeWidth="3.2" opacity="0.9" />
      <line x1="-80" y1="366" x2="1080" y2="366" stroke="#0284C7" strokeWidth="2.4" opacity="0.7" />
      <line x1="-80" y1="418" x2="1080" y2="418" stroke="#0284C7" strokeWidth="2.4" opacity="0.5" />
    </>
  );
});

export const Expression5Backdrop: React.FC<{
  group: Expression5Group;
  walkTime: number;
  scrollOffset: number;
}> = React.memo(({ group, walkTime, scrollOffset }) => {
  const spinHud = walkTime * 18;
  const floatA = Math.sin(walkTime * 1.5) * 6;
  const floatB = Math.cos(walkTime * 1.3) * 7;

  return (
    <g>
      <Expression5StaticCyberSkyAndFloor group={group} />

      {/* Rotating Stark Holographic JARVIS HUD Rings */}
      {STARK5_HUD_RINGS.map((ring, idx) => (
        <g
          key={idx}
          transform={`translate(${ring.x}, ${ring.y + (idx === 0 ? floatA * 0.6 : floatB * 0.6)}) rotate(${spinHud * ring.dir})`}
          opacity="0.52"
        >
          <circle cx="0" cy="0" r={ring.r} fill="none" stroke="#7DD3FC" strokeWidth="2.2" strokeDasharray="14 6" />
          <circle cx="0" cy="0" r={ring.r * 0.72} fill="none" stroke="#FACC15" strokeWidth="1.6" strokeDasharray="6 6" />
          <circle cx="0" cy="0" r={ring.r * 0.35} fill="none" stroke="#BAE6FD" strokeWidth="1.4" />
          <line x1={-ring.r} y1="0" x2={-ring.r * 0.55} y2="0" stroke="#38BDF8" strokeWidth="2" />
          <line x1={ring.r * 0.55} y1="0" x2={ring.r} y2="0" stroke="#38BDF8" strokeWidth="2" />
        </g>
      ))}

      {/* Drifting Floating Stark Data Particles */}
      {STARK5_DATA_MOTES.map((mx, i) => {
        const my = 42 + ((i * 51 - walkTime * 20) % 268 + 268) % 268;
        return (
          <circle
            key={mx}
            cx={mx + Math.sin(walkTime * 1.7 + i) * 9}
            cy={my}
            r={i % 2 === 0 ? 3 : 2}
            fill={i % 3 === 0 ? '#FACC15' : '#BAE6FD'}
            opacity="0.76"
          />
        );
      })}

      {/* Scrolling Cyber Floor Chevrons & Energy Conduits */}
      <g transform={`translate(${-(scrollOffset * 0.45) % 120}, 0)`} opacity="0.45">
        {STARK5_TILE_INDICES.map((idx) => {
          const sx = idx * 120;
          return (
            <g key={idx}>
              <polyline
                points={`${sx - 16},382 ${sx + 4},392 ${sx - 16},402`}
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx={sx + 24} cy="392" r="3" fill="#38BDF8" />
              <line x1={sx} y1="418" x2={sx - 28} y2="545" stroke="#38BDF8" strokeWidth="1.4" opacity="0.55" />
            </g>
          );
        })}
      </g>
    </g>
  );
});

interface JollamanExpression5SimulationProps {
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
 * Splits a Series-20 (Unit 20) expression key into pre-merge ending cue and Step-4 blink-merge stem/ending pair
 * across all 9 predicates × 10 slots (추측·생각 3 · 시간·이유·강조 4 · 변화·비교·경향 3),
 * accurately reflecting ㄹ탈락(알다/멀다), ㅅ불규칙(짓다), 르불규칙(빠르다), ㅂ불규칙(쉽다), and ㄹ-attachment(그리다/보내다).
 */
export function parseExpr5MorphParts(
  predId: Expression5PredicateId,
  stem: string,
  slotId: Expr5SlotId,
  key: string,
  endingText: string
): {
  preEnding: string;
  morphStem: string;
  morphEnding: string;
} {
  const cleanedEnd = endingText
    .replace(/^-/, '')
    .replace(/\s*(\([^)]*\)|\[[^\]]*\])\s*$/g, '')
    .trim();

  if (predId === 'alda') {
    if (slotId === 'seems' || slotId === 'evidence' || slotId === 'tend_to') {
      const rest = key.slice(1);
      return { preEnding: rest, morphStem: '아', morphEnding: rest };
    }
    const rest = key.slice(1);
    return { preEnding: rest, morphStem: '알', morphEnding: rest };
  }

  if (predId === 'meolda') {
    if (slotId === 'seems' || slotId === 'evidence' || slotId === 'tend_to') {
      const rest = key.slice(1);
      const pre = slotId === 'seems' ? 'ㄴ 것 같아요' : slotId === 'evidence' ? 'ㄴ가 봐요' : 'ㄴ 편이에요';
      return { preEnding: pre, morphStem: '먼', morphEnding: rest };
    }
    const rest = key.slice(1);
    return { preEnding: rest, morphStem: '멀', morphEnding: rest };
  }

  if (predId === 'jitda') {
    if (slotId === 'might' || slotId === 'when_time' || slotId === 'the_more') {
      const rest = key.slice(1);
      return { preEnding: rest, morphStem: '지', morphEnding: rest };
    }
    const rest = key.slice(1);
    return { preEnding: rest, morphStem: '짓', morphEnding: rest };
  }

  if (predId === 'ppareuda') {
    if (slotId === 'become') {
      return { preEnding: '아져요', morphStem: '빨', morphEnding: '라져요' };
    }
    if (
      slotId === 'seems' ||
      slotId === 'evidence' ||
      slotId === 'might' ||
      slotId === 'when_time' ||
      slotId === 'the_more' ||
      slotId === 'tend_to'
    ) {
      const morphStem = key.slice(0, 2);
      const morphEnding = key.slice(2);
      return { preEnding: cleanedEnd, morphStem, morphEnding };
    }
    const rest = key.slice(stem.length);
    return { preEnding: rest, morphStem: stem, morphEnding: rest };
  }

  if (predId === 'swipda') {
    if (slotId === 'become') {
      return { preEnding: '어져요', morphStem: '쉬', morphEnding: '워져요' };
    }
    if (
      slotId === 'seems' ||
      slotId === 'evidence' ||
      slotId === 'might' ||
      slotId === 'when_time' ||
      slotId === 'the_more' ||
      slotId === 'tend_to'
    ) {
      const rest = key.slice(1);
      return { preEnding: rest, morphStem: '쉬', morphEnding: rest };
    }
    const rest = key.slice(1);
    return { preEnding: rest, morphStem: '쉽', morphEnding: rest };
  }

  if (predId === 'geurida' || predId === 'bonaeda') {
    if (slotId === 'might' || slotId === 'when_time' || slotId === 'the_more') {
      const morphStem = key.slice(0, stem.length);
      const morphEnding = key.slice(stem.length);
      return { preEnding: cleanedEnd, morphStem, morphEnding };
    }
    const rest = key.slice(stem.length);
    return { preEnding: rest, morphStem: stem, morphEnding: rest };
  }

  const morphEnding = key.slice(stem.length) || cleanedEnd;
  return { preEnding: morphEnding, morphStem: stem, morphEnding };
}

const Expression5VerbStage: React.FC<{
  predicate: Expression5PredicateSpec;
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
      { prefixLabel: '추측·생각', keys: stageItems.slice(0, 3).map((it) => it.key) },
      { prefixLabel: '시간·이유·강조', keys: stageItems.slice(3, 7).map((it) => it.key) },
      { prefixLabel: '변화·비교·경향', keys: stageItems.slice(7, 10).map((it) => it.key) },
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
  } = useJollamanStageEngine<Expression5Item, string>({
    seriesNum: 22,
    seriesTitle: `20. J-표현맨 · 추측·변화·비교 (${predicate.baseForm} ${stageItems.length}종)`,
    items: stageItems,
    audioEnabled,
    bgmTrack: getBgmTrackForSeries('expressions5'),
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
      const subText = getPredicate5ShortEn(predicate.id, item.slotId);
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
        startBgm(getBgmTrackForSeries('expressions5'));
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
    (item: Expression5Item) => {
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
            if (saluteP >= 0.08 && c.saluteSfxStage < 1) {
              c.saluteSfxStage = 1;
              playIrregularStepSfx('kickDa');
            }
            if (saluteP >= 0.58 && c.saluteSfxStage < 2) {
              c.saluteSfxStage = 2;
              playIrregularStepSfx('endingEnter');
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
  const isActingSpecial = phase !== 'walking' && actionT >= STEP_4_T;
  const isWalkTarget =
    phase !== 'walking' &&
    actionT >= 0.52 &&
    !(phase === 'aftermath' && anim.aftermathT >= 0.35) &&
    phase !== 'reveal';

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

  const getStageTravelX = (t: number, aftermathProg: number): number => {
    const walkStart = 340;
    if (t < 0.52) return walkStart;
    const p = Math.min(1, (t - 0.52) / 0.48);
    return walkStart + p * 275 + Math.min(1, aftermathProg / 0.35) * 35;
  };

  const MORPH_Y = 144;
  const morphCenterX = shortsAspect ? 505 : 570;
  const isBlinkStep = phase === 'action' && actionT >= STEP_4_T && actionT < STEP_5_T;
  const blinkOn = isBlinkStep ? Math.floor((actionT - STEP_4_T) * 28) % 2 === 0 : false;
  const blinkPhase = isBlinkStep
    ? (actionT - STEP_4_T) / (STEP_5_T - STEP_4_T)
    : actionT >= STEP_5_T
    ? 1
    : 0;
  const mergeP = isBlinkStep && blinkPhase >= 0.42 ? Math.min(1, (blinkPhase - 0.42) / 0.45) : 0;

  const { preEnding, morphStem: rawMorphStem, morphEnding: rawMorphEnding } = parseExpr5MorphParts(
    predId,
    predicate.stem,
    slotId,
    selectedItem.key,
    selectedItem.endingText
  );

  const stem = predicate.stem;
  const preEndingNoSpaceLen = preEnding.replace(/\s+/g, '').length;
  const totalUnitLen = Math.max(2.4, stem.length + preEndingNoSpaceLen);
  const baseSize =
    totalUnitLen <= 3.3
      ? 106
      : totalUnitLen <= 4.5
      ? 88
      : totalUnitLen <= 5.8
      ? 72
      : totalUnitLen <= 7.2
      ? 58
      : totalUnitLen <= 8.5
      ? 48
      : 42;
  const unitW = baseSize * 1.06;
  const combinedW = (stem.length + preEndingNoSpaceLen) * unitW;
  const leftEdgeX = morphCenterX - combinedW / 2;
  const stemX = leftEdgeX + (stem.length * unitW) / 2;
  const daX = leftEdgeX + stem.length * unitW + unitW / 2;

  const keyNoSpaceLen = selectedItem.key.replace(/\s+/g, '').length;
  const finalSize =
    keyNoSpaceLen <= 3
      ? 118
      : keyNoSpaceLen === 4
      ? 96
      : keyNoSpaceLen === 5
      ? 80
      : keyNoSpaceLen === 6
      ? 66
      : keyNoSpaceLen === 7
      ? 56
      : keyNoSpaceLen === 8
      ? 48
      : 42;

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
      const daKickX = Math.max(410, Math.min(595, daX));
      const kickArcH = 114;
      const landX = 340;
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
      jollaFaceMode = 'happy';
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    const afterProgress = phase === 'aftermath' ? anim.aftermathT : 1;
    jollaX = getStageTravelX(1, afterProgress);
    jollaY = GROUND_Y - 52;
    jollaFaceMode = 'happy';
  }

  const cState = cascadeRef.current;
  const isCascadeActive = cascadeStep !== 'idle' && phase === 'walking';

  let cascadeX = anim.walkX;
  let cascadeY = GROUND_Y - 52;
  let cascadeKickPump = 0;

  if (isCascadeActive) {
    if (cascadeStep === 'salute') {
      cascadeX = cState.startX;
      cascadeY = GROUND_Y - 52;
    } else if (cascadeStep === 'leapTop') {
      const dur = expressionSlowListen ? 0.14 : 0.09;
      const p = Math.min(1, cState.elapsed / dur);
      const eased = 1 - Math.pow(1 - p, 2);
      cascadeX = cState.fromX + (cState.toX - cState.fromX) * eased;
      cascadeY = cState.fromY + (cState.toY - cState.fromY) * eased - Math.sin(p * Math.PI) * 65;
      cascadeKickPump = (cState.elapsed * 7.5) % 1;
    } else if (cascadeStep === 'sliding') {
      const slideP = Math.min(1, cState.elapsed / 0.07);
      const eased = 1 - Math.pow(1 - slideP, 2);
      cascadeX = cState.fromX + (cState.toX - cState.fromX) * eased;
      cascadeY = cState.fromY + (cState.toY - cState.fromY) * eased;
      cascadeKickPump = Math.min(1, cState.elapsed / 0.14);
    } else if (cascadeStep === 'bow') {
      const bowTargetX = shortsAspect ? 345 : 380;
      const dropP = Math.min(1, cState.elapsed / 0.28);
      const eased = 1 - Math.pow(1 - dropP, 2);
      cascadeX = cState.fromX + (bowTargetX - cState.fromX) * eased;
      cascadeY = cState.fromY + (GROUND_Y - 52 - cState.fromY) * eased;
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
    2: `2단계: 표현 어미 '${selectedItem.endingText}' 등장!`,
    3: `3단계: '다' 떼어내고 '${selectedItem.endingText}' 결합!`,
    4: `4단계: ${selectedItem.situationKo}`,
    5: `5단계 완성! "${selectedItem.exampleSentence}"`,
  };

  const revealSubtitle = tRevealSubtitle(
    22,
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
      ? `🤖 아이언 아머 변신! "${predicate.baseForm}!" 부스터 시동!`
      : cascadeStep === 'leapTop'
      ? `🚀 아크 리액터 점화! 상단 말풍선 스캔 출격!`
      : cascadeStep === 'sliding' && activeCascadeItem
      ? `⚡ 리펄서 빔 각인! ${predicate.baseForm} → "${activeCascadeItem.key}!"`
      : `🤖 3점 히어로 착지! '${predicate.baseForm}' 10종 완료!`
    : `Tap '${predicate.baseForm} (${predicate.englishBase})' bubbles or the red button! · 왼쪽 말풍선이나 빨간 버튼을 눌러보세요!`;

  const displayStem = isBlinkStep && mergeP >= 0.5 ? rawMorphStem : stem;
  const displayEnding = isBlinkStep && mergeP >= 0.5 ? rawMorphEnding : preEnding;
  const stemDeltaPx = (displayStem.length - stem.length) * unitW;
  const displayStemX = isBlinkStep ? stemX - stemDeltaPx * 0.45 : stemX;
  const endVisualUnits = Math.max(1, displayEnding.replace(/\s+/g, '').length);
  const endHalfSpan = ((endVisualUnits - 1) * baseSize * 1.02) / 2;
  const endTargetCenterX =
    daX + stemDeltaPx * 0.55 + (endVisualUnits <= 1.1 ? 0 : (endVisualUnits - 1) * unitW * 0.5);
  const endStartCenterX = Math.max(775, endTargetCenterX + 125);
  const endCurX =
    endStartCenterX -
    (endStartCenterX - endTargetCenterX) * Math.min(1, endingEnterP * 0.72 + attachP * 0.28);
  const endCurY =
    MORPH_Y - Math.sin(endingEnterP * Math.PI) * 20 * (actionT < STEP_3_T ? 1 : 0);

  return (
    <JollamanStageShell
      icon={predicate.emoji}
      title={`20. J-표현맨 · 추측·변화·비교 · ${predicate.baseForm} — ${predicate.englishBase}`}
      accentButtonClass="bg-sky-600 hover:bg-sky-700"
      stageBgClass="bg-sky-50"
      ariaLabel={`J-man ${predicate.baseForm} 추측·변화·비교 표현 ${stageItems.length}종 시뮬레이션 무대`}
      cameraViewBox={cameraViewBox}
      phase={phase}
      walkTime={anim.walkTime}
      shorts={shorts}
      bgmConfig={{
        track: getBgmTrackForSeries('expressions5'),
        enabled: bgmEnabled,
        audioEnabled,
        onToggle: () => setBgmEnabled((v) => !v),
        activeClass: 'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100',
        activeLabel: BGM_TRACK_LABELS[getBgmTrackForSeries('expressions5')].badge,
        title: BGM_TRACK_LABELS[getBgmTrackForSeries('expressions5')].title,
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
      getTokenSubText={(item) => getPredicate5ShortEn(predicate.id, item.slotId)}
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
            seriesPart: 5,
            isWalking: phase === 'walking',
            baseForm: predicate.baseForm,
            slotId: selectedItem.slotId,
            key: selectedItem.key,
            ruleBadge: selectedItem.ruleBadge,
            formula: selectedItem.formula,
            exampleSentence: selectedItem.exampleSentence,
            accentColorClass: 'text-violet-700',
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
        meaning: tWordMeaning(22, selectedItem.key, selectedItem.englishMeaning),
        romanization: romanizeKorean(selectedItem.pronunciation),
        cornerIcon: getPredicate5CornerIcon(predicate, selectedItem.slotId, anim.walkTime),
      }}
      backdropSlot={
        <Expression5Backdrop
          group={
            isCascadeActive && activeCascadeItem
              ? activeCascadeItem.group
              : phase === 'walking'
              ? 'guess_think'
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
          {/* 1. Meaning-matched situational prop behind text */}
          {actionT >= STEP_2_T && phase !== 'reveal' && (
            <g opacity={Math.min(1, (actionT - STEP_2_T) / 0.16)}>
              <Predicate5SituationPropSvg
                item={selectedItem}
                predicate={predicate}
                walkTime={anim.walkTime}
                actionT={actionT}
                aftermathT={phase === 'aftermath' ? anim.aftermathT : 0}
                isComplete={currentStep === 5}
              />
            </g>
          )}

          {/* 2. Brief pine board break when kicking '다' at Step 3 */}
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

          {/* 3. Full-stage character acting across open cyber runway */}
          {(() => {
            if (phase === 'reveal') return null;
            if (isActingSpecial) {
              const isGuessGroup =
                slotId === 'seems' || slotId === 'evidence' || slotId === 'might';
              const isLogicGroup =
                slotId === 'when_time' ||
                slotId === 'due_to' ||
                slotId === 'also_too' ||
                slotId === 'just_only';
              return (
                <g transform={`translate(${jollaX}, ${jollaY})`} onClick={toggleJollaPause} className="cursor-pointer">
                  <rect x="-48" y="-76" width="96" height="132" fill="transparent" />
                  {isGuessGroup && (
                    <GuessScannerJollamanSvg
                      walkTime={anim.walkTime}
                      callout={
                        slotId === 'seems'
                          ? `추측! ${selectedItem.key}`
                          : slotId === 'evidence'
                          ? `눈치! ${selectedItem.key}`
                          : `혹시! ${selectedItem.key}`
                      }
                      accentColor={selectedItem.color}
                      bgColor={selectedItem.pastelBg}
                      icon={selectedItem.emoji}
                    />
                  )}
                  {isLogicGroup && (
                    <LogicPointerJollamanSvg
                      walkTime={anim.walkTime}
                      callout={
                        slotId === 'when_time'
                          ? `순간! ${selectedItem.key}`
                          : slotId === 'due_to'
                          ? `이유! ${selectedItem.key}`
                          : slotId === 'also_too'
                          ? `플러스! ${selectedItem.key}`
                          : `오직! ${selectedItem.key}`
                      }
                      accentColor={selectedItem.color}
                      bgColor={selectedItem.pastelBg}
                      badgeEmoji={selectedItem.emoji}
                    />
                  )}
                  {!isGuessGroup && !isLogicGroup && (
                    <PowerUpDashJollamanSvg
                      walkTime={anim.walkTime}
                      callout={
                        slotId === 'become'
                          ? `변화! ${selectedItem.key}`
                          : slotId === 'the_more'
                          ? `레벨업! ${selectedItem.key}`
                          : `경향! ${selectedItem.key}`
                      }
                      accentColor={selectedItem.color}
                      bgColor={selectedItem.pastelBg}
                      badgeEmoji={selectedItem.emoji}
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
              </g>
            );
          })()}

          {/* 4. Raised Transparent Morph Board Letters & Top Step HUD */}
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

              {actionT >= STEP_2_T && displayEnding && (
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

      {/* Arc Reactor Burst when Iron J-man initiates takeoff */}
      {isCascadeActive && cState.touchTriggered && cState.touchBurstElapsed < 0.55 && (
        <g transform={`translate(${cState.startX}, ${GROUND_Y - 70})`} className="pointer-events-none">
          <SparkleBurstSvg
            color={predicate.themeColor}
            progress={Math.min(1, cState.touchBurstElapsed / 0.5)}
          />
        </g>
      )}

      {/* Cyan Repulsor Bursts hitting each sky bubble during Iron Cascade */}
      {isCascadeActive &&
        cState.boardBreaks.map((brk) => (
          <g key={brk.id} transform={`translate(${brk.x}, ${brk.y})`}>
            <IronRepulsorBurstSvg
              progress={brk.elapsed / 0.36}
              scale={brk.scale}
              showTag={brk.showTag}
            />
          </g>
        ))}

      {/* Iron Man Hero Cascade (Takeoff -> Repulsor Flight -> 3-Point Landing OR Normal Walking) */}
      {isCascadeActive ? (
        <g
          transform={`translate(${cascadeX}, ${cascadeY})`}
          onClick={toggleJollaPause}
          className="cursor-pointer"
        >
          {cascadeStep === 'salute' && (
            <JollamanIronTakeoffSvg
              walkTime={anim.walkTime}
              progress={Math.min(1, cState.elapsed / (expressionSlowListen ? 1.72 : 1.48))}
              baseForm={predicate.baseForm}
              accentColor={predicate.themeColor}
            />
          )}
          {(cascadeStep === 'leapTop' || cascadeStep === 'sliding') && (
            <JollamanIronFlySvg
              walkTime={anim.walkTime}
              kickPump={cascadeKickPump}
              showHitSpark={cascadeStep === 'sliding' && cState.elapsed < 0.16}
            />
          )}
          {cascadeStep === 'bow' && (
            <JollamanIronLandSvg
              elapsed={cState.elapsed}
              walkTime={anim.walkTime}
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
          />
        </g>
      ) : null}

      {/* Live Rapid-Read Shout Banner rendered last so text stays cleanly in front */}
      {isCascadeActive && cascadeStep === 'sliding' && activeCascadeItem && (
        <g
          transform={shorts.shortsAspect ? 'translate(346, 192)' : 'translate(575, 195)'}
          className="pointer-events-none"
        >
          <rect
            x={shorts.shortsAspect ? -106 : -168}
            y={shorts.shortsAspect ? -40 : -44}
            width={shorts.shortsAspect ? 212 : 336}
            height={shorts.shortsAspect ? 80 : 88}
            rx={shorts.shortsAspect ? 20 : 24}
            fill="#FFFFFF"
            fillOpacity="0.96"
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
                  ? 21
                  : 25
                : activeCascadeItem.key.length >= 8
                ? 22
                : activeCascadeItem.key.length >= 6
                ? 27
                : 34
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

export const JollamanExpression5Simulation: React.FC<JollamanExpression5SimulationProps> = ({
  audioEnabled = true,
}) => {
  const [activeVerbId, setActiveVerbId] = useState<Expression5PredicateId>(
    DEFAULT_EXPRESSION5_PREDICATE.id
  );
  const [verbResetTick, setVerbResetTick] = useState(0);
  const { cleanRecordMode, simpleWhiteShorts, studioOpen, stopAutoplay } = useShortsStudio();

  const activePredicate = useMemo(() => getExpression5PredicateById(activeVerbId), [activeVerbId]);
  const showVerbBar = !cleanRecordMode && !(simpleWhiteShorts && studioOpen);

  return (
    <div className="w-full max-w-[1200px] mx-auto flex flex-col font-body">
      {showVerbBar && (
        <div className="pb-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-[11px] font-black text-slate-500 tracking-wide uppercase mr-1">
              추측·변화 9종
            </span>
            {EXPRESSION5_PREDICATES.map((pred) => {
              const isSelected = pred.id === activeVerbId;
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

      <Expression5VerbStage
        key={`${activePredicate.id}-${verbResetTick}`}
        predicate={activePredicate}
        audioEnabled={audioEnabled}
      />
    </div>
  );
};
