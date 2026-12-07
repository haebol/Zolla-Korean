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
  DEFAULT_EXPRESSION4_PREDICATE,
  EXPRESSION4_PREDICATES,
  Expr4SlotId,
  Expression4Group,
  Expression4Item,
  Expression4PredicateId,
  Expression4PredicateSpec,
  getExpression4PredicateById,
} from '../constants/expressionPredicates4';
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
  JollamanStrangePortalDropSvg,
  JollamanStrangePortalLandSvg,
  JollamanStrangePortalOpenSvg,
  MysticPortalBurstSvg,
} from './ExpressionHeroCascades';
import {
  ChoiceForkJollamanSvg,
  ContrastBalanceJollamanSvg,
  FormalSaluteMicJollamanSvg,
  getPredicate4CornerIcon,
  getPredicate4ShortEn,
  Predicate4SituationPropSvg,
  ThinkReasonJollamanSvg,
  TransformWizardJollamanSvg,
} from './Expression4PredicateScenes';

const SANCTUM4_PALETTE: Record<
  Expression4Group,
  { skyTop: string; skyMid: string; skyBot: string; aura: string; floor: string; path: string }
> = {
  connective: {
    skyTop: '#0F0728',
    skyMid: '#1E1B4B',
    skyBot: '#4C1D95',
    aura: '#38BDF8',
    floor: '#312E81',
    path: '#DDD6FE',
  },
  ending: {
    skyTop: '#13072E',
    skyMid: '#312E81',
    skyBot: '#5B21B6',
    aura: '#F59E0B',
    floor: '#3730A3',
    path: '#E0E7FF',
  },
  transform: {
    skyTop: '#1A0B2E',
    skyMid: '#4C1D95',
    skyBot: '#7C2D12',
    aura: '#F97316',
    floor: '#4338CA',
    path: '#FEF3C7',
  },
};

const SANCTUM4_MANDALAS = [
  { x: 348, y: 58, r: 44, dir: 1 },
  { x: 804, y: 66, r: 52, dir: -1 },
];
const SANCTUM4_EMBERS = [230, 390, 490, 650, 740, 880, 955];
const SANCTUM4_TILE_INDICES = Array.from({ length: 12 }, (_, idx) => idx);

const Expression4StaticSanctumSkyAndFloor = React.memo<{ group: Expression4Group }>(({ group }) => {
  const p = SANCTUM4_PALETTE[group];
  return (
    <>
      <defs>
        <linearGradient id={`p21MagicSky-${group}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="56%" stopColor={p.skyMid} />
          <stop offset="100%" stopColor={p.skyBot} />
        </linearGradient>
        <radialGradient id={`p21SanctumGlow-${group}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.45" />
          <stop offset="45%" stopColor={p.aura} stopOpacity="0.24" />
          <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Deep Mystic Multiverse Dimension Backdrop */}
      <rect x="-80" y="-80" width="1160" height="445" fill={`url(#p21MagicSky-${group})`} />

      {/* Glowing Dimensional Aurora & Sanctum Ambient Halo */}
      <circle cx="570" cy="150" r="245" fill={`url(#p21SanctumGlow-${group})`} />

      {/* Iconic Doctor Strange Sanctum Sanctorum Circular Rose Window Seal */}
      <g transform="translate(570, 146)" opacity="0.42">
        <circle cx="0" cy="0" r="102" fill="#0F172A" fillOpacity="0.45" stroke="#F59E0B" strokeWidth="4" />
        <circle cx="0" cy="0" r="88" fill="none" stroke="#FDE047" strokeWidth="2" strokeDasharray="8 6" />
        <path d="M-88 0 Q0 -44 88 0" fill="none" stroke="#F59E0B" strokeWidth="3.5" />
        <path d="M-88 0 Q0 44 88 0" fill="none" stroke="#F59E0B" strokeWidth="3.5" />
        <path d="M0 -88 Q-44 0 0 88" fill="none" stroke="#F59E0B" strokeWidth="3.5" />
        <path d="M0 -88 Q44 0 0 88" fill="none" stroke="#F59E0B" strokeWidth="3.5" />
        <circle cx="0" cy="0" r="24" fill="none" stroke="#FEF08A" strokeWidth="2.5" />
      </g>

      {/* Static Tilted Mirror Dimension Prism Fragments */}
      <g opacity="0.34" stroke="#FDE047" strokeWidth="1.6">
        <polygon points="180,260 250,210 295,245 225,295" fill="#4338CA" />
        <polygon points="780,248 860,204 920,252 835,298" fill="#5B21B6" />
      </g>

      {/* Floating Arcane Temple Ground & Luminous Astral Walkway */}
      <rect x="-80" y="352" width="1160" height="200" fill={p.floor} />
      <rect x="-80" y="366" width="1160" height="52" fill={p.path} />
      <line x1="-80" y1="352" x2="1080" y2="352" stroke="#F59E0B" strokeWidth="3" opacity="0.82" />
      <line x1="-80" y1="366" x2="1080" y2="366" stroke="#4338CA" strokeWidth="2.5" opacity="0.65" />
      <line x1="-80" y1="418" x2="1080" y2="418" stroke="#4338CA" strokeWidth="2.5" opacity="0.45" />
    </>
  );
});

export const Expression4Backdrop: React.FC<{
  group: Expression4Group;
  walkTime: number;
  scrollOffset: number;
}> = React.memo(({ group, walkTime, scrollOffset }) => {
  const spinSlow = walkTime * 16;
  const floatA = Math.sin(walkTime * 1.4) * 7;
  const floatB = Math.cos(walkTime * 1.2) * 8;

  return (
    <g>
      <Expression4StaticSanctumSkyAndFloor group={group} />

      {/* Floating Mirror-Dimension Geometric Arches */}
      <g opacity="0.34" stroke="#FDE047" strokeWidth="1.6">
        <g transform={`translate(275, ${102 + floatA}) rotate(${-14 + Math.sin(walkTime * 0.6) * 3})`}>
          <polygon points="0,-54 44,-16 28,48 -28,48 -44,-16" fill="#312E81" />
          <polygon points="0,-36 28,-8 18,32 -18,32 -28,-8" fill="#1E1B4B" />
        </g>
        <g transform={`translate(882, ${120 + floatB}) rotate(${18 + Math.cos(walkTime * 0.5) * 3})`}>
          <polygon points="0,-60 48,-18 32,52 -32,52 -48,-18" fill="#4C1D95" />
          <polygon points="0,-38 30,-10 20,34 -20,34 -30,-10" fill="#1E1B4B" />
        </g>
      </g>

      {/* Spinning Golden Eldritch Mandala Rings floating in sky */}
      {SANCTUM4_MANDALAS.map((m, idx) => (
        <g
          key={idx}
          transform={`translate(${m.x}, ${m.y + (idx === 0 ? floatA * 0.6 : floatB * 0.6)}) rotate(${spinSlow * m.dir})`}
          opacity="0.58"
        >
          <circle cx="0" cy="0" r={m.r} fill="none" stroke="#F97316" strokeWidth="2.6" />
          <circle cx="0" cy="0" r={m.r * 0.78} fill="none" stroke="#FACC15" strokeWidth="1.6" strokeDasharray="5 4" />
          <rect x={-m.r * 0.62} y={-m.r * 0.62} width={m.r * 1.24} height={m.r * 1.24} fill="none" stroke="#FDBA74" strokeWidth="1.4" />
          <rect
            x={-m.r * 0.62}
            y={-m.r * 0.62}
            width={m.r * 1.24}
            height={m.r * 1.24}
            transform="rotate(45)"
            fill="none"
            stroke="#FDE047"
            strokeWidth="1.4"
          />
        </g>
      ))}

      {/* Drifting Floating Mystic Ember Motes */}
      {SANCTUM4_EMBERS.map((mx, i) => {
        const my = 40 + ((i * 53 - walkTime * 22) % 270 + 270) % 270;
        return (
          <circle
            key={mx}
            cx={mx + Math.sin(walkTime * 1.6 + i) * 10}
            cy={my}
            r={i % 2 === 0 ? 3 : 2}
            fill={i % 3 === 0 ? '#38BDF8' : '#FDE047'}
            opacity="0.72"
          />
        );
      })}

      {/* Scrolling Mystic Tile Diamonds & Golden Runic Borders */}
      <g transform={`translate(${-(scrollOffset * 0.45) % 120}, 0)`} opacity="0.42">
        {SANCTUM4_TILE_INDICES.map((idx) => {
          const sx = idx * 120;
          return (
            <g key={idx}>
              <polygon
                points={`${sx},374 ${sx + 24},392 ${sx},410 ${sx - 24},392`}
                fill="none"
                stroke="#7C3AED"
                strokeWidth="1.8"
              />
              <circle cx={sx} cy="392" r="3" fill="#F59E0B" />
              <line x1={sx} y1="418" x2={sx - 30} y2="545" stroke="#FACC15" strokeWidth="1.4" opacity="0.55" />
            </g>
          );
        })}
      </g>
    </g>
  );
});

interface JollamanExpression4SimulationProps {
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
 * Splits a Series-19 expression key into pre-merge ending cue and Step-4 blink-merge stem/ending pair
 * across all 9 predicates × 10 slots (연결어미 3 · 종결어미 4 · 문장 변형 3, including ㄹ-drop 웁니다/우는, ㅂ-irreg 추운, -ㅂ니다).
 */
export function parseExpr4MorphParts(
  predId: Expression4PredicateId,
  stem: string,
  slotId: Expr4SlotId,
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

  if (slotId === 'formal') {
    if (key.endsWith('습니다')) {
      preEnding = '습니다';
      morphStem = key.slice(0, -3);
      morphEnding = '습니다';
    } else {
      preEnding = 'ㅂ니다';
      morphStem = key.slice(0, -2);
      morphEnding = '니다';
    }
    return { preEnding, morphStem, morphEnding };
  }

  if (slotId === 'adj_tr') {
    if (predId === 'ulda') {
      return { preEnding: '는', morphStem: '우', morphEnding: '는' };
    }
    if (predId === 'keuda') {
      return { preEnding: 'ㄴ', morphStem: '큰', morphEnding: '' };
    }
    if (predId === 'bappeuda') {
      return { preEnding: 'ㄴ', morphStem: '바', morphEnding: '쁜' };
    }
    if (predId === 'chupda') {
      return { preEnding: 'ㄴ', morphStem: '추', morphEnding: '운' };
    }
    return { preEnding: '는', morphStem: stem, morphEnding: '는' };
  }

  morphStem = stem;
  morphEnding = key.slice(stem.length) || cleanedEnd;
  preEnding = morphEnding;
  return { preEnding, morphStem, morphEnding };
}

const Expression4VerbStage: React.FC<{
  predicate: Expression4PredicateSpec;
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
      { prefixLabel: '연결어미', keys: stageItems.slice(0, 3).map((it) => it.key) },
      { prefixLabel: '종결어미', keys: stageItems.slice(3, 7).map((it) => it.key) },
      { prefixLabel: '문장 변형', keys: stageItems.slice(7, 10).map((it) => it.key) },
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
  } = useJollamanStageEngine<Expression4Item, string>({
    seriesNum: 21,
    seriesTitle: `19. J-표현맨 · 연결표현 (${predicate.baseForm} ${stageItems.length}종)`,
    items: stageItems,
    audioEnabled,
    bgmTrack: getBgmTrackForSeries('expressions4'),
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
      const subText = getPredicate4ShortEn(predicate.id, item.slotId);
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
        startBgm(getBgmTrackForSeries('expressions4'));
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
    (item: Expression4Item) => {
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
          if (audioEnabledRef.current && saluteP >= 0.45 && c.saluteSfxStage < 1) {
            c.saluteSfxStage = 1;
            playIrregularStepSfx('blink');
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
    (slotId === 'but' ||
      slotId === 'or' ||
      slotId === 'formal' ||
      slotId === 'reason_fin' ||
      slotId === 'guess_fin' ||
      slotId === 'noun_tr' ||
      slotId === 'adj_tr' ||
      slotId === 'adv_tr');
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
    if (slotId === 'confirm_fin') {
      return walkStart + p * 270 + Math.min(1, aftermathProg / 0.3) * 20;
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

  const { preEnding, morphStem: rawMorphStem, morphEnding: rawMorphEnding } = parseExpr4MorphParts(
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
      jollaFaceMode = slotId === 'but' ? 'dizzy' : 'happy';
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    const afterProgress = phase === 'aftermath' ? anim.aftermathT : 1;
    jollaX = getStageTravelX(1, afterProgress);
    jollaY = GROUND_Y - 52;
    jollaFaceMode = slotId === 'but' ? 'dizzy' : 'happy';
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
      // Doctor Strange teleports directly out of an upper mystic portal above bubble 0!
      const dur = expressionSlowListen ? 0.14 : 0.09;
      const p = Math.min(1, cState.elapsed / dur);
      const eased = 1 - Math.pow(1 - p, 2);
      cascadeX = cState.toX;
      cascadeY = (cState.toY - 56) + 56 * eased;
      cascadeKickPump = (cState.elapsed * 7.5) % 1;
    } else if (cascadeStep === 'sliding') {
      const slideP = Math.min(1, cState.elapsed / 0.07);
      const eased = 1 - Math.pow(1 - slideP, 2);
      cascadeX = cState.fromX + (cState.toX - cState.fromX) * eased;
      cascadeY = cState.fromY + (cState.toY - cState.fromY) * eased;
      cascadeKickPump = Math.min(1, cState.elapsed / 0.14);
    } else if (cascadeStep === 'bow') {
      // Steps cleanly out of a ground mystic portal inside stage view!
      cascadeX = shortsAspect ? 345 : 380;
      cascadeY = GROUND_Y - 52;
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
    2: `2단계: 새 어미 '${selectedItem.endingText}' 등장!`,
    3: `3단계: '다' 떼어내고 '${selectedItem.endingText}' 결합!`,
    4: `4단계: ${selectedItem.situationKo}`,
    5: `5단계 완성! "${selectedItem.exampleSentence}"`,
  };

  const revealSubtitle = tRevealSubtitle(
    21,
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
      ? `🌀 마법진 회전! 차원 포탈 오픈! "${predicate.baseForm}!"`
      : cascadeStep === 'leapTop'
      ? `✨ 상단 포탈 소환! 차원 이동 출격!`
      : cascadeStep === 'sliding' && activeCascadeItem
      ? `🌀 마법 각인! ${predicate.baseForm} → "${activeCascadeItem.key}!"`
      : `🧙‍♂️ 마법 망토 착지! '${predicate.baseForm}' 연결표현 완료!`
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
      title={`19. J-표현맨 · 연결표현 · ${predicate.baseForm} — ${predicate.englishBase}`}
      accentButtonClass="bg-indigo-600 hover:bg-indigo-700"
      stageBgClass="bg-indigo-50"
      ariaLabel={`J-man ${predicate.baseForm} 연결표현 ${stageItems.length}종 시뮬레이션 무대`}
      cameraViewBox={cameraViewBox}
      phase={phase}
      walkTime={anim.walkTime}
      shorts={shorts}
      bgmConfig={{
        track: getBgmTrackForSeries('expressions4'),
        enabled: bgmEnabled,
        audioEnabled,
        onToggle: () => setBgmEnabled((v) => !v),
        activeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100',
        activeLabel: BGM_TRACK_LABELS[getBgmTrackForSeries('expressions4')].badge,
        title: BGM_TRACK_LABELS[getBgmTrackForSeries('expressions4')].title,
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
      getTokenSubText={(item) => getPredicate4ShortEn(predicate.id, item.slotId)}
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
            seriesPart: 4,
            isWalking: phase === 'walking',
            baseForm: predicate.baseForm,
            slotId: selectedItem.slotId,
            key: selectedItem.key,
            ruleBadge: selectedItem.ruleBadge,
            formula: selectedItem.formula,
            exampleSentence: selectedItem.exampleSentence,
            accentColorClass: 'text-amber-700',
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
        meaning: tWordMeaning(21, selectedItem.key, selectedItem.englishMeaning),
        romanization: romanizeKorean(selectedItem.pronunciation),
        cornerIcon: getPredicate4CornerIcon(predicate, selectedItem.slotId, anim.walkTime),
      }}
      backdropSlot={
        <Expression4Backdrop
          group={
            isCascadeActive && activeCascadeItem
              ? activeCascadeItem.group
              : phase === 'walking'
              ? 'connective'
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
              <Predicate4SituationPropSvg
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
                  {slotId === 'but' && (
                    <ContrastBalanceJollamanSvg walkTime={anim.walkTime} callout={`반전! ${selectedItem.key}`} />
                  )}
                  {slotId === 'or' && (
                    <ChoiceForkJollamanSvg walkTime={anim.walkTime} callout={`둘 중 하나! ${selectedItem.key}`} />
                  )}
                  {slotId === 'formal' && (
                    <FormalSaluteMicJollamanSvg walkTime={anim.walkTime} callout={`격식! ${selectedItem.key}`} />
                  )}
                  {slotId === 'reason_fin' && (
                    <ThinkReasonJollamanSvg
                      walkTime={anim.walkTime}
                      callout={`이유! ${selectedItem.key}`}
                      accentColor="#7C3AED"
                      bgColor="#F5F3FF"
                      icon="💡"
                    />
                  )}
                  {slotId === 'guess_fin' && (
                    <ThinkReasonJollamanSvg
                      walkTime={anim.walkTime}
                      callout={`추측! ${selectedItem.key}`}
                      accentColor="#0D9488"
                      bgColor="#F0FDFA"
                      icon="🔮"
                    />
                  )}
                  {slotId === 'noun_tr' && (
                    <TransformWizardJollamanSvg
                      walkTime={anim.walkTime}
                      callout={`명사 변신! ${selectedItem.key}`}
                      accentColor="#EA580C"
                      bgColor="#FFF7ED"
                      wandEmoji="📦"
                    />
                  )}
                  {slotId === 'adj_tr' && (
                    <TransformWizardJollamanSvg
                      walkTime={anim.walkTime}
                      callout={`명사 꾸미기! ${selectedItem.key}`}
                      accentColor="#2563EB"
                      bgColor="#EFF6FF"
                      wandEmoji="🏷️"
                    />
                  )}
                  {slotId === 'adv_tr' && (
                    <TransformWizardJollamanSvg
                      walkTime={anim.walkTime}
                      callout={`부사 변신! ${selectedItem.key}`}
                      accentColor="#16A34A"
                      bgColor="#F0FDF4"
                      wandEmoji="✨"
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
                {slotId === 'then' && actionT >= STEP_4_T && (
                  <g transform="translate(0, -68)">
                    <rect x="-46" y="-12" width="92" height="22" rx="11" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.2" />
                    <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#92400E">
                      전환! 🔄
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

      {/* Golden Hero Spark Burst when starting the Proud Salute */}
      {isCascadeActive && cState.touchTriggered && cState.touchBurstElapsed < 0.55 && (
        <g transform={`translate(${cState.startX}, ${GROUND_Y - 70})`} className="pointer-events-none">
          <SparkleBurstSvg
            color={predicate.themeColor}
            progress={Math.min(1, cState.touchBurstElapsed / 0.5)}
          />
        </g>
      )}

      {/* Doctor Strange Mystic Portal Bursts during Intro Cascade */}
      {isCascadeActive &&
        cState.boardBreaks.map((brk) => (
          <g key={brk.id} transform={`translate(${brk.x}, ${brk.y})`}>
            <MysticPortalBurstSvg
              progress={brk.elapsed / 0.36}
              scale={brk.scale}
              showTag={brk.showTag}
            />
          </g>
        ))}

      {/* J-man Character (Doctor Strange Portal Open -> Top Portal Drop -> Levitation Landing OR Normal Walking) */}
      {isCascadeActive ? (
        <g
          transform={`translate(${cascadeX}, ${cascadeY})`}
          onClick={toggleJollaPause}
          className="cursor-pointer"
        >
          {cascadeStep === 'salute' && (
            <JollamanStrangePortalOpenSvg
              walkTime={anim.walkTime}
              progress={Math.min(1, cState.elapsed / (expressionSlowListen ? 1.72 : 1.48))}
              baseForm={predicate.baseForm}
              accentColor={predicate.themeColor}
            />
          )}
          {(cascadeStep === 'leapTop' || cascadeStep === 'sliding') && (
            <JollamanStrangePortalDropSvg
              walkTime={anim.walkTime}
              kickPump={cascadeKickPump}
              showHitSpark={cascadeStep === 'sliding' && cState.elapsed < 0.16}
            />
          )}
          {cascadeStep === 'bow' && (
            <JollamanStrangePortalLandSvg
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

export const JollamanExpression4Simulation: React.FC<JollamanExpression4SimulationProps> = ({
  audioEnabled = true,
}) => {
  const [activeVerbId, setActiveVerbId] = useState<Expression4PredicateId>(
    DEFAULT_EXPRESSION4_PREDICATE.id
  );
  const [verbResetTick, setVerbResetTick] = useState(0);
  const { cleanRecordMode, simpleWhiteShorts, studioOpen, stopAutoplay } = useShortsStudio();

  const activePredicate = useMemo(() => getExpression4PredicateById(activeVerbId), [activeVerbId]);
  const showVerbBar = !cleanRecordMode && !(simpleWhiteShorts && studioOpen);

  return (
    <div className="w-full max-w-[1200px] mx-auto flex flex-col font-body">
      {showVerbBar && (
        <div className="pb-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-[11px] font-black text-slate-500 tracking-wide uppercase mr-1">
              연결표현 9종
            </span>
            {EXPRESSION4_PREDICATES.map((pred) => {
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

      <Expression4VerbStage
        key={`${activePredicate.id}-${verbResetTick}`}
        predicate={activePredicate}
        audioEnabled={audioEnabled}
      />
    </div>
  );
};
