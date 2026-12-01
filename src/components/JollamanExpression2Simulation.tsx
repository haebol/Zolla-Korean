import React, { useMemo, useRef, useState } from 'react';
import {
  cancelKoreanSpeech,
  playCartoonImpact,
  playCartoonSplat,
  playCutePop,
  playIrregularSfx,
  playIrregularStepSfx,
} from '../utils/audio';
import { useJollamanStageEngine } from '../hooks/useJollamanStageEngine';
import { JollamanStageShell, StageTabGroup } from './JollamanStageShell';
import { tRevealSubtitle, tWordMeaning } from '../utils/i18nSlot';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { getSeriesCornerIcon } from './JollamanFlashcardIcons';
import { useShortsStudio } from '../context/ShortsStudioContext';
import {
  DEFAULT_EXPRESSION2_PREDICATE,
  EXPRESSION2_PREDICATES,
  Expression2Group,
  Expression2Item,
  Expression2PredicateId,
  Expression2PredicateSpec,
  getExpression2PredicateById,
} from '../constants/expressionPredicates2';
import {
  CartoonHeartSvg,
  GiantHangulSvg,
  JollamanCharacterSvg,
  JollamanFaceMode,
  SpaceXRocketSvg,
  SparkleBurstSvg,
} from './JollamanSprites';
import { BuddyJollamanSvg } from './JollamanSprites3';
import { EmptyFridgeSvg } from './JollamanSprites7';
import { BlinkHighlightRingSvg, StepProgressHudSvg } from './JollamanSprites10';
import { ShatteredVasePedestalSvg, SpringGiftBoxSvg } from './JollamanSprites14';
import {
  CrystalFortuneOrbSvg,
  EvilBroccoliPlateSvg,
  FlippingCalendarPagesSvg,
  GiantStopHandStampSvg,
  RoyalCrownAndCarpetSvg,
} from './JollamanSprites15';

const Expression2Backdrop: React.FC<{
  group: Expression2Group;
  walkTime: number;
  scrollOffset: number;
}> = ({ group, walkTime, scrollOffset }) => {
  const palette: Record<
    Expression2Group,
    { skyTop: string; skyBot: string; hill: string; ground: string; path: string }
  > = {
    negative: {
      skyTop: '#FB7185',
      skyBot: '#FFF1F2',
      hill: '#FECDD3',
      ground: '#E11D48',
      path: '#FFE4E6',
    },
    ability: {
      skyTop: '#34D399',
      skyBot: '#ECFDF5',
      hill: '#A7F3D0',
      ground: '#059669',
      path: '#D1FAE5',
    },
    social: {
      skyTop: '#818CF8',
      skyBot: '#EEF2FF',
      hill: '#C7D2FE',
      ground: '#4F46E5',
      path: '#E0E7FF',
    },
  };
  const p = palette[group];

  return (
    <g>
      <defs>
        <linearGradient id={`p19Sky-${group}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="100%" stopColor={p.skyBot} />
        </linearGradient>
      </defs>
      <rect x="0" y="-80" width="1000" height="625" fill={`url(#p19Sky-${group})`} />
      <g opacity="0.82">
        {[175, 515, 855].map((cx, idx) => (
          <g
            key={cx}
            transform={`translate(${
              (((cx - scrollOffset * 0.14) % 1060 + 1060) % 1060) -
              30 +
              Math.sin(walkTime * 0.45 + idx) * 8
            }, ${126 + (idx % 2) * 16})`}
          >
            <circle cx="-22" cy="8" r="18" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="24" fill="#FFFFFF" />
            <circle cx="24" cy="8" r="18" fill="#FFFFFF" />
          </g>
        ))}
      </g>
      <g transform={`translate(${-(scrollOffset * 0.2) % 1000}, 0)`}>
        {[0, 1000].map((off) => (
          <path
            key={off}
            transform={`translate(${off}, 0)`}
            d="M0 348 Q260 282 560 338 T1000 326 L1000 368 L0 368 Z"
            fill={p.hill}
          />
        ))}
      </g>
      <rect x="0" y="352" width="1000" height="195" fill={p.ground} />
      <rect x="0" y="366" width="1000" height="52" fill={p.path} />
      <line x1="0" y1="366" x2="1000" y2="366" stroke="#334155" strokeWidth="2.5" opacity="0.45" />
      <line x1="0" y1="418" x2="1000" y2="418" stroke="#334155" strokeWidth="2" opacity="0.28" />
    </g>
  );
};

/**
 * Situational animated prop illustrating each of the 11 daily expression patterns (Negation · Ability · Social).
 */
const Expression2SituationPropSvg: React.FC<{
  item: Expression2Item;
  predicate: Expression2PredicateSpec;
  walkTime: number;
  actionT: number;
  isComplete: boolean;
}> = ({ item, predicate, walkTime, actionT, isComplete }) => {
  const pulse = 1 + Math.sin(walkTime * 5) * 0.06;
  const badgeText = item.propBadge;
  const badgeW = Math.max(128, Math.min(198, badgeText.length * 10.5 + 24));

  switch (item.slotId) {
    case 'neg_an':
      return (
        <g transform="translate(770, 305)">
          <EvilBroccoliPlateSvg kickedProgress={isComplete ? 0.55 : 0} />
          <rect
            x={-badgeW / 2}
            y="-132"
            width={badgeW}
            height="28"
            rx="8"
            fill="#FFF1F2"
            stroke="#E11D48"
            strokeWidth="3"
          />
          <text x="0" y="-114" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#E11D48">
            {badgeText}
          </text>
        </g>
      );

    case 'neg_mot':
      return (
        <g transform="translate(770, 305)">
          {predicate.partOfSpeech === '형용사' ? (
            <g transform={`translate(0, -14) scale(${pulse})`}>
              <circle cx="0" cy="-6" r="54" fill="#FFF7ED" stroke="#EA580C" strokeWidth="4" />
              <text x="0" y="12" textAnchor="middle" fontSize="48">
                {item.emoji}
              </text>
            </g>
          ) : (
            <ShatteredVasePedestalSvg broken={true} progress={1} />
          )}
          <rect
            x={-badgeW / 2}
            y="-132"
            width={badgeW}
            height="28"
            rx="8"
            fill="#FFF7ED"
            stroke="#EA580C"
            strokeWidth="3"
          />
          <text x="0" y="-114" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#EA580C">
            {badgeText}
          </text>
        </g>
      );

    case 'dont':
      return (
        <g transform={`translate(770, 300) scale(${isComplete ? 1.06 : 1})`}>
          <GiantStopHandStampSvg slammed={isComplete || actionT >= 0.4} />
          <rect
            x={-badgeW / 2}
            y="-130"
            width={badgeW}
            height="28"
            rx="8"
            fill="#FEF2F2"
            stroke="#DC2626"
            strokeWidth="3"
          />
          <text x="0" y="-112" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#DC2626">
            {badgeText}
          </text>
        </g>
      );

    case 'can': {
      const liftY = isComplete ? -18 - Math.sin(walkTime * 6) * 8 : 0;
      return (
        <g transform={`translate(770, ${288 + liftY})`}>
          <SpaceXRocketSvg firing={true} walkTime={walkTime} />
          <rect
            x={-badgeW / 2}
            y="-124"
            width={badgeW}
            height="28"
            rx="8"
            fill="#ECFDF5"
            stroke="#059669"
            strokeWidth="3"
          />
          <text x="0" y="-106" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#059669">
            {badgeText}
          </text>
        </g>
      );
    }

    case 'cant':
      return (
        <g transform="translate(770, 302)">
          <EmptyFridgeSvg isOpen={isComplete || actionT >= 0.35} walkTime={walkTime} />
          <rect
            x={-badgeW / 2}
            y="-132"
            width={badgeW}
            height="28"
            rx="8"
            fill="#F8FAFC"
            stroke="#475569"
            strokeWidth="3"
          />
          <text x="0" y="-114" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#334155">
            {badgeText}
          </text>
        </g>
      );

    case 'try':
      return (
        <g transform="translate(770, 308)">
          {predicate.partOfSpeech === '형용사' ? (
            <g transform={`translate(0, -14) scale(${pulse})`}>
              <circle cx="0" cy="-10" r="56" fill="#F0F9FF" stroke="#0284C7" strokeWidth="4" />
              <text x="0" y="10" textAnchor="middle" fontSize="50">
                {item.emoji}
              </text>
            </g>
          ) : (
            <SpringGiftBoxSvg sprung={isComplete || actionT >= 0.45} progress={actionT} />
          )}
          <rect
            x={-badgeW / 2}
            y="-134"
            width={badgeW}
            height="28"
            rx="8"
            fill="#F0F9FF"
            stroke="#0284C7"
            strokeWidth="3"
          />
          <text x="0" y="-116" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0284C7">
            {badgeText}
          </text>
        </g>
      );

    case 'must':
      return (
        <g transform="translate(770, 298)">
          <FlippingCalendarPagesSvg t={isComplete ? 1 : actionT} />
          <rect
            x={-badgeW / 2}
            y="-130"
            width={badgeW}
            height="28"
            rx="8"
            fill="#F5F3FF"
            stroke="#7C3AED"
            strokeWidth="3"
          />
          <text x="0" y="-112" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#7C3AED">
            {badgeText}
          </text>
        </g>
      );

    case 'may':
      return (
        <g transform="translate(770, 316)">
          <g transform="translate(0, -18) scale(1.22)">
            <RoyalCrownAndCarpetSvg />
          </g>
          <rect
            x={-badgeW / 2}
            y="-132"
            width={badgeW}
            height="28"
            rx="8"
            fill="#F0FDF4"
            stroke="#16A34A"
            strokeWidth="3"
          />
          <text x="0" y="-114" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#15803D">
            {badgeText}
          </text>
        </g>
      );

    case 'shall':
      return (
        <g transform="translate(770, 314)">
          <g transform={`translate(0, ${-Math.abs(Math.sin(walkTime * 6)) * 12}) scale(-1, 1)`}>
            <BuddyJollamanSvg walkTime={walkTime} isWalking={true} hugging={isComplete} />
          </g>
          <rect
            x={-badgeW / 2}
            y="-142"
            width={badgeW}
            height="30"
            rx="10"
            fill="#FFFBEB"
            stroke="#D97706"
            strokeWidth="3"
          />
          <text x="0" y="-122" textAnchor="middle" fontSize="14" fontWeight="900" fill="#B45309">
            {badgeText}
          </text>
        </g>
      );

    case 'wanna':
      return (
        <g transform={`translate(770, 278) scale(${pulse})`}>
          <ellipse cx="0" cy="-14" rx="88" ry="52" fill="#FFFFFF" stroke="#EC4899" strokeWidth="4" />
          <circle cx="-68" cy="44" r="14" fill="#FFFFFF" stroke="#EC4899" strokeWidth="3" />
          <circle cx="-90" cy="64" r="8" fill="#FFFFFF" stroke="#EC4899" strokeWidth="2.5" />
          <g transform="translate(-38, -16)">
            <CartoonHeartSvg size={1.1} color="#EC4899" stroke="#831843" />
          </g>
          <text x="20" y="-8" textAnchor="middle" fontSize="18" fontWeight="900" fill="#BE185D">
            {predicate.baseForm}!
          </text>
          <rect
            x={-badgeW / 2}
            y="-94"
            width={badgeW}
            height="28"
            rx="8"
            fill="#FDF2F8"
            stroke="#EC4899"
            strokeWidth="2.5"
          />
          <text x="0" y="-76" textAnchor="middle" fontSize="13" fontWeight="900" fill="#EC4899">
            {badgeText}
          </text>
        </g>
      );

    case 'context':
      return (
        <g transform="translate(770, 295)">
          <CrystalFortuneOrbSvg walkTime={walkTime + actionT} />
          <rect
            x={-badgeW / 2}
            y="-130"
            width={badgeW}
            height="28"
            rx="8"
            fill="#EEF2FF"
            stroke="#4F46E5"
            strokeWidth="3"
          />
          <text x="0" y="-112" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#4338CA">
            {badgeText}
          </text>
        </g>
      );
  }
};

interface JollamanExpression2SimulationProps {
  audioEnabled?: boolean;
}

const LEFT_EDGE_X = 95;
const RIGHT_EDGE_X = 875;
const ACTION_SPOT_X = 200;
const GROUND_Y = 368;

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

const Expression2VerbStage: React.FC<{
  predicate: Expression2PredicateSpec;
  audioEnabled: boolean;
}> = ({ predicate, audioEnabled }) => {
  const stepSfxRef = useRef<{ key: string | null; maxStep: number }>({
    key: null,
    maxStep: 0,
  });

  const tabGroups = useMemo<StageTabGroup<string>[]>(() => {
    const items = predicate.items;
    return [
      { prefixLabel: '부정·금지', keys: items.slice(0, 3).map((it) => it.key) },
      { prefixLabel: '가능·의무', keys: items.slice(3, 7).map((it) => it.key) },
      { prefixLabel: '허락·제안', keys: items.slice(7, 11).map((it) => it.key) },
    ];
  }, [predicate]);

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
    seriesTitle: `17. J-표현맨 2 (${predicate.baseForm} 11종)`,
    items: predicate.items,
    audioEnabled,
    bgmTrack: 'memeShorts',
    initialWalkX: 160,
    leftEdgeX: LEFT_EDGE_X,
    rightEdgeX: RIGHT_EDGE_X,
    actionSpotX: ACTION_SPOT_X,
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
    getTargetStartX: () => ACTION_SPOT_X,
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
      if (audioOn && (item.slotId === 'dont' || item.slotId === 'neg_mot')) {
        playCartoonSplat();
      }
    },
  });

  const actionT = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
  const currentStep = getCurrentStep(phase, actionT);

  const isKickingDash = phase === 'action' && actionT >= STEP_3_T && actionT < 0.52;
  const isWalkingMotion = phase === 'walking' || phase === 'approaching';
  const legSwing = isWalkingMotion ? Math.sin(walkCycle) * 18 : 0;
  const armSwing = isWalkingMotion ? Math.sin(walkCycle + Math.PI) * 16 : 0;
  const bounceY = isWalkingMotion ? Math.abs(Math.sin(walkCycle)) * 4 : 0;

  let jollaX = anim.walkX;
  let jollaY = GROUND_Y - 52 - bounceY;
  let jollaRot = 0;
  const jollaFacing = phase === 'walking' ? anim.walkDir : 1;
  let jollaFaceMode: JollamanFaceMode = 'happy';

  if (phase === 'action') {
    const t = anim.actionT;
    if (t < STEP_2_T) {
      jollaX = ACTION_SPOT_X;
      jollaY = GROUND_Y - 52;
      jollaFaceMode = 'happy';
    } else if (t < STEP_3_T) {
      const windP = (t - STEP_2_T) / (STEP_3_T - STEP_2_T);
      jollaX = ACTION_SPOT_X - Math.sin(windP * Math.PI) * 24;
      jollaY = GROUND_Y - 52;
      jollaRot = -Math.sin(windP * Math.PI) * 10;
      jollaFaceMode = 'happy';
    } else if (isKickingDash) {
      const daKickX = 430;
      if (t < 0.43) {
        const dash = (t - STEP_3_T) / (0.43 - STEP_3_T);
        jollaX = ACTION_SPOT_X + dash * (daKickX - ACTION_SPOT_X);
        jollaY = GROUND_Y - 52 - Math.sin(dash * Math.PI) * 58;
        jollaRot = dash * 16;
      } else {
        const back = (t - 0.43) / (0.52 - 0.43);
        jollaX = daKickX - back * (daKickX - ACTION_SPOT_X);
        jollaY = GROUND_Y - 52 - Math.sin(back * Math.PI) * 30;
        jollaRot = (1 - back) * 12;
      }
      jollaFaceMode = 'panic';
    } else if (t < STEP_5_T) {
      jollaX = ACTION_SPOT_X;
      jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 14)) * 9;
      jollaFaceMode = 'happy';
    } else {
      const celP = Math.min(1, (t - STEP_5_T) / (1 - STEP_5_T));
      jollaX = ACTION_SPOT_X;
      jollaY = GROUND_Y - 52 - Math.sin(celP * Math.PI) * 42;
      jollaRot = Math.sin(celP * Math.PI * 2) * 8;
      jollaFaceMode = 'happy';
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    jollaX = ACTION_SPOT_X;
    jollaY = GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 6)) * 10;
    jollaFaceMode = 'happy';
  }

  const cameraFocusX =
    phase === 'action' || phase === 'aftermath' ? Math.max(jollaX, 480) : jollaX;
  const cameraViewBox = shorts.computeViewBox(cameraFocusX, jollaY);

  const stepHudTextMap: Record<1 | 2 | 3 | 4 | 5, string> = {
    1: `1단계: 기본형 '${predicate.baseForm}' 출발!`,
    2: `2단계: 생활 패턴 '${selectedItem.endingText}' 등장!`,
    3: `3단계: '다' 떼어내고 '${selectedItem.key}' 변신!`,
    4: `4단계: ${selectedItem.situationKo}`,
    5: `5단계 완성! "${selectedItem.exampleSentence}"`,
  };

  const revealSubtitle = tRevealSubtitle(
    19,
    selectedItem.key,
    `${selectedItem.ruleBadge} · ${selectedItem.exampleSentence}`
  );

  const isBlinkStep = phase === 'action' && actionT >= STEP_4_T && actionT < STEP_5_T;
  const blinkOn = isBlinkStep ? Math.floor((actionT - STEP_4_T) * 28) % 2 === 0 : false;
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

  const keyLen = selectedItem.key.length;
  const resultFontSize = keyLen >= 8 ? 44 : keyLen >= 6 ? 52 : keyLen === 5 ? 64 : 76;
  const stemFontSize = predicate.stem.length >= 2 ? 104 : 142;

  const endLen = selectedItem.endingText.length;
  const endBoxHalfW = endLen >= 9 ? 116 : endLen >= 6 ? 104 : endLen >= 4 ? 90 : 68;

  return (
    <JollamanStageShell
      icon={predicate.emoji}
      title={`17. J-표현맨 2 · ${predicate.baseForm} (생활 표현)`}
      accentButtonClass="bg-rose-600 hover:bg-rose-700"
      stageBgClass="bg-rose-50"
      ariaLabel={`J-man ${predicate.baseForm} 11종 생활 표현 시뮬레이션 무대`}
      cameraViewBox={cameraViewBox}
      phase={phase}
      walkTime={anim.walkTime}
      shorts={shorts}
      bgmConfig={{
        track: 'memeShorts',
        enabled: bgmEnabled,
        audioEnabled,
        onToggle: () => setBgmEnabled((v) => !v),
        activeClass: 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100',
        activeLabel: '🎵 표현2 BGM 켜짐',
        title: '배경음악 켜기/끄기',
      }}
      items={predicate.items}
      selectedItem={selectedItem}
      learnedKeys={learnedKeys}
      getKey={(item) => item.key}
      getSkyX={(item) => item.skyX}
      getSkyY={(item) => item.skyY}
      getColor={(item) => item.color}
      skyTokenStyle="pill"
      pillWidth={146}
      pillHeight={38}
      getTokenText={(item) => item.skyLabel}
      getTabLabel={(item) => item.tabLabel}
      tabGroups={tabGroups}
      onSelectItem={handleItemClick}
      onResetToWalking={resetToWalking}
      captionBarWidth={660}
      walkingHint={`하늘의 '${predicate.baseForm}' 생활 표현 11종 (안·못·금지·가능·의무·허락·제안)을 눌러보세요!`}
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
        meaning: tWordMeaning(
          19,
          selectedItem.key,
          `${selectedItem.englishMeaning} · "${selectedItem.exampleSentence}"`
        ),
        romanization: romanizeKorean(selectedItem.pronunciation),
        cornerIcon: getSeriesCornerIcon(19, selectedItem.slotId, anim.walkTime),
      }}
      backdropSlot={
        <Expression2Backdrop
          group={phase === 'walking' ? 'negative' : selectedItem.group}
          walkTime={anim.walkTime}
          scrollOffset={anim.worldScrollX}
        />
      }
    >
      {phase !== 'walking' && (
        <g opacity={phase === 'approaching' ? Math.min(1, anim.objectAppear * 1.25) : 1}>
          <StepProgressHudSvg
            step={currentStep}
            stepText={stepHudTextMap[currentStep]}
            accentColor={selectedItem.color}
            centerX={490}
            y={136}
          />

          {/* Left/Center Expression Morph Board (x: 320..595) */}
          {currentStep < 5 ? (
            <g transform={`translate(450, 260) scale(${verbPopScale}) translate(-450, -260)`}>
              {/* Predicate Stem */}
              <g transform={`translate(${predicate.stem.length >= 2 ? 344 : 360}, 260)`}>
                <GiantHangulSvg text={predicate.stem} size={stemFontSize} fill="#1E293B" />
              </g>

              {/* '-다' kicked away at Step 3 */}
              {kickP < 0.96 && (
                <g
                  transform={`translate(${465 + kickP * 380}, ${
                    260 - kickP * 220 + kickP * kickP * 85
                  }) rotate(${kickP * 680})`}
                  opacity={1 - kickP}
                >
                  <GiantHangulSvg text="다" size={142} fill="#64748B" />
                </g>
              )}

              {/* Flying expression pattern card */}
              {actionT >= STEP_2_T && (
                <g
                  transform={`translate(${600 - endingEnterP * 90 - attachP * 35}, ${
                    260 - Math.sin(endingEnterP * Math.PI) * 24 * (actionT < STEP_3_T ? 1 : 0)
                  }) scale(${0.7 + endingEnterP * 0.3})`}
                >
                  {isBlinkStep && (
                    <BlinkHighlightRingSvg
                      blinkOn={blinkOn}
                      color={selectedItem.color}
                      rx={endBoxHalfW - 2}
                      ry={46}
                    />
                  )}
                  <rect
                    x={-endBoxHalfW}
                    y="-36"
                    width={endBoxHalfW * 2}
                    height="72"
                    rx="18"
                    fill="#FFFFFF"
                    stroke={selectedItem.color}
                    strokeWidth="4.5"
                  />
                  <text
                    x="0"
                    y="10"
                    textAnchor="middle"
                    fontSize={endLen >= 9 ? 22 : endLen >= 6 ? 26 : endLen >= 4 ? 30 : 38}
                    fontWeight="900"
                    fill={selectedItem.color}
                  >
                    {selectedItem.endingText}
                  </text>
                </g>
              )}
            </g>
          ) : (
            <g>
              <g transform="translate(465, 250)">
                <SparkleBurstSvg color={selectedItem.color} progress={anim.aftermathT} />
              </g>
              <g transform={`translate(465, 245) scale(${completePop}) translate(-465, -245)`}>
                <rect
                  x="260"
                  y="185"
                  width="410"
                  height="112"
                  rx="22"
                  fill="#FFFFFF"
                  stroke={selectedItem.color}
                  strokeWidth="5"
                />
                <text
                  x="465"
                  y="244"
                  textAnchor="middle"
                  fontSize={resultFontSize}
                  fontWeight="900"
                  fill={selectedItem.color}
                >
                  {selectedItem.key}
                </text>
                <text
                  x="465"
                  y="282"
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="900"
                  fill="#0F172A"
                >
                  “{selectedItem.exampleSentence}”
                </text>
              </g>
            </g>
          )}

          {/* Right Situational Drama Visual Scene (Steps 2~5) */}
          {actionT >= STEP_2_T && (
            <g opacity={Math.min(1, (actionT - STEP_2_T) / 0.16)}>
              <Expression2SituationPropSvg
                item={selectedItem}
                predicate={predicate}
                walkTime={anim.walkTime}
                actionT={actionT}
                isComplete={currentStep === 5}
              />
            </g>
          )}
        </g>
      )}

      {/* J-man Character */}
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
    </JollamanStageShell>
  );
};

export const JollamanExpression2Simulation: React.FC<JollamanExpression2SimulationProps> = ({
  audioEnabled = true,
}) => {
  const [activeVerbId, setActiveVerbId] = useState<Expression2PredicateId>(
    DEFAULT_EXPRESSION2_PREDICATE.id
  );
  const { cleanRecordMode, simpleWhiteShorts, studioOpen } = useShortsStudio();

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
                    playCutePop();
                    setActiveVerbId(pred.id);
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
            <span>{activePredicate.ruleHint}</span>
          </div>
        </div>
      )}

      <Expression2VerbStage
        key={activePredicate.id}
        predicate={activePredicate}
        audioEnabled={audioEnabled}
      />
    </div>
  );
};
