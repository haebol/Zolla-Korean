import React, { useState } from 'react';
import { BATCHIM_ITEMS, BatchimItem } from './JollamanBatchimSimulation';
import {
  ComicImpactBurstSvg,
  DizzyStarOrbitSvg,
  JollamanCharacterSvg,
} from './JollamanSprites';
import {
  BatchimKey,
  BigShakingBearSvg,
  BowlingPinSvg,
  DirtPitHoleSvg,
  GiantBowlingBallSvg,
  GiantDiggingShovelSvg,
  GiantSlashBladeSvg,
  GiantSteelSpoonSvg,
  GiantWatermelonWholeSvg,
  GoldenHoneyPotSvg,
  SmallWatermelonFlowerSvg,
  SnowAvalancheMoundSvg,
  SteamingSoupBowlSvg,
  SwordSlashArcSvg,
  WatermelonHelmetSvg,
} from './JollamanSprites5';
import {
  WorksheetAnswerKey,
  WorksheetCertificate,
  WorksheetCoverHeader,
  WorksheetFooter,
  WorksheetMasterHeader,
  WorksheetMasthead,
  WorksheetTopControls,
} from './WorksheetShared';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { playCutePop, speakKorean } from '../utils/audio';

interface BatchimWorksheetViewProps {
  onClose: () => void;
}

interface BatchimWord {
  word: string;
  emoji: string;
  meaning: string;
}

interface BatchimWorksheetExtra {
  koGag: string;
  enGag: string;
  sfx: string;
  soundCue: string;
  ttsCue: string;
  cvTop: string;
  cvJoinLabel: string;
  strokes: string;
  mouthTip: string;
  mouthShort: string;
  pastelBg: string;
  skyTop: string;
  skyBottom: string;
  groundFill: string;
  words: BatchimWord[];
}

const BATCHIM_EXTRAS: Record<BatchimKey, BatchimWorksheetExtra> = {
  ㄱ: {
    koGag: '대왕 수박이 펑! 터지며 머리에 수박 헬멧이 푹 쓰여졌다!!',
    enGag: 'POP! Giant watermelon explodes into a helmet on J-man’s head!',
    sfx: '펑!! POP!',
    soundCue: 'k (stop)',
    ttsCue: '윽',
    cvTop: '바',
    cvJoinLabel: '바 + ㄱ = 박',
    strokes: '1 stroke',
    mouthTip: 'Back of tongue blocks throat softly [k] (do NOT puff out!)',
    mouthShort: '목구멍 막기 [k]',
    pastelBg: '#F0FDF4',
    skyTop: '#BAE6FD',
    skyBottom: '#DCFCE7',
    groundFill: '#86EFAC',
    words: [
      { word: '수박', emoji: '🍉', meaning: 'watermelon' },
      { word: '책', emoji: '📖', meaning: 'book' },
      { word: '학교', emoji: '🏫', meaning: 'school' },
    ],
  },
  ㄴ: {
    koGag: '눈사태에 휩쓸린 수박이 눈사람으로 변신해 J-man을 삼켰다!!',
    enGag: 'WHOOSH! Avalanche snowball swallows J-man into a snowman!',
    sfx: '데구르르! ROLL!',
    soundCue: 'n (nasal)',
    ttsCue: '은',
    cvTop: '누',
    cvJoinLabel: '누 + ㄴ = 눈',
    strokes: '1 stroke',
    mouthTip: 'Tongue tip touches upper gum ridge & hum through nose [n]',
    mouthShort: '혀끝 윗잇몸 [n]',
    pastelBg: '#F0F9FF',
    skyTop: '#CBD5E1',
    skyBottom: '#F1F5F9',
    groundFill: '#E2E8F0',
    words: [
      { word: '눈', emoji: '⛄', meaning: 'snow / eye' },
      { word: '산', emoji: '⛰️', meaning: 'mountain' },
      { word: '문', emoji: '🚪', meaning: 'door' },
    ],
  },
  ㄷ: {
    koGag: '거대 숟가락 투석기에 튕겨 날아간 J-man, 국그릇에 첨벙!!',
    enGag: 'BOING! Spoon catapult launches J-man straight into hot soup!',
    sfx: '첨벙!! SPLASH!',
    soundCue: 't (stop)',
    ttsCue: '읃',
    cvTop: '수',
    cvJoinLabel: '수 + ㄷ = 숟',
    strokes: '2 strokes',
    mouthTip: 'Tongue tip presses behind top teeth & holds breath [t]',
    mouthShort: '혀끝 윗니 뒤 [t]',
    pastelBg: '#EEF2FF',
    skyTop: '#FEF3C7',
    skyBottom: '#FFFBEB',
    groundFill: '#FDE68A',
    words: [
      { word: '숟가락', emoji: '🥄', meaning: 'spoon' },
      { word: '곧', emoji: '⏱️', meaning: 'soon' },
      { word: '믿다', emoji: '🤝', meaning: 'believe' },
    ],
  },
  ㄹ: {
    koGag: '수박 자르려다 대나무에 튕겨 나온 칼에게 싹둑 당해버렸다!!',
    enGag: 'CLANG! Rebounding bamboo sword slices poor J-man instead!',
    sfx: '싹둑!! SLASH!',
    soundCue: 'l (liquid)',
    ttsCue: '을',
    cvTop: '카',
    cvJoinLabel: '카 + ㄹ = 칼',
    strokes: '3 strokes',
    mouthTip: 'Curl tongue tip up gently against roof of mouth [l]',
    mouthShort: '혀끝 천장 말기 [l]',
    pastelBg: '#FEFCE8',
    skyTop: '#FED7AA',
    skyBottom: '#FEF3C7',
    groundFill: '#FCD34D',
    words: [
      { word: '칼', emoji: '🗡️', meaning: 'knife / sword' },
      { word: '별', emoji: '⭐', meaning: 'star' },
      { word: '하늘', emoji: '☁️', meaning: 'sky' },
    ],
  },
  ㅁ: {
    koGag: '수박 굴리며 달려온 곰과 쿵! 정면충돌해 하늘로 날아올랐다!!',
    enGag: 'BAM! Rolling bear crashes head-on & launches J-man sky-high!',
    sfx: '쿵!! BAM!',
    soundCue: 'm (lips)',
    ttsCue: '음',
    cvTop: '고',
    cvJoinLabel: '고 + ㅁ = 곰',
    strokes: '3 strokes',
    mouthTip: 'Close both lips together softly & hum [m]',
    mouthShort: '두 입술 꼭 [m]',
    pastelBg: '#FFFBEB',
    skyTop: '#BBF7D0',
    skyBottom: '#ECFDF5',
    groundFill: '#D9F99D',
    words: [
      { word: '곰', emoji: '🐻', meaning: 'bear' },
      { word: '밤', emoji: '🌙', meaning: 'night / chestnut' },
      { word: '봄', emoji: '🌸', meaning: 'spring' },
    ],
  },
  ㅂ: {
    koGag: '삽으로 구덩이 파다 뒤에서 굴러온 수박에 치여 구덩이에 쏙!!',
    enGag: 'THUD! Watermelon bumps digger J-man into his own pit!',
    sfx: '쏙!! THUD!',
    soundCue: 'p (lips)',
    ttsCue: '읍',
    cvTop: '사',
    cvJoinLabel: '사 + ㅂ = 삽',
    strokes: '4 strokes',
    mouthTip: 'Shut lips tightly & stop air completely [p] (unreleased!)',
    mouthShort: '입술 딱 닫기 [p]',
    pastelBg: '#FDF2F8',
    skyTop: '#BAE6FD',
    skyBottom: '#FCE7F3',
    groundFill: '#FBCFE8',
    words: [
      { word: '삽', emoji: '🪏', meaning: 'shovel' },
      { word: '집', emoji: '🏠', meaning: 'house' },
      { word: '입', emoji: '👄', meaning: 'mouth' },
    ],
  },
  ㅇ: {
    koGag: '스트라이크 노리던 J-man, 수박 볼링공에 볼링핀처럼 쓰러짐!!',
    enGag: 'STRIKE! Giant watermelon-striped bowling ball blasts J-man!',
    sfx: '스트라이크!',
    soundCue: 'ng (back)',
    ttsCue: '응',
    cvTop: '고',
    cvJoinLabel: '고 + ㅇ = 공',
    strokes: '1 stroke',
    mouthTip: 'Silent at top, but rings like a bell "ng" at bottom!',
    mouthShort: '코로 울리기 [ng]',
    pastelBg: '#FEF2F2',
    skyTop: '#E2E8F0',
    skyBottom: '#FEE2E2',
    groundFill: '#FDE68A',
    words: [
      { word: '공', emoji: '⚽', meaning: 'ball' },
      { word: '강', emoji: '🌊', meaning: 'river' },
      { word: '사랑', emoji: '❤️', meaning: 'love' },
    ],
  },
};

const MATCH_QUIZ_ITEMS: {
  char: BatchimKey;
  clueKo: string;
  clueEn: string;
  answerNum: number;
}[] = [
  { char: 'ㄱ', clueKo: '수박 펑! 헬멧 푹!', clueEn: 'Watermelon helmet!', answerNum: 1 },
  { char: 'ㄴ', clueKo: '눈사람 속에 쏙!', clueEn: 'Snowball avalanche!', answerNum: 2 },
  { char: 'ㄷ', clueKo: '숟가락 투석기 첨벙!', clueEn: 'Soup bowl splash!', answerNum: 3 },
  { char: 'ㄹ', clueKo: '칼에 싹둑 반격!', clueEn: 'Rebounding sword!', answerNum: 4 },
  { char: 'ㅁ', clueKo: '곰과 쿵! 정면충돌!', clueEn: 'Bear crash BAM!', answerNum: 5 },
  { char: 'ㅂ', clueKo: '삽질 구덩이에 쏙!', clueEn: 'Shovel pit trap!', answerNum: 6 },
  { char: 'ㅇ', clueKo: '볼링공 스트라이크!', clueEn: 'Bowling ball strike!', answerNum: 7 },
];

const MATCH_RIGHT_ORDER: BatchimKey[] = ['ㅂ', 'ㄱ', 'ㅁ', 'ㅇ', 'ㄷ', 'ㄴ', 'ㄹ'];

const BATCHIM_BUILD_PUZZLES: {
  char: BatchimKey;
  topCv: string;
  answerSyl: string;
  fullWord: string;
  emoji: string;
  meaning: string;
  color: string;
}[] = [
  { char: 'ㄱ', topCv: '바', answerSyl: '박', fullWord: '수박', emoji: '🍉', meaning: 'watermelon', color: '#16A34A' },
  { char: 'ㄴ', topCv: '누', answerSyl: '눈', fullWord: '눈', emoji: '⛄', meaning: 'snow', color: '#0284C7' },
  { char: 'ㄷ', topCv: '수', answerSyl: '숟', fullWord: '숟가락', emoji: '🥄', meaning: 'spoon', color: '#6366F1' },
  { char: 'ㄹ', topCv: '카', answerSyl: '칼', fullWord: '칼', emoji: '🗡️', meaning: 'sword', color: '#EAB308' },
  { char: 'ㅁ', topCv: '고', answerSyl: '곰', fullWord: '곰', emoji: '🐻', meaning: 'bear', color: '#B45309' },
  { char: 'ㅂ', topCv: '사', answerSyl: '삽', fullWord: '삽', emoji: '🪏', meaning: 'shovel', color: '#EC4899' },
  { char: 'ㅇ', topCv: '고', answerSyl: '공', fullWord: '공', emoji: '🎳', meaning: 'ball', color: '#EF4444' },
  { char: 'ㄱ', topCv: '구', answerSyl: '국', fullWord: '국', emoji: '🍲', meaning: 'soup (bonus)', color: '#059669' },
];

const FILL_BOTTOM_QUIZ: {
  emoji: string;
  topCv: string;
  prefix: string;
  suffix: string;
  missingBatchim: BatchimKey;
  fullWord: string;
  meaning: string;
  color: string;
}[] = [
  { emoji: '🍉', topCv: '바', prefix: '수', suffix: '', missingBatchim: 'ㄱ', fullWord: '수박', meaning: 'watermelon', color: '#16A34A' },
  { emoji: '📖', topCv: '채', prefix: '', suffix: '', missingBatchim: 'ㄱ', fullWord: '책', meaning: 'book', color: '#15803D' },
  { emoji: '⛰️', topCv: '사', prefix: '', suffix: '', missingBatchim: 'ㄴ', fullWord: '산', meaning: 'mountain', color: '#0284C7' },
  { emoji: '🚪', topCv: '무', prefix: '', suffix: '', missingBatchim: 'ㄴ', fullWord: '문', meaning: 'door', color: '#0369A1' },
  { emoji: '🥄', topCv: '수', prefix: '', suffix: '가락', missingBatchim: 'ㄷ', fullWord: '숟가락', meaning: 'spoon', color: '#6366F1' },
  { emoji: '⭐', topCv: '벼', prefix: '', suffix: '', missingBatchim: 'ㄹ', fullWord: '별', meaning: 'star', color: '#EAB308' },
  { emoji: '☁️', topCv: '느', prefix: '하', suffix: '', missingBatchim: 'ㄹ', fullWord: '하늘', meaning: 'sky', color: '#CA8A04' },
  { emoji: '🐻', topCv: '고', prefix: '', suffix: '', missingBatchim: 'ㅁ', fullWord: '곰', meaning: 'bear', color: '#B45309' },
  { emoji: '🌸', topCv: '보', prefix: '', suffix: '', missingBatchim: 'ㅁ', fullWord: '봄', meaning: 'spring', color: '#D97706' },
  { emoji: '🏠', topCv: '지', prefix: '', suffix: '', missingBatchim: 'ㅂ', fullWord: '집', meaning: 'house', color: '#EC4899' },
  { emoji: '👄', topCv: '이', prefix: '', suffix: '', missingBatchim: 'ㅂ', fullWord: '입', meaning: 'mouth', color: '#DB2777' },
  { emoji: '❤️', topCv: '라', prefix: '사', suffix: '', missingBatchim: 'ㅇ', fullWord: '사랑', meaning: 'love', color: '#EF4444' },
];

const JmanBatchimMiniScene: React.FC<{
  item: BatchimItem;
  size?: 'normal' | 'compact' | 'mini';
}> = ({ item, size = 'normal' }) => {
  const extra = BATCHIM_EXTRAS[item.char];
  const heightClass =
    size === 'mini'
      ? 'h-[50px] print:h-[40px]'
      : size === 'compact'
      ? 'h-16 print:h-[52px]'
      : 'h-[82px] print:h-[62px]';

  return (
    <svg
      viewBox="0 0 220 112"
      className={`w-full ${heightClass} rounded-lg border-2 select-none overflow-hidden`}
      style={{ borderColor: item.color, backgroundColor: extra.skyTop }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`b5-sky-${item.char}-${size}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={extra.skyTop} />
          <stop offset="100%" stopColor={extra.skyBottom} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="220" height="84" fill={`url(#b5-sky-${item.char}-${size})`} />
      <rect x="0" y="84" width="220" height="28" fill={extra.groundFill} />
      <line x1="0" y1="84" x2="220" y2="84" stroke="#334155" strokeWidth="1.5" />

      {item.char === 'ㄱ' && (
        <>
          <g transform="translate(154, 72) scale(0.55)">
            <GiantWatermelonWholeSvg cracking={true} walkTime={0.25} />
          </g>
          <g transform="translate(82, 66) scale(0.78)">
            <JollamanCharacterSvg faceMode="dizzy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㄱ" />
            <g transform="translate(0, -48) scale(0.52)">
              <WatermelonHelmetSvg cracked={true} />
            </g>
          </g>
          <g transform="translate(115, 36) scale(0.45)">
            <ComicImpactBurstSvg />
          </g>
        </>
      )}

      {item.char === 'ㄴ' && (
        <>
          <polygon points="120,84 175,18 220,84" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.8" />
          <g transform="translate(94, 82) scale(0.68)">
            <SnowAvalancheMoundSvg walkTime={0.2} />
          </g>
          <circle cx="48" cy="24" r="3" fill="#FFFFFF" />
          <circle cx="152" cy="28" r="2.5" fill="#FFFFFF" />
        </>
      )}

      {item.char === 'ㄷ' && (
        <>
          <g transform="translate(46, 78) rotate(-25) scale(0.42)">
            <GiantSteelSpoonSvg />
          </g>
          <g transform="translate(148, 72) scale(0.54)">
            <SteamingSoupBowlSvg walkTime={0.3} splashing={true} />
          </g>
          <g transform="translate(148, 44) scale(0.66)">
            <JollamanCharacterSvg faceMode="dizzy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㄷ" />
          </g>
        </>
      )}

      {item.char === 'ㄹ' && (
        <>
          <g transform="translate(64, 76) rotate(-75) scale(0.75)">
            <JollamanCharacterSvg faceMode="dizzy" isWalking={false} legSwing={0} armSwing={0} showHeadBump={true} walkTime={0.2} activeChar="ㄹ" />
          </g>
          <g transform="translate(132, 68) rotate(-25) scale(0.42)">
            <GiantSlashBladeSvg glintPhase={0.35} />
          </g>
          <g transform="translate(112, 48) scale(0.42)">
            <SwordSlashArcSvg progress={0.25} />
          </g>
          <g transform="translate(178, 72) scale(0.42)">
            <GiantWatermelonWholeSvg walkTime={0.2} />
          </g>
        </>
      )}

      {item.char === 'ㅁ' && (
        <>
          <g transform="translate(54, 56) scale(0.72)">
            <JollamanCharacterSvg faceMode="panic" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅁ" />
          </g>
          <g transform="translate(116, 72) scale(0.42)">
            <GiantWatermelonWholeSvg walkTime={0.3} />
          </g>
          <g transform="translate(166, 62) scale(0.52)">
            <BigShakingBearSvg walkTime={0.3} shaking={false} pose="roll" />
          </g>
          <g transform="translate(198, 76) scale(0.45)">
            <GoldenHoneyPotSvg />
          </g>
        </>
      )}

      {item.char === 'ㅂ' && (
        <>
          <g transform="translate(116, 84) scale(0.55)">
            <DirtPitHoleSvg depth={0.9} />
          </g>
          <g transform="translate(70, 62) scale(0.7)">
            <JollamanCharacterSvg faceMode="panic" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅂ" />
          </g>
          <g transform="translate(162, 64) rotate(14) scale(0.45)">
            <GiantDiggingShovelSvg dirtLoad={true} />
          </g>
          <g transform="translate(192, 84) scale(0.72)">
            <SmallWatermelonFlowerSvg bloom={1} walkTime={0.2} />
          </g>
        </>
      )}

      {item.char === 'ㅇ' && (
        <>
          <g transform="translate(68, 56) rotate(-42) scale(0.72)">
            <JollamanCharacterSvg faceMode="dizzy" isWalking={false} legSwing={0} armSwing={0} showHeadBump={true} walkTime={0.2} activeChar="ㅇ" />
          </g>
          <g transform="translate(68, 22) scale(0.58)">
            <DizzyStarOrbitSvg walkTime={0.3} />
          </g>
          <g transform="translate(128, 66) scale(0.48)">
            <GiantBowlingBallSvg rotationDeg={-35} />
          </g>
          <g transform="translate(178, 76) rotate(22) scale(0.72)">
            <BowlingPinSvg />
          </g>
          <g transform="translate(196, 76) rotate(-18) scale(0.72)">
            <BowlingPinSvg />
          </g>
        </>
      )}

      {/* Comic SFX Badge */}
      <g transform="translate(6, 6)">
        <rect
          x="0"
          y="0"
          width="86"
          height="17"
          rx="4"
          fill="#FFFFFF"
          stroke={item.color}
          strokeWidth="1.6"
        />
        <text x="43" y="12" textAnchor="middle" fontSize="9" fontWeight="900" fill={item.color}>
          {extra.sfx}
        </text>
      </g>
    </svg>
  );
};

export const BatchimWorksheetView: React.FC<BatchimWorksheetViewProps> = ({ onClose }) => {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const page1Items = BATCHIM_ITEMS.slice(0, 4); // ㄱ ㄴ ㄷ ㄹ (2x2)
  const page2Items = BATCHIM_ITEMS.slice(4, 7); // ㅁ ㅂ ㅇ (+ 1 Block Anatomy Card = 2x2)
  const totalPages = 5;

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderBatchimCard = (item: BatchimItem) => {
    const extra = BATCHIM_EXTRAS[item.char];
    const sampleRom = romanizeKorean(item.sampleSyllable);

    return (
      <div
        key={item.char}
        className="rounded-xl border-2 bg-white p-2.5 print:p-2 flex flex-col justify-between gap-2 print:gap-1.5 break-inside-avoid"
        style={{ borderColor: item.color }}
      >
        {/* Top Row: Badge + Comic Scene */}
        <div className="grid grid-cols-12 gap-2 items-stretch">
          <button
            type="button"
            onClick={() => speakWord(`${item.soundLabel}, ${extra.ttsCue}, ${item.triggerWord}`)}
            title="클릭해서 받침 발음 듣기"
            className="col-span-4 rounded-lg p-2 flex flex-col items-center justify-center text-center cursor-pointer transition-transform active:scale-95"
            style={{ backgroundColor: extra.pastelBg }}
          >
            <div className="flex items-center gap-1 leading-none">
              <span className="font-game text-xl text-slate-400">{extra.cvTop}</span>
              <span className="text-xs font-black text-slate-400">+</span>
              <span className="font-game text-[34px] font-normal" style={{ color: item.color }}>
                {item.char}
              </span>
            </div>
            <span className="mt-1 text-xs font-black text-slate-900 leading-tight">
              = {item.sampleSyllable}
            </span>
            {showRomanization && (
              <span
                className="mt-1 px-2 py-0.5 rounded-full text-[9.5px] font-black text-white whitespace-nowrap"
                style={{ backgroundColor: item.color }}
              >
                [{extra.soundCue}]
              </span>
            )}
          </button>

          <div className="col-span-8 flex flex-col gap-1">
            <JmanBatchimMiniScene item={item} size="normal" />
            <div className="px-0.5">
              <p className="text-[10.5px] print:text-[9.5px] font-extrabold text-slate-900 leading-tight">
                {extra.koGag}
              </p>
              <p className="text-[9.5px] print:text-[8.5px] font-bold text-slate-600 leading-tight">
                {extra.enGag}
              </p>
            </div>
          </div>
        </div>

        {/* Middle: Tracing Boxes + Join Preview */}
        <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5">
          <div className="flex items-center gap-1.5">
            <span
              className="w-7 h-7 rounded border-2 flex items-center justify-center font-game text-lg bg-white"
              style={{ borderColor: item.color, color: item.color }}
            >
              {item.char}
            </span>
            <span className="w-7 h-7 rounded border border-dashed border-slate-400 flex items-center justify-center font-game text-lg text-slate-300 bg-white">
              {item.char}
            </span>
            <span
              className="w-7 h-7 rounded border-2 flex items-center justify-center font-game text-lg bg-amber-50"
              style={{ borderColor: item.color, color: item.color }}
            >
              {item.sampleSyllable}
            </span>
            <span className="w-7 h-7 rounded border border-dashed border-slate-400 flex items-center justify-center font-game text-lg text-slate-300 bg-white">
              {item.sampleSyllable}
            </span>
          </div>
          <div className="text-right leading-tight">
            <div className="text-[10.5px] font-black text-slate-800 whitespace-nowrap">
              {extra.cvJoinLabel}
            </div>
            {showRomanization && (
              <div className="text-[9px] font-mono-num font-bold text-slate-500">
                [{sampleRom}] · {extra.strokes}
              </div>
            )}
          </div>
        </div>

        {/* Bottom: 3 Words + Mouth Shape Tip */}
        <div className="grid grid-cols-3 gap-1.5">
          {extra.words.map((w, wi) => (
            <button
              key={w.word}
              type="button"
              onClick={() => speakWord(w.word)}
              title={`${w.word} (${romanizeKorean(w.word)}) = ${w.meaning}`}
              className={`rounded-lg border px-1.5 py-1.5 text-left flex flex-col justify-between cursor-pointer hover:bg-slate-50 transition-colors ${
                wi === 0 ? 'bg-amber-50/70' : 'bg-white'
              }`}
              style={{ borderColor: wi === 0 ? item.color : '#CBD5E1' }}
            >
              <div className="flex items-center justify-between gap-0.5">
                <span className="text-sm leading-none">{w.emoji}</span>
                <span className="text-[11px] font-black text-slate-900 truncate">{w.word}</span>
              </div>
              <div className="mt-0.5 leading-tight">
                {showRomanization && (
                  <div className="text-[8.5px] font-bold text-rose-600 truncate">
                    {romanizeKorean(w.word)}
                  </div>
                )}
                <div className="text-[9px] font-extrabold text-slate-700 truncate">{w.meaning}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="text-[9px] font-bold text-slate-600 px-0.5 flex items-center gap-1">
          <span>👄</span>
          <span>{extra.mouthTip}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-slate-100 print:bg-white text-slate-900 font-body pb-12 print:pb-0">
      <WorksheetTopControls
        title="5. J-받침맨 (대표받침 7종) 컬러 학습지"
        pageBadge="5쪽 · 7대 받침"
        subtitle="받침·단어를 누르면 원어민 발음이 재생돼요!"
        showRomanization={showRomanization}
        onToggleRomanization={() => setShowRomanization((v) => !v)}
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
        onClose={onClose}
      />

      <div className="max-w-[920px] mx-auto px-3 sm:px-4 pt-4 print:pt-0 print:px-0 flex flex-col gap-6 print:gap-0">
        {/* ================================================================= */}
        {/* PAGE 1: COVER + 4 CARDS (ㄱ ㄴ ㄷ ㄹ) · 2x2                       */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetCoverHeader
            title="5. J-받침맨 (대표받침 7종) · 7 Basic Final Consonants!"
            subtitle="수박·눈사태·곰과 함께 배우는 한글 블록 바닥 받침 7종 (ㄱ·ㄴ·ㄷ·ㄹ·ㅁ·ㅂ·ㅇ)!"
            gradientClass="from-emerald-50 via-amber-50 to-sky-50"
            hpLabel="Watermelons:"
            hpIcons="🍉 🍉 🍉 🍉 🍉"
            mascot={
              <svg viewBox="-50 -50 100 100" className="w-9 h-9" aria-hidden="true">
                <GiantWatermelonWholeSvg cracking={false} walkTime={0.2} />
              </svg>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2 flex-1 content-start">
            {page1Items.map((item) => renderBatchimCard(item))}
          </div>

          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* ================================================================= */}
        {/* PAGE 2: 3 CARDS (ㅁ ㅂ ㅇ) + SYLLABLE BLOCK ANATOMY CARD · 2x2    */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2 flex-1 content-start">
            {page2Items.map((item) => renderBatchimCard(item))}

            {/* 4th Card: Hangul 3-Part Block Anatomy */}
            <div className="rounded-xl border-2 border-slate-900 bg-gradient-to-br from-amber-50 via-white to-sky-50 p-3 flex flex-col justify-between gap-2 break-inside-avoid">
              <div>
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[9px] font-black">
                  <span>🧱 SYLLABLE BLOCK ANATOMY</span>
                </div>
                <h3 className="font-game text-lg text-slate-900 mt-1 font-normal">
                  한글 3단 블록 (C + V + 받침) 해부도!
                </h3>
                <p className="text-[10px] font-bold text-slate-600 mt-0.5">
                  Every Hangul syllable stacks a consonant <strong>underneath</strong> the vowel as its &ldquo;support floor&rdquo; (받침)!
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white border-2 border-sky-400 rounded-xl p-2">
                  <div className="text-[9px] font-black text-sky-700">① Initial</div>
                  <div className="font-game text-2xl text-slate-900">ㅂ</div>
                  <div className="text-[8.5px] font-bold text-slate-500">Top-Left</div>
                </div>
                <div className="bg-white border-2 border-emerald-400 rounded-xl p-2">
                  <div className="text-[9px] font-black text-emerald-700">② Vowel</div>
                  <div className="font-game text-2xl text-slate-900">ㅏ</div>
                  <div className="text-[8.5px] font-bold text-slate-500">Right/Below</div>
                </div>
                <div className="bg-amber-100 border-2 border-rose-500 rounded-xl p-2">
                  <div className="text-[9px] font-black text-rose-700">③ Batchim!</div>
                  <div className="font-game text-2xl text-rose-700">ㄱ</div>
                  <div className="text-[8.5px] font-bold text-rose-600">Floor Support</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => speakWord('바, 박, 수박')}
                className="bg-slate-900 text-white rounded-xl p-2 text-center cursor-pointer hover:bg-slate-800"
              >
                <div className="font-game text-lg text-amber-300">
                  바 + ㄱ = 박 (수박 [su-bak] 🍉)
                </div>
                <div className="text-[9px] font-bold text-slate-300">
                  🔊 Tap to compare Open Syllable (바) vs. Closed Batchim (박)!
                </div>
              </button>
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* ================================================================= */}
        {/* PAGE 3: BATTLE MISSIONS 1 & 2 (MATCH 7 + BATCHIM BLOCK BUILDER)   */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetMasthead
            badge="FUN MISSIONS"
            badgeColorClass="bg-emerald-600"
            title="받침 수박 대모험 미션 & 블록 합체 퀴즈!"
            scoreTotal={15}
            gradientClass="from-emerald-50 via-amber-50 to-sky-50"
          />

          {/* MISSION 1: Match All 7 Scenes (Widened right-side spacing!) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🍉 Mission 1. 어떤 받침 에피소드일까? (Draw a line to match all 7!)
              </h3>
              <span className="text-[11px] font-extrabold text-emerald-700">7 points</span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-6 flex flex-col gap-1.5">
                {MATCH_QUIZ_ITEMS.map((q) => {
                  const item = BATCHIM_ITEMS.find((b) => b.char === q.char)!;
                  return (
                    <div
                      key={q.char}
                      className="flex items-center gap-2 rounded-xl border-2 p-1 bg-slate-50/70"
                      style={{ borderColor: item.color }}
                    >
                      <span
                        className="w-6 h-6 rounded-full text-white text-xs font-black flex items-center justify-center shrink-0"
                        style={{ backgroundColor: item.color }}
                      >
                        {q.answerNum}
                      </span>
                      <div className="w-24 shrink-0">
                        <JmanBatchimMiniScene item={item} size="compact" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-black text-slate-900 leading-tight">
                          {q.clueKo}
                        </div>
                        <div className="text-[9px] font-bold text-slate-600 leading-tight">
                          {q.clueEn}
                        </div>
                      </div>
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                    </div>
                  );
                })}
              </div>

              <div className="col-span-2 flex flex-col items-center justify-center text-center text-[10px] font-bold text-slate-400">
                <span>✏️</span>
                <span>Draw</span>
                <span>Lines!</span>
                <span>↔</span>
              </div>

              <div className="col-span-4 flex flex-col justify-between gap-2.5 py-1">
                {MATCH_RIGHT_ORDER.map((ch) => {
                  const item = BATCHIM_ITEMS.find((b) => b.char === ch)!;
                  const extra = BATCHIM_EXTRAS[ch];
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => speakWord(`${extra.ttsCue}, ${item.triggerWord}`)}
                      className="flex items-center gap-2 rounded-xl border-2 border-slate-900 bg-white px-2.5 py-2 cursor-pointer hover:bg-slate-50 text-left"
                    >
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                      <span
                        className="font-game text-2xl leading-none font-normal w-7 text-center"
                        style={{ color: item.color }}
                      >
                        {ch}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-black text-slate-900 leading-tight">
                          [{extra.soundCue}]
                        </div>
                        <div className="text-[9px] font-bold text-slate-500 truncate">
                          {extra.sfx} · {extra.mouthShort}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* MISSION 2: Batchim Block Builder (8 items) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🧱 Mission 2. 글자 아래에 받침을 끼워 1음절을 완성하세요! (Stack Batchim Underneath!)
              </h3>
              <span className="text-[11px] font-extrabold text-amber-700">8 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-2">
              {BATCHIM_BUILD_PUZZLES.map((p, idx) => (
                <button
                  key={`${p.answerSyl}-${idx}`}
                  type="button"
                  onClick={() => speakWord(p.fullWord)}
                  className="rounded-xl border-2 border-slate-200 bg-slate-50/70 px-2 py-1.5 flex items-center justify-between gap-1 text-left cursor-pointer hover:border-slate-400"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-black text-slate-900 whitespace-nowrap">
                      {p.topCv} +{' '}
                      <span style={{ color: p.color }}>{p.char}</span> =
                    </div>
                    <div className="text-[8.5px] font-bold text-slate-500 truncate">
                      {p.emoji} {p.meaning}
                    </div>
                  </div>
                  <span
                    className="w-9 h-9 rounded-lg border-2 border-dashed bg-white flex items-center justify-center font-game text-base shrink-0"
                    style={{ borderColor: p.color, color: showAnswers ? p.color : 'transparent' }}
                  >
                    {showAnswers ? p.answerSyl : ''}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* ================================================================= */}
        {/* PAGE 4: MISSION 3 (12 WORDS) + 7 CUT-OUTS + CERT + ANSWER KEY     */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetMasthead
            badge="WORD QUIZ & CARDS"
            badgeColorClass="bg-amber-600"
            title="받침 빈칸 퀴즈 12문항 & 오려 쓰는 받침 포카!"
            scoreTotal={12}
            gradientClass="from-amber-50 via-emerald-50 to-sky-50"
          />

          {/* MISSION 3: 12 Fill-in-the-Batchim Words */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✏️ Mission 3. 그림을 보고 빈칸 바닥에 알맞은 받침을 써넣으세요! (Write Bottom Batchim!)
              </h3>
              <span className="text-[11px] font-extrabold text-amber-700">12 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-2">
              {FILL_BOTTOM_QUIZ.map((q) => (
                <button
                  key={q.fullWord}
                  type="button"
                  onClick={() => speakWord(q.fullWord)}
                  className="rounded-xl border-2 bg-white p-1.5 flex items-center gap-1.5 text-left cursor-pointer hover:bg-slate-50"
                  style={{ borderColor: q.color }}
                >
                  <span className="text-xl leading-none shrink-0">{q.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-0.5 font-game text-base leading-none text-slate-900">
                      {q.prefix && <span>{q.prefix}</span>}
                      <span className="inline-flex flex-col items-center leading-none">
                        <span className="text-sm">{q.topCv}</span>
                        <span
                          className="w-5 h-3.5 rounded border border-dashed bg-slate-50 flex items-center justify-center text-[9px]"
                          style={{ borderColor: q.color }}
                        />
                      </span>
                      {q.suffix && <span className="text-xs truncate">{q.suffix}</span>}
                    </div>
                    <div className="text-[8.5px] font-extrabold text-slate-700 mt-0.5 truncate">
                      {showRomanization ? `${romanizeKorean(q.fullWord)} · ` : ''}
                      <span className="text-rose-600">{q.meaning}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Cut-Out Mini Flashcards (7 Basic Batchim + 1 Chant Card = 4x2) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✂️ 오려 쓰는 받침 1 포카 7장! (Cut-Out Batchim Cards)
              </h3>
              <span className="text-[10px] font-bold text-slate-500">
                Cut along dotted lines &amp; test closing your mouth!
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
              {BATCHIM_ITEMS.map((item) => {
                const extra = BATCHIM_EXTRAS[item.char];
                const w0 = extra.words[0];
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => speakWord(`${extra.ttsCue}, ${w0.word}`)}
                    className="rounded-lg border-2 border-dashed p-1.5 print:p-1 flex flex-col items-center text-center cursor-pointer hover:opacity-90"
                    style={{ borderColor: item.color, backgroundColor: extra.pastelBg }}
                  >
                    <span
                      className="font-game text-2xl print:text-xl leading-none font-normal"
                      style={{ color: item.color }}
                    >
                      {item.sampleSyllable}
                    </span>
                    <span className="text-[8.5px] font-black text-slate-900 mt-0.5">
                      받침 {item.char} [{extra.soundCue}]
                    </span>
                    <span className="text-base leading-none my-0.5">{w0.emoji}</span>
                    <span className="text-[10px] font-black text-slate-900 leading-tight">
                      {w0.word}
                    </span>
                    {showRomanization && (
                      <span className="text-[8px] font-bold text-rose-600 leading-tight">
                        {romanizeKorean(w0.word)}
                      </span>
                    )}
                    <span className="text-[8px] font-extrabold text-slate-700 leading-tight">
                      {w0.meaning}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => speakWord('악 안 앋 알 암 압 앙!')}
                className="rounded-lg border-2 border-slate-900 bg-slate-900 text-white p-1.5 flex flex-col items-center justify-center text-center cursor-pointer"
              >
                <span className="text-base leading-none">🎵</span>
                <span className="font-game text-sm text-amber-300 mt-0.5">7대표음 카드</span>
                <span className="text-[9px] font-black text-white leading-tight mt-0.5">
                  악·안·앋·알·암·압·앙
                </span>
                <span className="text-[7.5px] font-bold text-slate-300 leading-tight mt-0.5">
                  Tap to hear all 7!
                </span>
              </button>
            </div>
          </div>

          <WorksheetCertificate
            badge="🏆 OFFICIAL BATCHIM SURVIVOR CERTIFICATE"
            title="I Survived All 7 Core Korean Batchim (ㄱ·ㄴ·ㄷ·ㄹ·ㅁ·ㅂ·ㅇ)!"
            subtitle="수박·눈사태·곰과 함께 7대 대표 받침 마스터! Next Stop: High-Level Batchim (Batchim 2)!"
            gradientClass="from-emerald-50 via-yellow-50 to-sky-50"
            accentTextClass="text-emerald-700"
            activeChar="ㅇ"
          />

          {showAnswers && (
            <WorksheetAnswerKey
              mission1="1(헬멧)→ㄱ · 2(눈사람)→ㄴ · 3(국그릇)→ㄷ · 4(칼)→ㄹ · 5(곰)→ㅁ · 6(삽)→ㅂ · 7(볼링공)→ㅇ"
              mission2="박 · 눈 · 숟 · 칼 · 곰 · 삽 · 공 · 국"
              mission3="수박(ㄱ) · 책(ㄱ) · 산(ㄴ) · 문(ㄴ) · 숟가락(ㄷ) · 별(ㄹ) · 하늘(ㄹ) · 곰(ㅁ) · 봄(ㅁ) · 집(ㅂ) · 입(ㅂ) · 사랑(ㅇ)"
            />
          )}

          <WorksheetFooter pageNum={4} totalPages={totalPages} />
        </section>

        {/* ================================================================= */}
        {/* PAGE 5: ULTIMATE 1-PAGE BATCHIM 1 MASTER SHEET                    */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetMasterHeader
            badge="7 대표 받침 완전 정복"
            title="한 장으로 끝내는 한국어 기본받침 총정리 & 발음 비법!"
            gradientClass="from-emerald-50 via-amber-50 to-sky-50"
          />

          {/* 7 Compact Comic Cards + 7-Sound Chant Tile in 4x2 Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 print:gap-1">
            {BATCHIM_ITEMS.map((item) => {
              const extra = BATCHIM_EXTRAS[item.char];
              const w0 = extra.words[0];

              return (
                <button
                  key={item.char}
                  type="button"
                  onClick={() => speakWord(`${extra.ttsCue}, ${w0.word}`)}
                  title={`${item.char} (${extra.soundCue}) · ${w0.word} 듣기`}
                  className="rounded-xl border-2 bg-white p-1.5 print:p-1 flex flex-col gap-1 text-left cursor-pointer hover:bg-slate-50 transition-colors break-inside-avoid"
                  style={{ borderColor: item.color }}
                >
                  <div className="grid grid-cols-12 gap-1 items-stretch">
                    <div
                      className="col-span-5 rounded-md p-1 flex flex-col items-center justify-center text-center"
                      style={{ backgroundColor: extra.pastelBg }}
                    >
                      <span
                        className="font-game text-2xl print:text-[21px] leading-none font-normal"
                        style={{ color: item.color }}
                      >
                        {item.char}
                      </span>
                      <span className="mt-0.5 text-[9px] font-black text-slate-900 leading-none">
                        예: {item.sampleSyllable}
                      </span>
                      {showRomanization && (
                        <span
                          className="mt-0.5 px-1 py-0.5 rounded-full text-[7px] font-black text-white leading-none whitespace-nowrap"
                          style={{ backgroundColor: item.color }}
                        >
                          [{extra.soundCue}]
                        </span>
                      )}
                    </div>

                    <div className="col-span-7 flex flex-col justify-between gap-0.5">
                      <JmanBatchimMiniScene item={item} size="mini" />
                      <div className="text-[8.5px] font-extrabold text-slate-800 truncate px-0.5">
                        {w0.emoji} {w0.word} <span className="text-slate-500 font-bold">· {w0.meaning}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            {/* 8th Slot: Interactive 7-Sound Batchim Chant */}
            <div className="rounded-xl border-2 border-slate-900 bg-slate-900 text-white p-2 print:p-1.5 flex flex-col justify-between">
              <div className="text-[9.5px] font-black text-amber-300 leading-tight">
                🎵 7대 받침 챈트 (Tap!)
              </div>
              <button
                type="button"
                onClick={() => speakWord('악 안 앋 알 암 압 앙')}
                className="text-left font-game text-sm text-white hover:text-amber-200 cursor-pointer leading-snug"
              >
                악 · 안 · 앋 · 알 · 암 · 압 · 앙!
              </button>
              <div className="text-[8px] font-bold text-slate-300 leading-tight">
                ALL 27 Korean Batchim funnel into just these 7 sounds!
              </div>
            </div>
          </div>

          {/* Moved Here: 7 Mouth-Close Checkpoints Strip */}
          <div className="rounded-xl border-2 border-slate-900 bg-amber-50 p-2 print:p-1.5">
            <div className="flex items-center justify-between mb-1 flex-wrap gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                👄 7 Mouth Positions! (받침 7개 입 모양 체크표)
              </span>
              <span className="text-[9.5px] font-bold text-rose-700">
                Rule #1: STOP the air! Never add an extra &ldquo;-eu&rdquo; vowel at the end!
              </span>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {BATCHIM_ITEMS.map((item) => {
                const extra = BATCHIM_EXTRAS[item.char];
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => speakWord(extra.ttsCue)}
                    className="bg-white border-2 rounded-lg p-1 text-center cursor-pointer hover:bg-slate-50"
                    style={{ borderColor: item.color }}
                  >
                    <div className="font-game text-base leading-none" style={{ color: item.color }}>
                      {item.char}
                    </div>
                    <div className="text-[7.5px] font-black text-slate-800 mt-0.5">
                      [{extra.soundCue.split(' ')[0]}]
                    </div>
                    <div className="text-[7px] font-bold text-slate-500 leading-tight truncate">
                      {extra.mouthShort}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Expert Foreign-Learner Pronunciation & Memory Guide (2x2) */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            <div className="rounded-xl border-2 border-slate-900 bg-rose-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  1️⃣ Stop-Sign Rule: 절대 &ldquo;수바크(su-ba-keu)&rdquo; 하지 마세요!
                </span>
                <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[8px] font-black">
                  #1 Trap!
                </span>
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                English releases final <em>k, t, p</em> with a puff (&ldquo;boo<strong>k-uh</strong>&rdquo;).
                Korean <strong className="text-rose-700">closes &amp; freezes</strong> the tongue/lips silently! Think of biting into an apple and holding your mouth closed:
                <strong> 수박</strong> = su-ba<strong>k̚</strong>, <strong>밥</strong> = ba<strong>p̚</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-sky-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  2️⃣ 코로 울리는 3형제: ㄴ [n] · ㅁ [m] · ㅇ [-ng]
                </span>
                <span className="px-1.5 py-0.5 rounded bg-sky-700 text-white text-[8px] font-black">
                  Nasal Trio
                </span>
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Unlike ㄱ·ㄷ·ㅂ (which freeze), these three <strong className="text-sky-800">hum smoothly through your nose</strong>!
                Check your mouth: <strong>산</strong> (tongue tip up [n]), <strong>밤</strong> (lips sealed [m]), <strong>강</strong> (back open, NEVER &ldquo;ga-n-g&rdquo; — just like <em>so<strong>ng</strong></em>!).
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-amber-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  3️⃣ 바닥의 ㄹ은 &ldquo;R&rdquo;이 아니라 부드러운 &ldquo;L&rdquo;!
                </span>
                <span className="px-1.5 py-0.5 rounded bg-amber-600 text-white text-[8px] font-black">
                  Soft L!
                </span>
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                At the start of a word (<strong>라</strong>디오), ㄹ taps once like R/D.
                At the <strong className="text-amber-800">bottom (받침)</strong> like <strong>별 · 달 · 칼</strong>, keep your tongue tip touching gently behind your upper teeth like light <strong>L</strong> (NOT dark curled English R!).
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-emerald-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  4️⃣ Sneak Peek: 뒤에 &lsquo;ㅇ(모음)&rsquo;이 오면 점프해요! (Liaison!)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-700 text-white text-[8px] font-black">
                  Pro Secret
                </span>
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                When Batchim meets an empty <strong>ㅇ</strong> circle next door, it <strong>jumps into that empty seat</strong>!
                Example: <strong>수박 + 이</strong> sounds like <strong className="text-emerald-800">[수바기]</strong>! <strong>음악</strong> sounds like <strong className="text-emerald-800">[으막]</strong>!
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>
      </div>
    </div>
  );
};
