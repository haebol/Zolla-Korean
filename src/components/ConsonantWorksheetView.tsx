import React, { useState } from 'react';
import { KOREAN_CONSONANTS, ConsonantItem } from './JollamanConsonantSimulation';
import { getSeriesCornerIcon } from './JollamanFlashcardIcons';
import {
  ComicImpactBurstSvg,
  DancingTigerSvg,
  DiscoDancingJollamanSvg,
  DizzyStarOrbitSvg,
  JollamanCharacterSvg,
  MirrorBallSvg,
  MuscularRabbitSvg,
} from './JollamanSprites';
import { RedShoesJollamanLogoSvg } from './RedShoesJollamanLogoSvg';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { playCutePop, speakKorean } from '../utils/audio';

interface ConsonantWorksheetViewProps {
  onClose: () => void;
}

interface ConsonantWorksheetExtra {
  enGag: string;
  sfx: string;
  strokes: string;
  shapeTip: string;
  sampleSyl: string;
  pastelBg: string;
  borderHex: string;
}

const CONSONANT_EXTRAS: Record<string, ConsonantWorksheetExtra> = {
  ㄱ: {
    enGag: 'SMASH! Runaway train flips J-man 3 times!',
    sfx: '빵빵! CHOO!',
    strokes: '1 stroke',
    shapeTip: 'Looks like a right-angle gun/corner',
    sampleSyl: '가',
    pastelBg: '#FEF2F2',
    borderHex: '#EF4444',
  },
  ㄴ: {
    enGag: 'TIMBER! Falling tree flattens J-man flat!',
    sfx: '우당탕! CRASH!',
    strokes: '1 stroke',
    shapeTip: 'Looks like an L-corner or nose',
    sampleSyl: '나',
    pastelBg: '#FFF7ED',
    borderHex: '#F97316',
  },
  ㄷ: {
    enGag: 'SNAP! Bridge breaks—SPLASH into river!',
    sfx: '풍덩! SPLASH!',
    strokes: '2 strokes',
    shapeTip: 'Looks like an open door [D]',
    sampleSyl: '다',
    pastelBg: '#FEFCE8',
    borderHex: '#EAB308',
  },
  ㄹ: {
    enGag: 'WHOOSH! Rocket blasts J-man to space!',
    sfx: '슈웅! BLAST!',
    strokes: '3 strokes',
    shapeTip: 'Winding Rattlesnake path [R/L]',
    sampleSyl: '라',
    pastelBg: '#F0FDF4',
    borderHex: '#22C55E',
  },
  ㅁ: {
    enGag: 'BZZZ! Mosquito bite turns his head square!',
    sfx: '윙~! BUZZ!',
    strokes: '3 strokes',
    shapeTip: 'Square Mouth / Box [M]',
    sampleSyl: '마',
    pastelBg: '#ECFDF5',
    borderHex: '#10B981',
  },
  ㅂ: {
    enGag: 'ZAP! Lightning fries J-man into an X-ray!',
    sfx: '찌릿! ZAP!',
    strokes: '4 strokes',
    shapeTip: 'Looks like a Bucket of water [B]',
    sampleSyl: '바',
    pastelBg: '#ECFEFF',
    borderHex: '#06B6D4',
  },
  ㅅ: {
    enGag: 'ROAR! Fierce lion scares J-man to jelly!',
    sfx: '어흥! ROAR!',
    strokes: '2 strokes',
    shapeTip: 'Person Standing / Mountain peak [S]',
    sampleSyl: '사',
    pastelBg: '#F0F9FF',
    borderHex: '#0EA5E9',
  },
  ㅇ: {
    enGag: 'QUACK! Angry duck bonks a red head bump!',
    sfx: '꽥! QUACK!',
    strokes: '1 stroke',
    shapeTip: 'Zero circle = Silent at start!',
    sampleSyl: '아',
    pastelBg: '#EFF6FF',
    borderHex: '#3B82F6',
  },
  ㅈ: {
    enGag: 'VROOM! Fast car spins J-man 360 degrees!',
    sfx: '쌩~! VROOM!',
    strokes: '2~3 strokes',
    shapeTip: 'Person wearing a hat [J]',
    sampleSyl: '자',
    pastelBg: '#EEF2FF',
    borderHex: '#6366F1',
  },
  ㅊ: {
    enGag: 'DISCO! Mirrorball drops & J-man breakdances!',
    sfx: '둠칫! DISCO!',
    strokes: '3~4 strokes',
    shapeTip: 'ㅈ + top spark = Ch-ch-dance!',
    sampleSyl: '차',
    pastelBg: '#F5F3FF',
    borderHex: '#8B5CF6',
  },
  ㅋ: {
    enGag: 'YEET! Elephant shakes hands, then flings him!',
    sfx: '휘익! FLING!',
    strokes: '2 strokes',
    shapeTip: 'ㄱ + extra bar = Strong K!',
    sampleSyl: '카',
    pastelBg: '#FAF5FF',
    borderHex: '#A855F7',
  },
  ㅌ: {
    enGag: 'HYAH! Buff rabbit lands a flying side-kick!',
    sfx: '이얍! HYAH!',
    strokes: '3 strokes',
    shapeTip: 'ㄷ + extra bar = Strong T!',
    sampleSyl: '타',
    pastelBg: '#FDF2F8',
    borderHex: '#EC4899',
  },
  ㅍ: {
    enGag: 'POP! Floating balloon—kicked by the rabbit!',
    sfx: '펑! POP!',
    strokes: '4 strokes',
    shapeTip: 'Two pillars / Part II [P]',
    sampleSyl: '파',
    pastelBg: '#FFF1F2',
    borderHex: '#F43F5E',
  },
  ㅎ: {
    enGag: 'TWIST! Scary tiger & J-man disco together!',
    sfx: '해피! DANCE!',
    strokes: '3 strokes',
    shapeTip: 'Man wearing a Hat [H]',
    sampleSyl: '하',
    pastelBg: '#FFF1F2',
    borderHex: '#E11D48',
  },
};

const MATCH_QUIZ_ITEMS: {
  char: string;
  clueEn: string;
  clueKo: string;
  answerNum: number;
}[] = [
  { char: 'ㄱ', clueEn: 'Runaway train flips J-man!', clueKo: '기차에 치여 빙글!', answerNum: 1 },
  { char: 'ㅁ', clueEn: 'Mosquito makes a square head!', clueKo: '모기에 물려 네모!', answerNum: 2 },
  { char: 'ㅂ', clueEn: 'Lightning X-ray shock!', clueKo: '번개에 찌릿 해골!', answerNum: 3 },
  { char: 'ㅅ', clueEn: 'Roaring lion jelly-legs!', clueKo: '사자 포효에 오들!', answerNum: 4 },
  { char: 'ㅌ', clueEn: 'Buff rabbit flying kick!', clueKo: '근육토끼 옆차기!', answerNum: 5 },
  { char: 'ㅎ', clueEn: 'Tiger & J-man disco dance!', clueKo: '호랑이와 디스코!', answerNum: 6 },
];

// Scrambled right column order for Mission 1
const MATCH_RIGHT_ORDER = ['ㅂ', 'ㅌ', 'ㄱ', 'ㅎ', 'ㅁ', 'ㅅ'];

const FILL_WORD_QUIZ: {
  emoji: string;
  missingChar: string;
  restWord: string;
  fullWord: string;
  meaning: string;
  color: string;
}[] = [
  { emoji: '🚂', missingChar: 'ㄱ', restWord: '차', fullWord: '기차', meaning: 'train', color: '#EF4444' },
  { emoji: '🌳', missingChar: 'ㄴ', restWord: '무', fullWord: '나무', meaning: 'tree', color: '#F97316' },
  { emoji: '🌉', missingChar: 'ㄷ', restWord: '리', fullWord: '다리', meaning: 'bridge', color: '#EAB308' },
  { emoji: '🚀', missingChar: 'ㄹ', restWord: '켓', fullWord: '로켓', meaning: 'rocket', color: '#22C55E' },
  { emoji: '🦟', missingChar: 'ㅁ', restWord: '기', fullWord: '모기', meaning: 'mosquito', color: '#10B981' },
  { emoji: '🍌', missingChar: 'ㅂ', restWord: '나나', fullWord: '바나나', meaning: 'banana', color: '#06B6D4' },
  { emoji: '🦁', missingChar: 'ㅅ', restWord: '자', fullWord: '사자', meaning: 'lion', color: '#0EA5E9' },
  { emoji: '🦆', missingChar: 'ㅇ', restWord: '리', fullWord: '오리', meaning: 'duck', color: '#3B82F6' },
  { emoji: '🚗', missingChar: 'ㅈ', restWord: '동차', fullWord: '자동차', meaning: 'car', color: '#6366F1' },
  { emoji: '🧀', missingChar: 'ㅊ', restWord: '즈', fullWord: '치즈', meaning: 'cheese', color: '#8B5CF6' },
  { emoji: '🐘', missingChar: 'ㅋ', restWord: '끼리', fullWord: '코끼리', meaning: 'elephant', color: '#A855F7' },
  { emoji: '🎈', missingChar: 'ㅍ', restWord: '선', fullWord: '풍선', meaning: 'balloon', color: '#F43F5E' },
];

const ASPIRATED_TWINS: {
  plain: string;
  plainSound: string;
  strong: string;
  strongSound: string;
  color: string;
  tip: string;
}[] = [
  { plain: 'ㄱ', plainSound: 'g / k', strong: 'ㅋ', strongSound: 'k (strong!)', color: '#EF4444', tip: '+1 bar' },
  { plain: 'ㄷ', plainSound: 'd / t', strong: 'ㅌ', strongSound: 't (strong!)', color: '#F97316', tip: '+1 bar' },
  { plain: 'ㅂ', plainSound: 'b / p', strong: 'ㅍ', strongSound: 'p (strong!)', color: '#06B6D4', tip: 'pillared!' },
  { plain: 'ㅈ', plainSound: 'j', strong: 'ㅊ', strongSound: 'ch (strong!)', color: '#8B5CF6', tip: '+top spark' },
  { plain: 'ㅇ', plainSound: 'silent', strong: 'ㅎ', strongSound: 'h (breath!)', color: '#E11D48', tip: '+hat!' },
];

const JmanMiniComicScene: React.FC<{
  item: ConsonantItem;
  compact?: boolean;
  size?: 'normal' | 'compact' | 'mini';
}> = ({ item, compact = false, size }) => {
  const icon = getSeriesCornerIcon(1, item.char, 0.2);
  const extra = CONSONANT_EXTRAS[item.char];
  const isDisco = item.char === 'ㅊ' || item.char === 'ㅎ';
  const resolvedSize = size ?? (compact ? 'compact' : 'normal');
  const heightClass =
    resolvedSize === 'mini'
      ? 'h-[50px] print:h-[40px]'
      : resolvedSize === 'compact'
      ? 'h-20 print:h-[62px]'
      : 'h-[80px] print:h-[56px]';

  return (
    <svg
      viewBox="0 0 220 112"
      className={`w-full ${heightClass} rounded-lg border-2 select-none overflow-hidden`}
      style={{ borderColor: item.color, backgroundColor: isDisco ? '#1E1B4B' : extra.pastelBg }}
      aria-hidden="true"
    >
      {/* Sky accents / Grass floor */}
      {isDisco ? (
        <>
          <rect x="0" y="84" width="220" height="28" fill="#312E81" />
          <polygon points="110,10 35,88 185,88" fill="#FDE047" opacity="0.14" />
          <circle cx="28" cy="26" r="2.2" fill="#F472B6" />
          <circle cx="192" cy="28" r="2.5" fill="#38BDF8" />
          <text x="16" y="48" fontSize="14" fontWeight="900" fill="#F43F5E">♪</text>
          <text x="192" y="54" fontSize="14" fontWeight="900" fill="#38BDF8">♫</text>
        </>
      ) : (
        <>
          <circle cx="188" cy="20" r="14" fill="#FEF08A" opacity="0.85" />
          <path d="M22 24 Q34 14 46 22 Q54 16 62 24 Z" fill="#FFFFFF" opacity="0.9" />
          <rect x="0" y="84" width="220" height="28" fill="#BBF7D0" />
          <line x1="0" y1="84" x2="220" y2="84" stroke="#4ADE80" strokeWidth="2" />
        </>
      )}

      {/* Episode-accurate Jollaman + Prop Scene */}
      {item.char === 'ㄱ' && (
        <>
          <g transform="translate(152, 62) scale(0.62)">{icon?.svg}</g>
          <g transform="translate(56, 52) rotate(135) scale(0.76)">
            <JollamanCharacterSvg faceMode="panic" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㄱ" />
          </g>
          <g transform="translate(56, 22) scale(0.7)">
            <DizzyStarOrbitSvg walkTime={0.4} />
          </g>
        </>
      )}

      {item.char === 'ㄴ' && (
        <>
          <g transform="translate(132, 74) rotate(-82) scale(0.58)">{icon?.svg}</g>
          <g transform="translate(54, 78) scale(0.8, 0.36)">
            <JollamanCharacterSvg faceMode="squashed" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㄴ" />
          </g>
          <g transform="translate(88, 52) scale(0.42)">
            <ComicImpactBurstSvg />
          </g>
        </>
      )}

      {item.char === 'ㄷ' && (
        <>
          <ellipse cx="110" cy="96" rx="95" ry="14" fill="#38BDF8" opacity="0.8" />
          <g transform="translate(148, 66) scale(0.78)">{icon?.svg}</g>
          <g transform="translate(56, 74) rotate(-18) scale(0.75)">
            <JollamanCharacterSvg faceMode="dizzy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㄷ" />
          </g>
          <ellipse cx="56" cy="94" rx="22" ry="5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        </>
      )}

      {item.char === 'ㄹ' && (
        <>
          <g transform="translate(154, 52) rotate(-78) scale(0.42)">{icon?.svg}</g>
          <g transform="translate(60, 48) rotate(-28) scale(0.72)">
            <JollamanCharacterSvg faceMode="panic" isWalking={false} legSwing={0} armSwing={0} headOnFire={true} walkTime={0.2} activeChar="ㄹ" />
          </g>
        </>
      )}

      {item.char === 'ㅁ' && (
        <>
          <g transform="translate(144, 48) scale(0.72)">{icon?.svg}</g>
          <g transform="translate(62, 62) scale(0.84)">
            <JollamanCharacterSvg faceMode="swollenRed" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅁ" />
          </g>
        </>
      )}

      {item.char === 'ㅂ' && (
        <>
          <g transform="translate(148, 48) scale(0.66)">{icon?.svg}</g>
          <g transform="translate(62, 62) scale(0.84)">
            <JollamanCharacterSvg faceMode="burnt" isWalking={false} legSwing={0} armSwing={0} showXraySkeleton={true} walkTime={0.2} activeChar="ㅂ" />
          </g>
        </>
      )}

      {item.char === 'ㅅ' && (
        <>
          <g transform="translate(152, 62) scale(0.55)">{icon?.svg}</g>
          <g transform="translate(56, 62) scale(0.84)">
            <JollamanCharacterSvg faceMode="jellyMelt" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅅ" />
          </g>
        </>
      )}

      {item.char === 'ㅇ' && (
        <>
          <g transform="translate(146, 62) scale(0.72)">{icon?.svg}</g>
          <g transform="translate(60, 64) scale(0.82)">
            <JollamanCharacterSvg faceMode="headClutch" isWalking={false} legSwing={0} armSwing={0} showHeadBump={true} walkTime={0.2} activeChar="ㅇ" />
          </g>
        </>
      )}

      {item.char === 'ㅈ' && (
        <>
          <g transform="translate(150, 68) scale(0.78)">{icon?.svg}</g>
          <g transform="translate(56, 54) rotate(145) scale(0.76)">
            <JollamanCharacterSvg faceMode="dizzy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅈ" />
          </g>
          <path d="M84 34 Q102 22 120 34" fill="none" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 3" />
        </>
      )}

      {item.char === 'ㅊ' && (
        <>
          <g transform="translate(110, 0) scale(0.5)">
            <MirrorBallSvg dropY={46} walkTime={0.4} badgeChar="ㅊ" />
          </g>
          <g transform="translate(110, 68) scale(0.78)">
            <DiscoDancingJollamanSvg walkTime={0.4} />
          </g>
        </>
      )}

      {item.char === 'ㅋ' && (
        <>
          <g transform="translate(152, 62) scale(0.7)">{icon?.svg}</g>
          <g transform="translate(56, 46) rotate(-120) scale(0.74)">
            <JollamanCharacterSvg faceMode="panic" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅋ" />
          </g>
        </>
      )}

      {item.char === 'ㅌ' && (
        <>
          <g transform="translate(148, 56) scale(-0.46, 0.46)">
            <MuscularRabbitSvg />
          </g>
          <g transform="translate(92, 54) scale(0.42)">
            <ComicImpactBurstSvg />
          </g>
          <g transform="translate(50, 58) rotate(-32) scale(0.76)">
            <JollamanCharacterSvg faceMode="dizzy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅌ" />
          </g>
        </>
      )}

      {item.char === 'ㅍ' && (
        <>
          <g transform="translate(64, 58) scale(0.65)">{icon?.svg}</g>
          <g transform="translate(152, 50) scale(-0.44, 0.44) rotate(-14)">
            <MuscularRabbitSvg />
          </g>
          <g transform="translate(106, 44) scale(0.42)">
            <ComicImpactBurstSvg />
          </g>
        </>
      )}

      {item.char === 'ㅎ' && (
        <>
          <g transform="translate(110, 0) scale(0.48)">
            <MirrorBallSvg dropY={44} walkTime={0.4} />
          </g>
          <g transform="translate(66, 68) scale(0.75)">
            <DiscoDancingJollamanSvg walkTime={0.4} />
          </g>
          <g transform="translate(152, 68) scale(0.65)">
            <DancingTigerSvg walkTime={0.4} badgeChar="ㅎ" />
          </g>
        </>
      )}

      {/* Comic SFX Badge */}
      <g transform="translate(6, 6)">
        <rect
          x="0"
          y="0"
          width="82"
          height="17"
          rx="4"
          fill="#FFFFFF"
          stroke={item.color}
          strokeWidth="1.6"
        />
        <text
          x="41"
          y="12"
          textAnchor="middle"
          fontSize="9"
          fontWeight="900"
          fill={isDisco ? '#DC2626' : item.color}
        >
          {extra.sfx}
        </text>
      </g>
    </svg>
  );
};

const WorksheetFooter: React.FC<{ pageNum: number; totalPages: number }> = ({
  pageNum,
  totalPages,
}) => (
  <footer className="mt-auto pt-2 border-t-2 border-slate-200 flex items-center justify-between text-[10px] font-bold text-slate-500">
    <span>© J-man한글 (haebol.com) | 한글 나라 고생 배틀</span>
    <span className="font-mono-num px-2 py-0.5 bg-slate-100 text-slate-700 rounded">
      PAGE {pageNum} / {totalPages}
    </span>
  </footer>
);

export const ConsonantWorksheetView: React.FC<ConsonantWorksheetViewProps> = ({ onClose }) => {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const part1 = KOREAN_CONSONANTS.slice(0, 6); // ㄱ ~ ㅂ (Page 1: 3 rows x 2 cols)
  const part2 = KOREAN_CONSONANTS.slice(6, 14); // ㅅ ~ ㅎ (Page 2: 4 rows x 2 cols)

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderConsonantCard = (item: ConsonantItem) => {
    const extra = CONSONANT_EXTRAS[item.char];
    const nameRom = romanizeKorean(item.name);
    const sylRom = romanizeKorean(extra.sampleSyl);

    return (
      <div
        key={item.char}
        className="rounded-xl border-2 bg-white p-2.5 print:p-1.5 flex flex-col justify-between gap-1.5 print:gap-1 break-inside-avoid"
        style={{ borderColor: item.color }}
      >
        {/* Top Row: Square Consonant Badge + Comic Scene */}
        <div className="grid grid-cols-12 gap-2 print:gap-1.5 items-stretch">
          <button
            type="button"
            onClick={() => speakWord(`${item.name}, ${item.ttsSoundCue}, ${item.triggerWord}`)}
            title="클릭해서 발음 듣기"
            className="col-span-4 rounded-lg p-1.5 print:p-1 flex flex-col items-center justify-center text-center cursor-pointer transition-transform active:scale-95"
            style={{ backgroundColor: extra.pastelBg }}
          >
            <span
              className="font-game text-[34px] print:text-[26px] leading-none font-normal"
              style={{ color: item.color }}
            >
              {item.char}
            </span>
            <span className="mt-1 print:mt-0.5 text-[11px] print:text-[10px] font-extrabold text-slate-900 leading-tight">
              {item.name}
            </span>
            {showRomanization && (
              <span className="text-[9px] print:text-[8px] font-bold text-slate-500 leading-tight">
                ({nameRom})
              </span>
            )}
            <span
              className="mt-1 print:mt-0.5 px-1.5 py-0.5 rounded-full text-[9px] print:text-[8px] font-black text-white whitespace-nowrap"
              style={{ backgroundColor: item.color }}
            >
              [{item.soundCue}]
            </span>
          </button>

          <div className="col-span-8 flex flex-col gap-1 print:gap-0.5">
            <JmanMiniComicScene item={item} />
            <div className="px-0.5">
              <p className="text-[9.5px] print:text-[8px] font-extrabold text-slate-900 leading-tight line-clamp-1">
                {item.gagSummary}
              </p>
              <p className="text-[9px] print:text-[7.5px] font-bold text-slate-600 leading-tight line-clamp-1">
                {extra.enGag}
              </p>
            </div>
          </div>
        </div>

        {/* Middle Row: Tracing Boxes + +ㅏ Syllable Combo */}
        <div className="flex items-center justify-between gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 print:py-0.5">
          <div className="flex items-center gap-1">
            <span
              className="w-7 h-7 print:w-[22px] print:h-[22px] rounded border-2 flex items-center justify-center font-game text-lg print:text-sm bg-white"
              style={{ borderColor: item.color, color: item.color }}
            >
              {item.char}
            </span>
            {[0, 1].map((idx) => (
              <span
                key={idx}
                className="w-7 h-7 print:w-[22px] print:h-[22px] rounded border border-dashed border-slate-400 flex items-center justify-center font-game text-lg print:text-sm text-slate-300 bg-white"
              >
                {item.char}
              </span>
            ))}
            {[0, 1].map((idx) => (
              <span
                key={idx}
                className="w-7 h-7 print:w-[22px] print:h-[22px] rounded border border-dashed border-slate-400 bg-white flex items-center justify-center"
              />
            ))}
          </div>
          <div className="text-right leading-tight shrink-0">
            <div className="text-[10px] print:text-[9px] font-black text-slate-800 whitespace-nowrap">
              + ㅏ ={' '}
              <span className="font-game text-sm print:text-xs" style={{ color: item.color }}>
                {extra.sampleSyl}
              </span>
            </div>
            {showRomanization && (
              <div className="text-[8.5px] print:text-[7.5px] font-mono-num font-bold text-slate-500 whitespace-nowrap">
                [{sylRom}] · {extra.strokes}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Row: 3 Illustrated Vocabulary Words + Shape Tip */}
        <div className="flex flex-col gap-1 print:gap-0.5">
          <div className="grid grid-cols-3 gap-1">
            {item.words.map((w, wi) => (
              <button
                key={w.word}
                type="button"
                onClick={() => speakWord(w.word)}
                title={`${w.word} (${romanizeKorean(w.word)}) = ${w.meaning}`}
                className={`rounded-lg border px-1.5 py-1 print:py-0.5 text-left flex flex-col justify-between cursor-pointer hover:bg-slate-50 transition-colors ${
                  wi === 0 ? 'bg-amber-50/70' : 'bg-white'
                }`}
                style={{ borderColor: wi === 0 ? item.color : '#CBD5E1' }}
              >
                <div className="flex items-center justify-between gap-0.5">
                  <span className="text-xs leading-none">{w.emoji}</span>
                  <span className="text-[10.5px] print:text-[9.5px] font-black text-slate-900 truncate">
                    {w.word}
                  </span>
                </div>
                <div className="mt-0.5 leading-tight">
                  {showRomanization && (
                    <div className="text-[8px] print:text-[7.5px] font-bold text-rose-600 truncate">
                      {romanizeKorean(w.word)}
                    </div>
                  )}
                  <div className="text-[8.5px] print:text-[7.5px] font-extrabold text-slate-700 truncate">
                    {w.meaning}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="text-[8.5px] print:text-[7.5px] font-bold text-slate-500 px-0.5 flex items-center gap-1 truncate">
            <span>💡</span>
            <span className="truncate">{extra.shapeTip}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-slate-100 print:bg-white text-slate-900 font-body pb-12 print:pb-0">
      {/* Sticky Interactive Controls (Hidden on Print) */}
      <div className="sticky top-0 z-40 bg-white border-b-2 border-slate-900 px-2.5 sm:px-6 py-2 print:hidden">
        <div className="max-w-[920px] mx-auto flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                playCutePop();
                onClose();
              }}
              className="px-2.5 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs font-bold border-2 border-slate-900 bg-white hover:bg-slate-50 text-slate-900 cursor-pointer shrink-0"
            >
              ← 돌아가기
            </button>
            <div className="flex items-center gap-1.5 min-w-0">
              <RedShoesJollamanLogoSvg className="w-5 h-6 sm:w-6 sm:h-7 shrink-0" />
              <div className="min-w-0">
                <h1 className="font-game text-sm sm:text-lg leading-none text-slate-900 font-normal truncate">
                  1. 자음 컬러 학습지 <span className="hidden sm:inline">(A4 5쪽)</span>
                </h1>
                <p className="hidden sm:block text-[10.5px] font-bold text-slate-500">
                  글자·단어를 누르면 발음이 재생돼요!
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-1.5 w-full sm:w-auto">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setShowRomanization((v) => !v);
                }}
                className={`px-2 py-1 sm:px-2.5 sm:py-1.5 text-[11px] sm:text-xs font-bold border-2 cursor-pointer transition-colors whitespace-nowrap ${
                  showRomanization
                    ? 'border-sky-600 bg-sky-50 text-sky-900'
                    : 'border-slate-300 bg-white text-slate-500'
                }`}
              >
                {showRomanization ? '☑' : '☐'} 로마자<span className="hidden sm:inline"> (Roman)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setShowAnswers((v) => !v);
                }}
                className={`px-2 py-1 sm:px-2.5 sm:py-1.5 text-[11px] sm:text-xs font-bold border-2 cursor-pointer transition-colors whitespace-nowrap ${
                  showAnswers
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                    : 'border-slate-300 bg-white text-slate-500'
                }`}
              >
                {showAnswers ? '☑' : '☐'} 정답지<span className="hidden sm:inline"> (Key)</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                window.print();
              }}
              className="px-3 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs font-black bg-[#DC2626] hover:bg-[#B91C1C] text-white border-2 border-slate-900 cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              🖨️ 인쇄·PDF
            </button>
          </div>
        </div>
      </div>

      {/* A4 Pages Container */}
      <div className="max-w-[820px] mx-auto px-2 sm:px-4 pt-4 sm:pt-6 print:p-0 space-y-6 print:space-y-0">
        {/* ================================================================= */}
        {/* PAGE 1: Cover Header + 6 Consonant Cards (ㄱ ~ ㅂ, 3 rows x 2)    */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          {/* Vibrant Comic Header */}
          <div className="rounded-2xl border-2 border-slate-900 bg-gradient-to-r from-rose-50 via-amber-50 to-sky-50 p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-11 h-12 bg-white border-2 border-slate-900 rounded-xl flex items-center justify-center shrink-0">
                <RedShoesJollamanLogoSvg className="w-9 h-10" />
              </div>
              <div>
                <h2 className="font-game text-lg sm:text-2xl text-slate-900 leading-tight font-normal break-keep">
                  J-man한글 · 자음 나라 고생 배틀!
                </h2>
                <p className="text-[10.5px] font-bold text-slate-600">
                  Hangul Consonants Comic Workbook — Trace, Laugh, and Master 14 Korean Sounds!
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-0.5 text-[10px] font-bold bg-white border-2 border-slate-900 rounded-xl px-2.5 py-1.5 w-full sm:w-auto sm:min-w-[180px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Name:</span>
                <span className="flex-1 border-b border-slate-400 h-3" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Date:</span>
                <span className="flex-1 border-b border-slate-400 h-3" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">J-man HP:</span>
                <span className="text-rose-500 tracking-wider">♥ ♥ ♥ ♥ ♥</span>
              </div>
            </div>
          </div>

          {/* 6 Consonant Cards (ㄱ ~ ㅂ): 3 rows x 2 cols */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5 content-between">
            {part1.map((item) => renderConsonantCard(item))}
          </div>

          <WorksheetFooter pageNum={1} totalPages={5} />
        </section>

        {/* ================================================================= */}
        {/* PAGE 2: 8 Consonant Cards (ㅅ ~ ㅎ, 4 rows x 2 cols, No Subhead)  */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          {/* 8 Consonant Cards (ㅅ ~ ㅎ): 4 rows x 2 cols */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5 content-between">
            {part2.map((item) => renderConsonantCard(item))}
          </div>

          <WorksheetFooter pageNum={2} totalPages={5} />
        </section>

        {/* ================================================================= */}
        {/* PAGE 3: Battle Missions Part 1 (Mission 1 & Mission 2 Only)       */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3.5 print:gap-2.5">
          {/* Page 3 Masthead */}
          <div className="rounded-xl border-2 border-slate-900 bg-gradient-to-r from-emerald-50 via-cyan-50 to-violet-50 px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black mr-2 whitespace-nowrap">
                BATTLE MISSIONS · 1
              </span>
              <span className="font-game text-base sm:text-xl text-slate-900 break-keep">
                졸라맨 자음 배틀 퀴즈!
              </span>
            </div>
            <span className="text-[11px] sm:text-xs font-extrabold text-slate-600 whitespace-nowrap shrink-0">
              Score: ____ / 20
            </span>
          </div>

          {/* MISSION 1: Picture-to-Consonant Matching (Widened right-side row spacing) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 flex flex-col gap-2.5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-game text-sm sm:text-base text-slate-900 font-normal break-keep">
                🎯 Mission 1. 누가 졸라맨을 공격했을까? (Draw a line to match!)
              </h3>
              <span className="text-[10px] font-bold text-rose-600 whitespace-nowrap shrink-0 mt-0.5">
                6 points
              </span>
            </div>

            <div className="grid grid-cols-12 gap-2 sm:gap-3 print:gap-3 items-stretch">
              {/* Left 6 Illustrated Scenes */}
              <div className="col-span-7 sm:col-span-6 print:col-span-6 flex flex-col justify-between gap-2">
                {MATCH_QUIZ_ITEMS.map((m) => {
                  const item = KOREAN_CONSONANTS.find((c) => c.char === m.char)!;
                  return (
                    <div
                      key={m.char}
                      className="flex items-center gap-1.5 sm:gap-2 rounded-lg border-2 p-1.5 bg-slate-50"
                      style={{ borderColor: item.color }}
                    >
                      <span
                        className="w-4 h-4 sm:w-5 sm:h-5 rounded-full text-white text-[9px] sm:text-[10px] font-black flex items-center justify-center shrink-0"
                        style={{ backgroundColor: item.color }}
                      >
                        {m.answerNum}
                      </span>
                      <div className="w-12 sm:w-24 print:w-24 shrink-0">
                        <JmanMiniComicScene item={item} compact />
                      </div>
                      <div className="flex-1 min-w-0 leading-tight break-keep">
                        <div className="text-[9px] sm:text-[10.5px] font-extrabold text-slate-900">
                          {m.clueKo}
                        </div>
                        <div className="text-[8px] sm:text-[9px] font-bold text-slate-600">
                          {m.clueEn}
                        </div>
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full border-2 border-slate-900 bg-white shrink-0 mr-0.5 sm:mr-1" />
                    </div>
                  );
                })}
              </div>

              {/* Middle Draw Lines Hint (sm+ & print) */}
              <div className="hidden sm:flex print:flex col-span-2 flex-col items-center justify-center text-center text-[10px] font-bold text-slate-400">
                <span>✏️</span>
                <span>Draw</span>
                <span>Lines!</span>
                <span>↔</span>
              </div>

              {/* Right 6 Scrambled Consonants (Stretched top-to-bottom with wider gaps) */}
              <div className="col-span-5 sm:col-span-4 print:col-span-4 flex flex-col justify-between gap-3 py-1">
                {MATCH_RIGHT_ORDER.map((ch) => {
                  const item = KOREAN_CONSONANTS.find((c) => c.char === ch)!;
                  const extra = CONSONANT_EXTRAS[ch];
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => speakWord(`${item.name}, ${item.triggerWord}`)}
                      className="flex-1 flex items-center gap-1.5 sm:gap-2.5 rounded-lg border-2 border-slate-900 bg-white px-2 sm:px-3 py-2 cursor-pointer hover:bg-slate-50 text-left"
                    >
                      <span className="w-2.5 h-2.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                      <span
                        className="font-game text-xl sm:text-2xl leading-none shrink-0"
                        style={{ color: item.color }}
                      >
                        {item.char}
                      </span>
                      <div className="leading-tight min-w-0">
                        <div className="text-[9.5px] sm:text-[10.5px] font-black text-slate-900 whitespace-nowrap truncate">
                          {item.name} [{item.soundCue}]
                        </div>
                        {showRomanization && (
                          <div className="text-[8.5px] sm:text-[9px] font-bold text-slate-500 truncate">
                            {extra.sfx}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* MISSION 2: Consonant + ㅏ [a] Syllable Fusion Lab */}
          <div className="mt-auto rounded-2xl border-2 border-slate-900 bg-sky-50/60 p-3 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🧪 Mission 2. 자음 + ㅏ [a] 글자 합체 실험실! (Combine &amp; Write!)
              </h3>
              <span className="text-[10px] font-bold text-sky-700">14 points</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-7 print:grid-cols-7 gap-2">
              {KOREAN_CONSONANTS.map((item, idx) => {
                const syl = CONSONANT_EXTRAS[item.char].sampleSyl;
                const rom = romanizeKorean(syl);
                const isExample = idx === 0;
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => speakWord(syl)}
                    className="rounded-lg border-2 bg-white p-2 flex flex-col items-center gap-1 cursor-pointer hover:bg-slate-50"
                    style={{ borderColor: item.color }}
                  >
                    <div className="text-[11px] font-black text-slate-700">
                      <span style={{ color: item.color }}>{item.char}</span> + ㅏ
                    </div>
                    <div
                      className={`w-11 h-11 rounded-md border-2 border-dashed flex items-center justify-center font-game text-xl ${
                        isExample ? 'bg-amber-50 border-solid' : 'bg-slate-50 border-slate-400'
                      }`}
                      style={isExample ? { borderColor: item.color, color: item.color } : undefined}
                    >
                      {isExample ? syl : ''}
                    </div>
                    {showRomanization && (
                      <span className="text-[9.5px] font-mono-num font-extrabold text-slate-600">
                        [{rom}]
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={5} />
        </section>

        {/* ================================================================= */}
        {/* PAGE 4: Mission 3 (12 Items) + Cut-Out Cards + Certificate + Key  */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          {/* MISSION 3 (12 questions) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-rose-50/50 p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-game text-sm sm:text-base text-slate-900 font-normal">
                🧩 Mission 3. 빈칸에 알맞은 첫 자음을 써 보세요! (Write the missing consonant!)
              </h3>
              <span className="text-[10px] font-bold text-rose-600 whitespace-nowrap shrink-0">
                12 points
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
              {FILL_WORD_QUIZ.map((q) => (
                <button
                  key={q.fullWord}
                  type="button"
                  onClick={() => speakWord(q.fullWord)}
                  className="rounded-xl border-2 bg-white p-1.5 flex items-center gap-1.5 text-left cursor-pointer hover:bg-slate-50"
                  style={{ borderColor: q.color }}
                >
                  <span className="text-xl leading-none shrink-0">{q.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-0.5 font-game text-lg leading-none text-slate-900">
                      <span
                        className="w-6 h-6 rounded border-2 border-dashed flex items-center justify-center text-xs bg-slate-50 shrink-0"
                        style={{ borderColor: q.color }}
                      />
                      <span className="truncate">{q.restWord}</span>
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

          {/* Cut-Out Mini Flashcards (All 14 Consonants!) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✂️ 오려 쓰는 졸라맨 자음 포카 14장! (Cut-Out Mini Flashcards)
              </h3>
              <span className="text-[10px] font-bold text-slate-500">
                Cut along dotted lines &amp; quiz a friend!
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-7 print:grid-cols-7 gap-1.5">
              {KOREAN_CONSONANTS.map((item) => {
                const w0 = item.words[0];
                const extra = CONSONANT_EXTRAS[item.char];
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => speakWord(`${item.name}, ${w0.word}`)}
                    className="rounded-lg border-2 border-dashed p-1.5 print:p-1 flex flex-col items-center text-center cursor-pointer hover:opacity-90"
                    style={{
                      borderColor: item.color,
                      backgroundColor: extra.pastelBg,
                    }}
                  >
                    <span
                      className="font-game text-2xl print:text-xl leading-none font-normal"
                      style={{ color: item.color }}
                    >
                      {item.char}
                    </span>
                    <span className="text-[8.5px] font-black text-slate-900 mt-0.5">
                      [{item.soundCue}]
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
                    <span className="text-[8.5px] font-extrabold text-slate-700 leading-tight">
                      {w0.meaning}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Victory Certificate Strip */}
          <div className="rounded-2xl border-2 border-slate-900 bg-gradient-to-r from-yellow-50 via-rose-50 to-emerald-50 p-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <svg viewBox="-46 -64 92 124" className="w-10 h-12 shrink-0" aria-hidden="true">
                <DiscoDancingJollamanSvg walkTime={0.4} />
              </svg>
              <div>
                <div className="text-[10px] font-black text-amber-700">
                  🏆 OFFICIAL SURVIVOR CERTIFICATE
                </div>
                <div className="font-game text-base text-slate-900 leading-tight">
                  I Survived All 14 Hangul Consonants!
                </div>
                <div className="text-[10px] font-bold text-slate-600">
                  졸라맨과 함께 기본자음 ㄱ ~ ㅎ 마스터 완료! Next Stop: Vowels (ㅏ ~ ㅣ)!
                </div>
              </div>
            </div>
            <svg viewBox="-64 -70 128 130" className="w-11 h-12 shrink-0" aria-hidden="true">
              <DancingTigerSvg walkTime={0.4} badgeChar="ㅎ" />
            </svg>
          </div>

          {/* Toggleable Answer Key */}
          {showAnswers && (
            <div className="rounded-xl border-2 border-emerald-700 bg-emerald-50/70 p-2.5 text-[9.5px] font-bold text-slate-800 space-y-1">
              <div className="font-black text-emerald-900 text-[10.5px]">
                ✅ 정답지 (Answer Key — Uncheck &ldquo;정답지&rdquo; at the top before printing a test!)
              </div>
              <div>
                <strong>Mission 1:</strong> 1(Train)→ㄱ · 2(Mosquito)→ㅁ · 3(Lightning)→ㅂ · 4(Lion)→ㅅ ·
                5(Rabbit)→ㅌ · 6(Disco)→ㅎ
              </div>
              <div>
                <strong>Mission 2:</strong> 가(ga) · 나(na) · 다(da) · 라(ra) · 마(ma) · 바(ba) ·
                사(sa) · 아(a) · 자(ja) · 차(cha) · 카(ka) · 타(ta) · 파(pa) · 하(ha)
              </div>
              <div>
                <strong>Mission 3:</strong> 🚂 <strong>기</strong>차(ㄱ) · 🌳 <strong>나</strong>무(ㄴ) ·
                🌉 <strong>다</strong>리(ㄷ) · 🚀 <strong>로</strong>켓(ㄹ) · 🦟 <strong>모</strong>기(ㅁ) ·
                🍌 <strong>바</strong>나나(ㅂ) · 🦁 <strong>사</strong>자(ㅅ) · 🦆 <strong>오</strong>리(ㅇ) ·
                🚗 <strong>자</strong>동차(ㅈ) · 🧀 <strong>치</strong>즈(ㅊ) · 🐘 <strong>코</strong>끼리(ㅋ) ·
                🎈 <strong>풍</strong>선(ㅍ)
              </div>
            </div>
          )}

          <WorksheetFooter pageNum={4} totalPages={5} />
        </section>

        {/* ================================================================= */}
        {/* PAGE 5: ULTIMATE 1-PAGE CONSONANT MASTER SHEET (총정리 + 비법서)  */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          {/* Master Sheet Header */}
          <div className="rounded-2xl border-2 border-slate-900 bg-gradient-to-r from-amber-50 via-rose-50 to-indigo-50 px-3 py-2 print:py-1.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-9 h-10 bg-white border-2 border-slate-900 rounded-xl flex items-center justify-center shrink-0">
                <RedShoesJollamanLogoSvg className="w-7 h-9" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[9px] font-black mb-0.5">
                  <span>ULTIMATE 1-PAGE MASTER SHEET</span>
                  <span>·</span>
                  <span>ㄱ ~ ㅎ (14자 완전 정복)</span>
                </div>
                <h2 className="font-game text-base sm:text-xl text-slate-900 leading-tight font-normal">
                  한 장으로 끝내는 한국어 기본자음 총정리 &amp; 발음 비법!
                </h2>
              </div>
            </div>
            <div className="text-[9.5px] font-bold text-slate-700 bg-white border-2 border-slate-900 rounded-xl px-2.5 py-1 text-right">
              <div>🔊 Tap any card to listen!</div>
              <div className="text-[#DC2626] font-black">Kids to Adults · One-Glance Reference</div>
            </div>
          </div>

          {/* 14 Compact Comic Cards (Big Consonant + J-man Scene ONLY — 4x4 Grid) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 print:gap-1">
            {KOREAN_CONSONANTS.map((item) => {
              const extra = CONSONANT_EXTRAS[item.char];
              const w0 = item.words[0];
              const nameRom = romanizeKorean(item.name);

              return (
                <button
                  key={item.char}
                  type="button"
                  onClick={() => speakWord(`${item.name}, ${item.ttsSoundCue}, ${w0.word}`)}
                  title={`${item.char} (${item.name}) · ${w0.word} 듣기`}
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
                      <span className="mt-0.5 text-[9.5px] font-black text-slate-900 leading-none">
                        {item.name}
                      </span>
                      {showRomanization && (
                        <span className="text-[7.5px] font-bold text-slate-500 leading-tight">
                          ({nameRom})
                        </span>
                      )}
                      <span
                        className="mt-0.5 px-1 py-0.5 rounded-full text-[7.5px] font-black text-white leading-none whitespace-nowrap"
                        style={{ backgroundColor: item.color }}
                      >
                        [{item.soundCue}]
                      </span>
                    </div>

                    <div className="col-span-7 flex flex-col justify-between gap-0.5">
                      <JmanMiniComicScene item={item} size="mini" />
                      <div className="text-[8.5px] font-extrabold text-slate-800 truncate px-0.5">
                        {w0.emoji} {w0.word} <span className="text-slate-500 font-bold">· {w0.meaning}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Fill remaining 2 slots of 4x4 grid with Interactive Ga-Na-Da-Ra Chant Card */}
            <div className="col-span-2 rounded-xl border-2 border-slate-900 bg-slate-900 text-white p-2 print:p-1.5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-black text-amber-300">
                  🎵 가나다라 순서 14음절 (Tap to Hear All 14!)
                </span>
                <span className="text-[8.5px] font-bold text-sky-300">
                  Base vowel +ㅏ [a]
                </span>
              </div>
              <button
                type="button"
                onClick={() => speakWord('가 나 다 라 마 바 사 아 자 차 카 타 파 하')}
                className="my-0.5 text-left font-game text-sm sm:text-base tracking-wide text-white hover:text-amber-200 cursor-pointer leading-snug"
              >
                가 · 나 · 다 · 라 · 마 · 바 · 사 · 아 · 자 · 차 · 카 · 타 · 파 · 하
              </button>
              <div className="text-[8.5px] font-bold text-slate-300 leading-tight">
                Sing like ABC! Learn this rhythm once and you can look up any Korean word in a dictionary!
              </div>
            </div>
          </div>

          {/* Moved Here: Power-Up Aspirated Twins (거센소리 짝꿍) + Tissue Test */}
          <div className="rounded-xl border-2 border-slate-900 bg-amber-50 p-2 print:p-1.5">
            <div className="flex items-center justify-between mb-1 flex-wrap gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                💨 Power-Up Twins! (거센소리 짝꿍) — Add 1 stroke = Strong puff of air!
              </span>
              <span className="text-[9.5px] font-bold text-rose-700">
                🧻 Tissue Test: Hold a tissue in front of your mouth—it must FLY on ㅋ·ㅌ·ㅍ·ㅊ!
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-1.5">
              {ASPIRATED_TWINS.map((tw, idx) => (
                <button
                  key={tw.plain}
                  type="button"
                  onClick={() =>
                    speakWord(
                      `${CONSONANT_EXTRAS[tw.plain].sampleSyl}, ${CONSONANT_EXTRAS[tw.strong].sampleSyl}`
                    )
                  }
                  className={`bg-white border-2 rounded-lg px-1.5 py-1 text-center cursor-pointer hover:bg-slate-50 ${
                    idx === 4 ? 'col-span-2 sm:col-span-1 print:col-span-1' : ''
                  }`}
                  style={{ borderColor: tw.color }}
                >
                  <div className="flex items-center justify-center gap-1 font-game text-sm sm:text-base leading-none">
                    <span className="text-slate-700">{tw.plain}</span>
                    <span className="text-xs text-slate-400">➔</span>
                    <span style={{ color: tw.color }}>{tw.strong}</span>
                  </div>
                  <div className="text-[8.5px] font-bold text-slate-600 leading-tight mt-0.5">
                    [{tw.plainSound}] → [{tw.strongSound}]
                  </div>
                  <div className="text-[8px] font-extrabold text-amber-700">{tw.tip}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Expert Foreign-Learner Pronunciation & Memory Guide (4 Cards, 2x2) */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            {/* Tip 1: Why [g/k], [d/t], [b/p]? (Initial vs Final Unexploded Stop) */}
            <div className="rounded-xl border-2 border-slate-900 bg-sky-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  1️⃣ 왜 소리가 2개일까? (Start vs. End Sound!)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-sky-700 text-white text-[8px] font-black">
                  #1 Confusing!
                </span>
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                At the <strong className="text-sky-800">START</strong> of a syllable, sound flows softly (<em>g, d, b, j</em>).
                At the <strong className="text-rose-700">END (받침)</strong>, Korean <strong>closes &amp; freezes</strong> the mouth with NO air puff (<em>k, t, p</em>)!
              </p>
              <div className="grid grid-cols-3 gap-1 text-[8.5px] font-extrabold text-center">
                <div className="bg-white border border-sky-300 rounded px-1 py-0.5">
                  ㄱ: <strong>가</strong>방 (<strong>g</strong>a) vs 국 (gu<strong>k</strong>)
                </div>
                <div className="bg-white border border-sky-300 rounded px-1 py-0.5">
                  ㄷ: <strong>다</strong>리 (<strong>d</strong>a) vs 곧 (go<strong>t</strong>)
                </div>
                <div className="bg-white border border-sky-300 rounded px-1 py-0.5">
                  ㅂ: <strong>바</strong>다 (<strong>b</strong>a) vs 밥 (ba<strong>p</strong>)
                </div>
              </div>
            </div>

            {/* Tip 2: Magic Circle ㅇ & The ㄹ (R/L) Secret */}
            <div className="rounded-xl border-2 border-slate-900 bg-emerald-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  2️⃣ 투명 인간 ㅇ &amp; 혀 터치 ㄹ (Silent ㅇ &amp; R/L Tap)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-700 text-white text-[8px] font-black">
                  Must Know!
                </span>
              </div>
              <div className="text-[9px] font-bold text-slate-700 leading-snug space-y-0.5">
                <div>
                  • <strong className="text-blue-700">ㅇ (Magic Zero):</strong> Silent at the top/left (<strong>아기</strong> = [a-gi]),
                  ONLY sounds like <strong>&ldquo;-ng&rdquo;</strong> at the bottom (<strong>강</strong> = [ga<strong>ng</strong>], like <em>so<strong>ng</strong></em>)!
                </div>
                <div>
                  • <strong className="text-emerald-800">ㄹ (1-Tap R / Soft L):</strong> At start (<strong>라</strong>디오), flick tongue <strong>1 time</strong> like <em>&ldquo;wa<strong>t</strong>er&rdquo;</em> (NOT English R!). At bottom (<strong>달</strong>), touch roof like soft <strong>L</strong>!
                </div>
              </div>
            </div>

            {/* Tip 3: Top 3 Foreign Traps (No F/V/Z, ㅅ+ㅣ=SH, Plain vs Strong) */}
            <div className="rounded-xl border-2 border-slate-900 bg-rose-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  3️⃣ 외국인 단골 실수 TOP 3 (Avoid These Traps!)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[8px] font-black">
                  Pro Tips
                </span>
              </div>
              <div className="text-[9px] font-bold text-slate-700 leading-snug space-y-0.5">
                <div>
                  • <strong>No F · V · Z · TH in Korean!</strong> ㅍ = <strong>P</strong> (<em>피자 pi-ja</em>, not f!), ㅂ = <strong>B</strong> (<em>비디오 bi-di-o</em>, not v!).
                </div>
                <div>
                  • <strong>ㅅ turns into &ldquo;SH&rdquo; before ㅣ/ㅑ/ㅕ/ㅛ/ㅠ!</strong> 사 = [sa], but <strong>시 = [shi]</strong> (like <em>she</em>)!
                </div>
                <div>
                  • <strong>Plain ㄱ·ㄷ·ㅂ·ㅈ aren&apos;t heavy:</strong> Say them softly without forcing extra air—save the explosion for ㅋ·ㅌ·ㅍ·ㅊ!
                </div>
              </div>
            </div>

            {/* Tip 4: King Sejong's 5 Mouth Shapes (Science for Kids & Adults) */}
            <div className="rounded-xl border-2 border-slate-900 bg-violet-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  4️⃣ 세종대왕 입 모양 과학 (5 Mother Shapes = 14 Letters!)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-violet-700 text-white text-[8px] font-black">
                  5-Sec Memory
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1 text-center">
                {[
                  { ch: 'ㄱ', part: 'Throat', desc: '혀뿌리 막기', color: '#EF4444' },
                  { ch: 'ㄴ', part: 'Tongue Up', desc: '윗잇몸 터치', color: '#F97316' },
                  { ch: 'ㅁ', part: 'Square Lips', desc: '두 입술 닫기', color: '#10B981' },
                  { ch: 'ㅅ', part: 'Teeth Hiss', desc: '이 사이 바람', color: '#0EA5E9' },
                  { ch: 'ㅇ', part: 'Open Throat', desc: '동그란 목구멍', color: '#3B82F6' },
                ].map((m) => (
                  <div
                    key={m.ch}
                    className="bg-white border rounded-lg p-1 flex flex-col items-center justify-center"
                    style={{ borderColor: m.color }}
                  >
                    <span className="font-game text-base leading-none" style={{ color: m.color }}>
                      {m.ch}
                    </span>
                    <span className="text-[7.5px] font-black text-slate-800 leading-tight mt-0.5">
                      {m.part}
                    </span>
                    <span className="text-[7px] font-bold text-slate-500 leading-tight">
                      {m.desc}
                    </span>
                  </div>
                ))}
              </div>
              <div className="text-[8.5px] font-bold text-slate-700 leading-tight">
                ✨ <strong>Every Hangul consonant is a mini picture of your mouth!</strong> Master these 5, add strokes → all 14 unlocked!
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={5} />
        </section>
      </div>
    </div>
  );
};
