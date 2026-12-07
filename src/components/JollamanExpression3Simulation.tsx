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
  DEFAULT_EXPRESSION3_PREDICATE,
  EXPRESSION3_PREDICATES,
  Expr3SlotId,
  Expression3Group,
  Expression3Item,
  Expression3PredicateId,
  Expression3PredicateSpec,
  getExpression3PredicateById,
} from '../constants/expressionPredicates3';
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
  JollamanSpiderRappelSvg,
  JollamanSpiderShootUpSvg,
  JollamanSpiderTangleBowSvg,
  SpiderScreenWebOverlaySvg,
  WebSplatBurstSvg,
} from './ExpressionHeroCascades';
import {
  DecideFlagJollamanSvg,
  getPredicate3CornerIcon,
  getPredicate3ShortEn,
  OopsShockJollamanSvg,
  PinkyPromiseJollamanSvg,
  PleaseBegTrayJollamanSvg,
  Predicate3SituationPropSvg,
  WowAmazedJollamanSvg,
} from './Expression3PredicateScenes';

const SEOUL_WEB_ANCHOR_X = 335;
const SEOUL_WEB_ANCHOR_Y = -32;

const SEOUL3_PALETTE: Record<
  Expression3Group,
  { skyTop: string; skyMid: string; skyBot: string; farBldg: string; midBldg: string; street: string; curb: string }
> = {
  request: {
    skyTop: '#1E3A8A',
    skyMid: '#3B82F6',
    skyBot: '#FDBA74',
    farBldg: '#93C5FD',
    midBldg: '#475569',
    street: '#334155',
    curb: '#E2E8F0',
  },
  timeExp: {
    skyTop: '#0369A1',
    skyMid: '#38BDF8',
    skyBot: '#E0F2FE',
    farBldg: '#7DD3FC',
    midBldg: '#475569',
    street: '#334155',
    curb: '#E0F2FE',
  },
  feeling: {
    skyTop: '#4C1D95',
    skyMid: '#8B5CF6',
    skyBot: '#FBCFE8',
    farBldg: '#C4B5FD',
    midBldg: '#3F3F46',
    street: '#334155',
    curb: '#F3E8FF',
  },
};

const SEOUL3_CLOUDS = [460, 690, 910];
const SEOUL3_MID_BUILDINGS = [
  { x: 786, y: 120, w: 66, h: 232, color: '#1E293B', win: '#FDE68A' },
  { x: 856, y: 158, w: 58, h: 194, color: '#334155', win: '#BAE6FD' },
  { x: 924, y: 84, w: 72, h: 268, color: '#1E293B', win: '#FEF08A' },
  { x: 405, y: 222, w: 64, h: 130, color: '#334155', win: '#E0F2FE' },
  { x: 642, y: 204, w: 72, h: 148, color: '#1E293B', win: '#FDE68A' },
];
const SEOUL3_ROAD_INDICES = Array.from({ length: 10 }, (_, i) => i);

const Expression3StaticSeoulSkyAndCity = React.memo<{ group: Expression3Group }>(({ group }) => {
  const p = SEOUL3_PALETTE[group];
  return (
    <>
      <defs>
        <linearGradient id={`p20SeoulSky-${group}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="56%" stopColor={p.skyMid} />
          <stop offset="100%" stopColor={p.skyBot} />
        </linearGradient>
      </defs>

      {/* Seoul Sky */}
      <rect x="-80" y="-80" width="1160" height="445" fill={`url(#p20SeoulSky-${group})`} />

      {/* Distant Namsan & Bukhansan Mountain Ridge */}
      <path
        d="M-60 352 L-60 286 Q180 240 420 282 T820 250 Q940 232 1060 278 L1060 352 Z"
        fill={p.farBldg}
        opacity="0.45"
      />
    </>
  );
});

const Expression3StaticForegroundCity = React.memo<{ group: Expression3Group }>(({ group }) => {
  const p = SEOUL3_PALETTE[group];
  return (
    <>
      {/* Iconic Namsan Seoul Tower structure (static tower, animated beacon is overlaid) */}
      <g transform="translate(768, 250)">
        <rect x="-5" y="-128" width="10" height="128" fill="#475569" opacity="0.72" />
        <polygon points="-14,-128 14,-128 11,-142 -11,-142" fill="#334155" opacity="0.82" />
        <rect x="-12" y="-148" width="24" height="6" rx="2" fill="#F43F5E" opacity="0.9" />
        <line x1="0" y1="-148" x2="0" y2="-186" stroke="#E2E8F0" strokeWidth="2.4" />
      </g>

      {/* Far-layer dense Seoul skyscrapers */}
      <g opacity="0.68" fill={p.midBldg}>
        <rect x="6" y="135" width="54" height="218" />
        <rect x="68" y="88" width="62" height="265" />
        <rect x="138" y="122" width="58" height="231" />
        <rect x="380" y="178" width="68" height="175" />
        <rect x="456" y="198" width="74" height="155" />
        <rect x="538" y="172" width="66" height="181" />
        <rect x="614" y="190" width="76" height="163" />
        <rect x="698" y="156" width="54" height="197" />
        <polygon points="884,352 908,18 922,18 946,352" />
        <rect x="954" y="112" width="62" height="241" />
      </g>

      {/* Right-side mid Seoul high-rises with lit office windows */}
      {SEOUL3_MID_BUILDINGS.map((b, bIdx) => (
        <g key={bIdx}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={b.color} stroke="#0F172A" strokeWidth="2" />
          <rect x={b.x + 6} y={b.y - 8} width={b.w * 0.45} height="8" fill="#475569" stroke="#0F172A" strokeWidth="1.5" />
          {Array.from({ length: Math.floor((b.h - 24) / 22) }).map((_, r) =>
            Array.from({ length: 3 }).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={b.x + 10 + c * ((b.w - 22) / 3)}
                y={b.y + 12 + r * 22}
                width={(b.w - 30) / 3}
                height="11"
                rx="1.5"
                fill={b.win}
                opacity={(r + c + bIdx) % 3 === 0 ? 0.35 : 0.85}
              />
            ))
          )}
        </g>
      ))}

      {/* Left-edge Seoul skyscrapers behind left bubbles */}
      <g>
        <rect x="12" y="62" width="84" height="290" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <rect x="104" y="106" width="76" height="246" fill="#334155" stroke="#0F172A" strokeWidth="2" />
      </g>

      {/* FLAGSHIP SEOUL SKYSCRAPER (x = 228..352, rooftop at y = -32) */}
      <g>
        <rect x="228" y="-32" width="124" height="384" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="236" y="-20" width="108" height="364" fill="#334155" opacity="0.72" />
        {Array.from({ length: 15 }).map((_, row) =>
          Array.from({ length: 4 }).map((__, col) => (
            <rect
              key={`anchor-${row}-${col}`}
              x={244 + col * 24}
              y={-10 + row * 24}
              width="16"
              height="14"
              rx="1.5"
              fill={row % 4 === 1 && col === 2 ? '#FDE047' : '#BAE6FD'}
              opacity={(row + col) % 3 === 0 ? 0.38 : 0.82}
            />
          ))
        )}
        <rect x="222" y="-37" width="136" height="9" rx="2" fill="#475569" stroke="#0F172A" strokeWidth="2" />
        <rect x="242" y="-50" width="54" height="14" rx="2" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
        <text x="269" y="-39" textAnchor="middle" fontSize="10" fontWeight="900" fill="#38BDF8">
          서울 빌딩
        </text>
        <rect x="328" y="-44" width="14" height="12" rx="2" fill="#64748B" stroke="#0F172A" strokeWidth="1.8" />
        <line x1="335" y1="-50" x2="335" y2="-44" stroke="#E2E8F0" strokeWidth="2.2" />
      </g>

      {/* Seoul City Asphalt Street & Sidewalk */}
      <rect x="-80" y="352" width="1160" height="200" fill={p.street} />
      <rect x="-80" y="366" width="1160" height="52" fill={p.curb} />
      <line x1="-80" y1="366" x2="1080" y2="366" stroke="#0F172A" strokeWidth="2.5" opacity="0.55" />
      <line x1="-80" y1="418" x2="1080" y2="418" stroke="#0F172A" strokeWidth="2.5" opacity="0.4" />
    </>
  );
});

export const Expression3Backdrop: React.FC<{
  group: Expression3Group;
  walkTime: number;
  scrollOffset: number;
}> = React.memo(({ group, walkTime, scrollOffset }) => {
  return (
    <g>
      <Expression3StaticSeoulSkyAndCity group={group} />

      {/* Soft Seoul clouds drifting gently behind skyline */}
      <g opacity="0.55">
        {SEOUL3_CLOUDS.map((cx, idx) => (
          <g
            key={cx}
            transform={`translate(${
              (((cx - scrollOffset * 0.08) % 1060 + 1060) % 1060) - 30 + Math.sin(walkTime * 0.4 + idx) * 6
            }, ${28 + (idx % 2) * 26})`}
          >
            <circle cx="-18" cy="6" r="14" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="20" fill="#FFFFFF" />
            <circle cx="20" cy="6" r="14" fill="#FFFFFF" />
          </g>
        ))}
      </g>

      <Expression3StaticForegroundCity group={group} />

      {/* Namsan Seoul Tower blinking beacon */}
      <circle cx="768" cy="62" r="3" fill="#EF4444" opacity={0.6 + Math.sin(walkTime * 5) * 0.4} />

      {/* Scrolling Seoul road dashed lane markings */}
      <g transform={`translate(${-(scrollOffset * 0.65) % 140}, 0)`}>
        {SEOUL3_ROAD_INDICES.map((i) => (
          <rect key={i} x={i * 140} y="462" width="76" height="8" rx="3" fill="#FACC15" opacity="0.85" />
        ))}
      </g>
    </g>
  );
});

interface JollamanExpression3SimulationProps {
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
 * Splits a Series-18 expression key into pre-merge ending cue and Step-4 blink-merge stem/ending pair
 * across all 9 predicates × 10 slots (handling regular, ㅏ-drop, ㄹ-drop, ㄷ-irreg, ㅂ-irreg, 르-irreg, and ㅣ→ㅕ).
 */
export function parseExpr3MorphParts(
  predId: Expression3PredicateId,
  stem: string,
  slotId: Expr3SlotId,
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

  let preEnding = cleanedEnd;
  let morphStem = stem;
  let morphEnding = cleanedEnd;

  switch (slotId) {
    case 'please':
      if (predId === 'juda') {
        preEnding = '세요';
        morphStem = '주';
        morphEnding = '세요';
      } else if (predId === 'dopda') {
        preEnding = '아 주세요';
        morphStem = '도와';
        morphEnding = '주세요';
      } else {
        const spaceIdx = key.indexOf(' ');
        morphStem = spaceIdx >= 0 ? key.slice(0, spaceIdx) : stem;
        morphEnding = spaceIdx >= 0 ? key.slice(spaceIdx + 1) : '주세요';
      }
      break;
    case 'promise':
      morphStem = key.slice(0, -2);
      morphEnding = '게요';
      break;
    case 'plan':
      morphStem = key.slice(0, -5);
      morphEnding = '려고 해요';
      break;
    case 'before':
      morphStem = key.slice(0, -4);
      morphEnding = '기 전에';
      break;
    case 'after':
      morphStem = key.slice(0, -3);
      morphEnding = '후에';
      break;
    case 'ever': {
      const spaceIdx = key.indexOf(' ');
      morphStem = spaceIdx >= 0 ? key.slice(0, spaceIdx) : stem;
      morphEnding = spaceIdx >= 0 ? key.slice(spaceIdx + 1) : '적 있어요';
      break;
    }
    case 'while':
      morphStem = key.slice(0, -2);
      morphEnding = '면서';
      break;
    case 'oops': {
      const spaceIdx = key.indexOf(' ');
      morphStem = spaceIdx >= 0 ? key.slice(0, spaceIdx) : stem;
      morphEnding = spaceIdx >= 0 ? key.slice(spaceIdx + 1) : '버렸어요';
      break;
    }
    case 'wow':
      morphStem = key.slice(0, -3);
      morphEnding = '네요!';
      break;
    case 'decide':
      morphStem = key.slice(0, -6);
      morphEnding = '기로 했어요';
      break;
  }

  return { preEnding, morphStem, morphEnding };
}

const Expression3VerbStage: React.FC<{
  predicate: Expression3PredicateSpec;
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
      { prefixLabel: '부탁·계획', keys: stageItems.slice(0, 3).map((it) => it.key) },
      { prefixLabel: '시간·경험', keys: stageItems.slice(3, 7).map((it) => it.key) },
      { prefixLabel: '감정·결심', keys: stageItems.slice(7, 10).map((it) => it.key) },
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
  } = useJollamanStageEngine<Expression3Item, string>({
    seriesNum: 20,
    seriesTitle: `18. J-표현맨 · 요청·감정 (${predicate.baseForm} ${stageItems.length}종)`,
    items: stageItems,
    audioEnabled,
    bgmTrack: getBgmTrackForSeries('expressions3'),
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
      if (audioOn && item.slotId === 'oops') {
        playCartoonSplat();
      }
    },
  });

  const getBubbleY = useCallback(
    (idx: number) => {
      const count = Math.max(1, stageItems.length - 1);
      const topY = shorts.shortsAspect ? 22 : 20;
      const botY = shorts.shortsAspect ? 444 : 466;
      return topY + (idx / count) * (botY - topY);
    },
    [stageItems.length, shorts.shortsAspect]
  );

  const getBubbleKickX = useCallback(
    (idx: number) => {
      const item = stageItems[idx] ?? stageItems[0];
      const subText = getPredicate3ShortEn(predicate.id, item.slotId);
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
        startBgm(getBgmTrackForSeries('expressions3'));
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
    (item: Expression3Item) => {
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
            if (saluteP >= 0.06 && c.saluteSfxStage < 1) {
              c.saluteSfxStage = 1;
              playCutePop();
            }
            if (saluteP >= 0.58 && c.saluteSfxStage < 2) {
              c.saluteSfxStage = 2;
              playCartoonSplat();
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
  const isActingSpecial =
    phase !== 'walking' &&
    actionT >= STEP_4_T &&
    (slotId === 'please' ||
      slotId === 'promise' ||
      slotId === 'oops' ||
      slotId === 'wow' ||
      slotId === 'decide');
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

  // Unrestricted ground stage acting travel (x: 340 -> 650)
  const getStageTravelX = (t: number, aftermathProg: number): number => {
    const walkStart = 340;
    if (t < 0.52) return walkStart;
    const p = Math.min(1, (t - 0.52) / 0.48);
    if (slotId === 'oops') {
      return walkStart + p * 255;
    }
    return walkStart + p * 280 + Math.min(1, aftermathProg / 0.35) * 35;
  };

  // Morph metrics at MORPH_Y = 144 (transparent background, zero white rectangle)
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

  const { preEnding, morphStem: rawMorphStem, morphEnding: rawMorphEnding } = parseExpr3MorphParts(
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
      ? 110
      : totalUnitLen <= 4.5
      ? 92
      : totalUnitLen <= 5.8
      ? 74
      : totalUnitLen <= 7.2
      ? 62
      : totalUnitLen <= 8.5
      ? 52
      : 46;
  const unitW = baseSize * 1.06;
  const combinedW = (stem.length + preEndingNoSpaceLen) * unitW;
  const leftEdgeX = morphCenterX - combinedW / 2;
  const stemX = leftEdgeX + (stem.length * unitW) / 2;
  const daX = leftEdgeX + stem.length * unitW + unitW / 2;

  const keyNoSpaceLen = selectedItem.key.replace(/\s+/g, '').length;
  const finalSize =
    keyNoSpaceLen <= 3
      ? 122
      : keyNoSpaceLen === 4
      ? 102
      : keyNoSpaceLen === 5
      ? 84
      : keyNoSpaceLen === 6
      ? 70
      : keyNoSpaceLen === 7
      ? 60
      : keyNoSpaceLen === 8
      ? 52
      : 46;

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
      jollaFaceMode = slotId === 'oops' ? 'panic' : 'happy';
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    const afterProgress = phase === 'aftermath' ? anim.aftermathT : 1;
    jollaX = getStageTravelX(1, afterProgress);
    jollaY = GROUND_Y - 52;
    jollaFaceMode = slotId === 'oops' ? 'panic' : 'happy';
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
      cascadeY = cState.fromY + (cState.toY - cState.fromY) * eased;
      cascadeKickPump = (cState.elapsed * 7.5) % 1;
    } else if (cascadeStep === 'sliding') {
      const slideP = Math.min(1, cState.elapsed / 0.07);
      const eased = 1 - Math.pow(1 - slideP, 2);
      cascadeX = cState.fromX + (cState.toX - cState.fromX) * eased;
      cascadeY = cState.fromY + (cState.toY - cState.fromY) * eased;
      cascadeKickPump = Math.min(1, cState.elapsed / 0.14);
    } else if (cascadeStep === 'bow') {
      const bowTargetX = shortsAspect ? 345 : 380;
      const t = cState.elapsed;
      if (t < 0.24) {
        const p = t / 0.24;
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
    2: `2단계: 회화 패턴 '${selectedItem.endingText}' 등장!`,
    3: `3단계: '다' 떼어내고 '${selectedItem.endingText}' 결합!`,
    4: `4단계: ${selectedItem.situationKo}`,
    5: `5단계 완성! "${selectedItem.exampleSentence}"`,
  };

  const revealSubtitle = tRevealSubtitle(
    20,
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
      ? `🕷️ 쉭! 천장으로 거미줄 발사! "${predicate.baseForm}!"`
      : cascadeStep === 'leapTop'
      ? `🕸️ 거미줄 타고 천장 출격! "${predicate.baseForm}!"`
      : cascadeStep === 'sliding' && activeCascadeItem
      ? `🕸️ 찰싹! 거미줄 명중! ${predicate.baseForm} → "${activeCascadeItem.key}!"`
      : `😜 거미줄 꽁꽁 해피엔딩! '${predicate.baseForm}' ${stageItems.length}종 마스터!`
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
      title={`18. J-표현맨 · 요청·감정 · ${predicate.baseForm} — ${predicate.englishBase}`}
      accentButtonClass="bg-rose-600 hover:bg-rose-700"
      stageBgClass="bg-rose-50"
      ariaLabel={`J-man ${predicate.baseForm} ${stageItems.length}종 감정·시간 표현 시뮬레이션 무대`}
      cameraViewBox={cameraViewBox}
      phase={phase}
      walkTime={anim.walkTime}
      shorts={shorts}
      bgmConfig={{
        track: getBgmTrackForSeries('expressions3'),
        enabled: bgmEnabled,
        audioEnabled,
        onToggle: () => setBgmEnabled((v) => !v),
        activeClass: 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100',
        activeLabel: BGM_TRACK_LABELS[getBgmTrackForSeries('expressions3')].badge,
        title: BGM_TRACK_LABELS[getBgmTrackForSeries('expressions3')].title,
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
      getTokenSubText={(item) => getPredicate3ShortEn(predicate.id, item.slotId)}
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
            seriesPart: 3,
            isWalking: phase === 'walking',
            baseForm: predicate.baseForm,
            slotId: selectedItem.slotId,
            key: selectedItem.key,
            ruleBadge: selectedItem.ruleBadge,
            formula: selectedItem.formula,
            exampleSentence: selectedItem.exampleSentence,
            accentColorClass: 'text-rose-700',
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
        meaning: tWordMeaning(20, selectedItem.key, selectedItem.englishMeaning),
        romanization: romanizeKorean(selectedItem.pronunciation),
        cornerIcon: getPredicate3CornerIcon(predicate, selectedItem.slotId, anim.walkTime),
      }}
      backdropSlot={
        <Expression3Backdrop
          group={
            isCascadeActive && activeCascadeItem
              ? activeCascadeItem.group
              : phase === 'walking'
              ? 'request'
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
              <Predicate3SituationPropSvg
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
                  {slotId === 'please' && (
                    <PleaseBegTrayJollamanSvg
                      walkTime={anim.walkTime}
                      callout={selectedItem.key}
                      emoji={predicate.emoji}
                    />
                  )}
                  {slotId === 'promise' && (
                    <PinkyPromiseJollamanSvg walkTime={anim.walkTime} callout={`약속! ${selectedItem.key}`} />
                  )}
                  {slotId === 'oops' && (
                    <OopsShockJollamanSvg walkTime={anim.walkTime} callout="어머나! 💥" />
                  )}
                  {slotId === 'wow' && (
                    <WowAmazedJollamanSvg walkTime={anim.walkTime} callout={`우와! ${selectedItem.key}`} />
                  )}
                  {slotId === 'decide' && (
                    <DecideFlagJollamanSvg walkTime={anim.walkTime} callout="결심 완료! 📅" />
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
                {slotId === 'before' && actionT >= STEP_4_T && (
                  <g transform="translate(0, -68)">
                    <rect x="-44" y="-12" width="88" height="22" rx="11" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.2" />
                    <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#92400E">
                      먼저! ⏪
                    </text>
                  </g>
                )}
                {slotId === 'after' && actionT >= STEP_4_T && (
                  <g transform="translate(0, -68)">
                    <rect x="-44" y="-12" width="88" height="22" rx="11" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2.2" />
                    <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#5B21B6">
                      그 다음! ⏩
                    </text>
                  </g>
                )}
                {slotId === 'ever' && actionT >= STEP_4_T && (
                  <g transform="translate(0, -68)">
                    <rect x="-48" y="-12" width="96" height="22" rx="11" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2.2" />
                    <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#115E59">
                      해 본 적! 🏆
                    </text>
                  </g>
                )}
                {slotId === 'while' && actionT >= STEP_4_T && (
                  <g transform="translate(0, -68)">
                    <rect x="-46" y="-12" width="92" height="22" rx="11" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
                    <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1E40AF">
                      동시에! 🔄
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

      {/* Spider-Man Web Splat Bursts during Intro Cascade */}
      {isCascadeActive &&
        cState.boardBreaks.map((brk) => (
          <g key={brk.id} transform={`translate(${brk.x}, ${brk.y})`}>
            <WebSplatBurstSvg
              progress={brk.elapsed / 0.36}
              scale={brk.scale}
              showTag={brk.showTag}
            />
          </g>
        ))}

      {/* J-man Character (Spider-Man Web Shoot -> Ceiling Rappel -> Web Tangle Bow OR Normal Walking) */}
      {isCascadeActive ? (
        <g
          transform={`translate(${cascadeX}, ${cascadeY})`}
          onClick={toggleJollaPause}
          className="cursor-pointer"
        >
          {cascadeStep === 'salute' && (
            <JollamanSpiderShootUpSvg
              walkTime={anim.walkTime}
              progress={Math.min(1, cState.elapsed / (expressionSlowListen ? 1.72 : 1.48))}
              baseForm={predicate.baseForm}
              accentColor={predicate.themeColor}
              webTargetDx={SEOUL_WEB_ANCHOR_X - cascadeX}
              webTargetDy={SEOUL_WEB_ANCHOR_Y - cascadeY}
            />
          )}
          {(cascadeStep === 'leapTop' || cascadeStep === 'sliding') && (
            <JollamanSpiderRappelSvg
              walkTime={anim.walkTime}
              kickPump={cascadeKickPump}
              showHitSpark={cascadeStep === 'sliding' && cState.elapsed < 0.16}
              webAnchorDx={SEOUL_WEB_ANCHOR_X - cascadeX}
              webAnchorDy={SEOUL_WEB_ANCHOR_Y - cascadeY}
            />
          )}
          {cascadeStep === 'bow' && (
            <JollamanSpiderTangleBowSvg
              elapsed={Math.max(0, cState.elapsed - 0.2)}
              accentColor={predicate.themeColor}
              webAnchorDx={SEOUL_WEB_ANCHOR_X - cascadeX}
              webAnchorDy={SEOUL_WEB_ANCHOR_Y - cascadeY}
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

      {/* Sticky screen-splat spider web fired directly toward the viewer camera */}
      {isCascadeActive && (() => {
        const saluteDur = expressionSlowListen ? 1.72 : 1.48;
        const saluteP = cState.elapsed / saluteDur;
        if (cascadeStep === 'salute' && saluteP < 0.60) return null;
        const appear = cascadeStep === 'salute' ? Math.min(1, (saluteP - 0.60) / 0.22) : 1;
        const opacity = cascadeStep === 'bow' ? Math.max(0, 0.9 * (1 - cState.elapsed / 0.95)) : 0.9;
        if (opacity <= 0.02) return null;
        return <SpiderScreenWebOverlaySvg appear={appear} opacity={opacity} />;
      })()}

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
                ? 23
                : activeCascadeItem.key.length >= 6
                ? 28
                : 35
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

export const JollamanExpression3Simulation: React.FC<JollamanExpression3SimulationProps> = ({
  audioEnabled = true,
}) => {
  const [activeVerbId, setActiveVerbId] = useState<Expression3PredicateId>(
    DEFAULT_EXPRESSION3_PREDICATE.id
  );
  const [verbResetTick, setVerbResetTick] = useState(0);
  const { cleanRecordMode, simpleWhiteShorts, studioOpen, stopAutoplay } = useShortsStudio();

  const activePredicate = useMemo(() => getExpression3PredicateById(activeVerbId), [activeVerbId]);
  const showVerbBar = !cleanRecordMode && !(simpleWhiteShorts && studioOpen);

  return (
    <div className="w-full max-w-[1200px] mx-auto flex flex-col font-body">
      {showVerbBar && (
        <div className="pb-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-[11px] font-black text-slate-500 tracking-wide uppercase mr-1">
              회화·감정 9종
            </span>
            {EXPRESSION3_PREDICATES.map((pred) => {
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

      <Expression3VerbStage
        key={`${activePredicate.id}-${verbResetTick}`}
        predicate={activePredicate}
        audioEnabled={audioEnabled}
      />
    </div>
  );
};
