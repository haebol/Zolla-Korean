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
  DumplingPrepStationSvg,
  FlowerMeadowFieldSvg,
  ChieutHeroFlowerSvg,
  PickedChieutFlowerSvg,
  ChieutToSiotToDigeutSvg,
  LarvaChefPanSvg,
  LarvaKieukDoughSvg,
  ColossalFarmRadishSvg,
  TieutFarmRidgeSvg,
  PieupForestTentSvg,
  GiantPineconeSvg,
  SecretBrothHotpotSvg,
  HieutKingSteamerFinaleSvg,
  ChefVictoryTrophySvg,
} from './JollamanSprites6';

const BATCHIM2_FINAL_ROMAN: Record<string, string> = {
  'ㄱ': 'k',
  'ㄷ': 't',
  'ㅂ': 'p',
};

const SERIES6_MEANINGS: Record<Batchim2Key, string> = {
  'ㅋ': 'Kitchen',
  'ㄲ': 'Outside',
  'ㅍ': 'Forest',
  'ㅌ': 'Farm Field',
  'ㅊ': 'Flower',
  'ㅅ': 'Chef Coat (Clothes)',
  'ㅈ': 'To Shape (Dumplings)',
  'ㅆ': 'To Exist / Have',
  'ㅎ': "Hieut (Letter 'ㅎ')",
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
    gagSummary: '왕후라이팬 스냅에 ㅋ 반죽 붕! 머리 위 철푸덕하며 가로줄이 납작 [ㄱ]!',
    color: '#0284C7',
    skyX: 90,
    skyY: 42,
  },
  {
    char: 'ㄲ',
    soundLabel: '받침 ㄲ → [ㄱ]',
    repSound: 'ㄱ',
    triggerWord: '밖',
    pronunciation: '박',
    sampleSyllable: '밖',
    gagSummary: '울며 부엌 밖 나갔다 트럭과 쿵! 문·트럭 사이에 ㄲ이 찡겨 [ㄱ] 되고 트럭 전단지 발견!',
    color: '#0284C7',
    skyX: 166,
    skyY: 58,
  },
  {
    char: 'ㅍ',
    soundLabel: '받침 ㅍ → [ㅂ]',
    repSound: 'ㅂ',
    triggerWord: '숲',
    pronunciation: '숩',
    sampleSyllable: '숲',
    gagSummary: '숲속 비법 향신료 찾다 솔방울 쿵! ㅍ 텐트가 [ㅂ]으로 착!',
    color: '#059669',
    skyX: 274,
    skyY: 48,
  },
  {
    char: 'ㅌ',
    soundLabel: '받침 ㅌ → [ㄷ]',
    repSound: 'ㄷ',
    triggerWord: '밭',
    pronunciation: '받',
    sampleSyllable: '밭',
    gagSummary: '두 손으로 대왕 무 쑥 뽑자 땅에 쿵! ㅌ 모양 밭이랑이 납작 [ㄷ]!',
    color: '#E11D48',
    skyX: 400,
    skyY: 42,
  },
  {
    char: 'ㅊ',
    soundLabel: '받침 ㅊ → [ㄷ]',
    repSound: 'ㄷ',
    triggerWord: '꽃',
    pronunciation: '꼳',
    sampleSyllable: '꽃',
    gagSummary: '꽃밭서 ㅊ 꽃 꺾자 윗꼭지·ㅡ 쏙 빠져 ㅅ 되고, 축 쳐져 [ㄷ]!',
    color: '#E11D48',
    skyX: 476,
    skyY: 58,
  },
  {
    char: 'ㅅ',
    soundLabel: '받침 ㅅ → [ㄷ]',
    repSound: 'ㄷ',
    triggerWord: '옷',
    pronunciation: '옫',
    sampleSyllable: '옷',
    gagSummary: '결승 위해 흰 요리사 옷 입고 앞치마 허리띠 질끈! 결연한 다짐!',
    color: '#E11D48',
    skyX: 552,
    skyY: 40,
  },
  {
    char: 'ㅈ',
    soundLabel: '받침 ㅈ → [ㄷ]',
    repSound: 'ㄷ',
    triggerWord: '빚다',
    pronunciation: '빋따',
    sampleSyllable: '빚',
    gagSummary: '흑백요리사 무대! 땀 뻘뻘 ㅈ 반죽을 [ㄷ] 쟁반에 둥글게 빚다!',
    color: '#E11D48',
    skyX: 628,
    skyY: 58,
  },
  {
    char: 'ㅆ',
    soundLabel: '받침 ㅆ → [ㄷ]',
    repSound: 'ㄷ',
    triggerWord: '있다',
    pronunciation: '읻따',
    sampleSyllable: '있',
    gagSummary: '"비장의 육수가 있다!" 황금 [ㄷ] 육수 팩이 전골 냄비에 쏙!',
    color: '#E11D48',
    skyX: 704,
    skyY: 42,
  },
  {
    char: 'ㅎ',
    soundLabel: '받침 ㅎ → [ㄷ]',
    repSound: 'ㄷ',
    triggerWord: '히읗',
    pronunciation: '히읃',
    sampleSyllable: '읗',
    gagSummary: 'ㅎ 찜기 뚜껑 열자 [ㄷ] 찜판 위 황금 왕만두 완성! 감격 우승!',
    color: '#E11D48',
    skyX: 780,
    skyY: 58,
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
  'ㅍ': 0.40,
  'ㅌ': 0.46,
  'ㅊ': 0.40,
  'ㅅ': 0.36,
  'ㅈ': 0.66,
  'ㅆ': 0.36,
  'ㅎ': 0.38,
};

const getActionDuration = (char: Batchim2Key): number => {
  switch (char) {
    case 'ㅋ':
      return 2.95;
    case 'ㄲ':
      return 5.20;
    case 'ㅍ':
      return 2.45;
    case 'ㅌ':
      return 3.60;
    case 'ㅊ':
      return 4.20;
    case 'ㅅ':
      return 2.3;
    case 'ㅈ':
      return 2.45;
    case 'ㅆ':
      return 2.45;
    case 'ㅎ':
      return 2.65;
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
    getSpeakText: (item) =>
      item.char === 'ㅎ'
        ? '받침 히으슨 ㄷ 소리, 히읗!'
        : `받침 ${item.char}은 ${item.repSound} 소리, ${item.triggerWord}!`,
    getTargetStartX: (item) =>
      item.char === 'ㄲ'
        ? 185
        : item.char === 'ㅋ'
        ? 280
        : item.char === 'ㅌ'
        ? 324
        : item.char === 'ㅊ'
        ? 260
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
      }
    },
    onAftermathStart: (item, audioOn) => {
      if (audioOn && item.char === 'ㅋ') {
        playCartoonSplat();
      }
    },
  });

  const activeChar = selectedItem.char;
  const isKkWalkingOut =
    activeChar === 'ㄲ' &&
    phase === 'action' &&
    ((anim.actionT >= 0.24 && anim.actionT < 0.46) || (anim.actionT >= 0.76 && anim.actionT < 0.85));
  const isChWalkingSearch =
    activeChar === 'ㅊ' && phase === 'action' && anim.actionT < 0.24;
  const isWalkingMotion =
    phase === 'walking' ||
    phase === 'approaching' ||
    isKkWalkingOut ||
    isChWalkingSearch;

  const legSwing = isWalkingMotion ? Math.sin(walkCycle) * 18 : 0;
  const armSwing = isWalkingMotion
    ? Math.sin(walkCycle + Math.PI) * 16
    : 0;
  const bounceY =
    phase === 'walking' || phase === 'approaching' || isKkWalkingOut || isChWalkingSearch
      ? Math.abs(Math.sin(walkCycle)) * 4
      : 0;
  const targetStartX =
    activeChar === 'ㄲ'
      ? 185
      : activeChar === 'ㅋ'
      ? 280
      : activeChar === 'ㅌ'
      ? 324
      : activeChar === 'ㅊ'
      ? 260
      : ACTION_SPOT_X;
  const jollaFacing =
    phase === 'walking'
      ? anim.walkDir
      : phase === 'approaching'
      ? targetStartX >= anim.approachStartX
        ? 1
        : -1
      : 1;

  let jollaX = anim.walkX;
  let jollaY = GROUND_Y - 52 - bounceY;
  let jollaRot = 0;
  let jollaScaleX = 1;
  let jollaScaleY = 1;
  let jollaFaceMode: JollamanFaceMode = 'happy';
  let showHeadBump = false;
  let headOnFire = false;
  let showXraySkeleton = false;

  if (phase === 'walking' || phase === 'approaching') {
    jollaFaceMode = 'happy';
  } else if (phase === 'action') {
    const t = anim.actionT;
    switch (activeChar) {
      case 'ㄲ': {
        if (t < 0.24) {
          // Inside kitchen: peels squashed dough off head while crying!
          jollaX = 185;
          jollaFaceMode = 'crying';
        } else if (t < 0.46) {
          // Opens door and rushes outside crying -> collides with parked truck at x=468!
          const walkT = (t - 0.24) / 0.22;
          jollaX = 185 + walkT * 261;
          jollaFaceMode = 'crying';
        } else if (t < 0.76) {
          // Rebounds slightly while ㄲ is slowly crushed between door & truck into ㄱ!
          const rebT = Math.min(1, (t - 0.46) / 0.10);
          jollaX = 446 - rebT * 54;
          jollaFaceMode = t < 0.56 ? 'panic' : 'crying';
          showHeadBump = true;
        } else if (t < 0.85) {
          // Steps toward truck side and spots the giant Black & White Chef flyer right on the truck!
          const stepT = (t - 0.76) / 0.09;
          jollaX = 392 + stepT * 82;
          jollaFaceMode = stepT > 0.4 ? 'determined' : 'crying';
        } else {
          // Looks up at the giant Black & White Chef flyer on the truck with determination!
          jollaX = 474;
          jollaFaceMode = 'determined';
        }
        break;
      }
      case 'ㅅ': {
        if (t < 0.36) {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X - 18;
        } else {
          // Puts on crisp white chef coat & ties apron waist belt tightly with determined gaze!
          jollaFaceMode = 'determined';
          jollaX = ACTION_SPOT_X;
          jollaY = GROUND_Y - 52;
        }
        break;
      }
      case 'ㅈ': {
        // Kneading white dough into round dumpling on contest prep counter with sweat drop!
        jollaFaceMode = 'determined';
        jollaX = ACTION_SPOT_X - 24;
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
        if (t < 0.24) {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X;
        } else if (t < 0.40) {
          jollaFaceMode = 'panic';
          jollaX = ACTION_SPOT_X + Math.sin(t * 52) * 3;
        } else {
          // Squashed neatly inside folded [ㅂ] tent peeking out!
          const sq = Math.min((t - 0.40) / 0.16, 1);
          jollaFaceMode = 'dizzy';
          showHeadBump = true;
          jollaX = ACTION_SPOT_X;
          jollaY = GROUND_Y - 52 + sq * 22;
        }
        break;
      }
      case 'ㅆ': {
        if (t < 0.32) {
          // Tense rival pressure before revealing secret broth!
          jollaFaceMode = 'determined';
          jollaX = ACTION_SPOT_X - 38;
        } else {
          // "비장의 육수가 있다!" — Celebrates as golden [ㄷ] broth splashes into hotpot!
          jollaFaceMode = 'determined';
          jollaX = ACTION_SPOT_X - 38;
          jollaY = GROUND_Y - 52 - (t < 0.56 ? Math.abs(Math.sin((t - 0.32) * 14)) * 16 : 0);
        }
        break;
      }
      case 'ㅎ': {
        if (t < 0.38) {
          jollaFaceMode = 'determined';
          jollaX = ACTION_SPOT_X - 44;
        } else {
          // Giant golden king dumpling revealed -> celebrates championship trophy!
          jollaFaceMode = 'determined';
          jollaX = ACTION_SPOT_X - 44;
          jollaY = GROUND_Y - 52 - (t < 0.72 ? Math.abs(Math.sin((t - 0.38) * 14)) * 18 : 0);
        }
        break;
      }
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    switch (activeChar) {
      case 'ㄲ':
        jollaFaceMode = 'determined';
        jollaX = 474;
        jollaY = GROUND_Y - 52;
        break;
      case 'ㅅ':
        jollaFaceMode = 'determined';
        jollaX = ACTION_SPOT_X;
        jollaY = GROUND_Y - 52;
        break;
      case 'ㅈ':
        jollaFaceMode = 'determined';
        jollaX = ACTION_SPOT_X - 24;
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
        jollaFaceMode = 'dizzy';
        showHeadBump = true;
        jollaX = ACTION_SPOT_X;
        jollaY = GROUND_Y - 30;
        break;
      case 'ㅆ':
        jollaFaceMode = 'determined';
        jollaX = ACTION_SPOT_X - 38;
        jollaY = GROUND_Y - 52;
        break;
      case 'ㅎ':
        jollaFaceMode = 'determined';
        jollaX = ACTION_SPOT_X - 44;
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
  const cameraViewBox = isKieukCloseup
    ? shorts.computeViewBox(jollaX + 10, GROUND_Y - 96, {
        exactAnchor: true,
        sceneZoom: 1.72,
        anchorYOverride: GROUND_Y - 96,
      })
    : isKkCrushCloseup
    ? shorts.computeViewBox(426, 276, {
        exactAnchor: true,
        sceneZoom: 1.38,
        anchorYOverride: 276,
      })
    : isKkFlyerCloseup
    ? shorts.computeViewBox(635, 266, {
        exactAnchor: true,
        sceneZoom: 1.56,
        anchorYOverride: 266,
      })
    : isTieutPullCloseup
    ? shorts.computeViewBox(358, 294, {
        exactAnchor: true,
        sceneZoom: 1.32,
        anchorYOverride: 294,
      })
    : isTieutCrushCloseup
    ? shorts.computeViewBox(512, 286, {
        exactAnchor: true,
        sceneZoom: 1.40,
        anchorYOverride: 286,
      })
    : isChieutMorphCloseup
    ? shorts.computeViewBox(436, 266, {
        exactAnchor: true,
        sceneZoom: 1.46,
        anchorYOverride: 266,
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
        { keys: ['ㅋ', 'ㄲ'], knotX: 128, knotY: 128, label: '[ㄱ]', color: '#0284C7' },
        { keys: ['ㅍ'], knotX: 274, knotY: 126, label: '[ㅂ]', color: '#059669' },
        { keys: ['ㅌ', 'ㅊ', 'ㅅ', 'ㅈ', 'ㅆ', 'ㅎ'], knotX: 590, knotY: 132, label: '[ㄷ]', color: '#E11D48' },
      ]}
      hideComicBubble={true}
      tabGroups={[
        {
          anchorChar: 'ㄱ',
          anchorTitle: '대표음 [ㄱ] (클릭 불가 · 받침1에서 학습)',
          keys: ['ㅋ', 'ㄲ'],
        },
        {
          anchorChar: 'ㅂ',
          anchorTitle: '대표음 [ㅂ] (클릭 불가 · 받침1에서 학습)',
          keys: ['ㅍ'],
        },
        {
          anchorChar: 'ㄷ',
          anchorTitle: '대표음 [ㄷ] (클릭 불가 · 받침1에서 학습)',
          keys: ['ㅌ', 'ㅊ', 'ㅅ', 'ㅈ', 'ㅆ', 'ㅎ'],
        },
      ]}
      onSelectItem={handleItemClick}
      onResetToWalking={resetToWalking}
      captionBarWidth={610}
      walkingHint="하늘의 받침 9종 → [ㄱ · ㄷ · ㅂ] 3대장 변신쇼!"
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
        />
      }
    >
      {/* 3. SCENARIO PROPS & TRANSFORM GAGS */}
      {phase !== 'walking' && (
        <g opacity={phase === 'approaching' ? Math.min(1, anim.objectAppear * 1.2) : 1}>
          {/* ㄲ (밖): Peels dough crying -> opens door outside -> hits giant truck -> slow ㄲ crush into ㄱ -> discovers flyer on truck! */}
          {activeChar === 'ㄲ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const doorOpenRatio =
              phase === 'aftermath' || phase === 'reveal'
                ? 1
                : phase === 'action' && t >= 0.22
                ? Math.min(1, (t - 0.22) / 0.12)
                : 0;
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
            const showPeelDough = phase === 'approaching' || (phase === 'action' && t < 0.19);
            const peelOffset = phase === 'action' && t >= 0.10 ? (t - 0.10) / 0.09 : 0;

            return (
              <g>
                {/* Peeled-off [ㄱ] dough blob from Ep 1 being tossed aside in kitchen */}
                {showPeelDough && (
                  <g
                    transform={`translate(${185 - peelOffset * 68}, ${GROUND_Y - 122 - Math.sin(peelOffset * Math.PI) * 28 + peelOffset * 55}) rotate(${-peelOffset * 120}) scale(0.76)`}
                    opacity={1 - peelOffset * 0.85}
                  >
                    <LarvaKieukDoughSvg squashT={1} splatted={true} />
                  </g>
                )}

                {/* Hinged House Door ("문") at x = 338 */}
                <g transform={`translate(338, ${GROUND_Y})`}>
                  <HouseFrontDoorSvg openRatio={doorOpenRatio} />
                </g>

                {/* Giant Parked Truck ("트럭" with Black & White Chef Flyer) right outside at x = 468 */}
                <g transform={`translate(468, ${GROUND_Y})`}>
                  <WinterParkedTruckSvg bumpShake={bumpShake} walkTime={anim.walkTime} />
                </g>

                {/* Giant ㄲ Block Slowly Pinched Between Door (x=392) & Truck (x=468) -> [ㄱ]! */}
                {showPinchBlock && (
                  <g transform={`translate(426, ${GROUND_Y - 88})`}>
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

          {/* ㅅ (옷): Crisp white chef uniform waiting on rack -> Jollaman puts on coat & ties apron belt! */}
          {activeChar === 'ㅅ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const dressed = phase === 'aftermath' || phase === 'reveal' || t >= 0.36;
            return (
              <g>
                <g transform={`translate(${ACTION_SPOT_X + 76}, ${GROUND_Y})`}>
                  <ChefGarmentRackSvg dressed={dressed} />
                </g>
                {phase === 'action' && t >= 0.36 && t < 0.68 && (
                  <g transform={`translate(${ACTION_SPOT_X}, ${GROUND_Y - 46})`}>
                    <SparkleBurstSvg progress={(t - 0.36) / 0.32} color="#E11D48" />
                  </g>
                )}
              </g>
            );
          })()}

          {/* ㅈ (빚다): Black & White Chef Arena! Kneading ㅈ dough into round dumplings on [ㄷ] tray! */}
          {activeChar === 'ㅈ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const kneadProgress =
              phase === 'aftermath' || phase === 'reveal'
                ? 1
                : phase === 'action' && t >= 0.22
                ? Math.min(1, (t - 0.22) / 0.48)
                : 0;
            return (
              <g>
                <g transform={`translate(${ACTION_SPOT_X + 46}, ${GROUND_Y})`}>
                  <DumplingPrepStationSvg kneadProgress={kneadProgress} walkTime={anim.walkTime} />
                </g>
                {phase === 'action' && t >= 0.66 && t < 0.88 && (
                  <g transform={`translate(${ACTION_SPOT_X + 46}, ${GROUND_Y - 96})`}>
                    <SparkleBurstSvg progress={(t - 0.66) / 0.22} color="#F59E0B" />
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
                {/* Dense Colorful Flower Meadow ("엄청 꽃이 많은 꽃밭") */}
                <g transform={`translate(0, ${GROUND_Y})`}>
                  <FlowerMeadowFieldSvg walkTime={anim.walkTime} />
                </g>

                {/* Hero "ㅊ"-marked Flower (turns into snapped stem stump once picked!) */}
                <g transform={`translate(435, ${GROUND_Y})`}>
                  <ChieutHeroFlowerSvg picked={picked} foundPulse={foundPulse} walkTime={anim.walkTime} />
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
                // Pops free & shoots high in arc directly onto the giant ㅌ farm furrow!
                const arcT = (t - 0.46) / 0.20;
                const startX = 338;
                const startY = GROUND_Y - 69;
                const endX = 532;
                const endY = GROUND_Y - 38;
                rx = startX + (endX - startX) * arcT;
                ry = startY + (endY - startY) * arcT - Math.sin(arcT * Math.PI) * 165;
                rrot = -20 - arcT * 68;
              } else {
                // Resting heavy on flattened bottom edge so [ㄷ] furrow reads clearly!
                const settleT = Math.min(1, (t - 0.66) / 0.16);
                rx = 532 + settleT * 26;
                ry = (GROUND_Y - 38) + settleT * 22;
                rrot = -86;
              }
            } else if (phase === 'aftermath' || phase === 'reveal') {
              rx = 558;
              ry = GROUND_Y - 16;
              rrot = -86;
            }

            return (
              <g>
                {/* Soil Planting Pocket where Giant Radish Emerges */}
                <ellipse cx="368" cy={GROUND_Y - 2} rx="44" ry="11" fill="#451A03" />

                {/* Giant ㅌ-Shaped Farm Soil Furrow ("밭 이랑") -> Flattens into [ㄷ]! */}
                <g transform={`translate(525, ${GROUND_Y})`}>
                  <TieutFarmRidgeSvg flattenT={flattenT} walkTime={anim.walkTime} />
                </g>

                {/* Colossal Radish (Hand-locked during pull, arcing & slamming onto ㅌ ridge!) */}
                <g transform={`translate(${rx}, ${ry}) rotate(${rrot})`}>
                  <ColossalFarmRadishSvg pulledOut={pulledOut} straining={straining} walkTime={anim.walkTime} />
                </g>

                {/* Pop Burst & Ridge Smash Impact Burst */}
                {phase === 'action' && t >= 0.46 && t < 0.60 && (
                  <g transform={`translate(356, ${GROUND_Y - 64})`}>
                    <ComicImpactBurstSvg scale={1.05} fill="#FEF08A" stroke="#16A34A" />
                  </g>
                )}
                {phase === 'action' && t >= 0.66 && t < 0.86 && (
                  <g transform={`translate(525, ${GROUND_Y - 46})`}>
                    <ComicImpactBurstSvg scale={1.25} fill="#FDE047" stroke="#DC2626" />
                  </g>
                )}
              </g>
            );
          })()}

          {/* ㅍ (숲): Giant Pinecone BONKS overhanging ㅍ tent -> folds inward into neat ㅂ tent! */}
          {activeChar === 'ㅍ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const folded = phase === 'aftermath' || phase === 'reveal' || t >= 0.40;
            let coneY = GROUND_Y - 235;
            if (phase === 'action') {
              if (t < 0.24) {
                coneY = GROUND_Y - 235 + Math.sin(t * 40) * 3;
              } else if (t < 0.40) {
                const dt = (t - 0.24) / 0.16;
                coneY = GROUND_Y - 235 + dt * dt * 135;
              } else {
                coneY = GROUND_Y - 102;
              }
            } else if (phase === 'aftermath' || phase === 'reveal') {
              coneY = GROUND_Y - 102;
            }

            return (
              <g>
                <g transform={`translate(${ACTION_SPOT_X}, ${GROUND_Y})`}>
                  <PieupForestTentSvg folded={folded} />
                </g>
                <g transform={`translate(${ACTION_SPOT_X}, ${coneY})`}>
                  <GiantPineconeSvg />
                </g>
                {phase === 'action' && t >= 0.40 && t < 0.66 && (
                  <g transform={`translate(${ACTION_SPOT_X}, ${GROUND_Y - 110})`}>
                    <ComicImpactBurstSvg scale={1.1} fill="#FDE047" stroke="#059669" />
                  </g>
                )}
              </g>
            );
          })()}

          {/* ㅆ (있다): Secret chest pops Golden [ㄷ] Broth Pack cleanly into Jeon-gol Hotpot! */}
          {activeChar === 'ㅆ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const teasing = phase === 'action' && t >= 0.12 && t < 0.36;
            const opened = t >= 0.36 || phase === 'aftermath' || phase === 'reveal';
            const splashProgress =
              phase === 'aftermath' || phase === 'reveal'
                ? 1
                : phase === 'action' && t >= 0.36
                ? Math.min((t - 0.36) / 0.34, 1)
                : 0;
            return (
              <g>
                <g transform={`translate(${ACTION_SPOT_X + 115}, ${GROUND_Y})`}>
                  <SecretBrothHotpotSvg
                    opened={opened}
                    teasing={teasing}
                    splashProgress={splashProgress}
                    walkTime={anim.walkTime}
                  />
                </g>
                {phase === 'action' && t >= 0.65 && t < 0.90 && (
                  <g transform={`translate(${ACTION_SPOT_X + 157}, ${GROUND_Y - 92})`}>
                    <SparkleBurstSvg progress={(t - 0.65) / 0.25} color="#FACC15" />
                  </g>
                )}
              </g>
            );
          })()}

          {/* ㅎ (히읗): Finale! Giant ㅎ Steamer opens -> Radiant Golden King Dumpling + Flower Garnish + Victory! */}
          {activeChar === 'ㅎ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const opened = phase === 'aftermath' || phase === 'reveal' || t >= 0.38;
            const lidLift =
              phase === 'aftermath' || phase === 'reveal'
                ? 1
                : phase === 'action' && t >= 0.38
                ? Math.min(1, (t - 0.38) / 0.30)
                : 0;
            return (
              <g>
                <g transform={`translate(${ACTION_SPOT_X + 58}, ${GROUND_Y})`}>
                  <HieutKingSteamerFinaleSvg opened={opened} lidLift={lidLift} walkTime={anim.walkTime} />
                </g>
                {opened && (
                  <>
                    <g transform={`translate(${ACTION_SPOT_X + 58}, ${GROUND_Y - 125})`}>
                      <SparkleBurstSvg progress={(anim.walkTime * 1.3) % 1} color="#FDE047" />
                    </g>
                    {/* Judge 100-Point Praise Badge + Confetti */}
                    <g transform={`translate(${ACTION_SPOT_X + 205}, ${GROUND_Y - 135})`}>
                      <rect x="-38" y="-18" width="76" height="34" rx="10" fill="#FFFFFF" stroke="#FACC15" strokeWidth="3" />
                      <text x="0" y="5" textAnchor="middle" fontSize="15" fontWeight="900" fill="#B91C1C">
                        ★ 100점!
                      </text>
                    </g>
                    {[
                      { x: -110, c: '#FACC15', sp: 28 },
                      { x: -55, c: '#F472B6', sp: 34 },
                      { x: 18, c: '#38BDF8', sp: 24 },
                      { x: 96, c: '#4ADE80', sp: 32 },
                      { x: 155, c: '#FB7185', sp: 26 },
                    ].map((cf, idx) => (
                      <rect
                        key={idx}
                        x={ACTION_SPOT_X + cf.x + Math.sin(anim.walkTime * 4 + idx) * 10}
                        y={205 + ((anim.walkTime * cf.sp + idx * 25) % 140)}
                        width="8"
                        height="5"
                        rx="1"
                        transform={`rotate(${anim.walkTime * 120 + idx * 45}, ${ACTION_SPOT_X + cf.x}, ${205 + ((anim.walkTime * cf.sp + idx * 25) % 140)})`}
                        fill={cf.c}
                      />
                    ))}
                  </>
                )}
              </g>
            );
          })()}
        </g>
      )}

      {/* 4. CHEF JOLLAMAN STICK FIGURE */}
      {(() => {
        const wearingChefUniform =
          (activeChar === 'ㅅ' &&
            ((phase === 'action' && anim.actionT >= 0.36) || phase === 'aftermath' || phase === 'reveal')) ||
          activeChar === 'ㅈ' ||
          activeChar === 'ㅆ' ||
          activeChar === 'ㅎ';

        const apronTied =
          (activeChar === 'ㅅ' &&
            ((phase === 'action' && anim.actionT >= 0.56) || phase === 'aftermath' || phase === 'reveal')) ||
          activeChar === 'ㅈ' ||
          activeChar === 'ㅆ' ||
          activeChar === 'ㅎ';

        const customArmPose =
          activeChar === 'ㅋ' &&
          (phase === 'approaching' || phase === 'action' || phase === 'aftermath' || phase === 'reveal')
            ? 'panHold'
            : activeChar === 'ㄲ' && phase === 'action' && anim.actionT < 0.16
            ? 'peelHead'
            : activeChar === 'ㅌ' && phase === 'action' && anim.actionT < 0.46
            ? 'pullRadish'
            : activeChar === 'ㅊ' &&
              ((phase === 'action' && anim.actionT >= 0.24) || phase === 'aftermath' || phase === 'reveal')
            ? 'pickFlower'
            : activeChar === 'ㅅ' && phase === 'action' && anim.actionT >= 0.36 && anim.actionT < 0.78
            ? 'apronTie'
            : activeChar === 'ㅈ' && phase === 'action' && anim.actionT >= 0.16 && anim.actionT < 0.78
            ? 'kneading'
            : (activeChar === 'ㅆ' &&
                ((phase === 'action' && anim.actionT >= 0.36) || phase === 'aftermath' || phase === 'reveal')) ||
              (activeChar === 'ㅎ' &&
                ((phase === 'action' && anim.actionT >= 0.38) || phase === 'aftermath' || phase === 'reveal'))
            ? 'victory'
            : undefined;

        const showChefSweat =
          (activeChar === 'ㅈ' && phase !== 'walking') ||
          (activeChar === 'ㅌ' && phase === 'action' && anim.actionT >= 0.08 && anim.actionT < 0.46);
        const showTrophy =
          activeChar === 'ㅎ' &&
          ((phase === 'action' && anim.actionT >= 0.44) || phase === 'aftermath' || phase === 'reveal');
        const showDizzy =
          (phase === 'aftermath' || phase === 'reveal') &&
          activeChar !== 'ㅋ' &&
          activeChar !== 'ㄲ' &&
          activeChar !== 'ㅅ' &&
          activeChar !== 'ㅈ' &&
          activeChar !== 'ㅆ' &&
          activeChar !== 'ㅎ';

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
                sweatDrop={showChefSweat}
                customArmPose={customArmPose}
              />

              {/* ㅋ (부엌): Giant splatted Larva dough atop Chef Hat showing ㅋ horizontal bars flattening into ㄱ! */}
              {kieukSplatted && (
                <g transform="translate(0, -68)">
                  <LarvaKieukDoughSvg squashT={kieukSquashT} splatted={true} />
                </g>
              )}

              {/* ㅊ (꽃): Picked flower held right in Jollaman's hand -> wilts & droops downward ("축 쳐짐")! */}
              {holdingPickedFlower && (
                <g transform="translate(29, -10)">
                  <PickedChieutFlowerSvg wiltT={pickedFlowerWiltT} />
                </g>
              )}

              {/* ㅎ (히읗): Golden 1st-Place Victory Trophy held aloft! */}
              {showTrophy && (
                <g transform="translate(-26, -50)">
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
