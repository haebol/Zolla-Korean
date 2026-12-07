import React, { useRef } from 'react';
import {
  BGM_TRACK_LABELS,
  playCartoonImpact,
  playCartoonSplat,
  playAdditionSfx,
  playIrregularSfx,
  playIrregularStepSfx,
} from '../utils/audio';
import { getBgmTrackForSeries } from '../constants/seriesCatalog';
import { useJollamanStageEngine } from '../hooks/useJollamanStageEngine';
import { JollamanStageShell } from './JollamanStageShell';
import { tRevealSubtitle, tWordMeaning } from '../utils/i18nSlot';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { getSeriesCornerIcon } from './JollamanFlashcardIcons';

const SERIES10_MEANINGS: Record<IrregularKey, string> = {
  춥다: 'It is cold',
  듣다: 'To listen',
  짓다: 'To build',
  부르다: 'To call / sing',
  파랗다: 'It is blue',
  푸르다: 'Lush & Blue',
  푸다: 'To scoop out',
};
import { JollamanCharacterSvg, JollamanFaceMode } from './JollamanSprites';
import { GiantHangulSvg } from './JollamanSprites8';
import {
  IrregularKey,
  IrregularBackdrop,
  IceCrackShardsSvg,
  BoomingSpeakerSvg,
  ToyHammerSvg,
  BluePaintSplashSvg,
  BlinkHighlightRingSvg,
  SparkleBurstSvg,
  StepProgressHudSvg,
} from './JollamanSprites10';
import { SesameLeafSvg } from './JollamanSprites11';
import { useI18n } from '../context/I18nContext';
import {
  IrregularJollaWearableSvg,
  IrregularStageIllustrationSvg,
  VerbGrammarTipText,
} from './VerbActionIllustrations';

export interface IrregularItem {
  key: IrregularKey;
  skyLabel: string;
  ruleBadge: string;
  endingText: string;
  completedWord: string;
  blinkDesc: string;
  resultDisplay: string;
  pronunciation: string;
  ttsReveal: string;
  color: string;
  skyX: number;
  skyY: number;
}

export const IRREGULAR_ITEMS: IrregularItem[] = [
  {
    key: '춥다',
    skyLabel: '춥다',
    ruleBadge: 'ㅂ불규칙',
    endingText: '어요',
    completedWord: '추워요',
    blinkDesc: "받침 'ㅂ'이 '우'로 바뀌고 '-어요' 결합!",
    resultDisplay: '춥다 → 추워요',
    pronunciation: '추워요',
    ttsReveal: '춥다, 추워요!',
    color: '#0284C7',
    skyX: 98,
    skyY: 60,
  },
  {
    key: '듣다',
    skyLabel: '듣다',
    ruleBadge: 'ㄷ불규칙',
    endingText: '어요',
    completedWord: '들어요',
    blinkDesc: "받침 'ㄷ'이 'ㄹ'로 변신!",
    resultDisplay: '듣다 → 들어요',
    pronunciation: '들어요',
    ttsReveal: '듣다, 들어요!',
    color: '#D97706',
    skyX: 232,
    skyY: 84,
  },
  {
    key: '짓다',
    skyLabel: '짓다',
    ruleBadge: 'ㅅ불규칙',
    endingText: '어요',
    completedWord: '지어요',
    blinkDesc: "받침 'ㅅ'이 사라지고 '-어요' 결합!",
    resultDisplay: '짓다 → 지어요',
    pronunciation: '지어요',
    ttsReveal: '짓다, 지어요!',
    color: '#059669',
    skyX: 366,
    skyY: 60,
  },
  {
    key: '부르다',
    skyLabel: '부르다',
    ruleBadge: '르불규칙',
    endingText: '어요',
    completedWord: '불러요',
    blinkDesc: "'르'가 'ㄹ+라/러'로 변신!",
    resultDisplay: '부르다 → 불러요',
    pronunciation: '불러요',
    ttsReveal: '부르다, 불러요!',
    color: '#E11D48',
    skyX: 500,
    skyY: 84,
  },
  {
    key: '파랗다',
    skyLabel: '파랗다',
    ruleBadge: 'ㅎ불규칙',
    endingText: '아요',
    completedWord: '파래요',
    blinkDesc: "받침 'ㅎ'이 사라지고 '애'로 변신!",
    resultDisplay: '파랗다 → 파래요',
    pronunciation: '파래요',
    ttsReveal: '파랗다, 파래요!',
    color: '#2563EB',
    skyX: 634,
    skyY: 60,
  },
  {
    key: '푸르다',
    skyLabel: '푸르다',
    ruleBadge: '러불규칙',
    endingText: '어',
    completedWord: '푸르러',
    blinkDesc: "'푸르' 뒤 어미 '어'가 '러'로 변신!",
    resultDisplay: '푸르다 → 푸르러',
    pronunciation: '푸르러',
    ttsReveal: '푸르다, 푸르러!',
    color: '#0D9488',
    skyX: 768,
    skyY: 84,
  },
  {
    key: '푸다',
    skyLabel: '푸다',
    ruleBadge: '우불규칙',
    endingText: '어',
    completedWord: '퍼',
    blinkDesc: "어간 모음 'ㅜ'가 탈락하고 '어'와 결합!",
    resultDisplay: '푸다 → 퍼',
    pronunciation: '퍼',
    ttsReveal: '푸다, 퍼!',
    color: '#0EA5E9',
    skyX: 902,
    skyY: 60,
  },
];

interface JollamanIrregularSimulationProps {
  audioEnabled?: boolean;
}

const LEFT_EDGE_X = 95;
const RIGHT_EDGE_X = 875;
const ACTION_SPOT_X = 240;
const GROUND_Y = 368;

const STEP_2_T = 0.16;
const STEP_3_T = 0.34;
const STEP_4_T = 0.54;
const STEP_5_T = 0.84;

const getActionDuration = (key: IrregularKey): number => {
  if (key === '부르다' || key === '푸르다') return 4.8;
  return 4.6;
};

const getCurrentStep = (phase: string, t: number): 1 | 2 | 3 | 4 | 5 => {
  if (phase === 'approaching') return 1;
  if (phase === 'aftermath' || phase === 'reveal') return 5;
  if (t < STEP_2_T) return 1;
  if (t < STEP_3_T) return 2;
  if (t < STEP_4_T) return 3;
  if (t < STEP_5_T) return 4;
  return 5;
};

export const JollamanIrregularSimulation: React.FC<JollamanIrregularSimulationProps> = ({
  audioEnabled = true,
}) => {
  const { lang } = useI18n();
  const stepSfxRef = useRef<{ key: IrregularKey | null; maxStep: number }>({
    key: null,
    maxStep: 0,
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
  } = useJollamanStageEngine<IrregularItem, IrregularKey>({
    seriesNum: 10,
    seriesTitle: '12. J-활용맨 2 (불규칙 7종)',
    items: IRREGULAR_ITEMS,
    audioEnabled,
    bgmTrack: getBgmTrackForSeries('irregular'),
    initialWalkX: 180,
    leftEdgeX: LEFT_EDGE_X,
    rightEdgeX: RIGHT_EDGE_X,
    actionSpotX: ACTION_SPOT_X,
    approachDuration: 0.8,
    scrollSpeedOnApproach: 320,
    aftermathAnimMaxDur: 1.35,
    alwaysResetWalkX: true,
    playPopOnSelect: true,
    getKey: (item) => item.key,
    getLabel: (item) => item.resultDisplay,
    getBadge: (item) => item.ruleBadge,
    getAccentColor: (item) => item.color,
    getCaption: (item) => `${item.ruleBadge} · ${item.resultDisplay}`,
    getSpeakText: (item) => item.ttsReveal,
    getActionDuration: (item) => getActionDuration(item.key),
    getTargetStartX: () => ACTION_SPOT_X,
    onSelectPreHook: (item) => {
      stepSfxRef.current = { key: item.key, maxStep: 0 };
    },
    onStartAction: (item, audioOn) => {
      stepSfxRef.current = { key: item.key, maxStep: 1 };
      if (audioOn) {
        playIrregularStepSfx('verbEnter');
      }
    },
    onActionProgress: (item, t, { audioEnabled: audioOn }) => {
      const tracker = stepSfxRef.current;
      if (tracker.key !== item.key) return;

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
          if (item.key === '푸르다') {
            playAdditionSfx('reoIrreg');
          } else if (item.key === '푸다') {
            playAdditionSfx('uDrop');
          } else {
            const sfxMap: Record<
              '춥다' | '듣다' | '짓다' | '부르다' | '파랗다',
              'bIrreg' | 'dIrreg' | 'sIrreg' | 'reuIrreg' | 'hIrreg'
            > = {
              춥다: 'bIrreg',
              듣다: 'dIrreg',
              짓다: 'sIrreg',
              부르다: 'reuIrreg',
              파랗다: 'hIrreg',
            };
            playIrregularSfx(sfxMap[item.key]);
          }
          playIrregularStepSfx('complete');
        }
      }
    },
    onAftermathStart: (item, audioOn) => {
      if (audioOn && (item.key === '파랗다' || item.key === '푸다')) {
        playCartoonSplat();
      }
    },
  });

  const activeKey = selectedItem.key;
  const actionT =
    phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
  const currentStep = getCurrentStep(phase, actionT);

  const isKickingDash = phase === 'action' && actionT >= STEP_3_T && actionT < 0.52;
  const isWalkingMotion = phase === 'walking' || phase === 'approaching';
  const legSwing = isWalkingMotion ? Math.sin(walkCycle) * 18 : 0;
  const armSwing = isWalkingMotion ? Math.sin(walkCycle + Math.PI) * 16 : 0;
  const bounceY = isWalkingMotion ? Math.abs(Math.sin(walkCycle)) * 4 : 0;

  let jollaX = anim.walkX;
  let jollaY = GROUND_Y - 52 - bounceY;
  let jollaRot = 0;
  let jollaScaleY = 1;
  const jollaFacing = phase === 'walking' ? anim.walkDir : 1;
  let jollaFaceMode: JollamanFaceMode = 'happy';

  if (phase === 'action') {
    const t = anim.actionT;
    if (t < STEP_2_T) {
      // Step 1: Dictionary verb appears — act out verb mood immediately!
      jollaX = ACTION_SPOT_X;
      jollaY = GROUND_Y - 52;
      if (activeKey === '춥다') {
        jollaX = ACTION_SPOT_X + Math.sin(t * 95) * 4.5;
        jollaY = GROUND_Y - 47;
        jollaScaleY = 0.91;
        jollaFaceMode = 'frozenCube';
      } else if (activeKey === '듣다') {
        jollaRot = -10;
        jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 20)) * 5;
      } else if (activeKey === '짓다') {
        jollaRot = -6;
        jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 16)) * 6;
      } else if (activeKey === '부르다') {
        jollaRot = -8;
      } else if (activeKey === '파랗다') {
        jollaRot = Math.sin(t * 14) * 8;
      } else if (activeKey === '푸르다') {
        jollaRot = Math.sin(t * 12) * 10;
        jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 12)) * 6;
      } else if (activeKey === '푸다') {
        jollaRot = 12;
      }
    } else if (t < STEP_3_T) {
      // Step 2: Ending enters from right, Jollaman winds up while holding verb character!
      const windP = (t - STEP_2_T) / (STEP_3_T - STEP_2_T);
      jollaX = ACTION_SPOT_X - Math.sin(windP * Math.PI) * 26;
      jollaY = GROUND_Y - 52;
      jollaRot = -Math.sin(windP * Math.PI) * 10;
      if (activeKey === '춥다') {
        jollaX += Math.sin(t * 105) * 4;
        jollaY = GROUND_Y - 47;
        jollaScaleY = 0.91;
        jollaFaceMode = 'frozenCube';
      }
    } else if (isKickingDash) {
      // Step 3: Jollaman leaps & kicks '다' out, then hops back cleanly!
      const daKickX =
        activeKey === '부르다' || activeKey === '파랗다' || activeKey === '푸르다'
          ? 490
          : 460;
      if (t < 0.43) {
        const dash = (t - STEP_3_T) / (0.43 - STEP_3_T);
        jollaX = ACTION_SPOT_X + dash * (daKickX - ACTION_SPOT_X);
        jollaY = GROUND_Y - 52 - Math.sin(dash * Math.PI) * 62;
        jollaRot = dash * 18;
      } else {
        const back = (t - 0.43) / (0.52 - 0.43);
        jollaX = daKickX - back * (daKickX - ACTION_SPOT_X);
        jollaY = GROUND_Y - 52 - Math.sin(back * Math.PI) * 34;
        jollaRot = (1 - back) * 14;
      }
      jollaFaceMode = activeKey === '춥다' ? 'frozenCube' : 'panic';
    } else if (t < STEP_5_T) {
      // Step 4: Expressive verb performance during irregular transformation!
      jollaX = ACTION_SPOT_X;
      if (activeKey === '춥다') {
        if (t < 0.7) {
          jollaX = ACTION_SPOT_X + Math.sin(t * 115) * 5.5;
          jollaY = GROUND_Y - 46;
          jollaScaleY = 0.9;
          jollaFaceMode = 'frozenCube';
        } else {
          const thawP = (t - 0.7) / (STEP_5_T - 0.7);
          jollaX = ACTION_SPOT_X + thawP * 10;
          jollaY = GROUND_Y - 52 - Math.sin(thawP * Math.PI) * 26;
          jollaRot = 7;
          jollaFaceMode = 'happy';
        }
      } else if (activeKey === '듣다') {
        jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 22)) * 8;
        jollaRot = -11 + Math.sin(t * 24) * 6;
      } else if (activeKey === '짓다') {
        jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 20)) * 7;
        jollaRot = Math.sin(t * 22) * 14 - 4;
        jollaScaleY = 0.95 + Math.cos(t * 22) * 0.04;
      } else if (activeKey === '부르다') {
        jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 18)) * 9;
        jollaRot = -12 + Math.sin(t * 18) * 5;
      } else if (activeKey === '파랗다') {
        jollaX = ACTION_SPOT_X + Math.sin(t * 14) * 14;
        jollaY = GROUND_Y - 52 - Math.abs(Math.cos(t * 14)) * 8;
        jollaRot = Math.cos(t * 14) * 12;
      } else if (activeKey === '푸르다') {
        jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 16)) * 14;
        jollaRot = Math.sin(t * 16) * 12;
      } else if (activeKey === '푸다') {
        const scoopDip = t < 0.68 ? Math.sin(((t - 0.52) / 0.16) * Math.PI) : 0;
        const liftUp = t >= 0.68 ? Math.sin(((t - 0.68) / (STEP_5_T - 0.68)) * Math.PI) : 0;
        jollaRot = scoopDip * 18 - liftUp * 10;
        jollaY = GROUND_Y - 52 + scoopDip * 6 - liftUp * 14;
      }
    } else {
      // Step 5: Completed verb celebration tailored to each meaning!
      const celP = Math.min(1, (t - STEP_5_T) / (1 - STEP_5_T));
      const jump = Math.sin(celP * Math.PI) * 46;
      jollaX = activeKey === '춥다' ? ACTION_SPOT_X + 10 : ACTION_SPOT_X;
      jollaY = GROUND_Y - 52 - jump;
      jollaRot =
        activeKey === '춥다'
          ? 7
          : activeKey === '부르다'
          ? -8 + Math.sin(celP * Math.PI * 2) * 8
          : Math.sin(celP * Math.PI * 2) * 10;
      jollaFaceMode = 'happy';
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    jollaX = activeKey === '춥다' ? ACTION_SPOT_X + 10 : ACTION_SPOT_X;
    jollaY = GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 6)) * 10;
    jollaRot =
      activeKey === '춥다'
        ? 7
        : activeKey === '듣다' || activeKey === '푸르다'
        ? Math.sin(anim.walkTime * 7) * 9
        : 0;
    jollaFaceMode = 'happy';
  }

  const cameraFocusX =
    phase === 'action' || phase === 'aftermath'
      ? Math.max(jollaX, 435)
      : jollaX;
  const cameraViewBox = shorts.computeViewBox(cameraFocusX, jollaY);

  const stepHudTextMap: Record<1 | 2 | 3 | 4 | 5, string> = {
    1: `1단계: 기본형 '${selectedItem.key}' 등장!`,
    2: `2단계: 어미 '${selectedItem.endingText}' 등장!`,
    3: `3단계: '다' 쫓아내고 '${selectedItem.endingText}' 결합!`,
    4: `4단계: ${selectedItem.blinkDesc}`,
    5: `5단계: '${selectedItem.completedWord}' 완전 완성!!`,
  };

  const revealSubtitle = tRevealSubtitle(
    10,
    selectedItem.key,
    `${selectedItem.ruleBadge} · ${selectedItem.resultDisplay}`
  );

  // Clean blink cadence during Step 4 (t = 0.54 .. 0.84)
  const isBlinkStep = phase === 'action' && actionT >= STEP_4_T && actionT < STEP_5_T;
  const blinkPhase = isBlinkStep ? (actionT - STEP_4_T) / (STEP_5_T - STEP_4_T) : actionT >= STEP_5_T ? 1 : 0;
  const blinkOn = isBlinkStep ? Math.floor((actionT - STEP_4_T) * 28) % 2 === 0 : false;

  // Step 1 appearance scale
  const verbPopScale =
    phase === 'approaching'
      ? 0.55 + anim.objectAppear * 0.45
      : phase === 'action' && actionT < 0.08
      ? 1 + Math.sin((actionT / 0.08) * Math.PI) * 0.14
      : 1;

  // Step 2 incoming ending position progress
  const endingEnterP =
    actionT < STEP_2_T
      ? 0
      : actionT < STEP_3_T
      ? 1 - Math.pow(1 - Math.min(1, (actionT - STEP_2_T) / 0.13), 3)
      : 1;

  // Step 3 kick & attach progress
  const kickP =
    actionT < STEP_3_T ? 0 : Math.min(1, (actionT - STEP_3_T) / 0.17);
  const attachP =
    actionT < STEP_3_T + 0.03
      ? 0
      : Math.min(1, (actionT - (STEP_3_T + 0.03)) / 0.14);

  // Step 5 completion bounce
  const completePop =
    actionT >= STEP_5_T
      ? 1 + Math.sin(Math.min(1, (actionT - STEP_5_T) / 0.14) * Math.PI) * 0.18
      : 1;

  // Reusable blinking wrapper for changing stem/ending/batchim parts
  const renderBlinkingGlyph = (
    text: string,
    x: number,
    y: number,
    size: number,
    baseColor: string,
    ringRx = 42,
    ringRy = 42,
    extraOpacity = 1
  ) => {
    const scale = blinkOn ? 1.13 : 0.96;
    const fill = blinkOn ? '#EA580C' : baseColor;
    const stroke = blinkOn ? '#FEF08A' : '#FFFFFF';
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={extraOpacity}>
        <BlinkHighlightRingSvg blinkOn={blinkOn} color={baseColor} rx={ringRx} ry={ringRy} />
        <g opacity={blinkOn ? 1 : 0.36}>
          <GiantHangulSvg text={text} size={size} fill={fill} stroke={stroke} strokeWidth={10} />
        </g>
      </g>
    );
  };

  return (
    <JollamanStageShell
      icon="🧩"
      title="12. J-활용맨 2 (불규칙 7종)"
      accentButtonClass="bg-indigo-600 hover:bg-indigo-700"
      stageBgClass="bg-indigo-50"
      ariaLabel="J-man 12 불규칙 활용 2D 시뮬레이션 무대"
      cameraViewBox={cameraViewBox}
      phase={phase}
      walkTime={anim.walkTime}
      shorts={shorts}
      bgmConfig={{
        track: getBgmTrackForSeries('irregular'),
        enabled: bgmEnabled,
        audioEnabled,
        onToggle: () => setBgmEnabled((v) => !v),
        activeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100',
        activeLabel: BGM_TRACK_LABELS[getBgmTrackForSeries('irregular')].badge,
        title: BGM_TRACK_LABELS[getBgmTrackForSeries('irregular')].title,
      }}
      items={IRREGULAR_ITEMS}
      selectedItem={selectedItem}
      learnedKeys={learnedKeys}
      getKey={(item) => item.key}
      getSkyX={(item) => item.skyX}
      getSkyY={(item) => item.skyY}
      getColor={(item) => item.color}
      skyTokenStyle="pill"
      pillWidth={92}
      pillHeight={48}
      getTokenText={(item) => item.skyLabel}
      onSelectItem={handleItemClick}
      onResetToWalking={resetToWalking}
      hideComicBubble={true}
      captionBarWidth={640}
      walkingHint="하늘의 불규칙 용언 (춥다 ~ 푸다)을 눌러 5단계 변신을 보세요!"
      activeCaption={
        phase === 'action' || phase === 'approaching'
          ? `${selectedItem.ruleBadge} · ${stepHudTextMap[currentStep]}`
          : `${selectedItem.resultDisplay} · [${selectedItem.pronunciation}] (${selectedItem.ruleBadge})`
      }
      revealAriaLabel={`${selectedItem.resultDisplay} 학습 화면`}
      revealGlyph={selectedItem.completedWord}
      revealGlyphSize="medium"
      revealHeadline={<span>{selectedItem.resultDisplay}</span>}
      revealSubtitle={revealSubtitle}
      unifiedExternalCaptionBar={true}
      externalTipNode={
        <VerbGrammarTipText
          mode="irregular"
          lang={lang}
          isWalking={phase === 'walking'}
          verbKey={selectedItem.key}
          completedWord={selectedItem.completedWord}
        />
      }
      flashcard={{
        glyph: selectedItem.completedWord,
        subLabel: selectedItem.ruleBadge,
        accentColor: selectedItem.color,
        headlineNode: (
          <>
            <span>{selectedItem.key}</span>
            <span className="mx-1.5 text-slate-400">→</span>
            <span style={{ color: selectedItem.color }}>{selectedItem.completedWord}</span>
          </>
        ),
        headlineCharLen: selectedItem.key.length + selectedItem.completedWord.length + 2,
        meaning: tWordMeaning(10, selectedItem.key, SERIES10_MEANINGS[selectedItem.key]),
        romanization: romanizeKorean(selectedItem.pronunciation),
        cornerIcon: getSeriesCornerIcon(10, selectedItem.key, anim.walkTime),
      }}
      backdropSlot={
        <IrregularBackdrop
          activeKey={phase === 'walking' ? IRREGULAR_ITEMS[0].key : activeKey}
          isWalkingMode={false}
          walkTime={anim.walkTime}
          scrollOffset={anim.worldScrollX}
        />
      }
    >
      {/* 3. GIANT 5-STEP IRREGULAR CONJUGATION STAGE */}
      {phase !== 'walking' && (
        <g opacity={phase === 'approaching' ? Math.min(1, anim.objectAppear * 1.25) : 1}>
          {/* Contextual Verb Stage Illustrations (Snowstorm/Campfire, House, Easel, Cauldron, Notes...) */}
          <IrregularStageIllustrationSvg
            verbKey={activeKey}
            phase={phase}
            step={currentStep}
            actionT={actionT}
            walkTime={anim.walkTime}
          />

          {/* 5-Step Progress Indicator HUD */}
          <StepProgressHudSvg
            step={currentStep}
            stepText={stepHudTextMap[currentStep]}
            accentColor={selectedItem.color}
            centerX={475}
            y={132}
          />

          {/* 1. 춥다 -> 추워요 (ㅂ불규칙: 종성 ㅂ 따로 떼어 + 어 깜빡 -> 추워요) */}
          {activeKey === '춥다' && (() => {
            const splitP = isBlinkStep ? Math.min(1, blinkPhase / 0.2) : 0;
            const morphP = isBlinkStep && blinkPhase >= 0.52 ? (blinkPhase - 0.52) / 0.48 : 0;
            const shardP = isBlinkStep && blinkPhase >= 0.46 ? Math.min(1, (blinkPhase - 0.46) / 0.35) : 0;
            const eoX = 920 - endingEnterP * 235 - attachP * 150;
            const eoWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(475, 248) scale(${verbPopScale}) translate(-475, -248)`}>
                    {/* Stem: '춥' unified in steps 1-3, then splits into '추' + separated blinking 'ㅂ' in step 4 */}
                    {!isBlinkStep ? (
                      <g transform="translate(375, 248)">
                        <GiantHangulSvg text="춥" size={148} fill="#1E293B" />
                      </g>
                    ) : (
                      <g>
                        <g transform={`translate(375, ${248 - splitP * 32})`}>
                          <GiantHangulSvg text="추" size={140} fill="#1E293B" />
                        </g>
                        {morphP < 0.25 ? (
                          renderBlinkingGlyph('ㅂ', 375, 248 + splitP * 76, 102, '#0284C7', 40, 36)
                        ) : (
                          renderBlinkingGlyph(
                            '우',
                            375 + morphP * 80,
                            324 - morphP * 76,
                            120,
                            '#EA580C',
                            44,
                            42
                          )
                        )}
                        {shardP > 0 && shardP < 0.96 && (
                          <g transform="translate(375, 322)">
                            <IceCrackShardsSvg progress={shardP} />
                          </g>
                        )}
                      </g>
                    )}

                    {/* Original ending '다' gets kicked away in Step 3 */}
                    {kickP < 0.96 && (
                      <g
                        transform={`translate(${535 + kickP * 440}, ${248 - kickP * 230 + kickP * kickP * 90}) rotate(${kickP * 680})`}
                        opacity={1 - kickP}
                      >
                        <GiantHangulSvg text="다" size={148} fill="#64748B" />
                      </g>
                    )}

                    {/* Incoming ending '어요' enters in Step 2, settles into '다' spot in Step 3, '어' blinks in Step 4 */}
                    {actionT >= STEP_2_T && (
                      <g>
                        {!isBlinkStep ? (
                          <g transform={`translate(${eoX}, ${eoWaitY})`}>
                            <GiantHangulSvg text="어" size={148} fill="#0284C7" />
                          </g>
                        ) : (
                          renderBlinkingGlyph(
                            '어',
                            535 - morphP * 14,
                            248,
                            144,
                            '#0284C7',
                            48,
                            48
                          )
                        )}
                        <g transform={`translate(${eoX + 158}, ${eoWaitY})`}>
                          <GiantHangulSvg text="요" size={148} fill="#1E293B" />
                        </g>
                      </g>
                    )}

                  </g>
                ) : (
                  <g>
                    <g transform="translate(500, 248)">
                      <SparkleBurstSvg color="#FACC15" progress={anim.aftermathT} />
                    </g>
                    <g transform={`translate(500, 248) scale(${completePop}) translate(-500, -248)`}>
                      <g transform="translate(335, 248)">
                        <GiantHangulSvg text="추" size={146} fill="#1E293B" />
                      </g>
                      <g transform="translate(500, 248)">
                        <GiantHangulSvg text="워" size={152} fill="#EA580C" />
                      </g>
                      <g transform="translate(665, 248)">
                        <GiantHangulSvg text="요" size={146} fill="#1E293B" />
                      </g>
                    </g>
                  </g>
                )}
              </g>
            );
          })()}

          {/* 2. 듣다 -> 들어요 (ㄷ불규칙: 종성 ㄷ만 따로 떼어 깜빡 -> 들어요) */}
          {activeKey === '듣다' && (() => {
            const splitP = isBlinkStep ? Math.min(1, blinkPhase / 0.2) : 0;
            const morphed = isBlinkStep && blinkPhase >= 0.54;
            const spinRot = morphed ? Math.max(0, 1 - (blinkPhase - 0.54) / 0.25) * 360 : 0;
            const eoX = 920 - endingEnterP * 235 - attachP * 150;
            const eoWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(475, 248) scale(${verbPopScale}) translate(-475, -248)`}>
                    {!isBlinkStep ? (
                      <g transform="translate(375, 248)">
                        <GiantHangulSvg text="듣" size={148} fill="#1E293B" />
                      </g>
                    ) : (
                      <g>
                        <g transform="translate(215, 315)">
                          <BoomingSpeakerSvg
                            pulse={blinkPhase >= 0.45 ? 1 + Math.sin(actionT * 48) * 0.1 : 1}
                            blasting={blinkPhase >= 0.45}
                          />
                        </g>
                        <g transform={`translate(375, ${248 - splitP * 32})`}>
                          <GiantHangulSvg text="드" size={140} fill="#1E293B" />
                        </g>
                        <g transform={`rotate(${spinRot}, 375, ${248 + splitP * 76})`}>
                          {renderBlinkingGlyph(
                            morphed ? 'ㄹ' : 'ㄷ',
                            375,
                            248 + splitP * 76,
                            104,
                            '#D97706',
                            40,
                            36
                          )}
                        </g>
                      </g>
                    )}

                    {kickP < 0.96 && (
                      <g
                        transform={`translate(${535 + kickP * 440}, ${248 - kickP * 230 + kickP * kickP * 90}) rotate(${kickP * 680})`}
                        opacity={1 - kickP}
                      >
                        <GiantHangulSvg text="다" size={148} fill="#64748B" />
                      </g>
                    )}

                    {actionT >= STEP_2_T && (
                      <g>
                        <g transform={`translate(${eoX}, ${eoWaitY})`}>
                          <GiantHangulSvg text="어" size={148} fill="#1E293B" />
                        </g>
                        <g transform={`translate(${eoX + 158}, ${eoWaitY})`}>
                          <GiantHangulSvg text="요" size={148} fill="#1E293B" />
                        </g>
                      </g>
                    )}

                  </g>
                ) : (
                  <g>
                    <g transform="translate(500, 248)">
                      <SparkleBurstSvg color="#FBBF24" progress={anim.aftermathT} />
                    </g>
                    <g transform="translate(205, 315)">
                      <BoomingSpeakerSvg pulse={1 + Math.sin(anim.walkTime * 12) * 0.06} blasting />
                    </g>
                    <g transform={`translate(500, 248) scale(${completePop}) translate(-500, -248)`}>
                      <g transform="translate(335, 248)">
                        <GiantHangulSvg text="들" size={152} fill="#D97706" />
                      </g>
                      <g transform="translate(500, 248)">
                        <GiantHangulSvg text="어" size={146} fill="#1E293B" />
                      </g>
                      <g transform="translate(665, 248)">
                        <GiantHangulSvg text="요" size={146} fill="#1E293B" />
                      </g>
                    </g>
                  </g>
                )}
              </g>
            );
          })()}

          {/* 3. 짓다 -> 지어요 (ㅅ불규칙: 종성 ㅅ만 따로 떼어 깜빡 -> ㅅ 탈락 -> 지어요) */}
          {activeKey === '짓다' && (() => {
            const splitP = isBlinkStep ? Math.min(1, blinkPhase / 0.2) : 0;
            const bonked = isBlinkStep && blinkPhase >= 0.56;
            const hammerAngle =
              isBlinkStep && blinkPhase >= 0.36 && blinkPhase < 0.56
                ? -35 + ((blinkPhase - 0.36) / 0.2) * 85
                : bonked
                ? 45
                : -35;
            const vanishP = bonked ? Math.min(1, (blinkPhase - 0.56) / 0.35) : 0;
            const eoX = 920 - endingEnterP * 235 - attachP * 150;
            const eoWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(475, 248) scale(${verbPopScale}) translate(-475, -248)`}>
                    {!isBlinkStep ? (
                      <g transform="translate(375, 248)">
                        <GiantHangulSvg text="짓" size={148} fill="#1E293B" />
                      </g>
                    ) : (
                      <g>
                        <g transform={`translate(375, ${248 - splitP * 32 + vanishP * 26})`}>
                          <GiantHangulSvg text="지" size={144} fill="#059669" />
                        </g>
                        {vanishP < 0.95 &&
                          renderBlinkingGlyph(
                            'ㅅ',
                            375,
                            248 + splitP * 76 + vanishP * 30,
                            102,
                            '#EA580C',
                            38,
                            34,
                            1 - vanishP
                          )}
                        {blinkPhase >= 0.3 && blinkPhase < 0.9 && (
                          <g transform="translate(290, 310)">
                            <ToyHammerSvg angle={hammerAngle} />
                          </g>
                        )}
                      </g>
                    )}

                    {kickP < 0.96 && (
                      <g
                        transform={`translate(${535 + kickP * 440}, ${248 - kickP * 230 + kickP * kickP * 90}) rotate(${kickP * 680})`}
                        opacity={1 - kickP}
                      >
                        <GiantHangulSvg text="다" size={148} fill="#64748B" />
                      </g>
                    )}

                    {actionT >= STEP_2_T && (
                      <g>
                        <g transform={`translate(${eoX}, ${eoWaitY})`}>
                          <GiantHangulSvg text="어" size={148} fill="#1E293B" />
                        </g>
                        <g transform={`translate(${eoX + 158}, ${eoWaitY})`}>
                          <GiantHangulSvg text="요" size={148} fill="#1E293B" />
                        </g>
                      </g>
                    )}

                  </g>
                ) : (
                  <g>
                    <g transform="translate(500, 248)">
                      <SparkleBurstSvg color="#34D399" progress={anim.aftermathT} />
                    </g>
                    <g transform={`translate(500, 248) scale(${completePop}) translate(-500, -248)`}>
                      <g transform="translate(335, 248)">
                        <GiantHangulSvg text="지" size={152} fill="#059669" />
                      </g>
                      <g transform="translate(500, 248)">
                        <GiantHangulSvg text="어" size={146} fill="#1E293B" />
                      </g>
                      <g transform="translate(665, 248)">
                        <GiantHangulSvg text="요" size={146} fill="#1E293B" />
                      </g>
                    </g>
                  </g>
                )}
              </g>
            );
          })()}

          {/* 4. 부르다 -> 불러요 (르불규칙: 어간 '르' + 어미 '어' 함께 깜빡 -> 불러요) */}
          {activeKey === '부르다' && (() => {
            const splitP2 = isBlinkStep && blinkPhase >= 0.5 ? Math.min(1, (blinkPhase - 0.5) / 0.45) : 0;
            const eoX = 945 - endingEnterP * 170 - attachP * 130;
            const eoWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(505, 248) scale(${verbPopScale}) translate(-505, -248)`}>
                    <g transform="translate(365, 248)">
                      <GiantHangulSvg text="부" size={128} fill="#1E293B" />
                    </g>

                    {!isBlinkStep ? (
                      <g transform="translate(505, 248)">
                        <GiantHangulSvg text="르" size={128} fill="#E11D48" />
                      </g>
                    ) : (
                      <g>
                        {splitP2 === 0 ? (
                          renderBlinkingGlyph('르', 505, 248, 128, '#E11D48', 42, 42)
                        ) : (
                          <g>
                            {/* Separated ㄹ glides beneath '부' */}
                            {renderBlinkingGlyph(
                              'ㄹ',
                              505 - splitP2 * 140,
                              248 + splitP2 * 64,
                              92,
                              '#E11D48',
                              34,
                              32
                            )}
                            {/* Remaining '러' slides right into '어' */}
                            {renderBlinkingGlyph(
                              '러',
                              505 + splitP2 * 45,
                              248,
                              132,
                              '#E11D48',
                              44,
                              44
                            )}
                          </g>
                        )}
                      </g>
                    )}

                    {kickP < 0.96 && (
                      <g
                        transform={`translate(${645 + kickP * 400}, ${248 - kickP * 230 + kickP * kickP * 90}) rotate(${kickP * 680})`}
                        opacity={1 - kickP}
                      >
                        <GiantHangulSvg text="다" size={128} fill="#64748B" />
                      </g>
                    )}

                    {actionT >= STEP_2_T && (
                      <g>
                        {!isBlinkStep ? (
                          <g transform={`translate(${eoX}, ${eoWaitY})`}>
                            <GiantHangulSvg text="어" size={128} fill="#E11D48" />
                          </g>
                        ) : (
                          splitP2 < 0.7 &&
                          renderBlinkingGlyph(
                            '어',
                            645 - splitP2 * 35,
                            248,
                            128,
                            '#E11D48',
                            42,
                            42,
                            1 - splitP2
                          )
                        )}
                        <g transform={`translate(${eoX + 140}, ${eoWaitY})`}>
                          <GiantHangulSvg text="요" size={128} fill="#1E293B" />
                        </g>
                      </g>
                    )}

                  </g>
                ) : (
                  <g>
                    <g transform="translate(505, 248)">
                      <SparkleBurstSvg color="#FB7185" progress={anim.aftermathT} />
                    </g>
                    <g transform={`translate(505, 248) scale(${completePop}) translate(-505, -248)`}>
                      <g transform="translate(345, 248)">
                        <GiantHangulSvg text="불" size={146} fill="#E11D48" />
                      </g>
                      <g transform="translate(505, 248)">
                        <GiantHangulSvg text="러" size={146} fill="#E11D48" />
                      </g>
                      <g transform="translate(665, 248)">
                        <GiantHangulSvg text="요" size={142} fill="#1E293B" />
                      </g>
                    </g>
                  </g>
                )}
              </g>
            );
          })()}

          {/* (ㅡ탈락 아프다 moved to Series 17 Regular Simulation) */}

          {/* 6. 파랗다 -> 파래요 (ㅎ불규칙: 종성 ㅎ 따로 떼어 + 라·아 깜빡 -> 파래요) */}
          {activeKey === '파랗다' && (() => {
            const splitP = isBlinkStep ? Math.min(1, blinkPhase / 0.2) : 0;
            const flyP = isBlinkStep && blinkPhase >= 0.54 ? Math.min(1, (blinkPhase - 0.54) / 0.44) : 0;
            const eoX = 945 - endingEnterP * 170 - attachP * 130;
            const eoWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(505, 248) scale(${verbPopScale}) translate(-505, -248)`}>
                    <g transform="translate(365, 248)">
                      <GiantHangulSvg text="파" size={128} fill="#1E293B" />
                    </g>

                    {!isBlinkStep ? (
                      <g transform="translate(505, 248)">
                        <GiantHangulSvg text="랗" size={128} fill="#2563EB" />
                      </g>
                    ) : (
                      <g>
                        {/* Top '라' blinks & draws closer to '아' */}
                        {renderBlinkingGlyph(
                          '라',
                          505 + flyP * 32,
                          248 - splitP * 30 + flyP * 28,
                          124,
                          '#2563EB',
                          40,
                          40
                        )}
                        {/* Separated 종성 'ㅎ' blinks and rockets skyward */}
                        {flyP < 0.95 && (
                          <g transform={`rotate(${flyP * 480}, ${505 + flyP * 24}, ${248 + splitP * 76 - flyP * 230})`}>
                            {renderBlinkingGlyph(
                              'ㅎ',
                              505 + flyP * 24,
                              248 + splitP * 76 - flyP * 230,
                              92,
                              '#EA580C',
                              34,
                              32,
                              1 - flyP
                            )}
                          </g>
                        )}
                        {flyP > 0 && flyP < 0.8 && (
                          <g transform="translate(520, 290)">
                            <BluePaintSplashSvg progress={flyP} />
                          </g>
                        )}
                      </g>
                    )}

                    {kickP < 0.96 && (
                      <g
                        transform={`translate(${645 + kickP * 400}, ${248 - kickP * 230 + kickP * kickP * 90}) rotate(${kickP * 680})`}
                        opacity={1 - kickP}
                      >
                        <GiantHangulSvg text="다" size={128} fill="#64748B" />
                      </g>
                    )}

                    {actionT >= STEP_2_T && (
                      <g>
                        {!isBlinkStep ? (
                          <g transform={`translate(${eoX}, ${eoWaitY})`}>
                            <GiantHangulSvg text="아" size={128} fill="#2563EB" />
                          </g>
                        ) : (
                          renderBlinkingGlyph(
                            '아',
                            645 - flyP * 42,
                            248,
                            128,
                            '#2563EB',
                            42,
                            42
                          )
                        )}
                        <g transform={`translate(${eoX + 140}, ${eoWaitY})`}>
                          <GiantHangulSvg text="요" size={128} fill="#1E293B" />
                        </g>
                      </g>
                    )}

                  </g>
                ) : (
                  <g>
                    <g transform="translate(505, 248)">
                      <SparkleBurstSvg color="#60A5FA" progress={anim.aftermathT} />
                    </g>
                    <g transform={`translate(505, 248) scale(${completePop}) translate(-505, -248)`}>
                      <g transform="translate(345, 248)">
                        <GiantHangulSvg text="파" size={142} fill="#1E293B" />
                      </g>
                      <g transform="translate(505, 248)">
                        <GiantHangulSvg text="래" size={148} fill="#2563EB" />
                      </g>
                      <g transform="translate(665, 248)">
                        <GiantHangulSvg text="요" size={142} fill="#1E293B" />
                      </g>
                    </g>
                  </g>
                )}
              </g>
            );
          })()}

          {/* 6. 푸르다 -> 푸르러 (러불규칙: 어간 '푸르' + 어미 '어→러' 깜빡!) */}
          {activeKey === '푸르다' && (() => {
            const swirled = isBlinkStep && blinkPhase >= 0.42;
            const eoX = 945 - endingEnterP * 170 - attachP * 130;
            const eoWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(505, 248) scale(${verbPopScale}) translate(-505, -248)`}>
                    <g transform="translate(365, 248)">
                      <GiantHangulSvg text="푸" size={128} fill="#0284C7" />
                    </g>
                    <g transform="translate(505, 248)">
                      <GiantHangulSvg text="르" size={128} fill="#0D9488" />
                    </g>

                    {kickP < 0.96 && (
                      <g
                        transform={`translate(${645 + kickP * 400}, ${248 - kickP * 230 + kickP * kickP * 90}) rotate(${kickP * 680})`}
                        opacity={1 - kickP}
                      >
                        <GiantHangulSvg text="다" size={128} fill="#64748B" />
                      </g>
                    )}

                    {actionT >= STEP_2_T && (
                      <g>
                        {!isBlinkStep ? (
                          <g transform={`translate(${eoX}, ${eoWaitY})`}>
                            <GiantHangulSvg text="어" size={132} fill="#64748B" />
                          </g>
                        ) : (
                          <g>
                            {renderBlinkingGlyph(
                              swirled ? '러' : '어',
                              645,
                              248,
                              134,
                              swirled ? '#16A34A' : '#64748B',
                              44,
                              44
                            )}
                            {swirled && (
                              <g transform={`translate(645, 236) rotate(${(blinkPhase - 0.42) * 720})`}>
                                <g transform="translate(68, 0) scale(0.45)">
                                  <SesameLeafSvg />
                                </g>
                                <g transform="translate(-68, 0) scale(0.45)">
                                  <SesameLeafSvg />
                                </g>
                              </g>
                            )}
                          </g>
                        )}
                      </g>
                    )}
                  </g>
                ) : (
                  <g>
                    <g transform="translate(505, 248)">
                      <SparkleBurstSvg color="#16A34A" progress={anim.aftermathT} />
                    </g>
                    <g transform={`translate(505, 248) scale(${completePop}) translate(-505, -248)`}>
                      <g transform="translate(345, 248)">
                        <GiantHangulSvg text="푸" size={142} fill="#0284C7" />
                      </g>
                      <g transform="translate(505, 248)">
                        <GiantHangulSvg text="르" size={142} fill="#0D9488" />
                      </g>
                      <g transform="translate(665, 248)">
                        <GiantHangulSvg text="러" size={148} fill="#16A34A" />
                      </g>
                    </g>
                  </g>
                )}
              </g>
            );
          })()}

          {/* 7. 푸다 -> 퍼 (우불규칙: 모음 'ㅜ' 탈락 + '어' 합체!) */}
          {activeKey === '푸다' && (() => {
            const scooped = isBlinkStep && blinkPhase >= 0.36;
            const scoopP = scooped ? Math.min(1, (blinkPhase - 0.36) / 0.54) : 0;
            const eoX = 920 - endingEnterP * 235 - attachP * 150;
            const eoWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(475, 248) scale(${verbPopScale}) translate(-475, -248)`}>
                    {!isBlinkStep ? (
                      <g transform="translate(375, 248)">
                        <GiantHangulSvg text="푸" size={148} fill="#0EA5E9" />
                      </g>
                    ) : (
                      <g>
                        <g transform={`translate(${375 + scoopP * 55}, 218)`}>
                          <GiantHangulSvg text="ㅍ" size={130} fill="#0EA5E9" />
                        </g>
                        {scoopP < 0.95 && (
                          <g transform={`rotate(${-scoopP * 220}, ${375 - scoopP * 115}, ${296 - Math.sin(scoopP * Math.PI) * 95})`}>
                            {renderBlinkingGlyph(
                              'ㅜ',
                              375 - scoopP * 115,
                              296 - Math.sin(scoopP * Math.PI) * 95,
                              112,
                              '#0284C7',
                              40,
                              34,
                              1 - scoopP
                            )}
                          </g>
                        )}
                      </g>
                    )}

                    {kickP < 0.96 && (
                      <g
                        transform={`translate(${535 + kickP * 440}, ${248 - kickP * 230 + kickP * kickP * 90}) rotate(${kickP * 680})`}
                        opacity={1 - kickP}
                      >
                        <GiantHangulSvg text="다" size={148} fill="#64748B" />
                      </g>
                    )}

                    {actionT >= STEP_2_T && (
                      !isBlinkStep ? (
                        <g transform={`translate(${eoX}, ${eoWaitY})`}>
                          <GiantHangulSvg text="어" size={148} fill="#1E293B" />
                        </g>
                      ) : (
                        renderBlinkingGlyph('어', 535 - scoopP * 55, 248, 148, '#0EA5E9', 48, 48)
                      )
                    )}
                  </g>
                ) : (
                  <g>
                    <g transform="translate(480, 248)">
                      <SparkleBurstSvg color="#38BDF8" progress={anim.aftermathT} />
                    </g>
                    <g transform={`translate(480, 248) scale(${completePop}) translate(-480, -248)`}>
                      <g transform="translate(480, 248)">
                        <GiantHangulSvg text="퍼" size={196} fill="#0EA5E9" />
                      </g>
                    </g>
                  </g>
                )}
              </g>
            );
          })()}
        </g>
      )}

      {/* 4. MAIN JOLLAMAN STICK FIGURE */}
      <g
        transform={`translate(${jollaX}, ${jollaY}) rotate(${jollaRot}, 0, 0) scale(${jollaFacing}, ${jollaScaleY})`}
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
          activeChar={activeKey}
        />
        <IrregularJollaWearableSvg
          verbKey={activeKey}
          phase={phase}
          step={currentStep}
          actionT={actionT}
          walkTime={anim.walkTime}
        />
      </g>
    </JollamanStageShell>
  );
};
