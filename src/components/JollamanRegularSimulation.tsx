import React, { useRef } from 'react';
import {
  BGM_TRACK_LABELS,
  playCartoonImpact,
  playCartoonSplat,
  playIrregularSfx,
  playIrregularStepSfx,
} from '../utils/audio';
import { getBgmTrackForSeries } from '../constants/seriesCatalog';
import { useJollamanStageEngine } from '../hooks/useJollamanStageEngine';
import { JollamanStageShell } from './JollamanStageShell';
import { tRevealSubtitle, tWordMeaning } from '../utils/i18nSlot';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { getSeriesCornerIcon } from './JollamanFlashcardIcons';
import { JollamanCharacterSvg, JollamanFaceMode } from './JollamanSprites';
import { GiantHangulSvg, ElectricZapSvg } from './JollamanSprites8';
import {
  BananaPeelSvg,
  BlinkHighlightRingSvg,
  SparkleBurstSvg,
  StepProgressHudSvg,
} from './JollamanSprites10';
import { useI18n } from '../context/I18nContext';
import {
  RegularJollaWearableSvg,
  RegularStageIllustrationSvg,
  VerbGrammarTipText,
} from './VerbActionIllustrations';

export type RegularKey =
  | '잡다'
  | '먹다'
  | '가다'
  | '서다'
  | '아프다'
  | '쓰다'
  | '오다'
  | '주다'
  | '만들다'
  | '하다';

const SERIES17_MEANINGS: Record<RegularKey, string> = {
  잡다: 'To catch / hold',
  먹다: 'To eat',
  가다: 'To go',
  서다: 'To stand',
  아프다: 'To hurt / be sick',
  쓰다: 'To write / use',
  오다: 'To come',
  주다: 'To give',
  만들다: 'Please make',
  하다: 'To do',
};

export interface RegularItem {
  key: RegularKey;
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

export const REGULAR_ITEMS: RegularItem[] = [
  {
    key: '잡다',
    skyLabel: '잡다',
    ruleBadge: '모음조화(ㅏ/ㅗ)',
    endingText: '아요',
    completedWord: '잡아요',
    blinkDesc: "양성모음 'ㅏ' 뒤에는 '-아요' 찰떡!",
    resultDisplay: '잡다 → 잡아요',
    pronunciation: '잡아요',
    ttsReveal: '잡다, 잡아요!',
    color: '#E11D48',
    skyX: 64,
    skyY: 60,
  },
  {
    key: '먹다',
    skyLabel: '먹다',
    ruleBadge: '모음조화(ㅓ/ㅜ 등)',
    endingText: '어요',
    completedWord: '먹어요',
    blinkDesc: "음성모음 'ㅓ' 뒤에는 '-어요' 결합!",
    resultDisplay: '먹다 → 먹어요',
    pronunciation: '먹어요',
    ttsReveal: '먹다, 먹어요!',
    color: '#D97706',
    skyX: 161,
    skyY: 84,
  },
  {
    key: '가다',
    skyLabel: '가다',
    ruleBadge: '동모음(ㅏ) 탈락',
    endingText: '아요',
    completedWord: '가요',
    blinkDesc: "'가'의 'ㅏ'와 '아'가 겹쳐 하나 탈락!",
    resultDisplay: '가다 → 가요',
    pronunciation: '가요',
    ttsReveal: '가다, 가요!',
    color: '#059669',
    skyX: 258,
    skyY: 60,
  },
  {
    key: '서다',
    skyLabel: '서다',
    ruleBadge: '동모음(ㅓ) 탈락',
    endingText: '어요',
    completedWord: '서요',
    blinkDesc: "'서'의 'ㅓ'와 '어'가 겹쳐 하나 탈락!",
    resultDisplay: '서다 → 서요',
    pronunciation: '서요',
    ttsReveal: '서다, 서요!',
    color: '#0D9488',
    skyX: 355,
    skyY: 84,
  },
  {
    key: '아프다',
    skyLabel: '아프다',
    ruleBadge: 'ㅡ탈락(ㅏ)',
    endingText: '아요',
    completedWord: '아파요',
    blinkDesc: "모음 'ㅡ'가 탈락하고 '-아요' 결합!",
    resultDisplay: '아프다 → 아파요',
    pronunciation: '아파요',
    ttsReveal: '아프다, 아파요!',
    color: '#DC2626',
    skyX: 452,
    skyY: 60,
  },
  {
    key: '쓰다',
    skyLabel: '쓰다',
    ruleBadge: 'ㅡ탈락(ㅓ)',
    endingText: '어요',
    completedWord: '써요',
    blinkDesc: "모음 'ㅡ'가 탈락하고 '-어요' 결합!",
    resultDisplay: '쓰다 → 써요',
    pronunciation: '써요',
    ttsReveal: '쓰다, 써요!',
    color: '#2563EB',
    skyX: 549,
    skyY: 84,
  },
  {
    key: '오다',
    skyLabel: '오다',
    ruleBadge: '모음축약(ㅗ+ㅏ)',
    endingText: '아요',
    completedWord: '와요',
    blinkDesc: "'오'와 '아'가 합쳐져 '와'로 축약!",
    resultDisplay: '오다 → 와요',
    pronunciation: '와요',
    ttsReveal: '오다, 와요!',
    color: '#DB2777',
    skyX: 646,
    skyY: 60,
  },
  {
    key: '주다',
    skyLabel: '주다',
    ruleBadge: '모음축약(ㅜ+ㅓ)',
    endingText: '어요',
    completedWord: '줘요',
    blinkDesc: "'주'와 '어'가 합쳐져 '줘'로 축약!",
    resultDisplay: '주다 → 줘요',
    pronunciation: '줘요',
    ttsReveal: '주다, 줘요!',
    color: '#9333EA',
    skyX: 743,
    skyY: 84,
  },
  {
    key: '만들다',
    skyLabel: '만들다',
    ruleBadge: 'ㄹ탈락',
    endingText: '세요',
    completedWord: '만드세요',
    blinkDesc: "받침 'ㄹ'이 탈락하고 '-세요' 결합!",
    resultDisplay: '만들다 → 만드세요',
    pronunciation: '만드세요',
    ttsReveal: '만들다, 만드세요!',
    color: '#7C3AED',
    skyX: 840,
    skyY: 60,
  },
  {
    key: '하다',
    skyLabel: '하다',
    ruleBadge: '여(하다) 활용',
    endingText: '어요',
    completedWord: '해요',
    blinkDesc: "'하 + 어'가 '해'로 변신!",
    resultDisplay: '하다 → 해요',
    pronunciation: '해요',
    ttsReveal: '하다, 해요!',
    color: '#EA580C',
    skyX: 937,
    skyY: 84,
  },
];

type RegularGroup = 'harmony' | 'sameDrop' | 'euDrop' | 'contract' | 'special';

const getRegularGroup = (key: RegularKey): RegularGroup => {
  switch (key) {
    case '잡다':
    case '먹다':
      return 'harmony';
    case '가다':
    case '서다':
      return 'sameDrop';
    case '아프다':
    case '쓰다':
      return 'euDrop';
    case '오다':
    case '주다':
      return 'contract';
    case '만들다':
    case '하다':
      return 'special';
  }
};

export const RegularBackdrop: React.FC<{
  activeKey: RegularKey;
  walkTime: number;
  scrollOffset?: number;
}> = ({ activeKey, walkTime, scrollOffset = 0 }) => {
  const group = getRegularGroup(activeKey);
  const palette: Record<
    RegularGroup,
    { skyTop: string; skyBot: string; hill: string; ground: string; path: string }
  > = {
    harmony: { skyTop: '#FB7185', skyBot: '#FFF1F2', hill: '#FECDD3', ground: '#E11D48', path: '#FFE4E6' },
    sameDrop: { skyTop: '#34D399', skyBot: '#ECFDF5', hill: '#A7F3D0', ground: '#059669', path: '#D1FAE5' },
    euDrop: { skyTop: '#60A5FA', skyBot: '#EFF6FF', hill: '#DBEAFE', ground: '#2563EB', path: '#EFF6FF' },
    contract: { skyTop: '#C084FC', skyBot: '#FAF5FF', hill: '#E9D5FF', ground: '#7C3AED', path: '#F3E8FF' },
    special: { skyTop: '#FBBF24', skyBot: '#FFFBEB', hill: '#FDE68A', ground: '#D97706', path: '#FEF3C7' },
  };
  const p = palette[group];

  return (
    <g>
      <defs>
        <linearGradient id={`p17Sky-${group}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="100%" stopColor={p.skyBot} />
        </linearGradient>
      </defs>
      <rect x="0" y="-80" width="1000" height="625" fill={`url(#p17Sky-${group})`} />
      <g opacity="0.84">
        {[165, 515, 845].map((cx, idx) => (
          <g
            key={cx}
            transform={`translate(${((cx - scrollOffset * 0.14) % 1060 + 1060) % 1060 - 30 + Math.sin(walkTime * 0.45 + idx) * 9}, ${116 + (idx % 2) * 18})`}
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

interface JollamanRegularSimulationProps {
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

const getActionDuration = (key: RegularKey): number => {
  if (key === '만들다' || key === '아프다') return 4.75;
  return 4.55;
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

export const JollamanRegularSimulation: React.FC<JollamanRegularSimulationProps> = ({
  audioEnabled = true,
}) => {
  const { lang } = useI18n();
  const stepSfxRef = useRef<{ key: RegularKey | null; maxStep: number }>({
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
  } = useJollamanStageEngine<RegularItem, RegularKey>({
    seriesNum: 17,
    seriesTitle: '11. J-활용맨 1 (규칙 활용)',
    items: REGULAR_ITEMS,
    audioEnabled,
    bgmTrack: getBgmTrackForSeries('regular'),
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
      if (audioOn) playIrregularStepSfx('verbEnter');
    },
    onActionProgress: (item, t, { audioEnabled: audioOn }) => {
      const tracker = stepSfxRef.current;
      if (tracker.key !== item.key) {
        tracker.key = item.key;
      }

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
          const sfxMap: Record<RegularKey, 'bIrreg' | 'dIrreg' | 'sIrreg' | 'reuIrreg' | 'euDrop' | 'hIrreg' | 'lDrop' | 'yeoIrreg'> = {
            잡다: 'bIrreg',
            먹다: 'dIrreg',
            가다: 'sIrreg',
            서다: 'sIrreg',
            아프다: 'euDrop',
            쓰다: 'euDrop',
            오다: 'reuIrreg',
            주다: 'reuIrreg',
            만들다: 'lDrop',
            하다: 'yeoIrreg',
          };
          playIrregularSfx(sfxMap[item.key]);
          playIrregularStepSfx('complete');
        }
      }
    },
    onAftermathStart: (item, audioOn) => {
      if (audioOn && (item.key === '만들다' || item.key === '아프다' || item.key === '쓰다')) {
        playCartoonSplat();
      }
    },
  });

  const activeKey = selectedItem.key;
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
  let jollaScaleY = 1;
  const jollaFacing = phase === 'walking' ? anim.walkDir : 1;
  let jollaFaceMode: JollamanFaceMode = 'happy';

  if (phase === 'action') {
    const t = anim.actionT;
    if (t < STEP_2_T) {
      jollaX = activeKey === '오다' ? ACTION_SPOT_X - 55 : ACTION_SPOT_X;
      jollaY = GROUND_Y - 52;
      if (activeKey === '잡다') {
        jollaY = GROUND_Y - 48;
        jollaScaleY = 0.94;
      } else if (activeKey === '먹다') {
        jollaRot = Math.sin(t * 28) * 6;
      } else if (activeKey === '가다') {
        jollaRot = 14;
      } else if (activeKey === '서다') {
        jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 20)) * 5;
      } else if (activeKey === '아프다') {
        jollaRot = Math.sin(t * 18) * 8;
        jollaScaleY = 0.93;
        jollaFaceMode = 'headClutch';
      } else if (activeKey === '쓰다') {
        jollaRot = -6;
      } else if (activeKey === '주다') {
        jollaRot = 10;
      } else if (activeKey === '만들다') {
        jollaScaleY = 0.95;
      } else if (activeKey === '하다') {
        jollaY = GROUND_Y - 47;
        jollaScaleY = 0.91;
      }
    } else if (t < STEP_3_T) {
      const windP = (t - STEP_2_T) / (STEP_3_T - STEP_2_T);
      const baseSpot = activeKey === '오다' ? ACTION_SPOT_X - 45 : ACTION_SPOT_X;
      jollaX = baseSpot - Math.sin(windP * Math.PI) * 24;
      jollaY = GROUND_Y - 52;
      jollaRot = -Math.sin(windP * Math.PI) * 10;
      if (activeKey === '아프다') {
        jollaFaceMode = 'headClutch';
      }
    } else if (isKickingDash) {
      const daKickX = activeKey === '아프다' || activeKey === '만들다' ? 490 : 460;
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
      jollaFaceMode = 'panic';
    } else if (t < STEP_5_T) {
      const step4P = (t - 0.52) / (STEP_5_T - 0.52);
      jollaX = ACTION_SPOT_X;
      if (activeKey === '잡다') {
        jollaX = ACTION_SPOT_X - 6 + step4P * 14;
        jollaY = GROUND_Y - 52 - (step4P >= 0.5 ? Math.sin((step4P - 0.5) * 2 * Math.PI) * 32 : 0);
        jollaRot = step4P < 0.5 ? -8 : 6;
      } else if (activeKey === '먹다') {
        jollaY = GROUND_Y - 50 - Math.abs(Math.sin(t * 28)) * 5;
        jollaRot = Math.sin(t * 32) * 7;
      } else if (activeKey === '가다') {
        jollaX = ACTION_SPOT_X + step4P * 34;
        jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 26)) * 10;
        jollaRot = 22;
      } else if (activeKey === '서다') {
        jollaX = ACTION_SPOT_X;
        jollaY = GROUND_Y - 52;
        jollaRot = 0;
        jollaScaleY = step4P < 0.25 ? 0.94 + step4P * 0.24 : 1;
      } else if (activeKey === '아프다') {
        jollaX = ACTION_SPOT_X + Math.sin(t * 70) * 3;
        jollaY = GROUND_Y - 47 - Math.abs(Math.sin(t * 16)) * 6;
        jollaRot = Math.sin(t * 18) * 9;
        jollaScaleY = 0.92;
        jollaFaceMode = 'crying';
      } else if (activeKey === '쓰다') {
        jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 20)) * 5;
        jollaRot = Math.sin(t * 28) * 8;
      } else if (activeKey === '오다') {
        jollaX = ACTION_SPOT_X - 55 + step4P * 75;
        jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 24)) * 11;
        jollaRot = 8;
      } else if (activeKey === '주다') {
        jollaX = ACTION_SPOT_X + 12;
        jollaRot = 14;
      } else if (activeKey === '만들다') {
        jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 24)) * 6;
        jollaRot = Math.sin(t * 28) * 10;
        jollaScaleY = 0.94;
      } else if (activeKey === '하다') {
        jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 20)) * 12;
        jollaRot = -8;
      }
    } else {
      const celP = Math.min(1, (t - STEP_5_T) / (1 - STEP_5_T));
      const jump = Math.sin(celP * Math.PI) * (activeKey === '하다' || activeKey === '잡다' ? 56 : 44);
      jollaX =
        activeKey === '가다'
          ? ACTION_SPOT_X + 34
          : activeKey === '오다'
          ? ACTION_SPOT_X + 20
          : activeKey === '주다'
          ? ACTION_SPOT_X + 12
          : ACTION_SPOT_X;
      jollaY = GROUND_Y - 52 - (activeKey === '서다' ? 0 : jump);
      jollaRot =
        activeKey === '서다'
          ? 0
          : activeKey === '가다' || activeKey === '하다'
          ? 16
          : activeKey === '주다'
          ? 12
          : Math.sin(celP * Math.PI * 2) * 8;
      jollaFaceMode = activeKey === '아프다' ? 'crying' : 'happy';
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    jollaX =
      activeKey === '가다'
        ? ACTION_SPOT_X + 34
        : activeKey === '오다'
        ? ACTION_SPOT_X + 20
        : activeKey === '주다'
        ? ACTION_SPOT_X + 12
        : ACTION_SPOT_X;
    jollaY =
      activeKey === '서다'
        ? GROUND_Y - 52
        : GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 6)) * 10;
    jollaRot =
      activeKey === '가다'
        ? 16
        : activeKey === '주다'
        ? 10
        : activeKey === '아프다'
        ? Math.sin(anim.walkTime * 8) * 6
        : 0;
    jollaFaceMode = activeKey === '아프다' ? 'crying' : 'happy';
  }

  const cameraFocusX =
    phase === 'action' || phase === 'aftermath' ? Math.max(jollaX, 435) : jollaX;
  const cameraViewBox = shorts.computeViewBox(cameraFocusX, jollaY);

  const stepHudTextMap: Record<1 | 2 | 3 | 4 | 5, string> = {
    1: `1단계: 기본형 '${selectedItem.key}' 등장!`,
    2: `2단계: 어미 '${selectedItem.endingText}' 등장!`,
    3: `3단계: '다' 쫓아내고 '${selectedItem.endingText}' 결합!`,
    4: `4단계: ${selectedItem.blinkDesc}`,
    5: `5단계: '${selectedItem.completedWord}' 완전 완성!!`,
  };

  const revealSubtitle = tRevealSubtitle(
    17,
    selectedItem.key,
    `${selectedItem.ruleBadge} · ${selectedItem.resultDisplay}`
  );

  const isBlinkStep = phase === 'action' && actionT >= STEP_4_T && actionT < STEP_5_T;
  const blinkPhase = isBlinkStep ? (actionT - STEP_4_T) / (STEP_5_T - STEP_4_T) : actionT >= STEP_5_T ? 1 : 0;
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
      ? 1 + Math.sin(Math.min(1, (actionT - STEP_5_T) / 0.14) * Math.PI) * 0.18
      : 1;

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
      icon="📐"
      title="11. J-활용맨 1 (규칙 활용)"
      accentButtonClass="bg-emerald-600 hover:bg-emerald-700"
      stageBgClass="bg-emerald-50"
      ariaLabel="J-man 11 규칙 활용 2D 시뮬레이션 무대"
      cameraViewBox={cameraViewBox}
      phase={phase}
      walkTime={anim.walkTime}
      shorts={shorts}
      bgmConfig={{
        track: getBgmTrackForSeries('regular'),
        enabled: bgmEnabled,
        audioEnabled,
        onToggle: () => setBgmEnabled((v) => !v),
        activeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100',
        activeLabel: BGM_TRACK_LABELS[getBgmTrackForSeries('regular')].badge,
        title: BGM_TRACK_LABELS[getBgmTrackForSeries('regular')].title,
      }}
      items={REGULAR_ITEMS}
      selectedItem={selectedItem}
      learnedKeys={learnedKeys}
      getKey={(item) => item.key}
      getSkyX={(item) => item.skyX}
      getSkyY={(item) => item.skyY}
      getColor={(item) => item.color}
      skyTokenStyle="pill"
      pillWidth={80}
      pillHeight={44}
      getTokenText={(item) => item.skyLabel}
      onSelectItem={handleItemClick}
      onResetToWalking={resetToWalking}
      hideComicBubble={true}
      captionBarWidth={640}
      walkingHint="하늘의 규칙 활용 용언 (잡다 ~ 하다)을 눌러 5단계 변신을 보세요!"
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
          mode="regular"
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
        meaning: tWordMeaning(17, selectedItem.key, SERIES17_MEANINGS[selectedItem.key]),
        romanization: romanizeKorean(selectedItem.pronunciation),
        cornerIcon: getSeriesCornerIcon(17, selectedItem.key, anim.walkTime),
      }}
      backdropSlot={
        <RegularBackdrop
          activeKey={phase === 'walking' ? REGULAR_ITEMS[0].key : activeKey}
          walkTime={anim.walkTime}
          scrollOffset={anim.worldScrollX}
        />
      }
    >
      {phase !== 'walking' && (
        <g opacity={phase === 'approaching' ? Math.min(1, anim.objectAppear * 1.25) : 1}>
          {/* Contextual Verb Stage Illustrations (Baseball, Ramen, GO Sign, Bus Stop, Medical Kit, Notebook, Cottage, Buddy, Workbench, Aura) */}
          <RegularStageIllustrationSvg
            verbKey={activeKey}
            phase={phase}
            step={currentStep}
            actionT={actionT}
            walkTime={anim.walkTime}
          />

          <StepProgressHudSvg
            step={currentStep}
            stepText={stepHudTextMap[currentStep]}
            accentColor={selectedItem.color}
            centerX={475}
            y={132}
          />

          {/* 1 & 2. 모음조화 (잡다 -> 잡아요, 먹다 -> 먹어요) */}
          {(activeKey === '잡다' || activeKey === '먹다') && (() => {
            const stem = activeKey === '잡다' ? '잡' : '먹';
            const endV = activeKey === '잡다' ? '아' : '어';
            const eoX = 920 - endingEnterP * 235 - attachP * 150;
            const eoWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(475, 248) scale(${verbPopScale}) translate(-475, -248)`}>
                    {!isBlinkStep ? (
                      <g transform="translate(375, 248)">
                        <GiantHangulSvg text={stem} size={148} fill="#1E293B" />
                      </g>
                    ) : (
                      renderBlinkingGlyph(stem, 375, 248, 148, selectedItem.color, 48, 48)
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
                        {!isBlinkStep ? (
                          <g transform={`translate(${eoX}, ${eoWaitY})`}>
                            <GiantHangulSvg text={endV} size={148} fill={selectedItem.color} />
                          </g>
                        ) : (
                          renderBlinkingGlyph(endV, 535, 248, 148, selectedItem.color, 48, 48)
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
                        <GiantHangulSvg text={stem} size={146} fill={selectedItem.color} />
                      </g>
                      <g transform="translate(500, 248)">
                        <GiantHangulSvg text={endV} size={152} fill={selectedItem.color} />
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

          {/* 3 & 4. 동모음 탈락 (가다 -> 가요, 서다 -> 서요) */}
          {(activeKey === '가다' || activeKey === '서다') && (() => {
            const stem = activeKey === '가다' ? '가' : '서';
            const endV = activeKey === '가다' ? '아' : '어';
            const mergeP = isBlinkStep && blinkPhase >= 0.45 ? Math.min(1, (blinkPhase - 0.45) / 0.45) : 0;
            const eoX = 920 - endingEnterP * 235 - attachP * 150;
            const eoWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(475, 248) scale(${verbPopScale}) translate(-475, -248)`}>
                    {!isBlinkStep ? (
                      <g transform="translate(375, 248)">
                        <GiantHangulSvg text={stem} size={148} fill="#1E293B" />
                      </g>
                    ) : (
                      renderBlinkingGlyph(stem, 375 + mergeP * 38, 248, 154, selectedItem.color, 48, 48)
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
                        {!isBlinkStep ? (
                          <g transform={`translate(${eoX}, ${eoWaitY})`}>
                            <GiantHangulSvg text={endV} size={148} fill={selectedItem.color} />
                          </g>
                        ) : (
                          mergeP < 0.94 &&
                          renderBlinkingGlyph(
                            endV,
                            535 - mergeP * 85,
                            248,
                            146 * (1 - mergeP * 0.35),
                            '#94A3B8',
                            44,
                            44,
                            1 - mergeP
                          )
                        )}
                        <g transform={`translate(${eoX + 158 - mergeP * 96}, ${eoWaitY})`}>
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
                      <g transform="translate(410, 248)">
                        <GiantHangulSvg text={stem} size={168} fill={selectedItem.color} />
                      </g>
                      <g transform="translate(595, 248)">
                        <GiantHangulSvg text="요" size={162} fill="#1E293B" />
                      </g>
                    </g>
                  </g>
                )}
              </g>
            );
          })()}

          {/* 5. 아프다 -> 아파요 (ㅡ탈락 + ㅏ) */}
          {activeKey === '아프다' && (() => {
            const splitP = isBlinkStep ? Math.min(1, blinkPhase / 0.2) : 0;
            const dropP = isBlinkStep && blinkPhase >= 0.54 ? Math.min(1, (blinkPhase - 0.54) / 0.44) : 0;
            const eoX = 945 - endingEnterP * 170 - attachP * 130;
            const eoWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(505, 248) scale(${verbPopScale}) translate(-505, -248)`}>
                    <g transform="translate(365, 248)">
                      <GiantHangulSvg text="아" size={128} fill="#1E293B" />
                    </g>

                    {!isBlinkStep ? (
                      <g transform="translate(505, 248)">
                        <GiantHangulSvg text="프" size={128} fill="#DC2626" />
                      </g>
                    ) : (
                      <g>
                        <g transform={`translate(${505 + dropP * 24}, ${248 - splitP * 32 + dropP * 28})`}>
                          <GiantHangulSvg text="ㅍ" size={114} fill="#DC2626" />
                        </g>
                        {dropP < 0.95 &&
                          renderBlinkingGlyph(
                            'ㅡ',
                            505,
                            248 + splitP * 54 + dropP * 105,
                            114,
                            '#0284C7',
                            44,
                            24,
                            1 - dropP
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
                            <GiantHangulSvg text="아" size={128} fill="#DC2626" />
                          </g>
                        ) : (
                          renderBlinkingGlyph('아', 645 - dropP * 52, 248, 128, '#DC2626', 42, 42)
                        )}
                        <g transform={`translate(${eoX + 140 - dropP * 52}, ${eoWaitY})`}>
                          <GiantHangulSvg text="요" size={128} fill="#1E293B" />
                        </g>
                      </g>
                    )}
                  </g>
                ) : (
                  <g>
                    <g transform="translate(505, 248)">
                      <SparkleBurstSvg color="#F87171" progress={anim.aftermathT} />
                    </g>
                    <g transform={`translate(505, 248) scale(${completePop}) translate(-505, -248)`}>
                      <g transform="translate(345, 248)">
                        <GiantHangulSvg text="아" size={142} fill="#1E293B" />
                      </g>
                      <g transform="translate(505, 248)">
                        <GiantHangulSvg text="파" size={148} fill="#DC2626" />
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

          {/* 6. 쓰다 -> 써요 (ㅡ탈락 + ㅓ) */}
          {activeKey === '쓰다' && (() => {
            const splitP = isBlinkStep ? Math.min(1, blinkPhase / 0.2) : 0;
            const dropP = isBlinkStep && blinkPhase >= 0.54 ? Math.min(1, (blinkPhase - 0.54) / 0.44) : 0;
            const eoX = 920 - endingEnterP * 235 - attachP * 150;
            const eoWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(475, 248) scale(${verbPopScale}) translate(-475, -248)`}>
                    {!isBlinkStep ? (
                      <g transform="translate(375, 248)">
                        <GiantHangulSvg text="쓰" size={148} fill="#2563EB" />
                      </g>
                    ) : (
                      <g>
                        <g transform={`translate(${375 + dropP * 38}, ${248 - splitP * 32 + dropP * 28})`}>
                          <GiantHangulSvg text="ㅆ" size={128} fill="#2563EB" />
                        </g>
                        {dropP < 0.95 &&
                          renderBlinkingGlyph(
                            'ㅡ',
                            375,
                            248 + splitP * 54 + dropP * 105,
                            120,
                            '#0284C7',
                            44,
                            24,
                            1 - dropP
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
                        {!isBlinkStep ? (
                          <g transform={`translate(${eoX}, ${eoWaitY})`}>
                            <GiantHangulSvg text="어" size={148} fill="#2563EB" />
                          </g>
                        ) : (
                          renderBlinkingGlyph('어', 535 - dropP * 56, 248, 146, '#2563EB', 48, 48)
                        )}
                        <g transform={`translate(${eoX + 158 - dropP * 56}, ${eoWaitY})`}>
                          <GiantHangulSvg text="요" size={148} fill="#1E293B" />
                        </g>
                      </g>
                    )}
                  </g>
                ) : (
                  <g>
                    <g transform="translate(500, 248)">
                      <SparkleBurstSvg color="#60A5FA" progress={anim.aftermathT} />
                    </g>
                    <g transform={`translate(500, 248) scale(${completePop}) translate(-500, -248)`}>
                      <g transform="translate(410, 248)">
                        <GiantHangulSvg text="써" size={168} fill="#2563EB" />
                      </g>
                      <g transform="translate(595, 248)">
                        <GiantHangulSvg text="요" size={162} fill="#1E293B" />
                      </g>
                    </g>
                  </g>
                )}
              </g>
            );
          })()}

          {/* 7 & 8. 모음축약 (오다 -> 와요, 주다 -> 줘요) */}
          {(activeKey === '오다' || activeKey === '주다') && (() => {
            const stem = activeKey === '오다' ? '오' : '주';
            const endV = activeKey === '오다' ? '아' : '어';
            const mergedGlyph = activeKey === '오다' ? '와' : '줘';
            const mergeP = isBlinkStep && blinkPhase >= 0.48 ? Math.min(1, (blinkPhase - 0.48) / 0.42) : 0;
            const eoX = 920 - endingEnterP * 235 - attachP * 150;
            const eoWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(475, 248) scale(${verbPopScale}) translate(-475, -248)`}>
                    {!isBlinkStep ? (
                      <g transform="translate(375, 248)">
                        <GiantHangulSvg text={stem} size={148} fill="#1E293B" />
                      </g>
                    ) : mergeP < 0.45 ? (
                      renderBlinkingGlyph(stem, 375 + mergeP * 75, 248, 148, selectedItem.color, 48, 48)
                    ) : (
                      renderBlinkingGlyph(mergedGlyph, 435, 248, 166, selectedItem.color, 52, 52)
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
                        {!isBlinkStep ? (
                          <g transform={`translate(${eoX}, ${eoWaitY})`}>
                            <GiantHangulSvg text={endV} size={148} fill={selectedItem.color} />
                          </g>
                        ) : (
                          mergeP < 0.45 &&
                          renderBlinkingGlyph(
                            endV,
                            535 - mergeP * 75,
                            248,
                            148,
                            selectedItem.color,
                            48,
                            48,
                            1 - mergeP * 2
                          )
                        )}
                        <g transform={`translate(${eoX + 158 - mergeP * 88}, ${eoWaitY})`}>
                          <GiantHangulSvg text="요" size={148} fill="#1E293B" />
                        </g>
                      </g>
                    )}
                  </g>
                ) : (
                  <g>
                    <g transform="translate(500, 248)">
                      <SparkleBurstSvg color="#E879F9" progress={anim.aftermathT} />
                    </g>
                    <g transform={`translate(500, 248) scale(${completePop}) translate(-500, -248)`}>
                      <g transform="translate(410, 248)">
                        <GiantHangulSvg text={mergedGlyph} size={168} fill={selectedItem.color} />
                      </g>
                      <g transform="translate(595, 248)">
                        <GiantHangulSvg text="요" size={162} fill="#1E293B" />
                      </g>
                    </g>
                  </g>
                )}
              </g>
            );
          })()}

          {/* 9. 만들다 -> 만드세요 (ㄹ탈락) */}
          {activeKey === '만들다' && (() => {
            const splitP = isBlinkStep ? Math.min(1, blinkPhase / 0.2) : 0;
            const slipP = isBlinkStep && blinkPhase >= 0.54 ? Math.min(1, (blinkPhase - 0.54) / 0.44) : 0;
            const seX = 945 - endingEnterP * 170 - attachP * 130;
            const seWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(505, 248) scale(${verbPopScale}) translate(-505, -248)`}>
                    <g transform="translate(365, 248)">
                      <GiantHangulSvg text="만" size={128} fill="#1E293B" />
                    </g>

                    {!isBlinkStep ? (
                      <g transform="translate(505, 248)">
                        <GiantHangulSvg text="들" size={128} fill="#1E293B" />
                      </g>
                    ) : (
                      <g>
                        <g transform={`translate(505, ${248 - splitP * 30 + slipP * 28})`}>
                          <GiantHangulSvg text="드" size={126} fill="#7C3AED" />
                        </g>
                        <g transform="translate(485, 355)">
                          <BananaPeelSvg />
                        </g>
                        {slipP < 0.95 && (
                          <g transform={`rotate(${-slipP * 240}, ${505 - slipP * 150}, ${248 + splitP * 74 + Math.sin(slipP * Math.PI) * 18})`}>
                            {renderBlinkingGlyph(
                              'ㄹ',
                              505 - slipP * 150,
                              248 + splitP * 74 + Math.sin(slipP * Math.PI) * 18,
                              92,
                              '#EA580C',
                              34,
                              32,
                              1 - slipP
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
                        <g transform={`translate(${seX}, ${seWaitY})`}>
                          <GiantHangulSvg text="세" size={128} fill="#0F766E" />
                        </g>
                        <g transform={`translate(${seX + 138}, ${seWaitY})`}>
                          <GiantHangulSvg text="요" size={128} fill="#1E293B" />
                        </g>
                      </g>
                    )}
                  </g>
                ) : (
                  <g>
                    <g transform="translate(525, 248)">
                      <SparkleBurstSvg color="#A78BFA" progress={anim.aftermathT} />
                    </g>
                    <g transform="translate(458, 355)">
                      <BananaPeelSvg />
                    </g>
                    <g transform={`translate(525, 248) scale(${completePop}) translate(-525, -248)`}>
                      <g transform="translate(325, 248)">
                        <GiantHangulSvg text="만" size={122} fill="#1E293B" />
                      </g>
                      <g transform="translate(458, 248)">
                        <GiantHangulSvg text="드" size={126} fill="#7C3AED" />
                      </g>
                      <g transform="translate(591, 248)">
                        <GiantHangulSvg text="세" size={122} fill="#0F766E" />
                      </g>
                      <g transform="translate(724, 248)">
                        <GiantHangulSvg text="요" size={122} fill="#1E293B" />
                      </g>
                    </g>
                  </g>
                )}
              </g>
            );
          })()}

          {/* 10. 하다 -> 해요 (여 활용) */}
          {activeKey === '하다' && (() => {
            const zapped = isBlinkStep && blinkPhase >= 0.42;
            const mergePull = isBlinkStep && blinkPhase >= 0.68 ? (blinkPhase - 0.68) / 0.32 : 0;
            const eoX = 920 - endingEnterP * 235 - attachP * 150;
            const eoWaitY = 248 - Math.sin(endingEnterP * Math.PI) * 28 * (actionT < STEP_3_T ? 1 : 0);

            return (
              <g>
                {currentStep < 5 ? (
                  <g transform={`translate(475, 248) scale(${verbPopScale}) translate(-475, -248)`}>
                    {!isBlinkStep ? (
                      <g transform="translate(375, 248)">
                        <GiantHangulSvg text="하" size={148} fill="#1E293B" />
                      </g>
                    ) : (
                      renderBlinkingGlyph('하', 375 + mergePull * 42, 248, 148, '#EA580C', 48, 48)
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
                        {!isBlinkStep ? (
                          <g transform={`translate(${eoX}, ${eoWaitY})`}>
                            <GiantHangulSvg text="어" size={148} fill="#EA580C" />
                          </g>
                        ) : (
                          renderBlinkingGlyph(
                            zapped ? '여' : '어',
                            535 - mergePull * 42,
                            248,
                            148,
                            '#EA580C',
                            48,
                            48
                          )
                        )}
                        <g transform={`translate(${eoX + 158 - mergePull * 64}, ${eoWaitY})`}>
                          <GiantHangulSvg text="요" size={148} fill="#1E293B" />
                        </g>
                        {zapped && (
                          <g transform={`translate(455, 224) scale(${1 + Math.sin(actionT * 48) * 0.2})`}>
                            <ElectricZapSvg color="#FACC15" />
                          </g>
                        )}
                      </g>
                    )}
                  </g>
                ) : (
                  <g>
                    <g transform="translate(500, 248)">
                      <SparkleBurstSvg color="#FACC15" progress={anim.aftermathT} />
                    </g>
                    <g transform={`translate(500, 248) scale(${completePop}) translate(-500, -248)`}>
                      <g transform="translate(410, 248)">
                        <GiantHangulSvg text="해" size={168} fill="#EA580C" />
                      </g>
                      <g transform="translate(595, 248)">
                        <GiantHangulSvg text="요" size={162} fill="#1E293B" />
                      </g>
                    </g>
                  </g>
                )}
              </g>
            );
          })()}
        </g>
      )}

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
        <RegularJollaWearableSvg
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
