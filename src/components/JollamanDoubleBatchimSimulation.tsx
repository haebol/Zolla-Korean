import React from 'react';
import {
  BGM_TRACK_LABELS,
  playCartoonImpact,
  playCartoonSplat,
  playDoubleBatchimSfx,
} from '../utils/audio';
import { getBgmTrackForSeries } from '../constants/seriesCatalog';
import { useJollamanStageEngine } from '../hooks/useJollamanStageEngine';
import { JollamanStageShell } from './JollamanStageShell';
import { tRevealSubtitle, tWordMeaning } from '../utils/i18nSlot';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { getSeriesCornerIcon } from './JollamanFlashcardIcons';
import { useI18n } from '../context/I18nContext';
import { UnifiedStageTipBox } from './UnifiedStageTipBox';
import { getDoubleBatchimTip } from '../utils/seriesGrammarTips';

const SERIES7_MEANINGS: Record<DoubleBatchimKey, string> = {
  'ㄳ': 'Share / Portion',
  'ㄵ': 'To Sit',
  'ㄶ': 'So Many!',
  '짧다': 'To Be Short',
  'ㄽ': 'One-Way Only',
  'ㄾ': 'To Lick',
  'ㅀ': 'No! / Hate It!',
  'ㅄ': 'No Exit / None',
  'ㄺ': 'Chicken',
  'ㄻ': 'To Starve',
  'ㄿ': 'To Recite',
  'ㄼ': 'To Step On',
  '읽고': 'Read and...',
  '많아': 'Is A Lot',
  '많고': 'Many and...',
  'ㅎ': 'Let Go (ㅎ Drop)',
  '놓는': 'Put Down (ㅎ→ㄴ)',
  '싫다': 'Dislike (ㅀ+ㄷ→ㅌ)',
};

const FRONT_DROPOUT_PAIR: Record<string, { kept: string; dropped: string }> = {
  'ㄳ': { kept: 'ㄱ', dropped: 'ㅅ' },
  'ㄵ': { kept: 'ㄴ', dropped: 'ㅈ' },
  '짧다': { kept: 'ㄹ', dropped: 'ㅂ' },
  'ㄽ': { kept: 'ㄹ', dropped: 'ㅅ' },
  'ㄾ': { kept: 'ㄹ', dropped: 'ㅌ' },
  'ㅄ': { kept: 'ㅂ', dropped: 'ㅅ' },
};

const DoubleBatchimDropoutGlyph: React.FC<{
  kept: string;
  dropped: string;
  accentColor: string;
  active: boolean;
}> = ({ kept, dropped, accentColor, active }) => {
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
      const p = Math.max(0, Math.min(1, (elapsed - 0.3) / 0.7));
      setProgress(p);
      if (elapsed < 1.1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, kept, dropped]);

  // Smooth ease-out curve
  const ease = 1 - Math.pow(1 - progress, 3);

  return (
    <span className="relative inline-flex items-baseline justify-center gap-0.5 leading-none select-none">
      <span
        className="inline-block font-black"
        style={{
          color: accentColor,
          transform: `scale(${1 + ease * 0.2})`,
          filter: ease > 0.4 ? `drop-shadow(0 0 8px ${accentColor}55)` : undefined,
        }}
      >
        {kept}
      </span>
      <span
        className="inline-block font-black"
        style={{
          color: '#64748B',
          opacity: Math.max(0, 1 - ease * 1.1),
          transform: `translate(${ease * 34}px, ${-ease * 28}px) rotate(${ease * 42}deg) scale(${1 - ease * 0.55})`,
        }}
      >
        {dropped}
      </span>
    </span>
  );
};

import {
  JollamanCharacterSvg,
  JollamanFaceMode,
  ComicImpactBurstSvg,
  DizzyStarOrbitSvg,
  SparkleBurstSvg,
} from './JollamanSprites';
import {
  DoubleBatchimKey,
  DoubleBatchimBackdrop,
  DoubleBatchimFriendSvg,
  PicnicMatPizzaSceneSvg,
  TwoPoolsideChairsSvg,
  SwimmingPoolWaterForegroundSvg,
  AmusementBallpitSvg,
  ShortRopeTubeRescueSvg,
  sampleOegolCoaster,
  OegolCoasterCartFrontSvg,
  GiantOneWayCoasterSceneSvg,
  GhostZombieParadeSvg,
  NoExitSignPlazaSvg,
  CrazyRoosterSvg,
  GoldenEggNestSvg,
  EmptyFridgeSvg,
  BellyTornadoSvg,
  BubblegumTrapSvg,
  BubblegumFaceSplatSvg,
  GiantIceCreamConeSvg,
  CutePassingPuppySvg,
  PoetryMicStandSvg,
  MagicSpellbookIlkkoSvg,
  HieutGhostManaSvg,
  HieutCannonballMankoSvg,
  HieutBalloonNoaSvg,
  HieutCloneNonneunSvg,
  RieulHieutShieldSiltaSvg,
} from './JollamanSprites7';

export interface DoubleBatchimItem {
  char: DoubleBatchimKey;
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

/**
 * PART 1 (겹받침 11종 완전 정복 — 앞소리 6 + 뒷소리 3 + 핵심 예외 2):
 * 앞소리 6: ㄳ(몫), ㄵ(앉다), ㄼ(짧다), ㄽ(외곬), ㄾ(핥다), ㅄ(없다)
 * 뒷소리 3: ㄺ(닭), ㄻ(굶다), ㄿ(읊다)
 * 예외 2: ㄼ(밟다), 읽고(ㄺ+ㄱ→ㄹ)
 */
export const DOUBLE_BATCHIM_FRONT_ITEMS: DoubleBatchimItem[] = [
  {
    char: 'ㄳ',
    repSound: 'ㄱ',
    soundLabel: '앞소리 · ㄳ → [ㄱ]',
    triggerWord: '몫 [목]',
    pronunciation: '목',
    sampleSyllable: '몫',
    gagSummary: '돗자리 피자 8조각 중 친구가 7조각 순삭! 딱 1조각 "내 몫!"',
    color: '#EA580C',
    skyX: 72,
    skyY: 60,
  },
  {
    char: 'ㄵ',
    repSound: 'ㄴ',
    soundLabel: '앞소리 · ㄵ → [ㄴ]',
    triggerWord: '앉다 [안따]',
    pronunciation: '안따',
    sampleSyllable: '앉',
    gagSummary: '야외수영장 의자 2개! 친구는 멀쩡, 제이맨만 플라잉체어로 풍덩!',
    color: '#0EA5E9',
    skyX: 158,
    skyY: 84,
  },
  {
    char: '짧다',
    repSound: 'ㄹ(원칙)',
    soundLabel: '앞소리 · ㄼ → [ㄹ] (원칙)',
    triggerWord: '짧다 [짤따]',
    pronunciation: '짤따',
    sampleSyllable: '짧',
    gagSummary: '물에 빠진 제이맨에게 던진 튜브 줄이 너무 짧다!! ㄹ만 남음!',
    color: '#EC4899',
    skyX: 244,
    skyY: 60,
  },
  {
    char: 'ㄽ',
    repSound: 'ㄹ',
    soundLabel: '앞소리 · ㄽ → [ㄹ]',
    triggerWord: '외곬 [외골]',
    pronunciation: '외골',
    sampleSyllable: '곬',
    gagSummary: '갈림길에서 친구는 간식 코스로, 제이맨은 외길 롤러코스터! 공포의 급강하 끝 어질어질~',
    color: '#B91C1C',
    skyX: 330,
    skyY: 84,
  },
  {
    char: 'ㄾ',
    repSound: 'ㄹ',
    soundLabel: '앞소리 · ㄾ → [ㄹ]',
    triggerWord: '핥다 [할따]',
    pronunciation: '할따',
    sampleSyllable: '핥',
    gagSummary: '아이스크림을 강아지가 낼름 핥아먹어 ㄹ만 남음!',
    color: '#D97706',
    skyX: 416,
    skyY: 60,
  },
  {
    char: 'ㅄ',
    repSound: 'ㅂ',
    soundLabel: '앞소리 · ㅄ → [ㅂ]',
    triggerWord: '없다 [업따]',
    pronunciation: '업따',
    sampleSyllable: '없',
    gagSummary: '"출구 없음" 표지판 앞 ㅅ이 사라지고 ㅂ만 덩그러니!',
    color: '#4F46E5',
    skyX: 502,
    skyY: 84,
  },
  {
    char: 'ㄺ',
    repSound: 'ㄱ',
    soundLabel: '뒷소리 · ㄺ → [ㄱ]',
    triggerWord: '닭 [닥]',
    pronunciation: '닥',
    sampleSyllable: '닭',
    gagSummary: '화난 대왕 수탉에게 쪼여 둥지 위 황금알을 퐁!!',
    color: '#DC2626',
    skyX: 588,
    skyY: 60,
  },
  {
    char: 'ㄻ',
    repSound: 'ㅁ',
    soundLabel: '뒷소리 · ㄻ → [ㅁ]',
    triggerWord: '굶다 [굼따]',
    pronunciation: '굼따',
    sampleSyllable: '굶',
    gagSummary: '텅 빈 냉장고 앞 굶주린 배꼽에서 회오리 바람 윙!',
    color: '#0284C7',
    skyX: 674,
    skyY: 84,
  },
  {
    char: 'ㄿ',
    repSound: 'ㅂ',
    soundLabel: '뒷소리 · ㄿ → [ㅂ]',
    triggerWord: '읊다 [읍따]',
    pronunciation: '읍따',
    sampleSyllable: '읊',
    gagSummary: '시를 읊다 벌린 입에 낙엽과 파리가 쏙! 마이크 삼킴!',
    color: '#EA580C',
    skyX: 760,
    skyY: 60,
  },
  {
    char: 'ㄼ',
    repSound: 'ㅂ(예외)',
    soundLabel: '예외 · 밟다 → [ㅂ]',
    triggerWord: '밟다 [밥따]',
    pronunciation: '밥따',
    sampleSyllable: '밟',
    gagSummary: '밟다만 예외 [밥따]! 대왕 풍선껌 밟고 얼굴에 펑!!',
    color: '#DB2777',
    skyX: 846,
    skyY: 84,
  },
  {
    char: '읽고',
    repSound: 'ㄹ(예외)',
    soundLabel: '예외 · 읽고 → [ㄹ]',
    triggerWord: '읽고 [일꼬]',
    pronunciation: '일꼬',
    sampleSyllable: '읽',
    gagSummary: 'ㄺ+ㄱ 만나면 예외! ㄱ 튕겨나가고 슈퍼 ㄹ [일꼬]!',
    color: '#059669',
    skyX: 930,
    skyY: 60,
  },
];

/**
 * PART 2 (ㅎ · ㄶ · ㅀ 받침 특별편 — 7종 완전 정리):
 * 단독 ㅎ: ㅎ(놓아 [노아]), 놓는(ㅎ+ㄴ→[논는])
 * 겹받침 ㄶ: ㄶ(많네 [만네]), 많아(ㅎ탈락+연음 [마나]), 많고(ㅎ+ㄱ→[만코])
 * 겹받침 ㅀ: ㅀ(싫어 [시러]), 싫다(ㅎ+ㄷ→[실타])
 */
export const DOUBLE_BATCHIM_BACK_ITEMS: DoubleBatchimItem[] = [
  {
    char: 'ㅎ',
    repSound: 'ㅎ탈락',
    soundLabel: '단독 ㅎ · 모음 앞 탈락',
    triggerWord: '놓아 [노아]',
    pronunciation: '노아',
    sampleSyllable: '놓',
    gagSummary: '들고 있던 헬륨 ㅎ 풍선을 놓자 하늘로 둥실~ [노아]!',
    color: '#0284C7',
    skyX: 102,
    skyY: 60,
  },
  {
    char: '놓는',
    repSound: 'ㅎ→ㄴ',
    soundLabel: '단독 ㅎ · ㄴ 앞 [ㄴ]',
    triggerWord: '놓는 [논는]',
    pronunciation: '논는',
    sampleSyllable: '놓',
    gagSummary: '뒤의 ㄴ 자석이 앞 ㅎ을 찌릿 복제! 쌍둥이 [논는]!',
    color: '#0D9488',
    skyX: 234,
    skyY: 84,
  },
  {
    char: 'ㄶ',
    repSound: 'ㄴ',
    soundLabel: '겹받침 ㄶ → [ㄴ]',
    triggerWord: '많네 [만네]',
    pronunciation: '만네',
    sampleSyllable: '많',
    gagSummary: '공이 너무 많은 볼풀장에 폭 파묻혀 ㄴ만 빼꼼!',
    color: '#2563EB',
    skyX: 366,
    skyY: 60,
  },
  {
    char: '많아',
    repSound: 'ㅎ탈락+연음',
    soundLabel: 'ㄶ + 모음 → [마나]',
    triggerWord: '많아 [마나]',
    pronunciation: '마나',
    sampleSyllable: '마',
    gagSummary: 'ㅎ이 모음 만나 투명 탈락! ㄴ이 점프해 [마나] 연음!',
    color: '#0EA5E9',
    skyX: 500,
    skyY: 84,
  },
  {
    char: '많고',
    repSound: 'ㅎ+ㄱ→ㅋ',
    soundLabel: 'ㄶ + ㄱ → [만코]',
    triggerWord: '많고 [만코]',
    pronunciation: '만코',
    sampleSyllable: '코',
    gagSummary: 'ㅎ+ㄱ 충돌! 불꽃 대포처럼 거센소리 [ㅋ] 폭발!!',
    color: '#B91C1C',
    skyX: 634,
    skyY: 60,
  },
  {
    char: 'ㅀ',
    repSound: 'ㄹ',
    soundLabel: 'ㅀ + 모음 → [시러]',
    triggerWord: '싫어 [시러]',
    pronunciation: '시러',
    sampleSyllable: '싫',
    gagSummary: '귀신 퍼레이드에 "싫어!!" 외치고 [시러]로 연음!',
    color: '#16A34A',
    skyX: 766,
    skyY: 84,
  },
  {
    char: '싫다',
    repSound: 'ㅎ+ㄷ→ㅌ',
    soundLabel: 'ㅀ + ㄷ → [실타]',
    triggerWord: '싫다 [실타]',
    pronunciation: '실타',
    sampleSyllable: '실',
    gagSummary: '거대 브로콜리 등장! ㅎ+ㄷ가 ㅌ으로 로켓 변신 [실타]!',
    color: '#EA580C',
    skyX: 898,
    skyY: 60,
  },
];

interface JollamanDoubleBatchimSimulationProps {
  part?: 'front' | 'back';
  audioEnabled?: boolean;
}

const LEFT_EDGE_X = 95;
const RIGHT_EDGE_X = 875;
const ACTION_SPOT_X = 310;
const GROUND_Y = 368;

const getActionDuration = (char: DoubleBatchimKey): number => {
  switch (char) {
    case 'ㄳ':
      return 2.65;
    case 'ㄵ':
      return 3.15;
    case 'ㄶ':
      return 2.45;
    case '짧다':
      return 2.65;
    case 'ㄽ':
      return 3.6;
    case 'ㄾ':
      return 2.45;
    case 'ㅀ':
      return 2.5;
    case 'ㅄ':
      return 2.5;
    case 'ㄺ':
      return 2.45;
    case 'ㄻ':
      return 2.5;
    case 'ㄼ':
      return 2.55;
    case 'ㄿ':
      return 2.5;
    case '읽고':
      return 2.5;
    case '많아':
      return 2.45;
    case '많고':
      return 2.5;
    case 'ㅎ':
      return 2.45;
    case '놓는':
      return 2.45;
    case '싫다':
      return 2.5;
  }
};

const REVEAL_VOICE_LINES: Record<DoubleBatchimKey, string> = {
  'ㄳ': '기역시옷 앞소리 윽, 몫!',
  'ㄵ': '니은지읒 앞소리 은, 안따!',
  'ㄶ': '니은히읗 앞소리 은, 만네!',
  '짧다': '리을비읍 원칙, 앞소리 을, 짤따!',
  'ㄽ': '리을시옷 앞소리 을, 외골!',
  'ㄾ': '리을티읕 앞소리 을, 할따!',
  'ㅀ': '리을히읗 모음 앞, 시러!',
  'ㅄ': '비읍시옷 앞소리 읍, 업따!',
  'ㄺ': '리을기역 뒷소리 윽, 닭!',
  'ㄻ': '리을미음 뒷소리 음, 굼따!',
  'ㄿ': '리을피읖 뒷소리 읍, 읍따!',
  'ㄼ': '밟다 예외, 뒷소리 읍, 밥따!',
  '읽고': '기역 앞 예외, 앞소리 을, 일꼬!',
  '많아': '니은히읗 탈락 연음, 마나!',
  '많고': '히읗 거센소리 축약, 만코!',
  'ㅎ': '단독 히읗 탈락, 노아!',
  '놓는': '히읗 뒤에 니은, 논는!',
  '싫다': '리을히읗 거센소리 축약, 실타!',
};

export const JollamanDoubleBatchimSimulation: React.FC<JollamanDoubleBatchimSimulationProps> = ({
  part = 'front',
  audioEnabled = true,
}) => {
  const { lang } = useI18n();
  const activeItems = part === 'back' ? DOUBLE_BATCHIM_BACK_ITEMS : DOUBLE_BATCHIM_FRONT_ITEMS;
  const partTitle =
    part === 'back'
      ? '7-2. J-ㅎ받침맨 (ㅎ·ㄶ·ㅀ 특별편)'
      : '7-1. J-겹자음맨 (겹받침 앞6·뒤3·예외2)';

  const nJTargetXRef = React.useRef<number>(480);
  const lastCharRef = React.useRef<DoubleBatchimKey | null>(null);
  const fromNjToShortRef = React.useRef<boolean>(false);

  const {
    phase,
    selectedItem,
    learnedKeys: learnedChars,
    bgmEnabled,
    setBgmEnabled,
    anim,
    shorts,
    toggleJollaPause,
    resetToWalking: rawResetToWalking,
    handleItemClick,
  } = useJollamanStageEngine<DoubleBatchimItem, DoubleBatchimKey>({
    seriesNum: 7,
    seriesTitle: partTitle,
    items: activeItems,
    audioEnabled,
    bgmTrack: getBgmTrackForSeries(part === 'back' ? 'doubleBatchim2' : 'doubleBatchim1'),
    initialWalkX: 160,
    leftEdgeX: LEFT_EDGE_X,
    rightEdgeX: RIGHT_EDGE_X,
    actionSpotX: ACTION_SPOT_X,
    approachDuration: 0.85,
    scrollSpeedOnApproach: 360,
    aftermathAnimMaxDur: 1.25,
    playPopOnSelect: true,
    getKey: (item) => item.char,
    getLabel: (item) => `${item.sampleSyllable} · ${item.triggerWord}`,
    getBadge: (item) => item.soundLabel,
    getAccentColor: (item) => item.color,
    getCaption: (item) => item.gagSummary,
    getSpeakText: (item) => REVEAL_VOICE_LINES[item.char],
    getActionDuration: (item) => getActionDuration(item.char),
    onSelectPreHook: (item, animState) => {
      if (item.char === 'ㄵ') {
        nJTargetXRef.current = Math.min(RIGHT_EDGE_X, Math.max(animState.walkX + 60, 440));
      }
      if (item.char === '짧다' && lastCharRef.current === 'ㄵ') {
        fromNjToShortRef.current = true;
        animState.walkX = 755;
      } else {
        fromNjToShortRef.current = false;
      }
      lastCharRef.current = item.char;
    },
    getTargetStartX: (item) => {
      if (item.char === 'ㄳ') return 418;
      if (item.char === 'ㄵ') return nJTargetXRef.current;
      if (item.char === '짧다') return 755;
      if (item.char === 'ㄽ') return 225;
      return ACTION_SPOT_X;
    },
    onStartAction: (item, audioOn) => {
      if (audioOn) {
        playDoubleBatchimSfx(item.char, 'setup');
      }
    },
    onActionProgress: (
      item,
      t,
      { audioEnabled: audioOn, impactTriggered, secondaryTriggered, markImpact, markSecondary }
    ) => {
      const impactAt: Record<DoubleBatchimKey, number> = {
        'ㄳ': 0.16,
        'ㄵ': 0.56,
        'ㄶ': 0.42,
        '짧다': 0.25,
        'ㄽ': 0.56,
        'ㄾ': 0.34,
        'ㅀ': 0.38,
        'ㅄ': 0.4,
        'ㄺ': 0.34,
        'ㄻ': 0.36,
        'ㄼ': 0.28,
        'ㄿ': 0.36,
        '읽고': 0.4,
        '많아': 0.38,
        '많고': 0.44,
        'ㅎ': 0.38,
        '놓는': 0.4,
        '싫다': 0.42,
      };
      const beat2At: Record<DoubleBatchimKey, number> = {
        'ㄳ': 0.54,
        'ㄵ': 0.84,
        'ㄶ': 0.72,
        '짧다': 0.52,
        'ㄽ': 0.8,
        'ㄾ': 0.68,
        'ㅀ': 0.68,
        'ㅄ': 0.72,
        'ㄺ': 0.68,
        'ㄻ': 0.68,
        'ㄼ': 0.68,
        'ㄿ': 0.66,
        '읽고': 0.7,
        '많아': 0.68,
        '많고': 0.72,
        'ㅎ': 0.68,
        '놓는': 0.7,
        '싫다': 0.72,
      };

      if (t >= impactAt[item.char] && !impactTriggered) {
        markImpact();
        if (audioOn) {
          playDoubleBatchimSfx(item.char, 'impact');
          if (item.char === 'ㄵ' || item.char === 'ㄺ' || item.char === 'ㄽ' || item.char === '읽고' || item.char === '많고' || item.char === '싫다') {
            playCartoonImpact();
          } else if (item.char === 'ㄶ' || item.char === 'ㄼ' || item.char === '짧다') {
            playCartoonSplat();
          }
        }
      }

      if (t >= beat2At[item.char] && !secondaryTriggered) {
        markSecondary();
        if (audioOn) {
          if (item.char === 'ㄺ' || item.char === '많고' || item.char === 'ㅀ' || item.char === '싫다') {
            playCartoonImpact();
          } else if (item.char === 'ㄵ' || item.char === 'ㄼ' || item.char === 'ㄿ') {
            playCartoonSplat();
          }
        }
      }
    },
    onAftermathStart: (item, audioOn) => {
      if (audioOn && (item.char === 'ㄵ' || item.char === 'ㄼ')) {
        playCartoonSplat();
      }
    },
  });

  const resetToWalking = React.useCallback(() => {
    fromNjToShortRef.current = false;
    lastCharRef.current = null;
    rawResetToWalking();
  }, [rawResetToWalking]);

  const activeChar = selectedItem.char;

  const isActionWalking =
    phase === 'action' &&
    ((activeChar === 'ㄳ' && anim.actionT < 0.08) ||
      (activeChar === 'ㄵ' && anim.actionT < 0.42) ||
      (activeChar === 'ㄼ' && anim.actionT < 0.24) ||
      (activeChar === 'ㄽ' && (anim.actionT < 0.09 || (anim.actionT >= 0.82 && anim.actionT < 0.91))) ||
      (activeChar === 'ㅄ' && anim.actionT < 0.4));

  const isWalkingMotion =
    phase === 'walking' ||
    (phase === 'approaching' && !(activeChar === '짧다' && fromNjToShortRef.current)) ||
    isActionWalking;
  const activeWalkCycle = anim.walkTime * 9.5;
  const legSwing = isWalkingMotion ? Math.sin(activeWalkCycle) * 18 : 0;
  const armSwing = isWalkingMotion ? Math.sin(activeWalkCycle + Math.PI) * 16 : 0;
  const bounceY = isWalkingMotion ? Math.abs(Math.sin(activeWalkCycle)) * 4 : 0;

  let jollaFacing: 1 | -1 =
    phase === 'walking'
      ? anim.walkDir
      : phase === 'approaching'
      ? activeChar === '짧다' && fromNjToShortRef.current
        ? -1
        : (activeChar === 'ㄳ'
            ? 418
            : activeChar === 'ㄵ'
            ? nJTargetXRef.current
            : activeChar === '짧다'
            ? 755
            : activeChar === 'ㄽ'
            ? 225
            : ACTION_SPOT_X) >= anim.approachStartX
        ? 1
        : -1
      : 1;

  let jollaX = anim.walkX;
  let jollaY = GROUND_Y - 52 - bounceY;
  let jollaRot = 0;
  let jollaScaleX = 1;
  let jollaScaleY = 1;
  let jollaVisible = true;
  let jollaFaceMode: JollamanFaceMode = 'happy';
  let showHeadBump = false;
  let jollaLegPose: 'sitMat' | 'sitChair' | undefined = undefined;
  let jollaArmPose:
    | 'sitMat'
    | 'sitChair'
    | 'shockedReach'
    | 'flailing'
    | 'slumped'
    | undefined = undefined;

  // Scenario visual flags (겹앞 & 겹뒤)
  let splitSpread = 0;
  let gumSplatOnFace = false;
  let openMouthPoetry = false;
  let swallowedMicBelly = false;
  let shockPaleOutline = false;
  let poolBobbing = false;
  let poolFlailing = false;
  let oegolCartRiding = false;
  let oegolCartPos = { x: 248, y: 354, angleDeg: 0 };

  const getOegolCartProgress = (phaseName: string, actionT: number): number => {
    if (phaseName === 'approaching') return 0;
    if (phaseName === 'aftermath' || phaseName === 'reveal') return 1;
    if (actionT < 0.14) return 0;
    if (actionT < 0.42) return ((actionT - 0.14) / 0.28) * 0.42;
    if (actionT < 0.56) return 0.42 + ((actionT - 0.42) / 0.14) * 0.16;
    if (actionT < 0.72) {
      const u = (actionT - 0.56) / 0.16;
      return 0.58 + (u * u * 0.45 + u * 0.55) * 0.36;
    }
    if (actionT < 0.78) return 0.94 + ((actionT - 0.72) / 0.06) * 0.06;
    return 1;
  };

  if (phase === 'walking') {
    jollaFaceMode = 'happy';
  } else if (phase === 'approaching') {
    jollaFaceMode = 'happy';
    if (activeChar === '짧다') {
      if (fromNjToShortRef.current) {
        poolBobbing = true;
        poolFlailing = true;
        jollaFacing = -1;
        jollaFaceMode = 'panic';
        jollaArmPose = 'flailing';
        jollaX = 755;
        jollaY = GROUND_Y + 6 + Math.sin(anim.walkTime * 10) * 3;
      } else if (jollaX > 515) {
        const diveT = Math.min(1, (jollaX - 515) / (755 - 515));
        jollaY = GROUND_Y - 52 - Math.sin(diveT * Math.PI) * 58 + diveT * 58;
        jollaFaceMode = diveT > 0.35 ? 'panic' : 'happy';
      }
    }
  } else if (phase === 'action') {
    const t = anim.actionT;
    switch (activeChar) {
      case 'ㄳ': {
        if (t < 0.08) {
          jollaFaceMode = 'happy';
          jollaX = 418;
        } else if (t < 0.16) {
          jollaFaceMode = 'happy';
          jollaLegPose = 'sitMat';
          jollaArmPose = 'sitMat';
          jollaX = 418;
          jollaY = GROUND_Y - 22;
        } else if (t < 0.54) {
          jollaFaceMode = 'panic';
          jollaLegPose = 'sitMat';
          jollaArmPose = 'shockedReach';
          jollaX = 418;
          jollaY = GROUND_Y - 22 - Math.abs(Math.sin((t - 0.16) * 26)) * 5;
        } else {
          jollaFaceMode = 'crying';
          jollaLegPose = 'sitMat';
          jollaArmPose = 'shockedReach';
          jollaX = 418;
          jollaY = GROUND_Y - 22;
        }
        break;
      }
      case 'ㄵ': {
        const startWalkX = nJTargetXRef.current;
        const endWalkX = Math.max(780, startWalkX);
        if (t < 0.25) {
          // Jollaman & Friend walk directly rightward from current/middle spot to the right edge!
          const w = t / 0.25;
          jollaFaceMode = 'happy';
          jollaX = startWalkX + w * (endWalkX - startWalkX);
          jollaY = GROUND_Y - 52 - bounceY;
        } else if (t < 0.42) {
          // Outdoor pool + 2 chairs smoothly pan in from the right!
          const p = (t - 0.25) / 0.17;
          const panEase = 1 - Math.pow(1 - p, 2);
          jollaFaceMode = 'happy';
          jollaX = endWalkX - panEase * (endWalkX - 380);
          jollaY = GROUND_Y - 52 - (panEase < 0.85 ? bounceY : 0);
        } else if (t < 0.56) {
          // Both sit on the 2 poolside chairs! Friend (245) is fine, Jollaman (380) sits on Flying Chair!
          const compress = t >= 0.49 ? (t - 0.49) / 0.07 : 0;
          jollaFaceMode = t >= 0.5 ? 'panic' : 'happy';
          jollaLegPose = 'sitChair';
          jollaArmPose = 'sitChair';
          jollaX = 380;
          jollaY = GROUND_Y - 48 + compress * 9;
        } else if (t < 0.84) {
          // Spring BOINGS! Jollaman spins round-and-round through the air into the outdoor pool!
          const flyT = (t - 0.56) / 0.28;
          jollaFaceMode = 'panic';
          jollaX = 380 + flyT * 375;
          jollaY = GROUND_Y - 48 - Math.sin(flyT * Math.PI) * 205 + flyT * 54;
          jollaRot = flyT * 720;
        } else {
          // Splashed into the outdoor pool!
          poolBobbing = true;
          jollaFacing = -1;
          jollaFaceMode = 'dizzy';
          jollaX = 755;
          jollaY = GROUND_Y + 6 + Math.sin(anim.walkTime * 6) * 3;
        }
        break;
      }
      case 'ㄶ': {
        if (t < 0.42) {
          jollaFaceMode = t >= 0.28 ? 'panic' : 'happy';
          jollaX = ACTION_SPOT_X + 75;
          jollaY = GROUND_Y - 56 - Math.abs(Math.sin(t * 16)) * 12;
        } else if (t < 0.72) {
          jollaFaceMode = 'panic';
          jollaX = ACTION_SPOT_X + 75 + Math.sin(t * 42) * 5;
          jollaY = GROUND_Y - 46;
        } else {
          // Buried cleanly inside AmusementBallpitSvg peephole!
          jollaVisible = false;
          jollaX = ACTION_SPOT_X + 75;
        }
        break;
      }
      case '짧다': {
        // Jollaman is flailing frantically in the outdoor pool at exact same x=755 as ㄵ!
        poolBobbing = true;
        poolFlailing = true;
        jollaFacing = -1;
        jollaFaceMode = t >= 0.52 ? 'crying' : 'panic';
        jollaArmPose = 'flailing';
        jollaX = 755;
        jollaY = GROUND_Y + 6 + Math.sin(anim.walkTime * 12) * 4;
        break;
      }
      case 'ㄽ': {
        // Giant screen-filling One-Way Rollercoaster + Friend enjoying snacks on bench
        const cartS = getOegolCartProgress('action', t);
        oegolCartPos = sampleOegolCoaster(cartS);
        if (t < 0.09) {
          const u = t / 0.09;
          jollaFaceMode = 'happy';
          jollaX = 225 + u * 23;
          jollaY = GROUND_Y - 52 - bounceY;
        } else if (t < 0.14) {
          const hop = (t - 0.09) / 0.05;
          jollaFaceMode = 'panic';
          jollaLegPose = 'sitChair';
          jollaArmPose = 'shockedReach';
          jollaX = 248;
          jollaY = GROUND_Y - 52 - Math.sin(hop * Math.PI) * 24 + hop * 17;
          jollaScaleX = 0.84;
          jollaScaleY = 0.84;
        } else if (t < 0.76) {
          oegolCartRiding = true;
          const rad = (oegolCartPos.angleDeg * Math.PI) / 180;
          jollaX = oegolCartPos.x + 19 * Math.sin(rad);
          jollaY = oegolCartPos.y - 19 * Math.cos(rad);
          jollaRot = oegolCartPos.angleDeg;
          jollaScaleX = 0.84;
          jollaScaleY = 0.84;
          jollaLegPose = 'sitChair';
          jollaArmPose = 'flailing';
          jollaFaceMode = 'panic';
        } else if (t < 0.82) {
          // Stumbles off stopped coaster cart onto ground
          const u = (t - 0.76) / 0.06;
          jollaFacing = -1;
          jollaFaceMode = 'dizzy';
          jollaX = 918 - u * 138;
          jollaY = GROUND_Y - 34 - Math.sin(u * Math.PI) * 34 - u * 18;
          jollaRot = -u * 12;
        } else if (t < 0.91) {
          // Dizzy staggering walk
          const u = (t - 0.82) / 0.09;
          jollaFacing = -1;
          jollaFaceMode = 'dizzy';
          jollaX = 780 - u * 12;
          jollaY = GROUND_Y - 52 - bounceY;
          jollaRot = Math.sin(anim.walkTime * 13) * 14;
        } else {
          // Resentful & exhausted expression looking back at happy snacking Friend!
          jollaFacing = -1;
          jollaFaceMode = 'parentTeary';
          jollaArmPose = 'slumped';
          jollaX = 768;
          jollaY = GROUND_Y - 52;
          jollaRot = -5;
        }
        break;
      }
      case 'ㄾ': {
        if (t < 0.34) {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X + 8;
        } else if (t < 0.68) {
          jollaFaceMode = 'panic';
          jollaX = ACTION_SPOT_X + Math.sin(t * 40) * 5;
        } else {
          jollaFaceMode = 'crying';
          jollaX = ACTION_SPOT_X - 10;
        }
        break;
      }
      case 'ㅀ': {
        // Surrounded & grabbed by Ghost-Zombie Parade right in center!
        jollaFaceMode = 'panic';
        jollaX = ACTION_SPOT_X + 75 + (t >= 0.35 ? Math.sin(anim.walkTime * 34) * 5 : 0);
        jollaY = GROUND_Y - 52;
        break;
      }
      case 'ㅄ': {
        if (t < 0.4) {
          const walkP = t / 0.4;
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X - 55 + walkP * 90;
        } else if (t < 0.72) {
          jollaFaceMode = 'panic';
          jollaX = ACTION_SPOT_X + 35;
        } else {
          shockPaleOutline = true;
          jollaFaceMode = 'panic';
          jollaX = ACTION_SPOT_X + 30;
        }
        break;
      }
      case 'ㄺ': {
        if (t < 0.34) {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X + Math.sin(t * 24) * 8;
        } else if (t < 0.68) {
          jollaFaceMode = 'panic';
          showHeadBump = true;
          jollaX = ACTION_SPOT_X + Math.sin(t * 50) * 6;
        } else {
          // Flops onto straw nest and lays a shiny golden egg!
          jollaFaceMode = 'dizzy';
          showHeadBump = true;
          jollaX = ACTION_SPOT_X - 18;
          jollaY = GROUND_Y - 46;
          jollaRot = -18;
        }
        break;
      }
      case 'ㄻ': {
        if (t < 0.36) {
          jollaFaceMode = 'crying';
          jollaX = ACTION_SPOT_X - 10;
        } else if (t < 0.68) {
          jollaFaceMode = 'panic';
          jollaX = ACTION_SPOT_X + Math.sin(t * 42) * 5;
        } else {
          // Spun mid-air inside belly-button vacuum tornado!
          const spin = (t - 0.68) / 0.32;
          jollaFaceMode = 'dizzy';
          jollaX = ACTION_SPOT_X + Math.sin(spin * Math.PI * 6) * 24;
          jollaY = GROUND_Y - 78 - Math.sin(spin * Math.PI) * 76;
          jollaRot = spin * 1080;
        }
        break;
      }
      case 'ㄼ': {
        if (t < 0.28) {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X - 28 + (t / 0.28) * 48;
        } else if (t < 0.68) {
          // 180-degree split trapped on giant pink bubblegum!
          const sp = Math.min((t - 0.28) / 0.22, 1);
          splitSpread = sp;
          jollaFaceMode = 'panic';
          jollaX = ACTION_SPOT_X + 20;
          jollaY = GROUND_Y - 52 + sp * 30;
        } else {
          // Giant bubble POPPED onto face!
          splitSpread = 1;
          gumSplatOnFace = true;
          jollaFaceMode = 'dizzy';
          jollaX = ACTION_SPOT_X + 20;
          jollaY = GROUND_Y - 22;
        }
        break;
      }
      case 'ㄿ': {
        if (t < 0.36) {
          openMouthPoetry = true;
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X;
        } else if (t < 0.66) {
          jollaFaceMode = 'panic';
          jollaX = ACTION_SPOT_X + Math.sin(t * 50) * 5;
          jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 24)) * 20;
        } else {
          swallowedMicBelly = true;
          jollaFaceMode = 'dizzy';
          jollaX = ACTION_SPOT_X;
        }
        break;
      }
      case '읽고': {
        if (t < 0.4) {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X - 38;
        } else if (t < 0.7) {
          jollaFaceMode = 'panic';
          jollaY = GROUND_Y - 52 - Math.abs(Math.sin(t * 28)) * 22;
        } else {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X - 42;
        }
        break;
      }
      case '많아': {
        if (t < 0.38) {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X - 32;
        } else if (t < 0.68) {
          jollaFaceMode = 'happy';
          jollaY = GROUND_Y - 52 - Math.sin(((t - 0.38) / 0.3) * Math.PI) * 38;
        } else {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X + 26;
        }
        break;
      }
      case '많고': {
        if (t < 0.44) {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X - 36;
        } else if (t < 0.72) {
          jollaFaceMode = 'panic';
          jollaX = ACTION_SPOT_X - 48 + Math.sin(t * 58) * 6;
        } else {
          jollaFaceMode = 'dizzy';
          jollaX = ACTION_SPOT_X - 58;
          jollaY = GROUND_Y - 52;
        }
        break;
      }
      case 'ㅎ': {
        if (t < 0.38) {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X - 36;
        } else if (t < 0.68) {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X - 36;
          jollaY = GROUND_Y - 52 - Math.sin(((t - 0.38) / 0.3) * Math.PI) * 20;
        } else {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X - 24;
        }
        break;
      }
      case '놓는': {
        if (t < 0.4) {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X - 40;
        } else if (t < 0.7) {
          jollaFaceMode = 'panic';
          jollaX = ACTION_SPOT_X - 40 + Math.sin(t * 40) * 4;
        } else {
          jollaFaceMode = 'happy';
          jollaX = ACTION_SPOT_X - 44;
        }
        break;
      }
      case '싫다': {
        if (t < 0.42) {
          jollaFaceMode = 'panic';
          jollaX = ACTION_SPOT_X - 38;
        } else if (t < 0.72) {
          jollaFaceMode = 'panic';
          jollaX = ACTION_SPOT_X - 50 + Math.sin(t * 56) * 5;
        } else {
          jollaFaceMode = 'dizzy';
          jollaX = ACTION_SPOT_X - 56;
          jollaY = GROUND_Y - 52;
        }
        break;
      }
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    switch (activeChar) {
      case 'ㄳ':
        jollaFaceMode = 'crying';
        jollaLegPose = 'sitMat';
        jollaArmPose = 'shockedReach';
        jollaX = 418;
        jollaY = GROUND_Y - 22;
        break;
      case 'ㄵ':
        poolBobbing = true;
        jollaFacing = -1;
        jollaFaceMode = 'dizzy';
        jollaX = 755;
        jollaY = GROUND_Y + 6 + Math.sin(anim.walkTime * 6) * 3;
        break;
      case 'ㄶ':
        jollaVisible = false;
        jollaX = ACTION_SPOT_X + 75;
        break;
      case '짧다':
        poolBobbing = true;
        poolFlailing = true;
        jollaFacing = -1;
        jollaFaceMode = 'crying';
        jollaArmPose = 'flailing';
        jollaX = 755;
        jollaY = GROUND_Y + 6 + Math.sin(anim.walkTime * 12) * 4;
        break;
      case 'ㄽ':
        oegolCartPos = sampleOegolCoaster(1);
        jollaFacing = -1;
        jollaFaceMode = 'parentTeary';
        jollaArmPose = 'slumped';
        jollaX = 768;
        jollaY = GROUND_Y - 52;
        jollaRot = -5;
        break;
      case 'ㄾ':
        jollaFaceMode = 'crying';
        jollaX = ACTION_SPOT_X - 10;
        break;
      case 'ㅀ':
        jollaFaceMode = 'panic';
        jollaX = ACTION_SPOT_X + 75;
        jollaY = GROUND_Y - 52;
        break;
      case 'ㅄ':
        shockPaleOutline = true;
        jollaFaceMode = 'panic';
        jollaX = ACTION_SPOT_X + 30;
        break;
      case 'ㄺ':
        jollaFaceMode = 'dizzy';
        showHeadBump = true;
        jollaX = ACTION_SPOT_X - 18;
        jollaY = GROUND_Y - 46;
        jollaRot = -18;
        break;
      case 'ㄻ':
        jollaFaceMode = 'dizzy';
        jollaX = ACTION_SPOT_X + Math.sin(anim.walkTime * 6) * 16;
        jollaY = GROUND_Y - 96;
        jollaRot = anim.walkTime * 480;
        break;
      case 'ㄼ':
        splitSpread = 1;
        gumSplatOnFace = true;
        jollaFaceMode = 'dizzy';
        jollaX = ACTION_SPOT_X + 20;
        jollaY = GROUND_Y - 22;
        break;
      case 'ㄿ':
        swallowedMicBelly = true;
        jollaFaceMode = 'dizzy';
        jollaX = ACTION_SPOT_X;
        break;
      case '읽고':
        jollaFaceMode = 'happy';
        jollaX = ACTION_SPOT_X - 42;
        break;
      case '많아':
        jollaFaceMode = 'happy';
        jollaX = ACTION_SPOT_X + 26;
        break;
      case '많고':
        jollaFaceMode = 'dizzy';
        jollaX = ACTION_SPOT_X - 58;
        break;
      case 'ㅎ':
        jollaFaceMode = 'happy';
        jollaX = ACTION_SPOT_X - 24;
        break;
      case '놓는':
        jollaFaceMode = 'happy';
        jollaX = ACTION_SPOT_X - 44;
        break;
      case '싫다':
        jollaFaceMode = 'dizzy';
        jollaX = ACTION_SPOT_X - 56;
        break;
    }
  }

  const revealSubtitle = tRevealSubtitle(7, selectedItem.char, selectedItem.gagSummary);
  const poolPanProgress =
    activeChar === 'ㄵ'
      ? phase === 'walking' || phase === 'approaching'
        ? 0
        : phase === 'action'
        ? anim.actionT < 0.25
          ? 0
          : anim.actionT < 0.42
          ? 1 - Math.pow(1 - (anim.actionT - 0.25) / 0.17, 2)
          : 1
        : 1
      : activeChar === '짧다'
      ? phase === 'walking'
        ? 0
        : phase === 'approaching'
        ? fromNjToShortRef.current
          ? 1
          : Math.min(1, anim.objectAppear * 1.55)
        : 1
      : 1;

  const isPizzaCloseUp =
    activeChar === 'ㄳ' &&
    ((phase === 'action' && anim.actionT >= 0.54) || phase === 'aftermath');
  const cameraViewBox = isPizzaCloseUp
    ? shorts.computeViewBox(492, GROUND_Y - 22, {
        sceneZoom: 1.85,
        exactAnchor: true,
        anchorYOverride: GROUND_Y - 48,
      })
    : shorts.computeViewBox(jollaX, jollaY);

  return (
    <JollamanStageShell
      icon={part === 'back' ? '🧩' : '🎡'}
      title={partTitle}
      accentButtonClass={part === 'back' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-orange-600 hover:bg-orange-700'}
      stageBgClass="bg-amber-50"
      ariaLabel={`${partTitle} 2D 시뮬레이션 무대`}
      cameraViewBox={cameraViewBox}
      phase={phase}
      walkTime={anim.walkTime}
      shorts={shorts}
      bgmConfig={{
        track: getBgmTrackForSeries(part === 'back' ? 'doubleBatchim2' : 'doubleBatchim1'),
        enabled: bgmEnabled,
        audioEnabled,
        onToggle: () => setBgmEnabled((prev) => !prev),
        activeClass: 'bg-orange-50 text-orange-800 border-orange-200 hover:bg-orange-100',
        activeLabel: BGM_TRACK_LABELS[getBgmTrackForSeries(part === 'back' ? 'doubleBatchim2' : 'doubleBatchim1')].badge,
        title: BGM_TRACK_LABELS[getBgmTrackForSeries(part === 'back' ? 'doubleBatchim2' : 'doubleBatchim1')].title,
      }}
      items={activeItems}
      selectedItem={selectedItem}
      learnedKeys={learnedChars}
      getKey={(item) => item.char}
      getSkyX={(item) => item.skyX}
      getSkyY={(item) => item.skyY}
      getColor={(item) => item.color}
      skyTokenStyle="balloon"
      softBalloonStyle={true}
      getTokenText={(item) => {
        if (item.char === '짧다') return 'ㄼ';
        if (item.char === 'ㄼ') return '밟다';
        return item.char;
      }}
      getTabLabel={(item) => {
        if (item.char === '짧다') return 'ㄼ';
        if (item.char === 'ㄼ') return '밟다';
        return item.char;
      }}
      tabGroups={
        part === 'back'
          ? [
              { prefixLabel: '단독 ㅎ', keys: ['ㅎ', '놓는'] },
              { prefixLabel: '겹받침 ㄶ', keys: ['ㄶ', '많아', '많고'] },
              { prefixLabel: '겹받침 ㅀ', keys: ['ㅀ', '싫다'] },
            ]
          : [
              { prefixLabel: '앞소리 6', keys: ['ㄳ', 'ㄵ', '짧다', 'ㄽ', 'ㄾ', 'ㅄ'] },
              { prefixLabel: '뒷소리 3', keys: ['ㄺ', 'ㄻ', 'ㄿ'] },
              { prefixLabel: '예외 2', keys: ['ㄼ', '읽고'] },
            ]
      }
      isSkyTokenGolden={(item) =>
        part === 'front'
          ? item.char === 'ㄼ' || item.char === '읽고'
          : item.char === '많고' || item.char === '싫다'
      }
      orbRadius={31}
      orbFontSize={32}
      onSelectItem={handleItemClick}
      onResetToWalking={resetToWalking}
      hideComicBubble={true}
      captionBarWidth={580}
      walkingHint={
        part === 'back'
          ? '하늘의 ㅎ · ㄶ · ㅀ 풍선을 눌러 발음 변화를 확인하세요!'
          : '놀이공원 하늘의 겹받침 풍선 (앞6 · 뒤3 · 예외2)을 눌러보세요!'
      }
      activeCaption={`${selectedItem.triggerWord} (${selectedItem.soundLabel})`}
      revealAriaLabel={`${selectedItem.soundLabel}, ${selectedItem.triggerWord} 학습 화면`}
      revealGlyph={selectedItem.sampleSyllable}
      revealHeadline={
        <span className="inline-flex flex-wrap items-baseline justify-center text-center">
          <span style={{ color: selectedItem.color }}>{selectedItem.soundLabel}</span>
          <span aria-hidden="true" className="mx-3 sm:mx-3.5 text-slate-400">·</span>
          <span>{selectedItem.triggerWord}</span>
        </span>
      }
      revealSubtitle={revealSubtitle}
      unifiedExternalCaptionBar={true}
      externalTipNode={
        <UnifiedStageTipBox
          {...getDoubleBatchimTip(
            lang,
            part,
            phase === 'walking',
            selectedItem.char,
            selectedItem.triggerWord
          )}
        />
      }
      flashcard={(() => {
        const cleanWord = selectedItem.triggerWord.replace(/\s*\[[^\]]+\]/, '').trim();
        const dropoutPair = part === 'front' ? FRONT_DROPOUT_PAIR[selectedItem.char] : undefined;
        return {
          glyph: selectedItem.char === '짧다' ? 'ㄼ' : selectedItem.char,
          glyphNode: dropoutPair ? (
            <DoubleBatchimDropoutGlyph
              kept={dropoutPair.kept}
              dropped={dropoutPair.dropped}
              accentColor={selectedItem.color}
              active={phase === 'reveal'}
            />
          ) : undefined,
          subLabel: selectedItem.soundLabel,
          accentColor: selectedItem.color,
          headlineNode: (
            <>
              <span style={{ color: selectedItem.color }}>{cleanWord}</span>
              <span className="ml-1.5 text-slate-600">[{selectedItem.pronunciation}]</span>
            </>
          ),
          headlineCharLen: cleanWord.length + selectedItem.pronunciation.length + 3,
          meaning: tWordMeaning(7, selectedItem.char, SERIES7_MEANINGS[selectedItem.char]),
          romanization: romanizeKorean(selectedItem.pronunciation),
          cornerIcon: getSeriesCornerIcon(7, selectedItem.char, anim.walkTime),
        };
      })()}
      backdropSlot={
        <DoubleBatchimBackdrop
          activeChar={phase === 'walking' ? activeItems[0].char : activeChar}
          isWalkingMode={phase === 'walking'}
          walkTime={anim.walkTime}
          scrollOffset={anim.worldScrollX}
          poolPan={poolPanProgress}
        />
      }
    >
      {/* 3. SCENARIO PROPS (Jollaman walks ALONE during walking/approaching!) */}
      {phase !== 'walking' && (
        <g opacity={phase === 'approaching' ? Math.min(1, anim.objectAppear * 1.25) : 1}>
          {/* 1. ㄳ (몫): Picnic Mat in Walking Park -> Friend Gobbles 7 of 8 Slices -> Close-Up on Last 1 + "내 몫!" */}
          {activeChar === 'ㄳ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const eating = phase === 'action' && t >= 0.16 && t < 0.54;
            const claimed = t >= 0.54 || phase === 'aftermath' || phase === 'reveal';
            const remainingSlices = eating
              ? Math.max(1, 8 - Math.floor(((t - 0.16) / 0.38) * 7))
              : claimed
              ? 1
              : 8;

            const friendX =
              phase === 'approaching'
                ? 680 - anim.objectAppear * 98
                : phase === 'action' && t < 0.08
                ? 582
                : 582;
            const friendY =
              phase === 'approaching' || (phase === 'action' && t < 0.08)
                ? GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 9.5)) * 4
                : GROUND_Y - 22;
            const friendPose =
              phase === 'approaching' || (phase === 'action' && t < 0.08)
                ? 'walk'
                : eating
                ? 'sitMatEat'
                : 'sitMatFull';
            const friendFace = eating ? 'gobble' : claimed ? 'stuffed' : 'happy';

            return (
              <g>
                {/* Checkered Picnic Mat + 8-Slice Pizza right in the center of the walking lawn! */}
                <g transform={`translate(500, ${GROUND_Y + 8})`}>
                  <PicnicMatPizzaSceneSvg
                    remainingSlices={remainingSlices}
                    munching={eating}
                    highlightLastSlice={claimed}
                    walkTime={anim.walkTime}
                  />
                </g>

                {/* Friend sitting on right side of picnic mat facing left toward the pizza */}
                <g transform={`translate(${friendX}, ${friendY})`}>
                  <DoubleBatchimFriendSvg
                    pose={friendPose}
                    faceMode={friendFace}
                    facing={-1}
                    walkTime={anim.walkTime}
                  />
                </g>

                {/* Jollaman's Comic Speech Bubble "내 몫!" */}
                {claimed && (
                  <g transform={`translate(402, ${GROUND_Y - 102})`}>
                    <path
                      d="M-48 -24 H48 A14 14 0 0 1 62 -10 V10 A14 14 0 0 1 48 24 H20 L14 42 L2 24 H-48 A14 14 0 0 1 -62 10 V-10 A14 14 0 0 1 -48 -24 Z"
                      fill="#FFFFFF"
                      stroke="#EA580C"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />
                    <text x="0" y="6" textAnchor="middle" fontSize="22" fontWeight="900" fill="#EA580C">
                      내 몫!
                    </text>
                  </g>
                )}
              </g>
            );
          })()}

          {/* 2. ㄵ (앉다): Walk Right Together -> Outdoor Pool + 2 Chairs -> Friend Safe, Jollaman Spins Into Pool! */}
          {activeChar === 'ㄵ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const panEase =
              phase === 'approaching'
                ? 0
                : phase === 'action'
                ? t < 0.25
                  ? 0
                  : t < 0.42
                  ? 1 - Math.pow(1 - (t - 0.25) / 0.17, 2)
                  : 1
                : 1;
            const compress = phase === 'action' && t >= 0.49 && t < 0.56 ? (t - 0.49) / 0.07 : 0;
            const sprung = t >= 0.56 || phase === 'aftermath' || phase === 'reveal';
            const stretch =
              phase === 'action' && t >= 0.56 ? Math.min((t - 0.56) / 0.15, 1) : sprung ? 0.92 : 0;
            const inPool = t >= 0.84 || phase === 'aftermath' || phase === 'reveal';

            const startWalkX = nJTargetXRef.current;
            const endWalkX = Math.max(780, startWalkX);
            const friendStartWalkX = startWalkX - 68;
            const friendEndWalkX = endWalkX - 68;
            const friendX =
              phase === 'approaching'
                ? anim.walkX - 68
                : phase === 'action' && t < 0.25
                ? friendStartWalkX + (t / 0.25) * (friendEndWalkX - friendStartWalkX)
                : phase === 'action' && t < 0.42
                ? friendEndWalkX - panEase * (friendEndWalkX - 245)
                : 245;
            const friendSitting =
              phase === 'aftermath' || phase === 'reveal' || (phase === 'action' && t >= 0.42);
            const friendY = friendSitting
              ? GROUND_Y - 48
              : GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 9.5)) * 4;
            const chairGroupX = 380 + (1 - panEase) * 860;

            return (
              <g>
                {/* Two Poolside Chairs (Left: Friend's Normal Chair, Right: Jollaman's Flying Chair) */}
                {panEase > 0.01 && (
                  <g transform={`translate(${chairGroupX}, ${GROUND_Y - 34})`}>
                    <TwoPoolsideChairsSvg springStretch={stretch} compress={compress} />
                  </g>
                )}

                {/* Friend Walking Right Alongside Jollaman, then Sitting Safely on Left Chair! */}
                <g transform={`translate(${friendX}, ${friendY})`}>
                  <DoubleBatchimFriendSvg
                    pose={friendSitting ? 'sitChair' : 'walk'}
                    faceMode={sprung ? 'shocked' : 'happy'}
                    facing={1}
                    walkTime={anim.walkTime}
                  />
                </g>

                {sprung && (
                  <g transform={`translate(380, ${GROUND_Y - 125})`}>
                    <ComicImpactBurstSvg scale={0.78} fill="#BAE6FD" stroke="#0284C7" />
                    <text
                      x="0"
                      y="-38"
                      textAnchor="middle"
                      fontSize="19"
                      fontWeight="900"
                      fill="#0284C7"
                      stroke="#FFFFFF"
                      strokeWidth="3.5"
                      style={{ paintOrder: 'stroke fill' }}
                    >
                      띠요오옹!!
                    </text>
                  </g>
                )}
                {inPool && (
                  <text
                    x={755}
                    y={308}
                    textAnchor="middle"
                    fontSize="22"
                    fontWeight="900"
                    fill="#0284C7"
                    stroke="#FFFFFF"
                    strokeWidth="3.5"
                    style={{ paintOrder: 'stroke fill' }}
                  >
                    풍덩!!
                  </text>
                )}
              </g>
            );
          })()}

          {/* 3. ㄶ (많네): Indoor Ballpit Playroom — Jollaman Buried Under Balls, Only Eyes & ㄴ Peek Out! */}
          {activeChar === 'ㄶ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const ballWave =
              phase === 'approaching'
                ? 0
                : phase === 'action'
                ? Math.max(0, Math.min(1, (t - 0.34) / 0.38))
                : 1;
            const buried = t >= 0.72 || phase === 'aftermath' || phase === 'reveal';

            return (
              <g transform={`translate(500, ${GROUND_Y + 6})`}>
                <AmusementBallpitSvg ballWave={ballWave} buried={buried} walkTime={anim.walkTime} />
              </g>
            );
          })()}

          {/* 4. 짧다 (ㄼ→ㄹ 원칙): Same 2 Chairs & Poolside Baseline as ㄵ -> Friend Throws Too-Short Rope Tube! */}
          {activeChar === '짧다' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const throwProgress =
              phase === 'approaching'
                ? 0
                : phase === 'action'
                ? t < 0.25
                  ? 0
                  : Math.min(1, (t - 0.25) / 0.4)
                : 1;
            const shortSnapped = throwProgress >= 0.72;
            const continuousApproach = phase === 'approaching' && fromNjToShortRef.current;
            const walkToEdgeT = continuousApproach ? Math.min(1, Math.max(0, (anim.objectAppear - 0.15) / 0.85)) : 1;
            const friendX = continuousApproach
              ? 245 + walkToEdgeT * 205
              : 450 + (1 - poolPanProgress) * 860;
            const friendY =
              continuousApproach && anim.objectAppear < 0.15
                ? GROUND_Y - 48
                : continuousApproach && walkToEdgeT < 0.98
                ? GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 9.5)) * 4
                : GROUND_Y - 52;
            const friendPose =
              continuousApproach && anim.objectAppear < 0.15
                ? 'sitChair'
                : continuousApproach && walkToEdgeT < 0.98
                ? 'walk'
                : 'throwTube';

            return (
              <g>
                {/* Keep exact same 2 Poolside Chairs as ㄵ (Chair 1 empty, Chair 2 already sprung!) */}
                <g transform={`translate(${380 + (1 - poolPanProgress) * 860}, ${GROUND_Y - 34})`}>
                  <TwoPoolsideChairsSvg springStretch={0.92} compress={0} />
                </g>

                {/* Friend standing up from Chair 1 to poolside deck and throwing rope tube rightward! */}
                <g transform={`translate(${friendX}, ${friendY})`}>
                  <DoubleBatchimFriendSvg
                    pose={friendPose}
                    faceMode={shortSnapped ? 'sweat' : 'shocked'}
                    facing={1}
                    walkTime={anim.walkTime}
                  />
                </g>

                {/* Short Rope & Lifebuoy Ring Tube Snapping Way Before Jollaman! */}
                {phase !== 'approaching' && (
                  <g transform={`translate(476, ${GROUND_Y - 62})`}>
                    <ShortRopeTubeRescueSvg throwProgress={throwProgress} walkTime={anim.walkTime} />
                  </g>
                )}

                {/* Jollaman splashing cry inside outdoor pool */}
                {phase !== 'approaching' && (
                  <text
                    x={755}
                    y={308}
                    textAnchor="middle"
                    fontSize="17"
                    fontWeight="900"
                    fill="#0284C7"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    style={{ paintOrder: 'stroke fill' }}
                  >
                    어푸어푸!!
                  </text>
                )}
              </g>
            );
          })()}

          {/* 4. ㄺ (닭): Angry Rooster pecks Jollaman onto nest -> Lays Golden Egg! */}
          {activeChar === 'ㄺ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const pecking = phase === 'action' && t >= 0.34 && t < 0.68;
            const laidEgg = t >= 0.68 || phase === 'aftermath' || phase === 'reveal';

            let rx = ACTION_SPOT_X + 125;
            let ry = GROUND_Y - 30;
            if (phase === 'action' && t >= 0.34 && t < 0.68) {
              rx = ACTION_SPOT_X + 32 + Math.sin(t * 48) * 14;
              ry = GROUND_Y - 102 + Math.cos(t * 44) * 10;
            } else if (laidEgg) {
              rx = ACTION_SPOT_X + 135;
              ry = GROUND_Y - 30;
            }

            return (
              <g>
                <g transform={`translate(${ACTION_SPOT_X - 18}, ${GROUND_Y - 14})`}>
                  <GoldenEggNestSvg hasEgg={laidEgg} />
                </g>
                <g transform={`translate(${rx}, ${ry}) scale(${laidEgg ? -1 : 1}, 1)`}>
                  <CrazyRoosterSvg walkTime={anim.walkTime} flying={pecking} angry={pecking} />
                </g>
                {laidEgg && (
                  <g transform={`translate(${ACTION_SPOT_X - 18}, ${GROUND_Y - 128}) scale(0.45)`}>
                    <SparkleBurstSvg color="#FACC15" />
                  </g>
                )}
              </g>
            );
          })()}

          {/* 5. ㄻ (굶다): Empty Fridge opens -> Starving Belly Vacuum Tornado! */}
          {activeChar === 'ㄻ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const fridgeOpen = t >= 0.2 || phase === 'aftermath' || phase === 'reveal';
            const tornado = t >= 0.68 || phase === 'aftermath' || phase === 'reveal';

            return (
              <g>
                <g transform={`translate(${ACTION_SPOT_X + 118}, ${GROUND_Y})`}>
                  <EmptyFridgeSvg isOpen={fridgeOpen} walkTime={anim.walkTime} />
                </g>
                {phase === 'action' && t >= 0.36 && t < 0.68 && (
                  <text x={ACTION_SPOT_X} y={GROUND_Y - 124} textAnchor="middle" fontSize="20" fontWeight="900" fill="#38BDF8" stroke="#0F172A" strokeWidth="3" style={{ paintOrder: 'stroke fill' }}>
                    꼬르륵~
                  </text>
                )}
                {tornado && (
                  <g transform={`translate(${ACTION_SPOT_X}, ${GROUND_Y - 40})`}>
                    <BellyTornadoSvg walkTime={anim.walkTime} />
                  </g>
                )}
              </g>
            );
          })()}

          {/* 6. ㄼ (밟다): Sticky Bubblegum Trap -> 180° Split -> Giant Bubble POP! */}
          {activeChar === 'ㄼ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const bubbleSize =
              phase === 'action' && t >= 0.44 && t < 0.68 ? (t - 0.44) / 0.24 : 0;
            const popped = t >= 0.68 || phase === 'aftermath' || phase === 'reveal';

            return (
              <g>
                <g transform={`translate(${ACTION_SPOT_X + 20}, ${GROUND_Y})`}>
                  <BubblegumTrapSvg spread={splitSpread} bubbleSize={bubbleSize} popped={popped} />
                </g>
                {popped && (
                  <g transform={`translate(${ACTION_SPOT_X + 20}, ${GROUND_Y - 124})`}>
                    <ComicImpactBurstSvg scale={0.85} fill="#F9A8D4" stroke="#BE185D" />
                  </g>
                )}
              </g>
            );
          })()}

          {/* 5. ㄽ (외곬): Fork -> Friend Enjoys Snacks on Bench, Jollaman Suffers Giant Steep Rollercoaster! */}
          {activeChar === 'ㄽ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const cartS = getOegolCartProgress(phase, t);
            const gateLocked =
              phase === 'aftermath' || phase === 'reveal' || (phase === 'action' && t >= 0.12);
            const showCart =
              phase === 'approaching' ||
              phase === 'aftermath' ||
              phase === 'reveal' ||
              phase === 'action';
            const dropping = phase === 'action' && t >= 0.56 && t < 0.72;
            const dropPt = sampleOegolCoaster(cartS);

            const friendSitting =
              phase === 'aftermath' || phase === 'reveal' || (phase === 'action' && t >= 0.14);
            const friendX =
              phase === 'approaching'
                ? anim.walkX - 48
                : phase === 'action' && t < 0.14
                ? 177 - (t / 0.14) * 105
                : 72;
            const friendY = friendSitting
              ? GROUND_Y - 48
              : GROUND_Y - 52 - Math.abs(Math.sin(anim.walkTime * 9.5)) * 4;
            const friendFacing: 1 | -1 =
              phase === 'approaching'
                ? jollaFacing
                : phase === 'action' && t < 0.14
                ? -1
                : 1;

            return (
              <g>
                <GiantOneWayCoasterSceneSvg
                  cartProgress={cartS}
                  showCart={showCart}
                  gateLocked={gateLocked}
                />

                {/* Friend leaves fork happily to bench & enjoys cotton candy + ice cream! */}
                <g transform={`translate(${friendX}, ${friendY})`}>
                  <DoubleBatchimFriendSvg
                    pose={friendSitting ? 'sitBenchSnacks' : 'walk'}
                    faceMode={friendSitting ? 'satisfied' : 'happy'}
                    facing={friendFacing}
                    walkTime={anim.walkTime}
                  />
                </g>

                {/* Pure scream during terrifying steep plunge */}
                {dropping && (
                  <text
                    x={Math.min(910, dropPt.x + 56)}
                    y={Math.max(46, dropPt.y - 36)}
                    textAnchor="middle"
                    fontSize="22"
                    fontWeight="900"
                    fill="#FEF08A"
                    stroke="#991B1B"
                    strokeWidth="4"
                    style={{ paintOrder: 'stroke fill' }}
                  >
                    으아악!!
                  </text>
                )}
              </g>
            );
          })()}

          {/* 6. ㄾ (핥다): Giant 3-Scoop Ice Cream -> Cute Passing Puppy Licks It First! */}
          {activeChar === 'ㄾ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const dogSwoop = t >= 0.34;
            const licking = phase === 'action' && t >= 0.42 && t < 0.72;
            const licked = t >= 0.54 || phase === 'aftermath' || phase === 'reveal';
            const dogX =
              phase === 'action' && t < 0.34
                ? ACTION_SPOT_X + 350
                : phase === 'action' && t < 0.68
                ? ACTION_SPOT_X + 350 - ((t - 0.34) / 0.34) * 238
                : ACTION_SPOT_X + 128;

            return (
              <g>
                <g transform={`translate(${ACTION_SPOT_X + 55}, ${GROUND_Y - 54})`}>
                  <GiantIceCreamConeSvg licked={licked} />
                </g>
                {(dogSwoop || phase === 'aftermath' || phase === 'reveal') && (
                  <g transform={`translate(${dogX}, ${GROUND_Y - 26})`}>
                    <CutePassingPuppySvg licking={licking} walkTime={anim.walkTime} />
                  </g>
                )}
                {licking && (
                  <text x={ACTION_SPOT_X + 55} y={GROUND_Y - 125} textAnchor="middle" fontSize="21" fontWeight="900" fill="#D97706" stroke="#FFFFFF" strokeWidth="3" style={{ paintOrder: 'stroke fill' }}>
                    낼름!!
                  </text>
                )}
              </g>
            );
          })()}

          {/* 9. ㄿ (읊다): Reciting Autumn Poetry -> Swallows Leaf & Mic Head! */}
          {activeChar === 'ㄿ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const micGone = t >= 0.66 || phase === 'aftermath' || phase === 'reveal';
            const leafZoom = phase === 'action' && t >= 0.25 && t < 0.45;
            const leafX = leafZoom ? ACTION_SPOT_X + 180 - ((t - 0.25) / 0.2) * 175 : -100;

            return (
              <g>
                <g transform={`translate(${ACTION_SPOT_X + 34}, ${GROUND_Y})`}>
                  <PoetryMicStandSvg hasMicHead={!micGone} />
                </g>
                {leafZoom && (
                  <g transform={`translate(${leafX}, ${GROUND_Y - 96})`}>
                    <ellipse cx="0" cy="0" rx="10" ry="5" transform="rotate(-20)" fill="#EA580C" stroke="#7C2D12" strokeWidth="1.5" />
                    <circle cx="16" cy="-6" r="3.5" fill="#0F172A" />
                    <ellipse cx="15" cy="-10" rx="3" ry="2" fill="#E2E8F0" />
                  </g>
                )}
                {micGone && (
                  <text x={ACTION_SPOT_X} y={GROUND_Y - 134} textAnchor="middle" fontSize="22" fontWeight="900" fill="#EA580C" stroke="#FFFFFF" strokeWidth="3" style={{ paintOrder: 'stroke fill' }}>
                    아~ 아~!
                  </text>
                )}
              </g>
            );
          })()}

          {/* 7. ㅀ (싫어): Ghost & Zombie Parade Grabs Jollaman -> Yells "싫어!!" -> ㄹ Links [시러]! */}
          {activeChar === 'ㅀ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const grabbing = t >= 0.35 || phase === 'aftermath' || phase === 'reveal';

            return (
              <g>
                <g transform={`translate(${ACTION_SPOT_X + 75}, ${GROUND_Y - 48})`}>
                  <GhostZombieParadeSvg grabbing={grabbing} walkTime={anim.walkTime} />
                </g>
                {grabbing && (
                  <text
                    x={ACTION_SPOT_X + 75}
                    y={GROUND_Y - 122}
                    textAnchor="middle"
                    fontSize="24"
                    fontWeight="900"
                    fill="#FEF08A"
                    stroke="#581C87"
                    strokeWidth="4"
                    style={{ paintOrder: 'stroke fill' }}
                  >
                    으악! 싫어!!
                  </text>
                )}
              </g>
            );
          })()}

          {/* 8. ㅄ (없다): Dead-End Park Exit ("출구 없음") */}
          {activeChar === 'ㅄ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const revealed = t >= 0.4 || phase === 'aftermath' || phase === 'reveal';

            return (
              <g>
                <g transform={`translate(${ACTION_SPOT_X + 145}, ${GROUND_Y})`}>
                  <NoExitSignPlazaSvg revealed={revealed} />
                </g>
              </g>
            );
          })()}

          {/* 13. 읽고 (ㄺ+ㄱ→ㄹ 예외): Superhero ㄹ kicks twin ㄱ out -> [일꼬]! */}
          {activeChar === '읽고' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const heroActive = t >= 0.34 || phase === 'aftermath' || phase === 'reveal';
            const resolved = t >= 0.7 || phase === 'aftermath' || phase === 'reveal';
            return (
              <g transform={`translate(${ACTION_SPOT_X + 75}, ${GROUND_Y - 18})`}>
                <MagicSpellbookIlkkoSvg
                  phaseT={t}
                  heroActive={heroActive}
                  resolved={resolved}
                  walkTime={anim.walkTime}
                />
              </g>
            );
          })()}

          {/* 14. 많아 (ㅎ+모음 탈락연음): ㅎ Ghost Poofs + ㄴ Jumps into ㅇ -> [마나]! */}
          {activeChar === '많아' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const dropped = t >= 0.38 || phase === 'aftermath' || phase === 'reveal';
            const linked = t >= 0.68 || phase === 'aftermath' || phase === 'reveal';
            return (
              <g transform={`translate(${ACTION_SPOT_X + 68}, ${GROUND_Y - 18})`}>
                <HieutGhostManaSvg dropped={dropped} linked={linked} walkTime={anim.walkTime} />
              </g>
            );
          })()}

          {/* 15. 많고 (ㅎ+파열음 축약): Fiery Cannonball ㅎ + ㄱ -> ㅋ Fusion [만코]! */}
          {activeChar === '많고' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const charging = t >= 0.25 || phase === 'aftermath' || phase === 'reveal';
            const fused = t >= 0.72 || phase === 'aftermath' || phase === 'reveal';
            return (
              <g transform={`translate(${ACTION_SPOT_X + 68}, ${GROUND_Y - 18})`}>
                <HieutCannonballMankoSvg charging={charging} fused={fused} walkTime={anim.walkTime} />
                {fused && (
                  <g transform="translate(12, -104)">
                    <ComicImpactBurstSvg scale={0.95} fill="#FEF08A" stroke="#DC2626" />
                  </g>
                )}
              </g>
            );
          })()}

          {/* 16. ㅎ (놓아): Helium ㅎ Balloon Floats Away -> [노아]! */}
          {activeChar === 'ㅎ' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const released = t >= 0.38 || phase === 'aftermath' || phase === 'reveal';
            const resolved = t >= 0.68 || phase === 'aftermath' || phase === 'reveal';
            return (
              <g transform={`translate(${ACTION_SPOT_X + 68}, ${GROUND_Y - 18})`}>
                <HieutBalloonNoaSvg released={released} resolved={resolved} walkTime={anim.walkTime} />
              </g>
            );
          })()}

          {/* 17. 놓는 (ㅎ+ㄴ→[ㄴ]): Magnet ㄴ Clones ㅎ -> [논는]! */}
          {activeChar === '놓는' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const zapping = t >= 0.4 || phase === 'aftermath' || phase === 'reveal';
            const cloned = t >= 0.7 || phase === 'aftermath' || phase === 'reveal';
            return (
              <g transform={`translate(${ACTION_SPOT_X + 68}, ${GROUND_Y - 18})`}>
                <HieutCloneNonneunSvg zapping={zapping} cloned={cloned} walkTime={anim.walkTime} />
              </g>
            );
          })()}

          {/* 18. 싫다 (ㅀ+ㄷ→[ㅌ]): Giant Broccoli Attack -> ㅎ+ㄷ=[ㅌ] [실타]! */}
          {activeChar === '싫다' && (() => {
            const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
            const clashing = t >= 0.25 || phase === 'aftermath' || phase === 'reveal';
            const fused = t >= 0.72 || phase === 'aftermath' || phase === 'reveal';
            return (
              <g transform={`translate(${ACTION_SPOT_X + 68}, ${GROUND_Y - 18})`}>
                <RieulHieutShieldSiltaSvg clashing={clashing} fused={fused} walkTime={anim.walkTime} />
                {fused && (
                  <g transform="translate(10, -104)">
                    <ComicImpactBurstSvg scale={0.95} fill="#FEF08A" stroke="#EA580C" />
                  </g>
                )}
              </g>
            );
          })()}
        </g>
      )}

      {/* 4. MAIN JOLLAMAN STICK FIGURE */}
      {jollaVisible && (
        <g
          transform={`translate(${jollaX}, ${jollaY}) rotate(${jollaRot}, 0, 0) scale(${
            jollaFacing * jollaScaleX
          }, ${jollaScaleY})`}
          onClick={toggleJollaPause}
          className="cursor-pointer"
          opacity={shockPaleOutline ? 0.85 : 1}
        >
          <rect x="-48" y="-76" width="96" height="132" fill="transparent" />
          {jollaRot === 0 && jollaScaleY > 0.5 && splitSpread === 0 && (
            <ellipse cx="0" cy={52 + bounceY} rx="18" ry="5" fill="#1E293B" opacity="0.24" />
          )}

          {splitSpread > 0.05 ? (
            <g>
              <line
                x1="-2"
                y1="14"
                x2={-14 - splitSpread * 44}
                y2={46 - splitSpread * 24}
                stroke="#0F172A"
                strokeWidth="5.2"
                strokeLinecap="round"
              />
              <ellipse
                cx={-18 - splitSpread * 44}
                cy={48 - splitSpread * 24}
                rx="8"
                ry="4.5"
                fill="#EF4444"
                stroke="#0F172A"
                strokeWidth="2.2"
              />
              <line
                x1="2"
                y1="14"
                x2={14 + splitSpread * 44}
                y2={46 - splitSpread * 24}
                stroke="#0F172A"
                strokeWidth="5.2"
                strokeLinecap="round"
              />
              <ellipse
                cx={18 + splitSpread * 44}
                cy={48 - splitSpread * 24}
                rx="8"
                ry="4.5"
                fill="#EF4444"
                stroke="#0F172A"
                strokeWidth="2.2"
              />
              <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />
              <path d="M0 -12 L-24 -26" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
              <circle cx="-24" cy="-26" r="4.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <path d="M0 -12 L24 -26" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
              <circle cx="24" cy="-26" r="4.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <circle cx="0" cy="-36" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
              <circle cx="-5" cy="-38" r="2.4" fill="#0F172A" />
              <circle cx="5" cy="-38" r="2.4" fill="#0F172A" />
              <ellipse cx="0" cy="-28" rx="4.5" ry="5" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />
            </g>
          ) : (
            <JollamanCharacterSvg
              faceMode={jollaFaceMode}
              isWalking={isWalkingMotion}
              legSwing={legSwing}
              armSwing={armSwing}
              showHeadBump={showHeadBump}
              walkTime={anim.walkTime}
              activeChar={activeChar}
              customLegPose={jollaLegPose}
              customArmPose={jollaArmPose}
            />
          )}

          {/* ㄼ: Sticky Pink Bubblegum Splat covering Jollaman's face! */}
          {gumSplatOnFace && <BubblegumFaceSplatSvg />}

          {/* ㄿ: Open Poetry Book + Singing Wide Mouth before swallowing mic! */}
          {openMouthPoetry && (
            <g>
              <ellipse cx="4" cy="-28" rx="6" ry="7" fill="#991B1B" stroke="#0F172A" strokeWidth="2" />
              <g transform="translate(22, -16) rotate(-14)">
                <path d="M-12,-8 L0,-5 L0,11 L-12,8 Z" fill="#FFFBEB" stroke="#78350F" strokeWidth="1.8" />
                <path d="M12,-8 L0,-5 L0,11 L12,8 Z" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.8" />
              </g>
              <text x="24" y="-58" fontSize="18" fontWeight="900" fill="#EA580C">♪ ♫</text>
            </g>
          )}

          {/* ㄿ: Swallowed Mic Echoing Belly! */}
          {swallowedMicBelly && (
            <g>
              <circle cx="0" cy="-2" r="14" fill="#CBD5E1" stroke="#334155" strokeWidth="2.8" />
              <path
                d={`M18 -10 Q${26 + Math.sin(anim.walkTime * 18) * 4} -2 18 6`}
                fill="none"
                stroke="#FACC15"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d={`M25 -15 Q${36 + Math.sin(anim.walkTime * 18) * 5} -2 25 11`}
                fill="none"
                stroke="#F97316"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Spinning dizzy star in aftermath/reveal (and ㄽ stumble) */}
          {(((phase === 'aftermath' || phase === 'reveal') &&
            (activeChar === 'ㄵ' ||
              activeChar === 'ㄽ' ||
              activeChar === 'ㄺ' ||
              activeChar === 'ㄻ' ||
              activeChar === 'ㄼ' ||
              activeChar === 'ㄿ')) ||
            (activeChar === 'ㄽ' && phase === 'action' && anim.actionT >= 0.82)) && (
            <DizzyStarOrbitSvg walkTime={anim.walkTime} />
          )}
        </g>
      )}

      {/* Coaster Car Front Shell over seated Jollaman's legs during ㄽ ride */}
      {phase === 'action' && activeChar === 'ㄽ' && oegolCartRiding && (
        <g transform={`translate(${oegolCartPos.x}, ${oegolCartPos.y}) rotate(${oegolCartPos.angleDeg})`}>
          <OegolCoasterCartFrontSvg />
        </g>
      )}

      {/* 5. POOL WATER FOREGROUND OVERLAY (Submerges Jollaman's lower body in Outdoor Pool for ㄵ & 짧다!) */}
      {phase !== 'walking' &&
        ((activeChar === 'ㄵ' && poolPanProgress > 0.45) ||
          (activeChar === '짧다' && poolPanProgress > 0.45)) && (
          <g transform={`translate(${(1 - poolPanProgress) * 860}, 0)`}>
            <SwimmingPoolWaterForegroundSvg
              walkTime={anim.walkTime}
              splashed={poolBobbing}
              splashX={755}
              flailing={poolFlailing}
            />
          </g>
        )}
    </JollamanStageShell>
  );
};
