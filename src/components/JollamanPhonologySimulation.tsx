import React, { useRef } from 'react';
import {
  playCartoonImpact,
  playCartoonSplat,
  playIrregularStepSfx,
  playPhonologySfx,
} from '../utils/audio';
import { useJollamanStageEngine } from '../hooks/useJollamanStageEngine';
import { JollamanStageShell } from './JollamanStageShell';
import { tRevealSubtitle, tWordMeaning } from '../utils/i18nSlot';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { getSeriesCornerIcon } from './JollamanFlashcardIcons';
import { JollamanPhonologyRevealActor } from './JollamanPhonologyRevealActor';

const SERIES8_MEANINGS: Record<PhonologyKey, string> = {
  먹어: 'Eat (Liaison)',
  앉아: 'Sit down (Liaison)',
  축하: 'Congratulations (ㄱ+ㅎ Aspiration)',
  좋다: 'Good (ㅎ+ㄷ Aspiration)',
  입학: 'School Entrance (ㅂ+ㅎ Aspiration)',
  잊히다: 'Be Forgotten (ㅈ+ㅎ Aspiration)',
  학교: 'School (Obstruent Tensification)',
  국밥: 'Soup & Rice (Obstruent Tensification)',
  잡자: "Let's Catch (Obstruent Tensification)",
  신고: 'Wear Shoes (Stem ㄴ/ㅁ Tensification)',
  갈등: 'Conflict (Sino-Korean ㄹ Tensification)',
  '할 수': 'Can Do (Determiner ㄹ Tensification)',
};
import { JollamanCharacterSvg, JollamanFaceMode, DizzyStarOrbitSvg } from './JollamanSprites';
import {
  PhonologyKey,
  PhonologyBackdrop,
  GiantHollowIeungSvg,
  GiantHangulSvg,
  ElectricZapSvg,
  TriggerCauseTagSvg,
  TriggerGuideArrowSvg,
  HieutMissileSvg,
  PhonologyBlinkRingSvg,
  PhonologySparkleBurstSvg,
  PhonologyStepHudSvg,
  getPhonologyGroup,
} from './JollamanSprites8';

export interface PhonologyItem {
  key: PhonologyKey;
  skyLabel: string;
  ruleBadge: string;
  resultDisplay: string;
  pronunciation: string;
  ttsReveal: string;
  setupVoice: string;
  beat1Voice: string;
  beat2Voice: string;
  color: string;
  skyX: number;
  skyY: number;
}

export const PHONOLOGY_ITEMS: PhonologyItem[] = [
  {
    key: '먹어',
    skyLabel: '먹어',
    ruleBadge: '연음',
    resultDisplay: '먹어 → [머거]',
    pronunciation: '머거',
    ttsReveal: '먹|어||머거!',
    setupVoice: '힘없는 이응 속이 제일 편해~',
    beat1Voice: '어?! 기역이 굴러온다!',
    beat2Voice: '으악! 내 쉼터!',
    color: '#0284C7',
    skyX: 54,
    skyY: 58,
  },
  {
    key: '앉아',
    skyLabel: '앉아',
    ruleBadge: '연음',
    resultDisplay: '앉아 → [안자]',
    pronunciation: '안자',
    ttsReveal: '앉|아||안자!',
    setupVoice: '이번엔 이응 안에서 안전하겠지?',
    beat1Voice: '으악! 지읒이 쫓아와!',
    beat2Voice: '사람 살려!',
    color: '#0EA5E9',
    skyX: 135,
    skyY: 86,
  },
  {
    key: '축하',
    skyLabel: '축하',
    ruleBadge: '거센소리(ㄱ+ㅎ)',
    resultDisplay: '축하 → [추카]',
    pronunciation: '추카',
    ttsReveal: '축|하||추카!',
    setupVoice: '히읗 미사일이 기역을 노린다?!',
    beat1Voice: '슈웅! 히읗 미사일이 기역을 찔렀어!',
    beat2Voice: '키읔으로 합체 축약!!',
    color: '#EA580C',
    skyX: 216,
    skyY: 58,
  },
  {
    key: '좋다',
    skyLabel: '좋다',
    ruleBadge: '거센소리(ㅎ+ㄷ)',
    resultDisplay: '좋다 → [조타]',
    pronunciation: '조타',
    ttsReveal: '좋|다||조타!',
    setupVoice: '히읗 미사일이 디귿을 겨냥해!!',
    beat1Voice: '슈웅! 히읗 미사일이 디귿을 찔렀어!',
    beat2Voice: '티읕으로 합체 축약!!',
    color: '#D97706',
    skyX: 297,
    skyY: 86,
  },
  {
    key: '입학',
    skyLabel: '입학',
    ruleBadge: '거센소리(ㅂ+ㅎ)',
    resultDisplay: '입학 → [이팍]',
    pronunciation: '이팍',
    ttsReveal: '입|학||이팍!',
    setupVoice: '이번엔 히읗 미사일이 비읍을 노려!!',
    beat1Voice: '슈웅! 히읗 미사일이 비읍을 찔렀어!',
    beat2Voice: '피읖으로 합체 축약!!',
    color: '#F97316',
    skyX: 378,
    skyY: 58,
  },
  {
    key: '잊히다',
    skyLabel: '잊히다',
    ruleBadge: '거센소리(ㅈ+ㅎ)',
    resultDisplay: '잊히다 → [이치다]',
    pronunciation: '이치다',
    ttsReveal: '잊|히|다||이치다!',
    setupVoice: '히읗 미사일이 지읒을 노린다!!',
    beat1Voice: '슈웅! 히읗 미사일이 지읒을 찔렀어!',
    beat2Voice: '치읓으로 합체 축약!!',
    color: '#DC2626',
    skyX: 459,
    skyY: 86,
  },
  {
    key: '학교',
    skyLabel: '학교',
    ruleBadge: '된소리(장애음)',
    resultDisplay: '학교 → [학꾜]',
    pronunciation: '학꾜',
    ttsReveal: '학|교||학꾜!',
    setupVoice: '기역 하나만 있는 평범한 학교!',
    beat1Voice: '어? 기역 받침이 뒤 ㄱ을 복사했어?!',
    beat2Voice: '으악! 나도 두 명으로 복사됐어!!',
    color: '#6366F1',
    skyX: 540,
    skyY: 58,
  },
  {
    key: '국밥',
    skyLabel: '국밥',
    ruleBadge: '된소리(장애음)',
    resultDisplay: '국밥 → [국빱]',
    pronunciation: '국빱',
    ttsReveal: '국|밥||국빱!',
    setupVoice: '따끈한 국밥 먹으러 가자!',
    beat1Voice: '찌릿! 기역 받침이 비읍을 복사했어!',
    beat2Voice: '으악! 우리도 쌍둥이 됐어!!',
    color: '#7C3AED',
    skyX: 621,
    skyY: 86,
  },
  {
    key: '잡자',
    skyLabel: '잡자',
    ruleBadge: '된소리(장애음)',
    resultDisplay: '잡자 → [잡짜]',
    pronunciation: '잡짜',
    ttsReveal: '잡|자||잡짜!',
    setupVoice: '비읍 받침 뒤에 지읒이 있네!',
    beat1Voice: '찌릿! 비읍 받침이 지읒을 복사했어!',
    beat2Voice: '으악! 잡짜 쌍둥이 출동!!',
    color: '#9333EA',
    skyX: 702,
    skyY: 58,
  },
  {
    key: '신고',
    skyLabel: '신고',
    ruleBadge: '된소리(어간 ㄴ/ㅁ)',
    resultDisplay: '신고 → [신꼬]',
    pronunciation: '신꼬',
    ttsReveal: '신|고||신꼬!',
    setupVoice: '신발을 신고 출발하자!',
    beat1Voice: '찌릿! 용언 받침 니은이 기역을 복사했어!',
    beat2Voice: '으악! 신꼬 쌍둥이 됐어!!',
    color: '#4F46E5',
    skyX: 783,
    skyY: 86,
  },
  {
    key: '갈등',
    skyLabel: '갈등',
    ruleBadge: '된소리(한자어 ㄹ)',
    resultDisplay: '갈등 → [갈뜽]',
    pronunciation: '갈뜽',
    ttsReveal: '갈|등||갈뜽!',
    setupVoice: '한자어 리을 뒤에 디귿이 있네!',
    beat1Voice: '찌릿! 한자어 리을이 디귿을 복사했어!',
    beat2Voice: '으악! 쌍디귿 갈뜽!!',
    color: '#8B5CF6',
    skyX: 864,
    skyY: 58,
  },
  {
    key: '할 수',
    skyLabel: '할 수',
    ruleBadge: '된소리(관형사형 ㄹ)',
    resultDisplay: '할 수 → [할쑤]',
    pronunciation: '할쑤',
    ttsReveal: '할|수||할쑤!',
    setupVoice: '할 수 있다! 파이팅!',
    beat1Voice: '찌릿! 리을이 시옷을 두 개로 복사했어!',
    beat2Voice: '으악! 할쑤 쌍둥이 파워!!',
    color: '#6D28D9',
    skyX: 945,
    skyY: 86,
  },
];

interface JollamanPhonologySimulationProps {
  audioEnabled?: boolean;
}

const LEFT_EDGE_X = 95;
const RIGHT_EDGE_X = 875;
const ACTION_SPOT_X = 320;
const GROUND_Y = 368;

const getActionDuration = (key: PhonologyKey): number => {
  if (key === '먹어' || key === '앉아') return 3.6;
  if (key === '축하' || key === '좋다' || key === '입학' || key === '잊히다') return 3.65;
  return 3.5;
};

export const JollamanPhonologySimulation: React.FC<JollamanPhonologySimulationProps> = ({
  audioEnabled = true,
}) => {
  const stepSfxRef = useRef<{ key: PhonologyKey | null; maxStep: number }>({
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
    shorts,
    toggleJollaPause,
    resetToWalking,
    handleItemClick,
  } = useJollamanStageEngine<PhonologyItem, PhonologyKey>({
    seriesNum: 8,
    seriesTitle: '8. J-발음맨 1 (연음·거센·된)',
    items: PHONOLOGY_ITEMS,
    audioEnabled,
    bgmTrack: 'latin',
    initialWalkX: 180,
    leftEdgeX: LEFT_EDGE_X,
    rightEdgeX: RIGHT_EDGE_X,
    actionSpotX: ACTION_SPOT_X,
    approachDuration: 1.05,
    scrollSpeedOnApproach: 320,
    aftermathAnimMaxDur: 1.45,
    alwaysResetWalkX: true,
    playPopOnSelect: true,
    getKey: (item) => item.key,
    getLabel: (item) => item.resultDisplay,
    getBadge: (item) => item.ruleBadge,
    getAccentColor: (item) => item.color,
    getCaption: (item) => `${item.ruleBadge} · ${item.resultDisplay}`,
    getSpeakText: (item) => item.ttsReveal,
    getActionDuration: (item) => getActionDuration(item.key),
    getTargetStartX: (item) => {
      const group = getPhonologyGroup(item.key);
      if (group === 'liaison') return 505;
      if (group === 'aspiration') return 415;
      return 710;
    },
    onSelectPreHook: (item) => {
      stepSfxRef.current = { key: item.key, maxStep: 0 };
    },
    onStartAction: (item) => {
      stepSfxRef.current = { key: item.key, maxStep: 1 };
    },
    onActionProgress: (item, t, { audioEnabled: audioOn, impactTriggered, secondaryTriggered, markImpact, markSecondary }) => {
      const tracker = stepSfxRef.current;
      if (tracker.key === item.key && t >= 0.12 && tracker.maxStep < 2) {
        tracker.maxStep = 2;
        if (audioOn) playIrregularStepSfx('blink');
      }
      if (t >= 0.34 && !impactTriggered) {
        markImpact();
        if (audioOn) {
          const group = getPhonologyGroup(item.key);
          playPhonologySfx(group);
        }
      }
      if (t >= 0.58 && !secondaryTriggered) {
        markSecondary();
        if (audioOn) {
          const g = getPhonologyGroup(item.key);
          if (g === 'liaison') {
            playCartoonImpact();
          } else if (g === 'aspiration') {
            playCartoonSplat();
          }
        }
      }
      const completeAt =
        item.key === '먹어' ? 0.66
        : item.key === '앉아' || item.key === '축하' || item.key === '좋다' || item.key === '입학' || item.key === '잊히다'
        ? 0.78
        : 0.64;
      if (tracker.key === item.key && t >= completeAt && tracker.maxStep < 4) {
        tracker.maxStep = 4;
        if (audioOn) playIrregularStepSfx('complete');
      }
    },
  });

  const activeKey = selectedItem.key;
  const activeGroup = getPhonologyGroup(activeKey);

  // Walking cycle parameters
  const isFleeWalking =
    phase === 'action' &&
    activeKey === '앉아' &&
    anim.actionT >= 0.34 &&
    anim.actionT < 0.78;
  const isWalkingMotion = phase === 'walking' || phase === 'approaching' || isFleeWalking;
  const walkCycle = anim.walkTime * (isFleeWalking ? 18 : 9.5);
  const legSwing = isWalkingMotion ? Math.sin(walkCycle) * 18 : 0;
  const armSwing = isWalkingMotion ? Math.sin(walkCycle + Math.PI) * 16 : 0;
  const bounceY = isWalkingMotion ? Math.abs(Math.sin(walkCycle)) * 4 : 0;

  let jollaX = anim.walkX;
  let jollaY = GROUND_Y - 52 - bounceY;
  let jollaRot = 0;
  let jollaScaleX = 1;
  let jollaScaleY = 1;
  let jollaFacing =
    phase === 'walking'
      ? anim.walkDir
      : phase === 'approaching'
      ? 1
      : 1;
  let jollaFaceMode: JollamanFaceMode = 'happy';
  let jollaVisible = true;
  let showCloneTwin = false;
  let cloneJollaX = 815;
  let cloneJollaY = GROUND_Y - 52;

  if (phase === 'approaching') {
    const t = anim.objectAppear;
    if (activeGroup === 'liaison') {
      // Hops neatly into the cozy hollow ㅇ cushion!
      jollaY = GROUND_Y - 52 - Math.sin(t * Math.PI) * 65 - t * 64;
      jollaScaleX = 0.86;
      jollaScaleY = 0.86;
    }
  } else if (phase === 'action') {
    const t = anim.actionT;
    switch (activeKey) {
      case '먹어': {
        if (t < 0.34) {
          // Resting cozily inside the giant hollow ㅇ ring
          jollaX = 505;
          jollaY = 252 + Math.sin(anim.walkTime * 3) * 2;
          jollaScaleX = 0.82;
          jollaScaleY = 0.82;
          jollaRot = -12;
          jollaFaceMode = 'happy';
        } else if (t < 0.66) {
          // Sees rolling ㄱ -> knocked flying right out of ㅇ!!
          const knock = (t - 0.34) / 0.32;
          jollaX = 505 + knock * 270;
          jollaY = 252 - Math.sin(knock * Math.PI) * 95 + knock * 86;
          jollaRot = knock * 540;
          jollaFaceMode = 'panic';
        } else {
          // Bounces bruised & dizzy on the right side
          jollaX = 775;
          jollaY = GROUND_Y - 38;
          jollaRot = 24;
          jollaFaceMode = 'dizzy';
        }
        break;
      }
      case '앉아': {
        if (t < 0.34) {
          jollaX = 505;
          jollaY = 252 + Math.sin(anim.walkTime * 3) * 2;
          jollaScaleX = 0.82;
          jollaScaleY = 0.82;
          jollaRot = -10;
          jollaFaceMode = 'happy';
        } else if (t < 0.78) {
          // Chased frantically left-to-right across stage by giant spinning ㅈ!
          const flee = (t - 0.34) / 0.44;
          jollaX = 525 + flee * 285;
          jollaY = GROUND_Y - 52 - Math.abs(Math.sin(flee * Math.PI * 5)) * 18;
          jollaFaceMode = 'panic';
        } else {
          const tumble = Math.min((t - 0.78) / 0.16, 1);
          jollaX = 810 + tumble * 28;
          jollaY = GROUND_Y - 52 + tumble * 18;
          jollaRot = 72 * tumble;
          jollaFaceMode = 'crying';
        }
        break;
      }
      case '축하':
      case '좋다':
      case '입학':
      case '잊히다': {
        if (t < 0.34) {
          jollaX = 415;
          jollaY = GROUND_Y - 52;
          jollaFaceMode = 'panic';
        } else if (t < 0.56) {
          // Squashed PAPER-THIN right between ONLY the two clamping consonants!
          const press = Math.min((t - 0.34) / 0.14, 1);
          jollaX = 415;
          jollaY = GROUND_Y - 58;
          jollaScaleX = 1 - press * 0.82; // 0.18 paper-thin!
          jollaScaleY = 1 + press * 0.42;
          jollaFaceMode = 'squashed';
        } else {
          // Blown off fluttering gently like a sheet of paper as ㅋ/ㅌ/ㅍ/ㅊ pops out!
          const flutter = (t - 0.56) / 0.44;
          jollaX = 415 + Math.sin(flutter * Math.PI * 4) * 34 + flutter * 285;
          jollaY = 250 + flutter * (GROUND_Y - 286);
          jollaScaleX = 0.24;
          jollaScaleY = 1.25;
          jollaRot = Math.sin(flutter * Math.PI * 4) * 32;
          jollaFaceMode = 'dizzy';
        }
        break;
      }
      case '학교':
      case '국밥':
      case '잡자':
      case '신고':
      case '갈등':
      case '할 수': {
        if (t < 0.64) {
          jollaX = 710;
          jollaY = GROUND_Y - 52;
          jollaFaceMode = t < 0.34 ? 'happy' : 'panic';
          if (t >= 0.34) {
            jollaX = 710 + Math.sin(t * 58) * 4;
          }
        } else {
          // CLONED INTO TWO IDENTICAL SHOCKED JOLLAMANS!!
          const pop = Math.min((t - 0.64) / 0.16, 1);
          const hop = Math.abs(Math.sin(pop * Math.PI)) * 26;
          jollaX = 685;
          jollaY = GROUND_Y - 52 - hop;
          jollaFaceMode = 'panic';
          jollaFacing = 1;

          showCloneTwin = true;
          cloneJollaX = 685 + pop * 125;
          cloneJollaY = GROUND_Y - 52 - hop;
        }
        break;
      }
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    switch (activeKey) {
      case '먹어':
        jollaX = 775;
        jollaY = GROUND_Y - 38;
        jollaRot = 24;
        jollaFaceMode = 'dizzy';
        break;
      case '앉아':
        jollaX = 838;
        jollaY = GROUND_Y - 34;
        jollaRot = 72;
        jollaFaceMode = 'crying';
        break;
      case '축하':
      case '좋다':
      case '입학':
      case '잊히다':
        jollaX = 700;
        jollaY = GROUND_Y - 34;
        jollaScaleX = 0.24;
        jollaScaleY = 1.25;
        jollaRot = 78;
        jollaFaceMode = 'dizzy';
        break;
      case '학교':
      case '국밥':
      case '잡자':
      case '신고':
      case '갈등':
      case '할 수':
        jollaX = 685;
        jollaY = GROUND_Y - 52;
        jollaFaceMode = 'panic';
        showCloneTwin = true;
        cloneJollaX = 810;
        cloneJollaY = GROUND_Y - 52;
        break;
    }
  }

  const revealSubtitle = tRevealSubtitle(8, selectedItem.key, selectedItem.beat2Voice);
  const cameraViewBox = shorts.computeViewBox(jollaX, jollaY);

  const actionT = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
  const mergedThreshold: Record<PhonologyKey, number> = {
    먹어: 0.66,
    앉아: 0.78,
    축하: 0.78,
    좋다: 0.78,
    입학: 0.78,
    잊히다: 0.78,
    학교: 0.64,
    국밥: 0.64,
    잡자: 0.64,
    신고: 0.64,
    갈등: 0.64,
    '할 수': 0.64,
  };
  const mergedT = mergedThreshold[activeKey];
  const currentStep: 1 | 2 | 3 | 4 =
    phase === 'approaching' || actionT < 0.12
      ? 1
      : actionT < 0.34
      ? 2
      : phase === 'action' && actionT < mergedT
      ? 3
      : 4;

  const isBlinkWindow = phase === 'action' && actionT >= 0.12 && actionT < 0.36;
  const blinkOn = isBlinkWindow ? Math.floor((actionT - 0.12) * 28) % 2 === 0 : false;

  const blinkHintMap: Record<PhonologyKey, string> = {
    먹어: "받침 'ㄱ'이 빈 자리 'ㅇ'으로 연음!",
    앉아: "겹받침 'ㅈ'이 빈 자리 'ㅇ'으로 연음!",
    축하: "받침 'ㄱ'과 'ㅎ'이 만나 [ㅋ]으로 축약!",
    좋다: "받침 'ㅎ'과 'ㄷ'이 만나 [ㅌ]으로 축약!",
    입학: "받침 'ㅂ'과 'ㅎ'이 만나 [ㅍ]으로 축약!",
    잊히다: "받침 'ㅈ'과 'ㅎ'이 만나 [ㅊ]으로 축약!",
    학교: "받침 'ㄱ' 뒤 'ㄱ'이 된소리 [ㄲ]으로!",
    국밥: "받침 'ㄱ' 뒤 'ㅂ'이 된소리 [ㅃ]으로!",
    잡자: "받침 'ㅂ' 뒤 'ㅈ'이 된소리 [ㅉ]으로!",
    신고: "어간 받침 'ㄴ' 뒤 'ㄱ'이 [ㄲ]으로!",
    갈등: "한자어 받침 'ㄹ' 뒤 'ㄷ'이 [ㄸ]으로!",
    '할 수': "관형사형 'ㄹ' 뒤 'ㅅ'이 [ㅆ]으로!",
  };

  const stepHudTextMap: Record<1 | 2 | 3 | 4, string> = {
    1: `1단계: 원래 글자 '${selectedItem.skyLabel}' 등장!`,
    2: `2단계: ${blinkHintMap[activeKey]}`,
    3: `3단계: ${selectedItem.ruleBadge} 변신 중!!`,
    4: `4단계: [${selectedItem.pronunciation}] 발음 완성!!`,
  };

  const renderPhonologyBlink = (
    text: string,
    x: number,
    y: number,
    size: number,
    baseColor: string,
    rx = 40,
    ry = 40
  ) => {
    const active = isBlinkWindow;
    const scale = active ? (blinkOn ? 1.13 : 0.96) : 1;
    const fill = active && blinkOn ? '#EA580C' : baseColor;
    const stroke = active && blinkOn ? '#FEF08A' : '#FFFFFF';
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {active && <PhonologyBlinkRingSvg blinkOn={blinkOn} color={baseColor} rx={rx} ry={ry} />}
        <g opacity={active ? (blinkOn ? 1 : 0.4) : 1}>
          <GiantHangulSvg text={text} size={size} fill={fill} stroke={stroke} strokeWidth={10} />
        </g>
      </g>
    );
  };

  return (
    <JollamanStageShell
      icon="🪄"
      title="8. J-발음맨 1 (연음·거센·된)"
      accentButtonClass="bg-fuchsia-600 hover:bg-fuchsia-700"
      stageBgClass="bg-sky-50"
      ariaLabel="J-man 8 발음 규칙 1탄 2D 시뮬레이션 무대"
      cameraViewBox={cameraViewBox}
      phase={phase}
      walkTime={anim.walkTime}
      shorts={shorts}
      bgmConfig={{
        track: 'latin',
        enabled: bgmEnabled,
        audioEnabled,
        onToggle: () => setBgmEnabled((v) => !v),
        activeClass: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200 hover:bg-fuchsia-100',
        activeLabel: '🎵 레트로 BGM 켜짐',
        title: '배경음악 켜기/끄기',
      }}
      items={PHONOLOGY_ITEMS}
      selectedItem={selectedItem}
      learnedKeys={learnedKeys}
      getKey={(item) => item.key}
      getSkyX={(item) => item.skyX}
      getSkyY={(item) => item.skyY}
      getColor={(item) => item.color}
      skyTokenStyle="pill"
      pillWidth={68}
      pillHeight={40}
      getTokenText={(item) => item.skyLabel}
      onSelectItem={handleItemClick}
      onResetToWalking={resetToWalking}
      captionBarWidth={600}
      walkingHint="하늘의 발음 규칙 (먹어 ~ 할 수)을 눌러보세요!"
      activeCaption={
        phase === 'action' || phase === 'approaching'
          ? `${selectedItem.ruleBadge} · ${stepHudTextMap[currentStep]}`
          : `${selectedItem.resultDisplay} · [${selectedItem.pronunciation}] (${selectedItem.ruleBadge})`
      }
      revealAriaLabel={`${selectedItem.resultDisplay} 학습 화면`}
      revealGlyph={`[${selectedItem.pronunciation}]`}
      revealGlyphSize="medium"
      revealHeadline={<span>{selectedItem.resultDisplay}</span>}
      revealSubtitle={revealSubtitle}
      pcBottomRightTip={(() => {
        if (phase === 'walking') {
          return (
            <div className="bg-white/95 border-2 border-[#141B29] shadow-[0_3px_10px_rgba(15,23,42,0.18)] px-2.5 py-1 text-[10.5px] sm:text-[11.5px] leading-tight text-slate-800 font-bold whitespace-nowrap">
              <span className="text-fuchsia-700 font-black mr-1.5">💡 발음1 핵심</span>
              <span>연음(받침+ㅇ) · 거센(ㅋㅌㅍㅊ) · 된소리(ㄲㄸㅃㅆㅉ)</span>
            </div>
          );
        }
        if (activeGroup === 'liaison') {
          return (
            <div className="bg-white/95 border-2 border-sky-700 shadow-[0_3px_10px_rgba(2,132,199,0.22)] px-2.5 py-1 text-[10.5px] sm:text-[11.5px] leading-tight text-slate-800 font-bold whitespace-nowrap">
              <span className="text-sky-700 font-black mr-1.5">💡 연음 TIP</span>
              <span>
                <strong className="text-slate-950">받침 + 빈 ‘ㅇ’</strong> → 앞 받침이 뒤 ‘ㅇ’ 자리로 그대로 이동!
              </span>
            </div>
          );
        }
        if (activeGroup === 'aspiration') {
          const activePair =
            activeKey === '축하'
              ? 'ㄱ+ㅎ→ㅋ'
              : activeKey === '좋다'
              ? 'ㅎ+ㄷ→ㅌ'
              : activeKey === '입학'
              ? 'ㅂ+ㅎ→ㅍ'
              : 'ㅈ+ㅎ→ㅊ';
          return (
            <div className="bg-white/95 border-2 border-orange-600 shadow-[0_3px_10px_rgba(234,88,12,0.22)] px-2.5 py-1 text-[10.5px] sm:text-[11.5px] leading-tight text-slate-800 font-bold whitespace-nowrap">
              <span className="text-orange-600 font-black mr-1.5">💡 거센소리 TIP</span>
              <span>파열·파찰음(ㄱㄷㅂㅈ)+ㅎ → ㅋㅌㅍㅊ</span>
              <span className="ml-1.5 px-1 py-0.5 bg-orange-100 text-orange-800 font-black">
                {activePair}
              </span>
            </div>
          );
        }
        const activeTense =
          activeKey === '학교' || activeKey === '신고'
            ? 'ㄲ'
            : activeKey === '국밥'
            ? 'ㅃ'
            : activeKey === '잡자'
            ? 'ㅉ'
            : activeKey === '갈등'
            ? 'ㄸ'
            : 'ㅆ';
        return (
          <div className="bg-white/95 border-2 border-indigo-700 shadow-[0_3px_10px_rgba(79,70,229,0.22)] px-2.5 py-1 text-[10.5px] sm:text-[11.5px] leading-tight text-slate-800 font-bold whitespace-nowrap">
            <span className="text-indigo-700 font-black mr-1.5">💡 된소리 TIP</span>
            <span>한국어 된소리 5종: </span>
            {(['ㄲ', 'ㄸ', 'ㅃ', 'ㅆ', 'ㅉ'] as const).map((ch, i) => (
              <span
                key={ch}
                className={
                  ch === activeTense
                    ? 'mx-0.5 px-1 bg-indigo-600 text-white font-black'
                    : 'mx-0.5 text-slate-700 font-black'
                }
              >
                {ch}
                {i < 4 ? '' : ''}
              </span>
            ))}
          </div>
        );
      })()}
      flashcard={(() => {
        const [leftPart, rightPart] = selectedItem.resultDisplay.split('→').map((s) => s.trim());
        return {
          glyph: `[${selectedItem.pronunciation}]`,
          subLabel: selectedItem.ruleBadge,
          accentColor: selectedItem.color,
          headlineNode: rightPart ? (
            <>
              <span>{leftPart}</span>
              <span className="mx-1.5 text-slate-400">→</span>
              <span style={{ color: selectedItem.color }}>{rightPart}</span>
            </>
          ) : (
            <span style={{ color: selectedItem.color }}>{selectedItem.resultDisplay}</span>
          ),
          headlineCharLen: selectedItem.resultDisplay.length,
          meaning: tWordMeaning(8, selectedItem.key, SERIES8_MEANINGS[selectedItem.key]),
          romanization: romanizeKorean(selectedItem.pronunciation),
          cornerIcon: getSeriesCornerIcon(8, selectedItem.key, anim.walkTime),
          cornerActor: (
            <JollamanPhonologyRevealActor
              activeKey={selectedItem.key}
              revealTime={anim.phaseElapsed}
              walkTime={anim.walkTime}
            />
          ),
        };
      })()}
      backdropSlot={
        <PhonologyBackdrop
          activeKey={phase === 'walking' ? PHONOLOGY_ITEMS[0].key : activeKey}
          isWalkingMode={false}
          walkTime={anim.walkTime}
          scrollOffset={anim.worldScrollX}
        />
      }
    >

          {/* 3. GIANT INTERACTIVE PHONOLOGY LETTERS & SLAPSTICK MECHANICS */}
          {phase !== 'walking' && (
            <g opacity={phase === 'approaching' ? Math.min(1, anim.objectAppear * 1.25) : 1}>
              <PhonologyStepHudSvg
                step={currentStep}
                stepText={stepHudTextMap[currentStep]}
                accentColor={selectedItem.color}
                centerX={460}
                y={128}
              />

              {/* MECHANIC A1: 먹어 -> [머거] (Empty ㅇ trigger highlighted with arrow + rolling ㄱ knocks Jollaman out!) */}
              {activeKey === '먹어' && (() => {
                const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
                const rolling = t >= 0.14 && t < 0.66;
                const merged = t >= 0.66;
                const causePulse = 1 + Math.sin(anim.walkTime * 12) * 0.08;

                let kX = 285;
                let kY = 332;
                let kRot = 0;
                if (rolling && phase === 'action') {
                  const p = (t - 0.14) / 0.52;
                  kX = 285 + p * 208;
                  kY = 332 - Math.abs(Math.sin(p * Math.PI * 2.5)) * 28 - p * 98;
                  kRot = p * 720;
                }

                const ieungFly =
                  t >= 0.34 ? Math.min((t - 0.34) / 0.32, 1) : 0;

                return (
                  <g>
                    {/* First syllable: 머 (+ ㄱ batchim blinking before rolling away) */}
                    <g transform="translate(275, 224)">
                      <GiantHangulSvg text="머" size={162} fill="#1E293B" />
                    </g>
                    {!merged && renderPhonologyBlink('ㄱ', kX, kY, 118, '#EA580C', 38, 36)}

                    {/* Guide arrow from batchim ㄱ into hollow trigger ㅇ */}
                    {!merged && t < 0.42 && phase === 'action' && (
                      <TriggerGuideArrowSvg
                        x1={325}
                        y1={322}
                        x2={458}
                        y2={266}
                        cx={410}
                        cy={328}
                        color="#0284C7"
                        pulse={causePulse}
                      />
                    )}

                    {/* Second syllable: Powerless giant hollow ㅇ + ㅓ -> merged 거! */}
                    {!merged ? (
                      <g>
                        {ieungFly < 0.95 && (
                          <g
                            transform={`translate(${505 - ieungFly * 90}, ${246 - ieungFly * 180}) rotate(${-ieungFly * 210}) scale(${1 - ieungFly * 0.4})`}
                            opacity={1 - ieungFly}
                          >
                            <PhonologyBlinkRingSvg
                              blinkOn={t < 0.34 ? Math.floor(anim.walkTime * 10) % 2 === 0 : blinkOn}
                              color="#0284C7"
                              rx={64}
                              ry={64}
                            />
                            <GiantHollowIeungSvg radius={54} cracked={ieungFly > 0} />
                          </g>
                        )}
                        {t < 0.34 && phase === 'action' && (
                          <g transform="translate(505, 168)">
                            <TriggerCauseTagSvg label="빈 자리 원인! ㅇ" color="#0284C7" pulse={causePulse} />
                          </g>
                        )}
                        <g transform="translate(595, 248)">
                          <GiantHangulSvg text="ㅓ" size={172} fill="#1E293B" />
                        </g>
                      </g>
                    ) : (
                      <g>
                        <g transform="translate(540, 244)">
                          <PhonologySparkleBurstSvg color="#38BDF8" progress={anim.aftermathT} />
                          <GiantHangulSvg text="거" size={184} fill="#0284C7" />
                        </g>
                      </g>
                    )}

                    {t < 0.34 && phase === 'action' && (
                      <text x="505" y="198" textAnchor="middle" fontSize="16" fontWeight="900" fill="#475569">
                        Zzz
                      </text>
                    )}
                  </g>
                );
              })()}

              {/* MECHANIC A2: 앉아 -> [안자] (Empty ㅇ trigger highlighted + arrow + spinning ㅈ chases Jollaman out!) */}
              {activeKey === '앉아' && (() => {
                const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
                const spinning = t >= 0.16 && t < 0.78;
                const merged = t >= 0.78;
                const causePulse = 1 + Math.sin(anim.walkTime * 12) * 0.08;

                let jX = 315;
                let jY = 330;
                let jRot = 0;
                if (spinning && phase === 'action') {
                  const p = (t - 0.16) / 0.62;
                  if (p < 0.55) {
                    const q = p / 0.55;
                    jX = 315 + q * 380;
                    jY = 328 - Math.abs(Math.sin(q * Math.PI * 3)) * 22;
                  } else {
                    const q = (p - 0.55) / 0.45;
                    jX = 695 - q * 210;
                    jY = 328 - Math.sin(q * Math.PI) * 95 - q * 84;
                  }
                  jRot = p * 1080;
                }

                const ieungFly = t >= 0.36 ? Math.min((t - 0.36) / 0.3, 1) : 0;

                return (
                  <g>
                    {/* First syllable: 안 (after ㅈ splits off & blinks!) */}
                    <g transform="translate(275, 240)">
                      <GiantHangulSvg text={t >= 0.12 ? '안' : '앉'} size={172} fill="#1E293B" />
                    </g>
                    {t >= 0.12 && !merged && (
                      <g transform={`translate(${jX}, ${jY}) rotate(${jRot})`}>
                        {isBlinkWindow && <PhonologyBlinkRingSvg blinkOn={blinkOn} color="#DB2777" rx={38} ry={36} />}
                        <g opacity={isBlinkWindow && !blinkOn ? 0.4 : 1}>
                          <GiantHangulSvg
                            text="ㅈ"
                            size={116}
                            fill={isBlinkWindow && blinkOn ? '#EA580C' : '#DB2777'}
                            stroke={isBlinkWindow && blinkOn ? '#FEF08A' : '#FFFFFF'}
                            strokeWidth={10}
                          />
                        </g>
                      </g>
                    )}

                    {/* Guide arrow pointing toward hollow trigger ㅇ */}
                    {!merged && t < 0.36 && phase === 'action' && (
                      <TriggerGuideArrowSvg
                        x1={355}
                        y1={320}
                        x2={458}
                        y2={266}
                        cx={418}
                        cy={322}
                        color="#0EA5E9"
                        pulse={causePulse}
                      />
                    )}

                    {/* Second syllable: Giant hollow ㅇ + ㅏ -> 자! */}
                    {!merged ? (
                      <g>
                        {ieungFly < 0.95 && (
                          <g
                            transform={`translate(${505 - ieungFly * 80}, ${246 - ieungFly * 190}) rotate(${ieungFly * 240})`}
                            opacity={1 - ieungFly}
                          >
                            <PhonologyBlinkRingSvg
                              blinkOn={t < 0.34 ? Math.floor(anim.walkTime * 10) % 2 === 0 : blinkOn}
                              color="#0EA5E9"
                              rx={64}
                              ry={64}
                            />
                            <GiantHollowIeungSvg radius={54} cracked={ieungFly > 0} />
                          </g>
                        )}
                        {t < 0.34 && phase === 'action' && (
                          <g transform="translate(505, 168)">
                            <TriggerCauseTagSvg label="빈 자리 원인! ㅇ" color="#0EA5E9" pulse={causePulse} />
                          </g>
                        )}
                        <g transform="translate(595, 248)">
                          <GiantHangulSvg text="ㅏ" size={172} fill="#1E293B" />
                        </g>
                      </g>
                    ) : (
                      <g transform="translate(540, 242)">
                        <PhonologySparkleBurstSvg color="#38BDF8" progress={anim.aftermathT} />
                        <GiantHangulSvg text="자" size={184} fill="#0EA5E9" />
                      </g>
                    )}

                    {t < 0.34 && phase === 'action' && (
                      <text x="505" y="198" textAnchor="middle" fontSize="16" fontWeight="900" fill="#475569">
                        Zzz
                      </text>
                    )}
                  </g>
                );
              })()}

              {/* MECHANIC B: 축하 -> [추카] & 좋다 -> [조타] (Trigger 'ㅎ' turns into pointed MISSILE piercing ㄱ/ㄷ -> contracts into ㅋ/ㅌ!) */}
              {(activeKey === '축하' || activeKey === '좋다') && (() => {
                const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
                const isChuka = activeKey === '축하';
                const isMissileFlight = t >= 0.30 && t < 0.56;
                const poppedAspirated = t >= 0.56 && t < 0.78;
                const fused = t >= 0.78;
                const causePulse = 1 + Math.sin(anim.walkTime * 14) * 0.09;

                // Target consonant stays near center (415) ready to be pierced; ㅎ turns into pointed missile & strikes!
                const targetX = isChuka ? 290 : 540;
                const targetY = isChuka ? 316 : 254;
                const hieutStartX = isChuka ? 545 : 275;
                const hieutStartY = isChuka ? 252 : 316;

                const flightP = isMissileFlight ? Math.min((t - 0.30) / 0.22, 1) : 0;
                const missileX = hieutStartX + (targetX - hieutStartX) * flightP;
                const missileY = hieutStartY + (targetY - hieutStartY) * flightP;
                const missileAngle = (Math.atan2(targetY - hieutStartY, targetX - hieutStartX) * 180) / Math.PI;

                const popP = poppedAspirated ? (t - 0.56) / 0.22 : 0;
                const popScale = poppedAspirated ? 1 + Math.sin(popP * Math.PI) * 0.38 : 1;
                const popX = targetX + (545 - targetX) * Math.max(0, (popP - 0.52) / 0.48);
                const popY = targetY + (242 - targetY) * Math.max(0, (popP - 0.52) / 0.48);

                return (
                  <g>
                    {!fused ? (
                      <g>
                        {/* Static left CV block ('추' or '조') */}
                        <g transform="translate(225, 224)">
                          <GiantHangulSvg
                            text={isChuka ? '추' : '조'}
                            size={162}
                            fill="#1E293B"
                          />
                        </g>
                        {/* Static right vowel ('ㅏ') */}
                        <g transform="translate(658, 250)">
                          <GiantHangulSvg text="ㅏ" size={172} fill="#1E293B" />
                        </g>

                        {!poppedAspirated ? (
                          <g>
                            {/* Target consonant (ㄱ or ㄷ) waiting to be pierced */}
                            {renderPhonologyBlink(
                              isChuka ? 'ㄱ' : 'ㄷ',
                              targetX,
                              targetY,
                              124,
                              isMissileFlight && flightP > 0.75 ? '#EA580C' : '#1E293B',
                              42,
                              40
                            )}

                            {/* Trigger 'ㅎ' BEFORE flight: sparkling cause badge + aiming arrow! */}
                            {!isMissileFlight ? (
                              <g>
                                {renderPhonologyBlink('ㅎ', hieutStartX, hieutStartY, 132, '#DC2626', 48, 46)}
                                <g transform={`translate(${hieutStartX}, ${hieutStartY - 62})`}>
                                  <TriggerCauseTagSvg label="원인! ㅎ" color="#DC2626" pulse={causePulse} />
                                </g>
                                <TriggerGuideArrowSvg
                                  x1={isChuka ? hieutStartX - 54 : hieutStartX + 54}
                                  y1={hieutStartY}
                                  x2={isChuka ? targetX + 56 : targetX - 56}
                                  y2={targetY}
                                  cx={(hieutStartX + targetX) / 2}
                                  cy={Math.min(hieutStartY, targetY) - 42}
                                  color="#DC2626"
                                  pulse={causePulse}
                                />
                              </g>
                            ) : (
                              /* Trigger 'ㅎ' transformed into sharp pointed MISSILE piercing straight into ㄱ/ㄷ! */
                              <g transform={`translate(${missileX}, ${missileY})`}>
                                <HieutMissileSvg
                                  angleDeg={missileAngle}
                                  thrust={0.8 + Math.sin(anim.walkTime * 35) * 0.3}
                                  scale={1.08}
                                />
                                {flightP >= 0.78 && (
                                  <PhonologySparkleBurstSvg color="#EF4444" progress={(flightP - 0.78) / 0.22} />
                                )}
                              </g>
                            )}
                          </g>
                        ) : (
                          /* Newly contracted aspirated consonant ㅋ / ㅌ POPS OUT ('축약!!') before joining ㅏ! */
                          <g transform={`translate(${popX}, ${popY}) scale(${popScale})`}>
                            <PhonologyBlinkRingSvg blinkOn={Math.floor(t * 26) % 2 === 0} color="#EA580C" rx={54} ry={54} />
                            <GiantHangulSvg
                              text={isChuka ? 'ㅋ' : 'ㅌ'}
                              size={168}
                              fill={isChuka ? '#EA580C' : '#D97706'}
                            />
                          </g>
                        )}
                      </g>
                    ) : (
                      <g>
                        <g transform="translate(310, 244)">
                          <GiantHangulSvg text={isChuka ? '추' : '조'} size={178} fill="#1E293B" />
                        </g>
                        <g transform="translate(525, 244)">
                          <PhonologySparkleBurstSvg color="#FACC15" progress={anim.aftermathT} />
                          <GiantHangulSvg
                            text={isChuka ? '카' : '타'}
                            size={194}
                            fill={isChuka ? '#EA580C' : '#D97706'}
                          />
                        </g>
                      </g>
                    )}
                  </g>
                );
              })()}

              {/* MECHANIC B2: 입학 -> [이팍] & 잊히다 -> [이치다] (Trigger 'ㅎ' turns into pointed MISSILE piercing ㅂ/ㅈ -> ㅍ/ㅊ!) */}
              {(activeKey === '입학' || activeKey === '잊히다') && (() => {
                const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
                const isIphak = activeKey === '입학';
                const isMissileFlight = t >= 0.30 && t < 0.56;
                const poppedAspirated = t >= 0.56 && t < 0.78;
                const fused = t >= 0.78;
                const causePulse = 1 + Math.sin(anim.walkTime * 14) * 0.09;

                const targetX = 285;
                const targetY = 316;
                const hieutStartX = 545;
                const hieutStartY = 236;

                const flightP = isMissileFlight ? Math.min((t - 0.30) / 0.22, 1) : 0;
                const missileX = hieutStartX + (targetX - hieutStartX) * flightP;
                const missileY = hieutStartY + (targetY - hieutStartY) * flightP;
                const missileAngle = (Math.atan2(targetY - hieutStartY, targetX - hieutStartX) * 180) / Math.PI;

                const popP = poppedAspirated ? (t - 0.56) / 0.22 : 0;
                const popScale = poppedAspirated ? 1 + Math.sin(popP * Math.PI) * 0.38 : 1;
                const popX = targetX + (545 - targetX) * Math.max(0, (popP - 0.52) / 0.48);
                const popY = targetY + (240 - targetY) * Math.max(0, (popP - 0.52) / 0.48);

                return (
                  <g>
                    {!fused ? (
                      <g>
                        {/* Static left CV ('이') */}
                        <g transform="translate(220, 224)">
                          <GiantHangulSvg text="이" size={162} fill="#1E293B" />
                        </g>

                        {isIphak ? (
                          <g>
                            <g transform="translate(646, 220)">
                              <GiantHangulSvg text="ㅏ" size={156} fill="#1E293B" />
                            </g>
                            <g transform="translate(612, 322)">
                              <GiantHangulSvg text="ㄱ" size={112} fill="#1E293B" />
                            </g>
                          </g>
                        ) : (
                          <g>
                            <g transform="translate(632, 244)">
                              <GiantHangulSvg text="ㅣ" size={166} fill="#1E293B" />
                            </g>
                            <g transform="translate(748, 244)">
                              <GiantHangulSvg text="다" size={166} fill="#1E293B" />
                            </g>
                          </g>
                        )}

                        {!poppedAspirated ? (
                          <g>
                            {renderPhonologyBlink(
                              isIphak ? 'ㅂ' : 'ㅈ',
                              targetX,
                              targetY,
                              124,
                              isMissileFlight && flightP > 0.75 ? '#EA580C' : '#1E293B',
                              42,
                              40
                            )}

                            {!isMissileFlight ? (
                              <g>
                                {renderPhonologyBlink('ㅎ', hieutStartX, hieutStartY, 132, '#DC2626', 48, 46)}
                                <g transform={`translate(${hieutStartX}, ${hieutStartY - 62})`}>
                                  <TriggerCauseTagSvg label="원인! ㅎ" color="#DC2626" pulse={causePulse} />
                                </g>
                                <TriggerGuideArrowSvg
                                  x1={hieutStartX - 54}
                                  y1={hieutStartY}
                                  x2={targetX + 56}
                                  y2={targetY}
                                  cx={(hieutStartX + targetX) / 2}
                                  cy={hieutStartY - 40}
                                  color="#DC2626"
                                  pulse={causePulse}
                                />
                              </g>
                            ) : (
                              <g transform={`translate(${missileX}, ${missileY})`}>
                                <HieutMissileSvg
                                  angleDeg={missileAngle}
                                  thrust={0.8 + Math.sin(anim.walkTime * 35) * 0.3}
                                  scale={1.08}
                                />
                                {flightP >= 0.78 && (
                                  <PhonologySparkleBurstSvg color="#EF4444" progress={(flightP - 0.78) / 0.22} />
                                )}
                              </g>
                            )}
                          </g>
                        ) : (
                          <g transform={`translate(${popX}, ${popY}) scale(${popScale})`}>
                            <PhonologyBlinkRingSvg blinkOn={Math.floor(t * 26) % 2 === 0} color="#EA580C" rx={54} ry={54} />
                            <GiantHangulSvg
                              text={isIphak ? 'ㅍ' : 'ㅊ'}
                              size={168}
                              fill={isIphak ? '#F97316' : '#DC2626'}
                            />
                          </g>
                        )}
                      </g>
                    ) : isIphak ? (
                      <g>
                        <g transform="translate(310, 244)">
                          <GiantHangulSvg text="이" size={178} fill="#1E293B" />
                        </g>
                        <g transform="translate(525, 244)">
                          <PhonologySparkleBurstSvg color="#FACC15" progress={anim.aftermathT} />
                          <GiantHangulSvg text="팍" size={194} fill="#F97316" />
                        </g>
                      </g>
                    ) : (
                      <g>
                        <g transform="translate(260, 244)">
                          <GiantHangulSvg text="이" size={172} fill="#1E293B" />
                        </g>
                        <g transform="translate(445, 244)">
                          <PhonologySparkleBurstSvg color="#FACC15" progress={anim.aftermathT} />
                          <GiantHangulSvg text="치" size={188} fill="#DC2626" />
                        </g>
                        <g transform="translate(625, 244)">
                          <GiantHangulSvg text="다" size={172} fill="#1E293B" />
                        </g>
                      </g>
                    )}
                  </g>
                );
              })()}

              {/* MECHANIC D: 학교 -> [학꾜], 국밥 -> [국빱], 잡자 -> [잡짜] (Trigger batchim highlighted with arrow + electric clone!) */}
              {(activeKey === '학교' || activeKey === '국밥' || activeKey === '잡자') && (() => {
                const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
                const isSchool = activeKey === '학교';
                const isCatch = activeKey === '잡자';
                const firing = t >= 0.22 && t < 0.64;
                const doubled = t >= 0.64;
                const causePulse = 1 + Math.sin(anim.walkTime * 13) * 0.09;

                const triggerCons = isCatch ? 'ㅂ' : 'ㄱ';
                const leftCv = isSchool ? '하' : isCatch ? '자' : '구';
                const rightCons = isSchool ? 'ㄱ' : isCatch ? 'ㅈ' : 'ㅂ';
                const leftDone = isSchool ? '학' : isCatch ? '잡' : '국';
                const rightDone = isSchool ? '꾜' : isCatch ? '짜' : '빱';
                const rightColor = isSchool ? '#4F46E5' : isCatch ? '#9333EA' : '#7C3AED';

                const sparkP = firing ? (t - 0.22) / 0.42 : 0;
                const sparkX = 272 + sparkP * (isSchool ? 225 : 210);
                const sparkY = isSchool ? 320 - sparkP * 112 : 320 - sparkP * 88;

                return (
                  <g>
                    {!doubled ? (
                      <g>
                        {/* Left CV stays still + highlighted trigger batchim! */}
                        <g transform="translate(265, 214)">
                          <GiantHangulSvg text={leftCv} size={156} fill="#1E293B" />
                        </g>
                        {renderPhonologyBlink(triggerCons, 272, 320, 114, '#4F46E5', 42, 40)}

                        {/* Cause badge & aiming arrow pointing from trigger batchim to rear onset */}
                        {t < 0.56 && phase === 'action' && (
                          <g>
                            <g transform="translate(272, 384)">
                              <TriggerCauseTagSvg label="원인 받침!" color="#4F46E5" pulse={causePulse} />
                            </g>
                            <TriggerGuideArrowSvg
                              x1={314}
                              y1={305}
                              x2={isSchool ? 482 : 448}
                              y2={isSchool ? 210 : 228}
                              cx={392}
                              cy={220}
                              color="#6366F1"
                              pulse={causePulse}
                            />
                          </g>
                        )}

                        {/* Flying electric clone of trigger consonant charging across to rear consonant! */}
                        {firing && phase === 'action' && (
                          <g transform={`translate(${sparkX}, ${sparkY}) scale(${1.05 + Math.sin(t * 48) * 0.14})`}>
                            <GiantHangulSvg text={triggerCons} size={96} fill="#FACC15" stroke="#4338CA" strokeWidth={8} />
                          </g>
                        )}

                        {/* Right syllable decomposed so target consonant duplicates into ㄱㄱ / ㅂㅂ / ㅈㅈ! */}
                        {isSchool ? (
                          <g>
                            {t >= 0.44 ? (
                              <g>
                                <g transform="translate(508, 198)">
                                  <GiantHangulSvg text="ㄱ" size={116} fill="#4F46E5" />
                                </g>
                                <g transform="translate(558, 198)">
                                  <GiantHangulSvg text="ㄱ" size={116} fill="#6366F1" />
                                </g>
                              </g>
                            ) : (
                              renderPhonologyBlink('ㄱ', 532, 198, 126, firing ? '#4F46E5' : '#1E293B', 40, 38)
                            )}
                            <g transform="translate(532, 294)">
                              <GiantHangulSvg text="ㅛ" size={146} fill="#1E293B" />
                            </g>
                          </g>
                        ) : isCatch ? (
                          <g>
                            {t >= 0.44 ? (
                              <g>
                                <g transform="translate(476, 224)">
                                  <GiantHangulSvg text="ㅈ" size={112} fill="#9333EA" />
                                </g>
                                <g transform="translate(524, 224)">
                                  <GiantHangulSvg text="ㅈ" size={112} fill="#6366F1" />
                                </g>
                              </g>
                            ) : (
                              renderPhonologyBlink('ㅈ', 500, 224, 126, firing ? '#9333EA' : '#1E293B', 40, 38)
                            )}
                            <g transform="translate(585, 228)">
                              <GiantHangulSvg text="ㅏ" size={148} fill="#1E293B" />
                            </g>
                          </g>
                        ) : (
                          <g>
                            {t >= 0.44 ? (
                              <g>
                                <g transform="translate(466, 224)">
                                  <GiantHangulSvg text="ㅂ" size={112} fill="#7C3AED" />
                                </g>
                                <g transform="translate(514, 224)">
                                  <GiantHangulSvg text="ㅂ" size={112} fill="#6366F1" />
                                </g>
                              </g>
                            ) : (
                              renderPhonologyBlink('ㅂ', 495, 224, 126, firing ? '#7C3AED' : '#1E293B', 40, 38)
                            )}
                            <g transform="translate(580, 224)">
                              <GiantHangulSvg text="ㅏ" size={138} fill="#1E293B" />
                            </g>
                            <g transform="translate(532, 320)">
                              <GiantHangulSvg text="ㅂ" size={108} fill="#1E293B" />
                            </g>
                          </g>
                        )}
                      </g>
                    ) : (
                      <g>
                        <g transform="translate(285, 244)">
                          <GiantHangulSvg text={leftDone} size={178} fill="#1E293B" />
                        </g>
                        <g transform="translate(510, 244)">
                          <PhonologySparkleBurstSvg color="#818CF8" progress={anim.aftermathT} />
                          <GiantHangulSvg
                            text={rightDone}
                            size={194}
                            fill={rightColor}
                          />
                        </g>
                      </g>
                    )}

                    {/* Electric spark zap between trigger -> rear consonant & toward Jollaman */}
                    {firing && phase === 'action' && (
                      <g>
                        <g transform={`translate(455, 225) scale(${1 + Math.sin(t * 50) * 0.2})`}>
                          <ElectricZapSvg />
                        </g>
                        <g transform={`translate(625, 270) scale(${1 + Math.cos(t * 50) * 0.2})`}>
                          <ElectricZapSvg />
                        </g>
                      </g>
                    )}
                  </g>
                );
              })()}

              {/* MECHANIC D2: 신고 -> [신꼬], 갈등 -> [갈뜽], 할 수 -> [할쑤] (Sonorant stem ㄴ, Sino ㄹ, Determiner ㄹ highlighted trigger!) */}
              {(activeKey === '신고' || activeKey === '갈등' || activeKey === '할 수') && (() => {
                const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
                const firing = t >= 0.22 && t < 0.64;
                const doubled = t >= 0.64;
                const causePulse = 1 + Math.sin(anim.walkTime * 13) * 0.09;

                const sparkP = firing ? (t - 0.22) / 0.42 : 0;
                const sparkX = 272 + sparkP * 225;
                const sparkY = 320 - sparkP * 112;

                const leftCv = activeKey === '신고' ? '시' : activeKey === '갈등' ? '가' : '하';
                const leftBatchim = activeKey === '신고' ? 'ㄴ' : 'ㄹ';
                const triggerLabel =
                  activeKey === '신고' ? '원인 어간 ㄴ!' : activeKey === '갈등' ? '원인 한자 ㄹ!' : '원인 관형 ㄹ!';
                const targetCons = activeKey === '신고' ? 'ㄱ' : activeKey === '갈등' ? 'ㄷ' : 'ㅅ';
                const leftDone = activeKey === '신고' ? '신' : activeKey === '갈등' ? '갈' : '할';
                const rightDone = activeKey === '신고' ? '꼬' : activeKey === '갈등' ? '뜽' : '쑤';

                return (
                  <g>
                    {!doubled ? (
                      <g>
                        <g transform="translate(265, 214)">
                          <GiantHangulSvg text={leftCv} size={156} fill="#1E293B" />
                        </g>
                        {renderPhonologyBlink(
                          leftBatchim,
                          272,
                          320,
                          114,
                          '#4F46E5',
                          42,
                          40
                        )}

                        {t < 0.56 && phase === 'action' && (
                          <g>
                            <g transform="translate(272, 384)">
                              <TriggerCauseTagSvg label={triggerLabel} color="#4F46E5" pulse={causePulse} />
                            </g>
                            <TriggerGuideArrowSvg
                              x1={314}
                              y1={305}
                              x2={482}
                              y2={206}
                              cx={392}
                              cy={220}
                              color="#6366F1"
                              pulse={causePulse}
                            />
                          </g>
                        )}

                        {firing && phase === 'action' && (
                          <g transform={`translate(${sparkX}, ${sparkY}) scale(${1.05 + Math.sin(t * 48) * 0.14})`}>
                            <GiantHangulSvg text={leftBatchim} size={96} fill="#FACC15" stroke="#4338CA" strokeWidth={8} />
                          </g>
                        )}

                        {activeKey === '갈등' ? (
                          <g>
                            {t >= 0.44 ? (
                              <g>
                                <g transform="translate(506, 186)">
                                  <GiantHangulSvg text="ㄷ" size={112} fill="#8B5CF6" />
                                </g>
                                <g transform="translate(558, 186)">
                                  <GiantHangulSvg text="ㄷ" size={112} fill="#6366F1" />
                                </g>
                              </g>
                            ) : (
                              renderPhonologyBlink('ㄷ', 532, 186, 120, firing ? '#8B5CF6' : '#1E293B', 40, 38)
                            )}
                            <g transform="translate(532, 254)">
                              <GiantHangulSvg text="ㅡ" size={136} fill="#1E293B" />
                            </g>
                            <g transform="translate(532, 322)">
                              <GiantHangulSvg text="ㅇ" size={108} fill="#1E293B" />
                            </g>
                          </g>
                        ) : (
                          <g>
                            {t >= 0.44 ? (
                              <g>
                                <g transform="translate(508, 198)">
                                  <GiantHangulSvg text={targetCons} size={116} fill="#4F46E5" />
                                </g>
                                <g transform="translate(558, 198)">
                                  <GiantHangulSvg text={targetCons} size={116} fill="#6366F1" />
                                </g>
                              </g>
                            ) : (
                              renderPhonologyBlink(
                                targetCons,
                                532,
                                198,
                                126,
                                firing ? '#4F46E5' : '#1E293B',
                                40,
                                38
                              )
                            )}
                            <g transform="translate(532, 294)">
                              <GiantHangulSvg
                                text={activeKey === '신고' ? 'ㅗ' : 'ㅜ'}
                                size={146}
                                fill="#1E293B"
                              />
                            </g>
                          </g>
                        )}
                      </g>
                    ) : (
                      <g>
                        <g transform="translate(285, 244)">
                          <GiantHangulSvg text={leftDone} size={178} fill="#1E293B" />
                        </g>
                        <g transform="translate(510, 244)">
                          <PhonologySparkleBurstSvg color="#818CF8" progress={anim.aftermathT} />
                          <GiantHangulSvg text={rightDone} size={194} fill="#4F46E5" />
                        </g>
                      </g>
                    )}

                    {firing && phase === 'action' && (
                      <g>
                        <g transform={`translate(455, 225) scale(${1 + Math.sin(t * 50) * 0.2})`}>
                          <ElectricZapSvg />
                        </g>
                        <g transform={`translate(625, 270) scale(${1 + Math.cos(t * 50) * 0.2})`}>
                          <ElectricZapSvg />
                        </g>
                      </g>
                    )}
                  </g>
                );
              })()}
            </g>
          )}

          {/* 4. MAIN JOLLAMAN STICK FIGURE */}
          <g>
            {jollaVisible && phase !== 'reveal' && (
              <g
                transform={`translate(${jollaX}, ${jollaY}) rotate(${jollaRot}, 0, 0) scale(${jollaFacing * jollaScaleX}, ${jollaScaleY})`}
                onClick={toggleJollaPause}
                className="cursor-pointer"
              >
                <rect x="-48" y="-76" width="96" height="132" fill="transparent" />
                {jollaRot === 0 && jollaScaleY > 0.5 && jollaY < GROUND_Y && (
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
                {phase === 'aftermath' &&
                  (activeKey === '먹어' ||
                    activeKey === '축하' ||
                    activeKey === '좋다' ||
                    activeKey === '입학' ||
                    activeKey === '잊히다') && (
                    <DizzyStarOrbitSvg walkTime={anim.walkTime} />
                  )}
              </g>
            )}

            {/* TWIN CLONE JOLLAMAN for Tensification (학교 / 국밥 / 신고 / 갈등 / 할 수)! */}
            {showCloneTwin && phase !== 'reveal' && (
              <g
                transform={`translate(${cloneJollaX}, ${cloneJollaY}) scale(-1, 1)`}
                onClick={toggleJollaPause}
                className="cursor-pointer"
              >
                <ellipse cx="0" cy="52" rx="18" ry="5" fill="#1E293B" opacity="0.22" />
                <JollamanCharacterSvg
                  faceMode="panic"
                  isWalking={false}
                  legSwing={0}
                  armSwing={0}
                  walkTime={anim.walkTime}
                  activeChar={activeKey}
                />
              </g>
            )}
          </g>

    </JollamanStageShell>
  );
};
