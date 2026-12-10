import React from 'react';
import {
  BGM_TRACK_LABELS,
  playCartoonImpact,
  playCartoonSplat,
  playBatchim2Sfx,
} from '../utils/audio';
import { getBgmTrackForSeries } from '../constants/seriesCatalog';
import { useJollamanStageEngine } from '../hooks/useJollamanStageEngine';
import { JollamanStageShell } from './JollamanStageShell';
import { tRevealSubtitle, tWordMeaning } from '../utils/i18nSlot';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { getSeriesCornerIcon } from './JollamanFlashcardIcons';
import { useI18n } from '../context/I18nContext';
import { UnifiedStageTipBox } from './UnifiedStageTipBox';
import { getBatchim2Tip } from '../utils/seriesGrammarTips';
import {
  JollamanCharacterSvg,
  JollamanFaceMode,
  DizzyStarOrbitSvg,
  ComicImpactBurstSvg,
  SparkleBurstSvg,
} from './JollamanSprites';
import {
  Batchim2Key,
  Batchim2Backdrop,
  HouseFrontDoorSvg,
  WinterParkedTruckSvg,
  PinchedSsangGiyeokSvg,
  ChefGarmentRackSvg,
  ChefIngredientsCrateSvg,
  DumplingPrepStationSvg,
  FlowerMeadowFieldSvg,
  ChieutHeroFlowerSvg,
  PickedChieutFlowerSvg,
  ChieutToSiotToDigeutSvg,
  LarvaChefPanSvg,
  LarvaKieukDoughSvg,
  ColossalFarmRadishSvg,
  TieutFarmRidgeSvg,
  OpenableSteamerPotSvg,
  GiantClayKingDumplingSvg,
  PieupHighTowerFinaleSvg,
  SecretBrothHotpotSvg,
  SecretBrothPackSvg,
  ChefVictoryTrophySvg,
  ThoughtCloudBubbleSvg,
  BigShoutBubbleSvg,
  TossedKitchenClutterSvg,
  BatchimWordHighlightSignSvg,
} from './JollamanSprites6';

const BATCHIM2_FINAL_ROMAN: Record<string, string> = {
  'ㄱ': 'k',
  'ㄷ': 't',
  'ㅂ': 'p',
};

const SERIES6_MEANINGS: Record<Batchim2Key, string> = {
  'ㅋ': 'Kitchen',
  'ㄲ': 'Outside',
  'ㅌ': 'Farm Field',
  'ㅊ': 'Flower',
  'ㅅ': 'Chef Coat (Clothes)',
  'ㅈ': 'To Shape (Dumplings)',
  'ㅆ': 'To Exist / Have',
  'ㅍ': 'To Be High',
};

const Batchim2TransformGlyph: React.FC<{
  origChar: string;
  repSound: string;
  accentColor: string;
  active: boolean;
}> = ({ origChar, repSound, accentColor, active }) => {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (!active) {
      setProgress(0);
      return;
    }
    setProgress(0);
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const p = Math.max(0, Math.min(1, (elapsed - 0.25) / 0.65));
      setProgress(p);
      if (elapsed < 1.0) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, origChar, repSound]);

  const ease = 1 - Math.pow(1 - progress, 3);

  return (
    <span className="relative inline-flex items-center justify-center gap-2 leading-none select-none">
      <span
        className="inline-block font-black"
        style={{
          color: '#64748B',
          opacity: 1 - ease * 0.48,
          transform: `scale(${1 - ease * 0.18})`,
        }}
      >
        {origChar}
      </span>
      <span
        aria-hidden="true"
        className="inline-block font-black text-slate-400"
        style={{
          fontSize: '0.58em',
          transform: `translateX(${ease * 2}px)`,
        }}
      >
        ➔
      </span>
      <span
        className="inline-block font-black"
        style={{
          color: accentColor,
          transform: `scale(${0.92 + ease * 0.26})`,
          filter: ease > 0.35 ? `drop-shadow(0 0 8px ${accentColor}55)` : undefined,
        }}
      >
        {repSound}
      </span>
    </span>
  );
};

export interface Batchim2Item {
  char: Batchim2Key;
  repSound: string;
  soundLabel: string;
  triggerWord: string;
  pronunciation: string;
  sampleSyllable: string;
  gagSummary: string;
  color: string;
  skyX: number;
  skyY: number;
}

export const BATCHIM2_ITEMS: Batchim2Item[] = [
  {
    char: 'ㅋ',
    soundLabel: '받침 ㅋ → [ㄱ]',
    repSound: 'ㄱ',
    triggerWord: '부엌',
    pronunciation: '부억',
    sampleSyllable: '엌',
    gagSummary: '왕후라이팬에 튀어 오른 ㅋ 반죽이 머리 위로 철푸덕! 납작해지며 [ㄱ]이 돼요!',
    color: '#0284C7',
    skyX: 74,
    skyY: 46,
  },
  {
    char: 'ㄲ',
    soundLabel: '받침 ㄲ → [ㄱ]',
    repSound: 'ㄱ',
    triggerWord: '밖',
    pronunciation: '박',
    sampleSyllable: '밖',
    gagSummary: '울며 부엌 밖으로 나갔다 트럭과 쿵! 문과 트럭 사이에 ㄲ이 찡겨 [ㄱ]이 돼요!',
    color: '#0284C7',
    skyX: 170,
    skyY: 62,
  },
  {
    char: 'ㅌ',
    soundLabel: '받침 ㅌ → [ㄷ]',
    repSound: 'ㄷ',
    triggerWord: '밭',
    pronunciation: '받',
    sampleSyllable: '밭',
    gagSummary: '두 손으로 대왕 무를 쑥 뽑아 땅에 쿵! ㅌ 모양 고랑이 납작한 [ㄷ]이 돼요!',
    color: '#E11D48',
    skyX: 308,
    skyY: 46,
  },
  {
    char: 'ㅊ',
    soundLabel: '받침 ㅊ → [ㄷ]',
    repSound: 'ㄷ',
    triggerWord: '꽃',
    pronunciation: '꼳',
    sampleSyllable: '꽃',
    gagSummary: '꽃밭에서 ㅊ 꽃을 꺾자 ㅅ이 되고, 시들어 축 쳐지며 [ㄷ]으로 변해요!',
    color: '#E11D48',
    skyX: 406,
    skyY: 62,
  },
  {
    char: 'ㅅ',
    soundLabel: '받침 ㅅ → [ㄷ]',
    repSound: 'ㄷ',
    triggerWord: '옷',
    pronunciation: '옫',
    sampleSyllable: '옷',
    gagSummary: '흰 요리사 옷을 입고 앞치마 허리띠를 질끈! 결승 무대로 나갈 준비 끝!',
    color: '#E11D48',
    skyX: 504,
    skyY: 42,
  },
  {
    char: 'ㅈ',
    soundLabel: '받침 ㅈ → [ㄷ]',
    repSound: 'ㄷ',
    triggerWord: '빚다',
    pronunciation: '빋따',
    sampleSyllable: '빚',
    gagSummary: '만두를 차곡차곡 빚어 찜통에 1개, 2개… 10개까지 빠르게 넣어요!',
    color: '#E11D48',
    skyX: 602,
    skyY: 62,
  },
  {
    char: 'ㅆ',
    soundLabel: '받침 ㅆ → [ㄷ]',
    repSound: 'ㄷ',
    triggerWord: '있다',
    pronunciation: '읻따',
    sampleSyllable: '있',
    gagSummary: '이리저리 헤매다 조리대 뒤에서 비법육수를 발견! "있다!" 외치며 퐁당!',
    color: '#E11D48',
    skyX: 700,
    skyY: 46,
  },
  {
    char: 'ㅍ',
    soundLabel: '받침 ㅍ → [ㅂ]',
    repSound: 'ㅂ',
    triggerWord: '높다',
    pronunciation: '놉따',
    sampleSyllable: '높',
    gagSummary: '왕만두 10층 탑 "높다!" 999점! ㅍ 테이블이 우지직 주저앉아 [ㅂ]이 되며 우승!',
    color: '#059669',
    skyX: 896,
    skyY: 60,
  },
];

interface JollamanBatchim2SimulationProps {
  audioEnabled?: boolean;
}

const LEFT_EDGE_X = 95;
const RIGHT_EDGE_X = 875;
const ACTION_SPOT_X = 320;
const GROUND_Y = 368;

const IMPACT_AT: Record<Batchim2Key, number> = {
  'ㅋ': 0.52,
  'ㄲ': 0.46,
  'ㅌ': 0.46,
  'ㅊ': 0.40,
  'ㅅ': 0.30,
  'ㅈ': 0.86,
  'ㅆ': 0.50,
  'ㅍ': 0.66,
};

const getActionDuration = (char: Batchim2Key): number => {
  switch (char) {
    case 'ㅋ':
      return 2.95;
    case 'ㄲ':
      return 5.40;
    case 'ㅌ':
      return 3.60;
    case 'ㅊ':
      return 4.20;
    case 'ㅅ':
      return 3.40;
    case 'ㅈ':
      return 3.40;
    case 'ㅆ':
      return 5.00;
    case 'ㅍ':
      return 5.60;
  }
};

export const JollamanBatchim2Simulation: React.FC<JollamanBatchim2SimulationProps> = ({
  audioEnabled = true,
}) => {
  const { lang } = useI18n();
  const {
    phase,
    selectedItem,
    learnedKeys: learnedChars,
    bgmEnabled,
    setBgmEnabled,
    anim,
    walkCycle,
    shorts,
    toggleJollaPause,
    resetToWalking,
    handleItemClick,
  } = useJollamanStageEngine<Batchim2Item, Batchim2Key>({
    seriesNum: 6,
    seriesTitle: '6. J-받침맨 (끝소리 3대장 변신)',
    items: BATCHIM2_ITEMS,
    audioEnabled,
    bgmTrack: getBgmTrackForSeries('batchim2'),
    initialWalkX: 160,
    leftEdgeX: LEFT_EDGE_X,
    rightEdgeX: RIGHT_EDGE_X,
    actionSpotX: ACTION_SPOT_X,
    approachDuration: 0.85,
    scrollSpeedOnApproach: 360,
    aftermathAnimMaxDur: 1.2,
    playPopOnSelect: true,
    getKey: (item) => item.char,
    getLabel: (item) => `${item.triggerWord} [${item.pronunciation}]`,
    getBadge: (item) => item.soundLabel,
    getAccentColor: (item) => item.color,
    getCaption: (item) => item.gagSummary,
    getSpeakText: (item) => `받침 ${item.char}은 ${item.repSound} 소리, ${item.triggerWord}!`,
    getTargetStartX: (item) =>
      item.char === 'ㄲ'
        ? 280
        : item.char === 'ㅋ'
        ? 280
        : item.char === 'ㅌ'
        ? 324
        : item.char === 'ㅊ' || item.char === 'ㅆ'
        ? 260
        : item.char === 'ㅈ'
        ? 286
        : item.char === 'ㅍ'
        ? 258
        : ACTION_SPOT_X,
    getActionDuration: (item) => getActionDuration(item.char),
    onStartAction: (item, audioOn) => {
      if (audioOn) {
        playBatchim2Sfx(item.char, 'setup');
      }
    },
    onActionProgress: (
      item,
      t,
      { audioEnabled: audioOn, impactTriggered, secondaryTriggered, markImpact, markSecondary }
    ) => {
      if (t >= IMPACT_AT[item.char] && !impactTriggered) {
        markImpact();
        if (audioOn) {
          playBatchim2Sfx(item.char, 'impact');
          if (item.char === 'ㅋ') {
            playCartoonSplat();
          } else if (item.char === 'ㄲ' || item.char === 'ㅍ' || item.char === 'ㅊ') {
            playCartoonImpact();
          } else if (item.char === 'ㅌ') {
            playCartoonSplat();
          }
        }
      }

      if (item.char === 'ㅊ' && t >= 0.68 && !secondaryTriggered) {
        markSecondary();
        if (audioOn) playCartoonSplat();
      } else if (item.char === 'ㅌ' && t >= 0.66 && !secondaryTriggered) {
        markSecondary();
        if (audioOn) playCartoonImpact();
      } else if (item.char === 'ㄲ' && t >= 0.70 && !secondaryTriggered) {
        markSecondary();
        if (audioOn) playCartoonSplat();
      } else if (item.char === 'ㅆ' && t >= 0.86 && !secondaryTriggered) {
        markSecondary();
        if (audioOn) playCartoonSplat();
      } else if (item.char === 'ㅍ' && t >= 0.82 && !secondaryTriggered) {
        markSecondary();
        if (audioOn) playBatchim2Sfx('ㅍ_win', 'impact');
      }
    },
    onAftermathStart: (item, audioOn) => {
      if (audioOn && item.char === 'ㅋ') {
        playCartoonSplat();
      }
    },
  });

  const activeChar = selectedItem.char;
  const kkIndoorKitchen =
    activeChar === 'ㄲ' && (phase === 'approaching' || (phase === 'action' && anim.actionT < 0.30));
  const isKkWalkingOut =
    activeChar === 'ㄲ' &&
    phase === 'action' &&
    ((anim.actionT >= 0.14 && anim.actionT < 0.24) ||
      (anim.actionT >= 0.30 && anim.actionT < 0.46) ||
      (anim.actionT >= 0.76 && anim.actionT < 0.85));
  const isChWalkingSearch =
    activeChar === 'ㅊ' && phase === 'action' && anim.actionT < 0.24;
  const isSsWalkingSearch =
    activeChar === 'ㅆ' &&
    phase === 'action' &&
    (anim.actionT < 0.36 || (anim.actionT >= 0.64 && anim.actionT < 0.80));
  const pieupShuttleLocal =
    activeChar === 'ㅍ' && phase === 'action' && anim.actionT >= 0.14 && anim.actionT < 0.62
      ? ((anim.actionT - 0.14) / 0.048) % 1
      : 0;
  const isPieupWalking =
    activeChar === 'ㅍ' &&
    phase === 'action' &&
    anim.actionT >= 0.14 &&
    anim.actionT < 0.62 &&
    pieupShuttleLocal >= 0.48 &&
    pieupShuttleLocal < 0.90;
  const isWalkingMotion =
    phase === 'walking' ||
    phase === 'approaching' ||
    isKkWalkingOut ||
    isChWalkingSearch ||
    isSsWalkingSearch ||
    isPieupWalking;

  const legSwing = isWalkingMotion ? Math.sin(walkCycle) * 18 : 0;
  const armSwing = isWalkingMotion
    ? Math.sin(walkCycle + Math.PI) * 16
    : 0;
  const bounceY =
    phase === 'walking' ||
    phase === 'approaching' ||
    isKkWalkingOut ||
    isChWalkingSearch ||
    isSsWalkingSearch ||
    isPieupWalking
      ? Math.abs(Math.sin(walkCycle)) * 4
      : 0;
  const targetStartX =
    activeChar === 'ㄲ'
      ? 280
      : activeChar === 'ㅋ'
      ? 280
      : activeChar === 'ㅌ'
      ? 324
      : activeChar === 'ㅊ' || activeChar === 'ㅆ'
      ? 260
      : activeChar === 'ㅈ'
      ? 286
      : activeChar === 'ㅍ'
      ? 258
      : ACTION_SPOT_X;
  const jollaFacing =
    phase === 'walking'
      ? anim.walkDir
      : phase === 'approaching'
      ? targetStartX >= anim.approachStartX
        ? 1
        : -1
      : activeChar === 'ㅆ' && phase === 'action' && anim.actionT >= 0.12 && anim.actionT < 0.26
      ? -1
      : activeChar === 'ㅍ' &&
        phase === 'action' &&
        (anim.actionT < 0.14 || (anim.actionT >= 0.14 && anim.actionT < 0.62 && pieupShuttleLocal < 0.48))
      ? -1
      : 1;

  const getSsJollaX = (tt: number) => {
    if (tt < 0.12) return 260 + (tt / 0.12) * 175;
    if (tt < 0.26) return 435 - ((tt - 0.12) / 0.14) * 225;
    if (tt < 0.36) return 210 + ((tt - 0.26) / 0.10) * 120;
    return 330;
  };

  let jollaX = anim.walkX;
  let jollaY = GROUND_Y - 52 - bounceY;
  let jollaRot = 0;
  let jollaScaleX = 1;
  let jollaScaleY = 1;
  let jollaFaceMode: JollamanFaceMode = 'happy';
  let showHeadBump = false;
  const headOnFire = false;
  const showXraySkeleton = false;

  if (phase === 'walking' || phase === 'approaching') {
    jollaFaceMode = 'happy';
  } else if (phase === 'action') {
    const t = anim.actionT;
    switch (activeChar) {
      case 'ㄲ': {
        if (t < 0.14) {
          // Starts at exact same kitchen spot as ㅋ ending (x=280), peels squashed [ㄱ] dough off head crying!
          jollaX = 280;
          jollaFaceMode = 'crying';
        } else if (t < 0.24) {
          // Walks right across kitchen toward exit door (x = 280 -> 560)
          const walkK = (t - 0.14) / 0.10;
          jollaX = 280 + walkK * 280;
          jollaFaceMode = 'crying';
        } else if (t < 0.30) {
          // Reaches kitchen exit door (x=595) and physically pushes door open!
          const openK = (t - 0.24) / 0.06;
          jollaX = 560 + openK * 22;
          jollaFaceMode = 'crying';
        } else if (t < 0.46) {
          // Seamless outdoor continuation: steps out front door (x=345) straight into parked truck (x=468)!
          const walkOut = (t - 0.30) / 0.16;
          jollaX = 345 + walkOut * 101;
          jollaFaceMode = 'crying';
        } else if (t < 0.76) {
          // Rebounds slightly while oversized ㄲ slowly pinches between door & truck into [ㄱ]!
          const rebT = Math.min(1, (t - 0.46) / 0.10);
          jollaX = 446 - rebT * 54;
          jollaFaceMode = t < 0.56 ? 'panic' : 'crying';
          showHeadBump = true;
        } else if (t < 0.85) {
          // Steps toward shortened truck side and spots the contest flyer!
          const stepT = (t - 0.76) / 0.09;
          jollaX = 392 + stepT * 80;
          jollaFaceMode = stepT > 0.4 ? 'determined' : 'crying';
        } else {
          jollaX = 472;
          jollaFaceMode = 'determined';
        }
        break;
      }
      case 'ㅅ': {
        if (t < 0.30) {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X - 18;
        } else {
          // Puts on crisp white chef coat & ties apron waist belt tightly -> outfit closeup -> eyes closeup!
          jollaFaceMode = 'determined';
          jollaX = ACTION_SPOT_X;
          jollaY = GROUND_Y - 52;
        }
        break;
      }
      case 'ㅈ': {
        // Kneading wide pizza dough into huge 3D clay king dumpling directly with both hands!
        jollaFaceMode = 'determined';
        jollaX = 286;
        jollaY = GROUND_Y - 52;
        break;
      }
      case 'ㅊ': {
        if (t < 0.24) {
          // Searches through dense flower meadow looking for the "ㅊ" flower!
          const sT = t / 0.24;
          jollaFaceMode = 'happy';
          jollaX = 260 + sT * 138;
          jollaRot = Math.sin(sT * Math.PI * 3) * 8;
        } else if (t < 0.40) {
          // Spots the ㅊ flower and reaches forward to snap it!
          jollaFaceMode = 'determined';
          jollaX = 398;
          jollaRot = 6;
        } else if (t < 0.68) {
          // Snaps flower! Watches ㅊ top dot & ㅡ vanish -> ㅅ!
          jollaFaceMode = 'panic';
          jollaX = 396;
          jollaRot = -4;
        } else {
          // Holds drooping wilted flower as ㅅ wilts into [ㄷ]!
          jollaFaceMode = 'dizzy';
          jollaX = 396;
          jollaRot = 0;
        }
        break;
      }
      case 'ㅋ': {
        jollaX = 280;
        if (t < 0.34) {
          jollaFaceMode = 'happy';
        } else if (t < 0.52) {
          jollaFaceMode = 'panic';
          jollaX = 280 + Math.sin(t * 48) * 3;
        } else {
          // Splat! Giant Larva dough lands right on head, squashing ㅋ's 2 bars into ㄱ!
          const impactBounce = Math.sin(Math.min(1, (t - 0.52) / 0.18) * Math.PI);
          jollaFaceMode = 'squashed';
          jollaY = GROUND_Y - 52 + 8 + impactBounce * 6;
          jollaScaleX = 1.18 + impactBounce * 0.1;
          jollaScaleY = 0.84 - impactBounce * 0.08;
        }
        break;
      }
      case 'ㅌ': {
        if (t < 0.08) {
          // Reaches forward with both hands to grip the giant radish stem collar
          const reachT = t / 0.08;
          jollaFaceMode = 'determined';
          jollaX = 324 + reachT * 4;
          jollaRot = reachT * 6;
        } else if (t < 0.46) {
          // Grips radish with BOTH hands & strains backward pulling hard!
          const pullP = (t - 0.08) / 0.38;
          const tugShake = Math.sin(pullP * Math.PI * 5) * 4;
          jollaFaceMode = 'straining';
          jollaX = 328 - pullP * 14 + tugShake * 0.4;
          jollaY = GROUND_Y - 52 + pullP * 4;
          jollaRot = -10 - pullP * 18 + tugShake;
        } else if (t < 0.66) {
          // POP! Radish shoots out -> Jollaman tumbles backward onto the dirt!
          const recT = (t - 0.46) / 0.20;
          jollaFaceMode = 'panic';
          showHeadBump = true;
          jollaX = 314 - recT * 62;
          jollaY = GROUND_Y - 52 - Math.sin(recT * Math.PI) * 32 + recT * 32;
          jollaRot = -28 - recT * 58;
        } else {
          // Watches amazed/dizzy as colossal radish crushes ㅌ ridge flat into [ㄷ]!
          jollaFaceMode = 'dizzy';
          showHeadBump = true;
          jollaX = 252;
          jollaY = GROUND_Y - 20;
          jollaRot = -86;
        }
        break;
      }
      case 'ㅍ': {
        if (t < 0.14) {
          // Stands next to stainless steamer pot (x=198), lifts domed lid open!
          jollaX = 258;
          jollaFaceMode = 'determined';
        } else if (t < 0.62) {
          // Physically shuttles dumplings 1..10 from open steamer (x=246) onto single-column ㅍ table (x=445)!
          const moveT = pieupShuttleLocal < 0.48 ? 0 : Math.min(1, (pieupShuttleLocal - 0.48) / 0.42);
          jollaX = 246 + moveT * 78;
          jollaFaceMode = 'determined';
        } else if (t < 0.80) {
          // Table snaps "우지직!" -> surprised as ㅍ sinks into [ㅂ]!
          jollaX = 308;
          jollaFaceMode = 'panic';
        } else {
          // Crowned Championship Winner! Joyful face holding trophy!
          jollaX = 285;
          jollaFaceMode = 'joyful';
          jollaY = GROUND_Y - 52 - (t < 0.96 ? Math.abs(Math.sin((t - 0.80) * 16)) * 18 : 0);
        }
        break;
      }
      case 'ㅆ': {
        if (t < 0.36) {
          // Wanders frantically everywhere tossing utensils, radishes & carrots looking for secret broth!
          jollaFaceMode = 'panic';
          jollaX = getSsJollaX(t);
        } else if (t < 0.50) {
          // Stretches arm behind prep counter fumbling for hidden broth!
          jollaFaceMode = 'straining';
          jollaX = 330;
        } else if (t < 0.64) {
          // Pulls [ㄷ] broth pack UP from behind the countertop slab!
          jollaFaceMode = 'determined';
          jollaX = 330;
        } else if (t < 0.80) {
          // Physically carries [ㄷ] broth in both hands walking straight over to the pot!
          const walkP = (t - 0.64) / 0.16;
          jollaFaceMode = 'determined';
          jollaX = 330 + walkP * 142;
        } else {
          // Reaches pot (x = 472), pours broth directly inside, and celebrates in triumph!
          jollaFaceMode = 'determined';
          jollaX = 472;
          jollaY =
            GROUND_Y -
            52 -
            (t >= 0.90 && t < 0.99 ? Math.abs(Math.sin((t - 0.90) * 24)) * 16 : 0);
        }
        break;
      }
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    switch (activeChar) {
      case 'ㄲ':
        jollaFaceMode = 'determined';
        jollaX = 472;
        jollaY = GROUND_Y - 52;
        break;
      case 'ㅅ':
        jollaFaceMode = 'determined';
        jollaX = ACTION_SPOT_X;
        jollaY = GROUND_Y - 52;
        break;
      case 'ㅈ':
        jollaFaceMode = 'determined';
        jollaX = 286;
        jollaY = GROUND_Y - 52;
        break;
      case 'ㅊ':
        jollaFaceMode = 'dizzy';
        jollaX = 396;
        jollaY = GROUND_Y - 52;
        break;
      case 'ㅋ':
        jollaFaceMode = 'squashed';
        jollaX = 280;
        jollaY = GROUND_Y - 44;
        jollaScaleX = 1.18;
        jollaScaleY = 0.84;
        break;
      case 'ㅌ':
        jollaFaceMode = 'dizzy';
        showHeadBump = true;
        jollaX = 252;
        jollaY = GROUND_Y - 20;
        jollaRot = -86;
        break;
      case 'ㅍ':
        jollaFaceMode = 'joyful';
        jollaX = 285;
        jollaY = GROUND_Y - 52;
        break;
      case 'ㅆ':
        jollaFaceMode = 'determined';
        jollaX = 472;
        jollaY = GROUND_Y - 52;
        break;
    }
  }

  const revealSubtitle = tRevealSubtitle(6, selectedItem.char, selectedItem.gagSummary);
  const isKieukCloseup =
    activeChar === 'ㅋ' && ((phase === 'action' && anim.actionT >= 0.48) || phase === 'aftermath');
  const isKkCrushCloseup =
    activeChar === 'ㄲ' && phase === 'action' && anim.actionT >= 0.46 && anim.actionT < 0.76;
  const isKkFlyerCloseup =
    activeChar === 'ㄲ' && ((phase === 'action' && anim.actionT >= 0.76) || phase === 'aftermath');
  const isTieutPullCloseup =
    activeChar === 'ㅌ' && phase === 'action' && anim.actionT >= 0.08 && anim.actionT < 0.46;
  const isTieutCrushCloseup =
    activeChar === 'ㅌ' && ((phase === 'action' && anim.actionT >= 0.60) || phase === 'aftermath');
  const isChieutMorphCloseup =
    activeChar === 'ㅊ' && ((phase === 'action' && anim.actionT >= 0.34) || phase === 'aftermath');
  const isSiotOutfitCloseup =
    activeChar === 'ㅅ' && phase === 'action' && anim.actionT >= 0.32 && anim.actionT < 0.68;
  const isSiotEyesCloseup =
    activeChar === 'ㅅ' && ((phase === 'action' && anim.actionT >= 0.68) || phase === 'aftermath');
  const isJieutCloseup =
    activeChar === 'ㅈ' && ((phase === 'action' && anim.actionT >= 0.10) || phase === 'aftermath');
  const isSsiotFoundCloseup =
    activeChar === 'ㅆ' && ((phase === 'action' && anim.actionT >= 0.36) || phase === 'aftermath');
  const isPieupFinaleCloseup =
    activeChar === 'ㅍ' && ((phase === 'action' && anim.actionT >= 0.22) || phase === 'aftermath');
  const cameraViewBox = isKieukCloseup
    ? shorts.computeViewBox(jollaX + 10, GROUND_Y - 96, {
        exactAnchor: true,
        sceneZoom: 1.72,
        anchorYOverride: GROUND_Y - 96,
      })
    : isKkCrushCloseup
    ? shorts.computeViewBox(426, 274, {
        exactAnchor: true,
        sceneZoom: 1.72,
        anchorYOverride: 274,
      })
    : isKkFlyerCloseup
    ? shorts.computeViewBox(584, 257, {
        exactAnchor: true,
        sceneZoom: 1.54,
        anchorYOverride: 257,
      })
    : isTieutPullCloseup
    ? shorts.computeViewBox(358, 294, {
        exactAnchor: true,
        sceneZoom: 1.32,
        anchorYOverride: 294,
      })
    : isTieutCrushCloseup
    ? shorts.computeViewBox(525, 386, {
        exactAnchor: true,
        sceneZoom: 1.36,
        anchorYOverride: 386,
      })
    : isChieutMorphCloseup
    ? shorts.computeViewBox(436, 266, {
        exactAnchor: true,
        sceneZoom: 1.46,
        anchorYOverride: 266,
      })
    : isSiotOutfitCloseup
    ? shorts.computeViewBox(jollaX - 24, GROUND_Y - 52, {
        exactAnchor: true,
        sceneZoom: 2.32,
        anchorYOverride: GROUND_Y - 52,
      })
    : isSiotEyesCloseup
    ? shorts.computeViewBox(jollaX, GROUND_Y - 88, {
        exactAnchor: true,
        sceneZoom: 3.05,
        anchorYOverride: GROUND_Y - 88,
      })
    : isJieutCloseup
    ? shorts.computeViewBox(376, 266, {
        exactAnchor: true,
        sceneZoom: 1.16,
        anchorYOverride: 266,
      })
    : isSsiotFoundCloseup
    ? shorts.computeViewBox(448, GROUND_Y - 96, {
        exactAnchor: true,
        sceneZoom: 1.58,
        anchorYOverride: GROUND_Y - 96,
      })
    : isPieupFinaleCloseup
    ? shorts.computeViewBox(442, 224, {
        exactAnchor: true,
        sceneZoom: 1.05,
        anchorYOverride: 224,
      })
    : shorts.computeViewBox(jollaX, jollaY);

  return (
    <JollamanStageShell
      icon="⚡"
      title="6. J-받침맨 (끝소리 3대장 변신)"
      accentButtonClass="bg-violet-600 hover:bg-violet-700"
      stageBgClass="bg-sky-100"
      ariaLabel="J-man 6 받침 2탄 끝소리 3대장 변신 2D 시뮬레이션 무대"
      cameraViewBox={cameraViewBox}
      phase={phase}
      walkTime={anim.walkTime}
      shorts={shorts}
      bgmConfig={{
        track: getBgmTrackForSeries('batchim2'),
        enabled: bgmEnabled,
        audioEnabled,
        onToggle: () => setBgmEnabled((prev) => !prev),
        activeClass: 'bg-violet-50 text-violet-800 border-violet-200 hover:bg-violet-100',
        activeLabel: BGM_TRACK_LABELS[getBgmTrackForSeries('batchim2')].badge,
        title: BGM_TRACK_LABELS[getBgmTrackForSeries('batchim2')].title,
      }}
      items={BATCHIM2_ITEMS}
      selectedItem={selectedItem}
      learnedKeys={learnedChars}
      getKey={(item) => item.char}
      getSkyX={(item) => item.skyX}
      getSkyY={(item) => item.skyY}
      getColor={(item) => item.color}
      skyTokenStyle="balloon"
      orbRadius={30}
      orbFontSize={32}
      getTokenText={(item) => item.char}
      balloonFamilyKnots={[
        { keys: ['ㅋ', 'ㄲ'], knotX: 122, knotY: 128, label: '[ㄱ]', color: '#0284C7' },
        { keys: ['ㅌ', 'ㅊ', 'ㅅ', 'ㅈ', 'ㅆ'], knotX: 504, knotY: 132, label: '[ㄷ]', color: '#E11D48' },
        { keys: ['ㅍ'], knotX: 896, knotY: 132, label: '[ㅂ]', color: '#059669' },
      ]}
      softBalloonStyle={true}
      hideComicBubble={true}
      tabGroups={[
        {
          anchorChar: 'ㄱ',
          anchorTitle: '대표음 [ㄱ] (클릭 불가 · 받침1에서 학습)',
          keys: ['ㅋ', 'ㄲ'],
        },
        {
          anchorChar: 'ㄷ',
          anchorTitle: '대표음 [ㄷ] (클릭 불가 · 받침1에서 학습)',
          keys: ['ㅌ', 'ㅊ', 'ㅅ', 'ㅈ', 'ㅆ'],
        },
        {
          anchorChar: 'ㅂ',
          anchorTitle: '대표음 [ㅂ] (클릭 불가 · 받침1에서 학습)',
          keys: ['ㅍ'],
        },
      ]}
      onSelectItem={handleItemClick}
      onResetToWalking={resetToWalking}
      captionBarWidth={610}
      walkingHint="하늘의 받침 8종 → [ㄱ · ㄷ · ㅂ] 3대장 변신쇼!"
      activeCaption={`${selectedItem.triggerWord} [${selectedItem.pronunciation}] · ${selectedItem.soundLabel}`}
      revealAriaLabel={`${selectedItem.soundLabel}, ${selectedItem.triggerWord} [${selectedItem.pronunciation}] 학습 화면`}
      revealGlyph={`${selectedItem.char}→${selectedItem.repSound}`}
      revealHeadline={
        <span className="inline-flex flex-wrap items-baseline justify-center text-center">
          <span className="mr-2.5">받침</span>
          <span style={{ color: selectedItem.color }}>{selectedItem.char}</span>
          <span aria-hidden="true" className="mx-2 sm:mx-2.5 text-slate-400">➔</span>
          <span className="mr-3.5 sm:mr-4 font-black" style={{ color: selectedItem.color }}>
            [{selectedItem.repSound}]
          </span>
          <span>
            {selectedItem.triggerWord} [{selectedItem.pronunciation}]
          </span>
        </span>
      }
      revealSubtitle={revealSubtitle}
      unifiedExternalCaptionBar={true}
      externalTipNode={
        <UnifiedStageTipBox
          {...getBatchim2Tip(
            lang,
            phase === 'walking',
            selectedItem.char,
            selectedItem.repSound,
            selectedItem.triggerWord,
            selectedItem.pronunciation
          )}
        />
      }
      flashcard={(() => {
        const word = selectedItem.triggerWord;
        const pron = selectedItem.pronunciation;
        const targetChar = selectedItem.sampleSyllable;
        return {
          glyph: `${selectedItem.char}→${selectedItem.repSound}`,
          glyphNode: (
            <Batchim2TransformGlyph
              origChar={selectedItem.char}
              repSound={selectedItem.repSound}
              accentColor={selectedItem.color}
              active={phase === 'reveal'}
            />
          ),
          subLabel: `${selectedItem.soundLabel} [${BATCHIM2_FINAL_ROMAN[selectedItem.repSound] ?? ''}]`,
          accentColor: selectedItem.color,
          headlineNode: (
            <>
              {word.split('').map((ch, idx) => (
                <span key={idx} style={ch === targetChar ? { color: selectedItem.color } : undefined}>
                  {ch}
                </span>
              ))}{' '}
              <span className="text-slate-500 font-bold">[{pron}]</span>
            </>
          ),
          headlineCharLen: word.length + pron.length + 3,
          meaning: tWordMeaning(6, selectedItem.char, SERIES6_MEANINGS[selectedItem.char]),
          romanization: romanizeKorean(pron),
          cornerIcon: getSeriesCornerIcon(6, selectedItem.char, anim.walkTime),
        };
      })()}
      backdropSlot={
        <Batchim2Backdrop
          activeChar={phase === 'walking' ? BATCHIM2_ITEMS[0].char : activeChar}
          isWalkingMode={false}
          walkTime={anim.walkTime}
          scrollOffset={anim.worldScrollX}
          kkIndoorKitchen={kkIndoorKitchen}
          hideKieukSign={phase === 'walking'}
        />
      }
    >
      {/* 3. SCENARIO PROPS & TRANSFORM GAGS */}
      {phase !== 'walking' && (
        <g opacity={phase === 'approaching' ? Math.min(1, anim.objectAppear * 1.2) : 1}>
          {/* ㄲ (밖): Starts inside kitchen identical to ㅋ -> peels dough -> opens kitchen door -> runs outside into truck -> slow ㄲ crush into [ㄱ] -> spots flyer! */}
          {activeChar === 'ㄲ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const indoorDoorOpenRatio =
              phase === 'action' && t >= 0.24 ? Math.min(1, (t - 0.24) / 0.06) : 0;
            const bumpShake =
              phase === 'action' && t >= 0.46 && t < 0.64
                ? Math.sin((t - 0.46) * 85) * 6 * (1 - (t - 0.46) / 0.18)
                : 0;
            const showPinchBlock = phase === 'aftermath' || phase === 'reveal' || (phase === 'action' && t >= 0.34);
            const pinchT =
              phase === 'aftermath' || phase === 'reveal'
                ? 1
                : phase === 'action' && t >= 0.46
                ? Math.min(1, (t - 0.46) / 0.26)
                : 0;
            const showPeelDough = phase === 'approaching' || (phase === 'action' && t < 0.14);
            const peelOffset = phase === 'action' && t >= 0.06 ? Math.min(1, (t - 0.06) / 0.08) : 0;

            return kkIndoorKitchen ? (
              <g>
                {/* Peeled-off [ㄱ] dough blob from ㅋ being tossed aside in kitchen */}
                {showPeelDough && (
                  <g
                    transform={`translate(${280 - peelOffset * 68}, ${GROUND_Y - 122 - Math.sin(peelOffset * Math.PI) * 28 + peelOffset * 55}) rotate(${-peelOffset * 120}) scale(0.76)`}
                    opacity={1 - peelOffset * 0.85}
                  >
                    <LarvaKieukDoughSvg squashT={1} splatted={true} />
                  </g>
                )}

                {/* Kitchen Exit Door at x = 595 swung open by Jollaman */}
                <g transform={`translate(595, ${GROUND_Y})`}>
                  <HouseFrontDoorSvg openRatio={indoorDoorOpenRatio} />
                </g>
              </g>
            ) : (
              <g>
                {/* Open Front Door Outside at x = 338 */}
                <g transform={`translate(338, ${GROUND_Y})`}>
                  <HouseFrontDoorSvg openRatio={1} />
                </g>

                {/* Shortened Parked Truck with Black & White Chef Flyer outside at x = 468 */}
                <g transform={`translate(468, ${GROUND_Y})`}>
                  <WinterParkedTruckSvg bumpShake={bumpShake} walkTime={anim.walkTime} />
                </g>

                {/* Exaggerated Giant ㄲ Block Slowly Pinched Between Door & Truck -> [ㄱ]! */}
                {showPinchBlock && (
                  <g transform={`translate(426, ${GROUND_Y - 94})`}>
                    <PinchedSsangGiyeokSvg pinchT={pinchT} walkTime={anim.walkTime} />
                  </g>
                )}

                {/* Truck Collision Comic Impact Burst */}
                {phase === 'action' && t >= 0.46 && t < 0.62 && (
                  <g transform={`translate(458, ${GROUND_Y - 66})`}>
                    <ComicImpactBurstSvg scale={1.2} fill="#FEF08A" stroke="#EF4444" />
                  </g>
                )}
              </g>
            );
          })()}

          {/* ㅅ (옷): Large ingredient/cookware crate in corner + Crisp white chef uniform -> golden ㄷ apron glow + eyes! */}
          {activeChar === 'ㅅ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const dressed = phase === 'aftermath' || phase === 'reveal' || t >= 0.30;
            return (
              <g>
                <g transform={`translate(148, ${GROUND_Y})`}>
                  <ChefIngredientsCrateSvg />
                </g>
                <g transform={`translate(${ACTION_SPOT_X + 76}, ${GROUND_Y})`}>
                  <ChefGarmentRackSvg dressed={dressed} />
                </g>
                {!dressed ? (
                  <g transform="translate(508, 224)">
                    <BatchimWordHighlightSignSvg target="옷" fontSize={36} arrowTo={[-86, 54]} />
                  </g>
                ) : (
                  <g transform={`translate(242, ${GROUND_Y - 90})`}>
                    <BatchimWordHighlightSignSvg target="옷" fontSize={34} arrowTo={[56, 34]} />
                  </g>
                )}
                {phase === 'action' && t >= 0.30 && t < 0.64 && (
                  <g transform={`translate(${ACTION_SPOT_X}, ${GROUND_Y - 46})`}>
                    <SparkleBurstSvg progress={(t - 0.30) / 0.34} color="#E11D48" />
                  </g>
                )}
              </g>
            );
          })()}

          {/* ㅈ (빚다): Shapes dumplings 1, 2... then 3~10 rapidly into [ㄷ] Steamer + "만두를 빚자!" */}
          {activeChar === 'ㅈ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const kneadProgress =
              phase === 'aftermath' || phase === 'reveal'
                ? 1
                : phase === 'action' && t >= 0.08
                ? Math.min(1, (t - 0.08) / 0.82)
                : 0;
            const showThought = phase === 'aftermath' || phase === 'reveal' || (phase === 'action' && t >= 0.08);
            return (
              <g>
                <g transform={`translate(334, ${GROUND_Y})`}>
                  <DumplingPrepStationSvg kneadProgress={kneadProgress} walkTime={anim.walkTime} />
                </g>
                {showThought && (
                  <g transform={`translate(182, ${GROUND_Y - 176})`}>
                    <ThoughtCloudBubbleSvg
                      prefix="만두를 "
                      target="빚"
                      suffix="자!"
                      tailSide="right"
                      scale={1.18}
                    />
                  </g>
                )}
                {phase === 'action' && t >= 0.86 && t < 1.0 && (
                  <g transform={`translate(430, ${GROUND_Y - 118})`}>
                    <SparkleBurstSvg progress={(t - 0.86) / 0.14} color="#F59E0B" />
                  </g>
                )}
              </g>
            );
          })()}

          {/* ㅊ (꽃): Endless flower meadow -> finds "ㅊ" flower & snaps it -> ㅊ loses top dot & ㅡ (ㅅ) -> wilts into [ㄷ]! */}
          {activeChar === 'ㅊ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const picked = phase === 'aftermath' || phase === 'reveal' || t >= 0.40;
            const foundPulse = phase === 'action' && t >= 0.20 && t < 0.40;
            const snapT =
              phase === 'aftermath' || phase === 'reveal'
                ? 1
                : phase === 'action' && t >= 0.40
                ? Math.min(1, (t - 0.40) / 0.20)
                : 0;
            const wiltT =
              phase === 'aftermath' || phase === 'reveal'
                ? 1
                : phase === 'action' && t >= 0.68
                ? Math.min(1, (t - 0.68) / 0.26)
                : 0;
            const showMorphCard = phase === 'aftermath' || phase === 'reveal' || (phase === 'action' && t >= 0.24);

            return (
              <g>
                {/* Dense Colorful Flower Meadow */}
                <g transform={`translate(0, ${GROUND_Y})`}>
                  <FlowerMeadowFieldSvg walkTime={anim.walkTime} />
                </g>

                {/* Giant Pulled Radish from ㅌ Carried Behind Jollaman (full original color, no heavy outline) */}
                <g transform={`translate(154, ${GROUND_Y - 14}) rotate(-78) scale(1.12)`}>
                  <ColossalFarmRadishSvg pulledOut={true} walkTime={anim.walkTime} subtleOutline={true} />
                </g>

                {/* Hero "ㅊ"-marked Flower (turns into snapped stem stump once picked!) */}
                <g transform={`translate(435, ${GROUND_Y})`}>
                  <ChieutHeroFlowerSvg picked={picked} foundPulse={foundPulse} walkTime={anim.walkTime} />
                </g>

                {/* Unified Target-Word Callout: "꽃" + Red Arrow pointing straight to the ㅊ flower */}
                <g transform="translate(312, 184)">
                  <BatchimWordHighlightSignSvg target="꽃" fontSize={36} arrowTo={[98, 78]} />
                </g>

                {/* Snap Impact Burst ("뚝!") right on Stem Cut */}
                {phase === 'action' && t >= 0.39 && t < 0.56 && (
                  <g transform={`translate(433, ${GROUND_Y - 30})`}>
                    <ComicImpactBurstSvg scale={0.95} fill="#FEF08A" stroke="#E11D48" />
                  </g>
                )}

                {/* Crystal-Clear 3-Stage Morph Card: ㅊ -> ㅅ -> [ㄷ] */}
                {showMorphCard && (
                  <g transform={`translate(495, ${GROUND_Y - 134})`}>
                    <ChieutToSiotToDigeutSvg snapT={snapT} wiltT={wiltT} />
                  </g>
                )}
              </g>
            );
          })()}

          {/* ㅋ (부엌): ONE oversized Larva skillet held by left handle -> high toss -> splat on head -> ㅋ horizontal bars flatten into ㄱ! */}
          {activeChar === 'ㅋ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const splatted = phase === 'aftermath' || phase === 'reveal' || t >= 0.52;
            const panDir = jollaFacing;
            const handX = jollaX + panDir * 24 * jollaScaleX;
            const handY = jollaY - 5 * jollaScaleY;

            let panTiltDeg = 0;
            if (phase === 'action') {
              if (t < 0.16) {
                panTiltDeg = 12 * Math.sin((t / 0.16) * Math.PI);
              } else if (t < 0.25) {
                panTiltDeg = -38 * ((t - 0.16) / 0.09);
              } else if (t < 0.44) {
                panTiltDeg = -38 * (1 - (t - 0.25) / 0.19);
              } else {
                panTiltDeg = 22;
              }
            } else if (phase === 'aftermath' || phase === 'reveal') {
              panTiltDeg = 22;
            }

            const panRad = (panTiltDeg * Math.PI) / 180;
            let doughX = handX + panDir * 132 * Math.cos(panRad);
            let doughY = handY - 12 + 132 * Math.sin(panRad);
            let doughRot = panTiltDeg;
            let doughScaleX = 1;
            let doughScaleY = 1;

            if (phase === 'action') {
              if (t >= 0.20 && t < 0.52) {
                const arcT = (t - 0.20) / 0.32;
                const startX = 280 + 24 + 132;
                const startY = GROUND_Y - 68;
                const endX = 280;
                const endY = GROUND_Y - 120;
                doughX = startX + (endX - startX) * arcT;
                doughY = startY + (endY - startY) * arcT - Math.sin(arcT * Math.PI) * 215;
                doughRot = arcT * 360;
                doughScaleX = 0.88 + Math.sin(arcT * Math.PI) * 0.16;
                doughScaleY = 1.18 - Math.sin(arcT * Math.PI) * 0.14;
              } else if (t >= 0.52) {
                doughX = jollaX;
                doughY = jollaY - 68 * jollaScaleY;
                doughRot = 0;
              }
            } else if (phase === 'aftermath' || phase === 'reveal') {
              doughX = jollaX;
              doughY = jollaY - 68 * jollaScaleY;
              doughRot = 0;
            }

            return (
              <g>
                {/* Single Exaggerated Frying Pan held directly by its left handle */}
                <g transform={`translate(${handX}, ${handY}) scale(${panDir}, 1) rotate(${panTiltDeg})`}>
                  <LarvaChefPanSvg />
                </g>

                {/* Exaggerated Giant Larva-style ㅋ Dough (in flight) — when splatted, drawn above Jollaman's hat! */}
                {!splatted && (
                  <g transform={`translate(${doughX}, ${doughY}) rotate(${doughRot}) scale(${doughScaleX}, ${doughScaleY})`}>
                    <LarvaKieukDoughSvg squashT={0} splatted={false} />
                  </g>
                )}

                {phase === 'action' && t >= 0.52 && t < 0.72 && (
                  <g transform={`translate(${jollaX}, ${jollaY - 68 * jollaScaleY})`}>
                    <ComicImpactBurstSvg scale={1.2} fill="#FEF08A" stroke="#D97706" />
                  </g>
                )}
              </g>
            );
          })()}

          {/* ㅌ (밭): Giant ㅌ-shaped farm furrow + Jollaman grabs radish with BOTH hands, yanks it out -> colossal radish slams onto ㅌ furrow flattening it into [ㄷ]! */}
          {activeChar === 'ㅌ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const straining = phase === 'action' && t >= 0.08 && t < 0.46;
            const pulledOut = phase === 'aftermath' || phase === 'reveal' || t >= 0.46;
            const flattenT =
              phase === 'aftermath' || phase === 'reveal'
                ? 1
                : phase === 'action' && t >= 0.66
                ? Math.min(1, (t - 0.66) / 0.26)
                : 0;

            // Exact world position of Jollaman's gripped hands (local (31.5, -7.5))
            const rotRad = (jollaRot * Math.PI) / 180;
            const gripWorldX = jollaX + 31.5 * Math.cos(rotRad) - (-7.5) * Math.sin(rotRad);
            const gripWorldY = jollaY + 31.5 * Math.sin(rotRad) + (-7.5) * Math.cos(rotRad);

            let rx = 366;
            let ry = GROUND_Y - 56;
            let rrot = 0;

            if (phase === 'action') {
              if (t < 0.08) {
                const blend = t / 0.08;
                rx = 366 + (gripWorldX - 366) * blend;
                ry = (GROUND_Y - 56) + (gripWorldY - (GROUND_Y - 56)) * blend;
                rrot = -6 * blend;
              } else if (t < 0.46) {
                // Locked mathematically to Jollaman's two hands while yanking out!
                const pullP = (t - 0.08) / 0.38;
                rx = gripWorldX;
                ry = gripWorldY;
                rrot = -6 - pullP * 14;
              } else if (t < 0.66) {
                // Pops free & shoots high in arc directly into sunken ㅌ ground furrow below floor!
                const arcT = (t - 0.46) / 0.20;
                const startX = 338;
                const startY = GROUND_Y - 69;
                const endX = 522;
                const endY = GROUND_Y + 44;
                rx = startX + (endX - startX) * arcT;
                ry = startY + (endY - startY) * arcT - Math.sin(arcT * Math.PI) * 165;
                rrot = -20 - arcT * 66;
              } else if (t < 0.82) {
                // Rebounds & rolls right beside the flattened [ㄷ] furrow so sunken [ㄷ] reads clearly!
                const rebT = (t - 0.66) / 0.16;
                rx = 522 + rebT * 136;
                ry = GROUND_Y + 44 - Math.sin(rebT * Math.PI) * 32 + rebT * 4;
                rrot = -86 + rebT * 10;
              } else {
                rx = 658;
                ry = GROUND_Y + 48;
                rrot = -76;
              }
            } else if (phase === 'aftermath' || phase === 'reveal') {
              rx = 658;
              ry = GROUND_Y + 48;
              rrot = -76;
            }

            return (
              <g>
                {/* Soil Planting Pocket where Giant Radish Emerges */}
                <ellipse cx="368" cy={GROUND_Y - 2} rx="44" ry="11" fill="#451A03" />

                {/* Sunken ㅌ-Shaped Ground Furrow BELOW Floor ("바닥 아래 땅고랑") -> Flattens into [ㄷ]! */}
                <g transform={`translate(525, ${GROUND_Y})`}>
                  <TieutFarmRidgeSvg flattenT={flattenT} walkTime={anim.walkTime} />
                </g>

                {/* Unified Target-Word Callout: "밭" above the ㅌ -> [ㄷ] Ground Furrow */}
                <g transform="translate(546, 268)">
                  <BatchimWordHighlightSignSvg target="밭" fontSize={36} arrowTo={[-16, 86]} />
                </g>

                {/* Colossal Radish (Hand-locked during pull, arcing & slamming into sunken ㅌ furrow!) */}
                <g transform={`translate(${rx}, ${ry}) rotate(${rrot})`}>
                  <ColossalFarmRadishSvg pulledOut={pulledOut} straining={straining} walkTime={anim.walkTime} />
                </g>

                {/* Pop Burst & Ground Furrow Smash Impact Burst */}
                {phase === 'action' && t >= 0.46 && t < 0.60 && (
                  <g transform={`translate(356, ${GROUND_Y - 64})`}>
                    <ComicImpactBurstSvg scale={1.05} fill="#FEF08A" stroke="#16A34A" />
                  </g>
                )}
                {phase === 'action' && t >= 0.66 && t < 0.84 && (
                  <g transform={`translate(525, ${GROUND_Y + 42})`}>
                    <ComicImpactBurstSvg scale={1.25} fill="#FDE047" stroke="#DC2626" />
                  </g>
                )}
              </g>
            );
          })()}

          {/* ㅍ (높다): Finale! Opens steamer pot -> places 10 king dumplings in ONE vertical column -> "높다!" + 999점 -> ㅍ table collapses into [ㅂ] + "우승!!" */}
          {activeChar === 'ㅍ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const lidOpenT =
              phase === 'aftermath' || phase === 'reveal'
                ? 1
                : phase === 'action'
                ? Math.min(1, t / 0.12)
                : 0;
            const dumplingCount =
              phase === 'aftermath' || phase === 'reveal'
                ? 10
                : phase === 'action' && t >= 0.14
                ? t >= 0.62
                  ? 10
                  : Math.min(10, Math.floor((t - 0.14) / 0.048) + (pieupShuttleLocal >= 0.90 ? 1 : 0))
                : 0;
            const isCarrying =
              phase === 'action' &&
              t >= 0.14 &&
              t < 0.62 &&
              pieupShuttleLocal >= 0.30 &&
              pieupShuttleLocal < 0.90;
            const scorePhase =
              phase === 'aftermath' || phase === 'reveal'
                ? 1
                : phase === 'action' && t >= 0.45
                ? Math.min(1, (t - 0.45) / 0.18)
                : 0;
            const collapseT =
              phase === 'aftermath' || phase === 'reveal'
                ? 1
                : phase === 'action' && t >= 0.62
                ? Math.min(1, (t - 0.62) / 0.18)
                : 0;
            const won = phase === 'aftermath' || phase === 'reveal' || (phase === 'action' && t >= 0.80);

            return (
              <g>
                {/* Openable Steamer Pot on Left Contest Counter (x = 198, y = GROUND_Y - 62) */}
                <g transform={`translate(198, ${GROUND_Y - 62})`}>
                  <OpenableSteamerPotSvg
                    lidOpenT={lidOpenT}
                    remainingCount={Math.max(0, 10 - dumplingCount - (isCarrying ? 1 : 0))}
                    walkTime={anim.walkTime}
                  />
                </g>

                <g transform={`translate(445, ${GROUND_Y})`}>
                  <PieupHighTowerFinaleSvg
                    dumplingCount={dumplingCount}
                    scorePhase={scorePhase}
                    collapseT={collapseT}
                    won={won}
                    walkTime={anim.walkTime}
                  />
                </g>
                {phase === 'action' && t >= 0.62 && t < 0.78 && (
                  <g transform={`translate(445, ${GROUND_Y - 82})`}>
                    <ComicImpactBurstSvg scale={1.25} fill="#FEF08A" stroke="#DC2626" />
                  </g>
                )}
                {won && (
                  <>
                    <g transform={`translate(445, ${GROUND_Y - 125})`}>
                      <SparkleBurstSvg progress={(anim.walkTime * 1.3) % 1} color="#FDE047" />
                    </g>
                    {[
                      { x: -130, c: '#FACC15', sp: 28 },
                      { x: -65, c: '#F472B6', sp: 34 },
                      { x: 18, c: '#38BDF8', sp: 24 },
                      { x: 108, c: '#4ADE80', sp: 32 },
                      { x: 175, c: '#FB7185', sp: 26 },
                    ].map((cf, idx) => (
                      <rect
                        key={idx}
                        x={445 + cf.x + Math.sin(anim.walkTime * 4 + idx) * 10}
                        y={190 + ((anim.walkTime * cf.sp + idx * 25) % 150)}
                        width="8"
                        height="5"
                        rx="1"
                        transform={`rotate(${anim.walkTime * 120 + idx * 45}, ${445 + cf.x}, ${190 + ((anim.walkTime * cf.sp + idx * 25) % 150)})`}
                        fill={cf.c}
                      />
                    ))}
                  </>
                )}
              </g>
            );
          })()}

          {/* ㅆ (있다): Wanders frantically tossing utensils -> reaches behind prep counter -> pulls [ㄷ] broth up from behind slab -> carries in hands to pot & pours directly in! */}
          {activeChar === 'ㅆ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const reaching = phase === 'action' && t >= 0.36 && t < 0.50;
            const emerging = phase === 'action' && t >= 0.50 && t < 0.64;
            const pullT =
              phase === 'action' && t >= 0.50
                ? Math.min(1, (t - 0.50) / 0.14)
                : 0;
            const showShout = t >= 0.50 || phase === 'aftermath' || phase === 'reveal';
            const splashProgress =
              phase === 'aftermath' || phase === 'reveal'
                ? 1
                : phase === 'action' && t >= 0.86
                ? Math.min((t - 0.86) / 0.12, 1)
                : 0;
            const tossedItems: Array<{
              kind: 'ladle' | 'radish' | 'whisk' | 'carrot' | 'spatula';
              startT: number;
              dir: number;
            }> = [
              { kind: 'ladle', startT: 0.04, dir: -1 },
              { kind: 'radish', startT: 0.11, dir: -1 },
              { kind: 'whisk', startT: 0.18, dir: 1 },
              { kind: 'carrot', startT: 0.25, dir: 1 },
              { kind: 'spatula', startT: 0.32, dir: -1 },
            ];
            return (
              <g>
                <g transform={`translate(${ACTION_SPOT_X + 165}, ${GROUND_Y})`}>
                  <SecretBrothHotpotSvg
                    reaching={reaching}
                    emerging={emerging}
                    pullT={pullT}
                    splashProgress={splashProgress}
                    walkTime={anim.walkTime}
                  />
                </g>
                {phase === 'action' &&
                  tossedItems.map((item) => {
                    const p = (t - item.startT) / 0.18;
                    if (p < 0 || p > 1) return null;
                    const originX = getSsJollaX(item.startT);
                    const flyX = originX + item.dir * p * 125;
                    const flyY = GROUND_Y - 58 - Math.sin(p * Math.PI) * 105 + p * 42;
                    return (
                      <g
                        key={item.kind}
                        transform={`translate(${flyX}, ${flyY}) rotate(${item.dir * p * 460})`}
                        opacity={p > 0.8 ? 1 - (p - 0.8) / 0.2 : 1}
                      >
                        <TossedKitchenClutterSvg kind={item.kind} />
                      </g>
                    );
                  })}
                {phase === 'action' && t >= 0.04 && t < 0.50 && (
                  <g transform={`translate(${jollaX}, ${GROUND_Y - 148})`}>
                    <ThoughtCloudBubbleSvg text="육수가 없다;;" tailSide="left" scale={1.12} />
                  </g>
                )}
                {showShout && (
                  <g transform={`translate(${jollaX + 12}, ${GROUND_Y - 154})`}>
                    <BigShoutBubbleSvg prefix="" target="있" suffix="다!" tailSide="left" scale={1.32} />
                  </g>
                )}
                {phase === 'action' && t >= 0.88 && t < 1.0 && (
                  <g transform={`translate(${ACTION_SPOT_X + 213}, ${GROUND_Y - 92})`}>
                    <SparkleBurstSvg progress={(t - 0.88) / 0.12} color="#FACC15" />
                  </g>
                )}
              </g>
            );
          })()}
        </g>
      )}

      {/* 4. CHEF JOLLAMAN STICK FIGURE */}
      {(() => {
        const wearingChefUniform =
          phase !== 'walking' &&
          ((activeChar === 'ㅅ' &&
            ((phase === 'action' && anim.actionT >= 0.30) || phase === 'aftermath' || phase === 'reveal')) ||
            activeChar === 'ㅈ' ||
            activeChar === 'ㅆ' ||
            activeChar === 'ㅍ');

        const apronTied =
          phase !== 'walking' &&
          ((activeChar === 'ㅅ' &&
            ((phase === 'action' && anim.actionT >= 0.48) || phase === 'aftermath' || phase === 'reveal')) ||
            activeChar === 'ㅈ' ||
            activeChar === 'ㅆ' ||
            activeChar === 'ㅍ');

        const isPieupCarrying =
          activeChar === 'ㅍ' &&
          phase === 'action' &&
          anim.actionT >= 0.14 &&
          anim.actionT < 0.62 &&
          pieupShuttleLocal >= 0.30 &&
          pieupShuttleLocal < 0.90;

        const isSsiotCarryingBroth =
          activeChar === 'ㅆ' &&
          phase === 'action' &&
          anim.actionT >= 0.64 &&
          anim.actionT < 0.88;

        const customArmPose =
          activeChar === 'ㅋ' &&
          (phase === 'approaching' || phase === 'action' || phase === 'aftermath' || phase === 'reveal')
            ? 'panHold'
            : activeChar === 'ㄲ' && phase === 'action' && anim.actionT < 0.14
            ? 'peelHead'
            : activeChar === 'ㄲ' && phase === 'action' && anim.actionT >= 0.24 && anim.actionT < 0.30
            ? 'openDoor'
            : activeChar === 'ㅌ' && phase === 'action' && anim.actionT < 0.46
            ? 'pullRadish'
            : activeChar === 'ㅊ' &&
              ((phase === 'action' && anim.actionT >= 0.24) || phase === 'aftermath' || phase === 'reveal')
            ? 'pickFlower'
            : activeChar === 'ㅅ' && phase === 'action' && anim.actionT >= 0.30 && anim.actionT < 0.66
            ? 'apronTie'
            : activeChar === 'ㅈ' && phase === 'action' && anim.actionT >= 0.08 && anim.actionT < 0.90
            ? 'kneading'
            : activeChar === 'ㅆ' && phase === 'action' && anim.actionT >= 0.36 && anim.actionT < 0.58
            ? 'reachBehind'
            : activeChar === 'ㅆ' && phase === 'action' && anim.actionT >= 0.58 && anim.actionT < 0.80
            ? 'carryDumpling'
            : activeChar === 'ㅆ' && phase === 'action' && anim.actionT >= 0.80 && anim.actionT < 0.90
            ? 'openSteamer'
            : activeChar === 'ㅍ' &&
              phase === 'action' &&
              (anim.actionT < 0.14 || (anim.actionT < 0.62 && pieupShuttleLocal < 0.30))
            ? 'openSteamer'
            : isPieupCarrying
            ? 'carryDumpling'
            : (activeChar === 'ㅆ' &&
                ((phase === 'action' && anim.actionT >= 0.90) || phase === 'aftermath' || phase === 'reveal')) ||
              (activeChar === 'ㅍ' &&
                ((phase === 'action' && anim.actionT >= 0.80) || phase === 'aftermath' || phase === 'reveal'))
            ? 'victory'
            : undefined;

        const showChefSweat =
          (activeChar === 'ㅈ' && phase !== 'walking') ||
          (activeChar === 'ㅆ' && phase === 'action' && anim.actionT < 0.50) ||
          (activeChar === 'ㅌ' && phase === 'action' && anim.actionT >= 0.08 && anim.actionT < 0.46);
        const showGoldenCrown =
          activeChar === 'ㅍ' &&
          ((phase === 'action' && anim.actionT >= 0.80) || phase === 'aftermath' || phase === 'reveal');
        const showTrophy = showGoldenCrown;
        const showDizzy =
          (phase === 'aftermath' || phase === 'reveal') &&
          activeChar !== 'ㅋ' &&
          activeChar !== 'ㄲ' &&
          activeChar !== 'ㅅ' &&
          activeChar !== 'ㅈ' &&
          activeChar !== 'ㅆ' &&
          activeChar !== 'ㅍ';

        const kieukSquashT =
          activeChar === 'ㅋ'
            ? phase === 'aftermath' || phase === 'reveal'
              ? 1
              : phase === 'action' && anim.actionT >= 0.52
              ? Math.min(1, (anim.actionT - 0.52) / 0.30)
              : 0
            : 0;
        const kieukSplatted =
          activeChar === 'ㅋ' &&
          phase !== 'walking' &&
          phase !== 'approaching' &&
          ((phase === 'action' && anim.actionT >= 0.52) || phase === 'aftermath' || phase === 'reveal');
        const kkKitchenDoughOnHead =
          activeChar === 'ㄲ' &&
          (phase === 'approaching' || (phase === 'action' && anim.actionT < 0.06));

        const holdingPickedFlower =
          activeChar === 'ㅊ' &&
          phase !== 'walking' &&
          phase !== 'approaching' &&
          ((phase === 'action' && anim.actionT >= 0.40) || phase === 'aftermath' || phase === 'reveal');
        const pickedFlowerWiltT =
          activeChar === 'ㅊ'
            ? phase === 'aftermath' || phase === 'reveal'
              ? 1
              : phase === 'action' && anim.actionT >= 0.68
              ? Math.min(1, (anim.actionT - 0.68) / 0.26)
              : 0
            : 0;

        return (
          <g>
            <g
              transform={`translate(${jollaX}, ${jollaY}) rotate(${jollaRot}, 0, 0) scale(${
                jollaFacing * jollaScaleX
              }, ${jollaScaleY})`}
              onClick={toggleJollaPause}
              className="cursor-pointer"
            >
              <rect x="-28" y="-88" width="56" height="144" fill="transparent" />
              {jollaRot === 0 && jollaScaleY > 0.5 && (
                <ellipse cx="0" cy={52 + bounceY} rx="18" ry="5" fill="#1E293B" opacity="0.24" />
              )}
              <JollamanCharacterSvg
                faceMode={jollaFaceMode}
                isWalking={isWalkingMotion}
                legSwing={legSwing}
                armSwing={armSwing}
                showHeadBump={showHeadBump}
                showXraySkeleton={showXraySkeleton}
                headOnFire={headOnFire}
                walkTime={anim.walkTime}
                activeChar={activeChar}
                chefHat={true}
                chefUniform={wearingChefUniform}
                chefApronTied={apronTied}
                chefApronDigeutGlow={apronTied}
                sweatDrop={showChefSweat}
                goldenCrown={showGoldenCrown}
                lookDirection={
                  activeChar === 'ㄲ' &&
                  ((phase === 'action' && anim.actionT >= 0.78) || phase === 'aftermath' || phase === 'reveal')
                    ? 'right'
                    : 'center'
                }
                customArmPose={customArmPose}
              />

              {/* ㅋ (부엌) & ㄲ Initial Frame: Splatted [ㄱ] dough atop Chef Hat */}
              {(kieukSplatted || kkKitchenDoughOnHead) && (
                <g transform="translate(0, -68)">
                  <LarvaKieukDoughSvg squashT={kkKitchenDoughOnHead ? 1 : kieukSquashT} splatted={true} />
                </g>
              )}

              {/* ㅍ (높다): Plump King Dumpling Carried Directly in Jollaman's Hands! */}
              {isPieupCarrying && (
                <g transform="translate(32, -8) scale(0.42)">
                  <GiantClayKingDumplingSvg label="" />
                </g>
              )}

              {/* ㅆ (있다): [ㄷ] Broth Pack Held Directly in Jollaman's Hands -> Carried to Pot & Poured In! */}
              {isSsiotCarryingBroth && (() => {
                const t = anim.actionT;
                const dropP = t >= 0.80 ? Math.min(1, (t - 0.80) / 0.08) : 0;
                const bx = 32 + dropP * 29;
                const by = -14 - Math.sin(dropP * Math.PI) * 30 - dropP * 6;
                const brot = dropP * 44;
                return (
                  <g transform={`translate(${bx}, ${by}) rotate(${brot})`}>
                    <SecretBrothPackSvg scale={0.95} glowHalo={t < 0.72} walkTime={anim.walkTime} />
                  </g>
                );
              })()}

              {/* ㅊ (꽃): Picked flower held right in Jollaman's hand -> wilts & droops downward ("축 쳐짐")! */}
              {holdingPickedFlower && (
                <g transform="translate(29, -10)">
                  <PickedChieutFlowerSvg wiltT={pickedFlowerWiltT} />
                </g>
              )}

              {/* ㅍ (높다): Enlarged Golden 1st-Place Victory Trophy held aloft! */}
              {showTrophy && (
                <g transform="translate(-34, -60)">
                  <ChefVictoryTrophySvg walkTime={anim.walkTime} />
                </g>
              )}

              {/* Spinning Vector Dizzy Star in aftermath/reveal (only for comic mishap episodes) */}
              {showDizzy && (
                <DizzyStarOrbitSvg
                  walkTime={anim.walkTime}
                  cy={-84}
                />
              )}
            </g>
          </g>
        );
      })()}
    </JollamanStageShell>
  );
};
