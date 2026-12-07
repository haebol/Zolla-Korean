import React, { useState } from 'react';
import { COMPOUND_VOWELS, CompoundVowelItem } from './JollamanCompoundVowelSimulation';
import { JollamanCharacterSvg } from './JollamanSprites';
import {
  AppleTreeSvg,
  BeachLoungeBenchSvg,
  FloatingHeartsSvg,
  FrogSvg,
  GirlfriendJollamanSvg,
  HillChickenSvg,
  KneelingProposeJollamanSvg,
  MagicRideCloudSvg,
  MischievousMonkeySvg,
  PondSplashLegsSvg,
  RedAppleSvg,
  RedCrabSvg,
  RingBoxSparkleSvg,
  RollingEggSvg,
  SeatedCoffeeJollamanSvg,
  SupermanCapeSvg,
  SwirlingTornadoSvg,
  TallMonkeyTreeSvg,
  TeaTableAndChairsSvg,
  UpsideDownGroundLegsSvg,
  WeddingHallDecorSvg,
  WhySpeechBubbleSvg,
  WordBulletStreamSvg,
  YellowBananaSvg,
} from './JollamanSprites4';
import {
  WorksheetAnswerKey,
  WorksheetCoverHeader,
  WorksheetFooter,
  WorksheetMasterHeader,
  WorksheetMasthead,
  WorksheetTopControls,
} from './WorksheetShared';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { playCutePop, speakKorean } from '../utils/audio';

interface CompoundVowelWorksheetViewProps {
  onClose: () => void;
}

interface CompoundExtra {
  formula: string;
  enGag: string;
  sfx: string;
  strokes: string;
  tip: string;
  gaSyl: string;
  pastelBg: string;
  words: { word: string; emoji: string; meaning: string }[];
}

const COMPOUND_EXTRAS: Record<string, CompoundExtra> = {
  ㅐ: {
    formula: 'ㅏ + ㅣ',
    enGag: 'Frog tongue whips J-man into the pond!',
    sfx: '풍덩! SPLASH!',
    strokes: '3 strokes',
    tip: 'Slightly wider jaw than ㅔ ("eh/ae")',
    gaSyl: '개',
    pastelBg: '#F0FDF4',
    words: [
      { word: '개구리', emoji: '🐸', meaning: 'frog' },
      { word: '개', emoji: '🐶', meaning: 'dog' },
      { word: '배', emoji: '🍐', meaning: 'pear / boat' },
    ],
  },
  ㅒ: {
    formula: 'ㅑ + ㅣ',
    enGag: 'Girlfriend fires nonstop "yae-gi" bullets!',
    sfx: '따다다! CHAT!',
    strokes: '4 strokes',
    tip: 'Y + ㅐ = "yae" (rare outside 얘기)',
    gaSyl: '걔',
    pastelBg: '#FDF2F8',
    words: [
      { word: '얘기', emoji: '💬', meaning: 'story / talk' },
      { word: '얘', emoji: '🧒', meaning: 'this kid' },
      { word: '걔', emoji: '🧑', meaning: 'that kid' },
    ],
  },
  ㅔ: {
    formula: 'ㅓ + ㅣ',
    enGag: 'Crab pinches J-man! Girlfriend saves him!',
    sfx: '집게! PINCH!',
    strokes: '3 strokes',
    tip: 'Modern speech: sounds close to ㅐ ("eh")',
    gaSyl: '게',
    pastelBg: '#FEF2F2',
    words: [
      { word: '게', emoji: '🦀', meaning: 'crab' },
      { word: '세수', emoji: '🧼', meaning: 'wash face' },
      { word: '네모', emoji: '🟦', meaning: 'square' },
    ],
  },
  ㅖ: {
    formula: 'ㅕ + ㅣ',
    enGag: '10 rolling eggs! Girlfriend shoos the hen!',
    sfx: '와장창! EGG!',
    strokes: '4 strokes',
    tip: 'Y + ㅔ = "ye" (like 예 = yes!)',
    gaSyl: '계',
    pastelBg: '#FFFBEB',
    words: [
      { word: '계란', emoji: '🥚', meaning: 'egg' },
      { word: '예쁘다', emoji: '🌸', meaning: 'pretty' },
      { word: '시계', emoji: '⌚', meaning: 'watch / clock' },
    ],
  },
  ㅘ: {
    formula: 'ㅗ + ㅏ',
    enGag: 'J-man picks a sweet red apple for her!',
    sfx: '두근! SWEET!',
    strokes: '4 strokes',
    tip: 'Fast glide "o + a" = "wa!" (Bright + Bright)',
    gaSyl: '과',
    pastelBg: '#FEF2F2',
    words: [
      { word: '사과', emoji: '🍎', meaning: 'apple' },
      { word: '과자', emoji: '🍪', meaning: 'snack' },
      { word: '화산', emoji: '🌋', meaning: 'volcano' },
    ],
  },
  ㅙ: {
    formula: 'ㅗ + ㅐ',
    enGag: 'Crying girlfriend slaps J-man—WHY?!',
    sfx: '짝! WHY?!',
    strokes: '5 strokes',
    tip: 'Sounds like "wae" (왜 = why?)',
    gaSyl: '괘',
    pastelBg: '#FDF2F8',
    words: [
      { word: '왜', emoji: '❓', meaning: 'why?' },
      { word: '돼지', emoji: '🐷', meaning: 'pig' },
      { word: '괜찮아', emoji: '👌', meaning: "it's okay" },
    ],
  },
  ㅚ: {
    formula: 'ㅗ + ㅣ',
    enGag: 'Giant tornado drops J-man headfirst!',
    sfx: '휘이잉! SPIN!',
    strokes: '3 strokes',
    tip: 'Modern Korean: pronounced like "we/weh"!',
    gaSyl: '괴',
    pastelBg: '#F0F9FF',
    words: [
      { word: '회오리', emoji: '🌪️', meaning: 'tornado' },
      { word: '외국', emoji: '🌍', meaning: 'abroad' },
      { word: '괴물', emoji: '👾', meaning: 'monster' },
    ],
  },
  ㅝ: {
    formula: 'ㅜ + ㅓ',
    enGag: 'Monkey throws bananas—Super J-man rescues!',
    sfx: '슈퍼맨! POW!',
    strokes: '4 strokes',
    tip: 'Fast glide "u + eo" = "wo!" (Dark + Dark)',
    gaSyl: '궈',
    pastelBg: '#EFF6FF',
    words: [
      { word: '원숭이', emoji: '🐒', meaning: 'monkey' },
      { word: '더워요', emoji: '🥵', meaning: "it's hot" },
      { word: '샤워', emoji: '🚿', meaning: 'shower' },
    ],
  },
  ㅞ: {
    formula: 'ㅜ + ㅔ',
    enGag: 'Flower wedding hall! Kneeling ring proposal!',
    sfx: '청혼! RING!',
    strokes: '5 strokes',
    tip: 'Sounds just like ㅙ & ㅚ ("we/weh")!',
    gaSyl: '궤',
    pastelBg: '#FFF1F2',
    words: [
      { word: '웨딩', emoji: '💍', meaning: 'wedding' },
      { word: '스웨터', emoji: '🧶', meaning: 'sweater' },
      { word: '웨이터', emoji: '🍽️', meaning: 'waiter' },
    ],
  },
  ㅟ: {
    formula: 'ㅜ + ㅣ',
    enGag: 'Newlyweds ride a fluffy cloud straight UP!',
    sfx: '두둥실! UP!',
    strokes: '3 strokes',
    tip: 'Fast glide "u + i" = "wi" ("we")',
    gaSyl: '귀',
    pastelBg: '#ECFEFF',
    words: [
      { word: '위', emoji: '⬆️', meaning: 'up / top' },
      { word: '가위', emoji: '✂️', meaning: 'scissors' },
      { word: '귀', emoji: '👂', meaning: 'ear' },
    ],
  },
  ㅢ: {
    formula: 'ㅡ + ㅣ',
    enGag: 'Cozy tea chairs & warm coffee happy end!',
    sfx: '찰랑~ COZY!',
    strokes: '2 strokes',
    tip: 'Glide "eu + i" (first syllable) / "i" / "e" (particle)',
    gaSyl: '긔',
    pastelBg: '#ECFDF5',
    words: [
      { word: '의자', emoji: '🪑', meaning: 'chair' },
      { word: '의사', emoji: '🩺', meaning: 'doctor' },
      { word: '여의도', emoji: '🏙️', meaning: 'Yeouido' },
    ],
  },
};

const FORMULA_TWINS = [
  { formula: 'ㅗ + ㅏ', result: 'ㅘ', sound: 'wa', color: '#DC2626', tip: 'Bright + Bright' },
  { formula: 'ㅜ + ㅓ', result: 'ㅝ', sound: 'wo', color: '#0284C7', tip: 'Dark + Dark' },
  { formula: 'ㅗ+ㅐ / ㅗ+ㅣ / ㅜ+ㅔ', result: 'ㅙ · ㅚ · ㅞ', sound: 'wae / oe / we', color: '#DB2777', tip: 'Sound Cousins!' },
  { formula: 'ㅡ + ㅣ', result: 'ㅢ', sound: 'ui', color: '#059669', tip: 'Flat + Tall' },
];

const MATCH_QUIZ_ITEMS = [
  { char: 'ㅐ', clueEn: 'Frog tongue into pond!', clueKo: '개구리 혀 연못 풍덩!', answerNum: 1 },
  { char: 'ㅔ', clueEn: 'Crab pinch & tube rescue!', clueKo: '꽃게 습격 여친 구출!', answerNum: 2 },
  { char: 'ㅘ', clueEn: 'Red apple gift!', clueKo: '빨간 사과 달콤 선물!', answerNum: 3 },
  { char: 'ㅙ', clueEn: 'Tearful slap—WHY?!', clueKo: '눈물 따귀 "왜?!"', answerNum: 4 },
  { char: 'ㅝ', clueEn: 'Monkey & Super J-man!', clueKo: '원숭이 바나나 슈퍼 구출!', answerNum: 5 },
  { char: 'ㅢ', clueEn: 'Tea table coffee end!', clueKo: '티테이블 따뜻한 커피!', answerNum: 6 },
];

const MATCH_RIGHT_ORDER = ['ㅘ', 'ㅐ', 'ㅢ', 'ㅔ', 'ㅝ', 'ㅙ'];

const FILL_COMPOUND_QUIZ: {
  emoji: string;
  prefix: string;
  suffix: string;
  fullWord: string;
  meaning: string;
  color: string;
}[] = [
  { emoji: '🐸', prefix: '', suffix: '구리', fullWord: '개구리', meaning: 'frog', color: '#16A34A' },
  { emoji: '💬', prefix: '', suffix: '기', fullWord: '얘기', meaning: 'story / talk', color: '#EC4899' },
  { emoji: '🦀', prefix: '', suffix: '', fullWord: '게', meaning: 'crab', color: '#EF4444' },
  { emoji: '🥚', prefix: '', suffix: '란', fullWord: '계란', meaning: 'egg', color: '#F59E0B' },
  { emoji: '🍎', prefix: '사', suffix: '', fullWord: '사과', meaning: 'apple', color: '#DC2626' },
  { emoji: '🐷', prefix: '', suffix: '지', fullWord: '돼지', meaning: 'pig', color: '#DB2777' },
  { emoji: '🌍', prefix: '', suffix: '국', fullWord: '외국', meaning: 'abroad', color: '#0284C7' },
  { emoji: '🐒', prefix: '', suffix: '숭이', fullWord: '원숭이', meaning: 'monkey', color: '#2563EB' },
  { emoji: '💍', prefix: '', suffix: '딩', fullWord: '웨딩', meaning: 'wedding', color: '#E11D48' },
  { emoji: '✂️', prefix: '가', suffix: '', fullWord: '가위', meaning: 'scissors', color: '#0891B2' },
  { emoji: '🪑', prefix: '', suffix: '자', fullWord: '의자', meaning: 'chair', color: '#059669' },
  { emoji: '⌚', prefix: '시', suffix: '', fullWord: '시계', meaning: 'clock', color: '#7C3AED' },
];

const JmanCompoundMiniScene: React.FC<{
  item: CompoundVowelItem;
  size?: 'normal' | 'compact' | 'mini';
}> = ({ item, size = 'normal' }) => {
  const extra = COMPOUND_EXTRAS[item.char];
  const heightClass =
    size === 'mini'
      ? 'h-[50px] print:h-[40px]'
      : size === 'compact'
      ? 'h-20 print:h-[58px]'
      : 'h-[80px] print:h-[56px]';

  return (
    <svg
      viewBox="0 0 220 112"
      className={`w-full ${heightClass} rounded-lg border-2 select-none overflow-hidden`}
      style={{ borderColor: item.color, backgroundColor: extra.pastelBg }}
      aria-hidden="true"
    >
      <rect x="0" y="0" width="220" height="84" fill={extra.pastelBg} />
      <rect x="0" y="84" width="220" height="28" fill="#BBF7D0" opacity="0.55" />
      <line x1="0" y1="84" x2="220" y2="84" stroke="#16A34A" strokeWidth="1.6" />

      {item.char === 'ㅐ' && (
        <>
          <g transform="translate(132, 74) scale(0.85)">
            <FrogSvg mouthOpen={true} facing={-1} />
          </g>
          <path d="M116 66 Q90 60 76 68" fill="none" stroke="#F43F5E" strokeWidth="3.5" strokeLinecap="round" />
          <g transform="translate(-432, -166) scale(0.7)">
            <PondSplashLegsSvg walkTime={0.3} activeSplash={true} />
          </g>
        </>
      )}

      {item.char === 'ㅒ' && (
        <>
          <g transform="translate(52, 68) scale(0.78)">
            <JollamanCharacterSvg faceMode="dizzy" isWalking={false} legSwing={-8} armSwing={8} walkTime={0.2} activeChar="ㅒ" />
          </g>
          <g transform="translate(154, 68) scale(0.62)">
            <WordBulletStreamSvg walkTime={0.28} active={true} />
          </g>
          <g transform="translate(168, 68) scale(0.78)">
            <GirlfriendJollamanSvg walkTime={0.2} pose="chatter" facing={-1} />
          </g>
        </>
      )}

      {item.char === 'ㅔ' && (
        <>
          <rect x="0" y="76" width="220" height="36" fill="#FDE68A" />
          <g transform="translate(64, 82) scale(0.55)">
            <BeachLoungeBenchSvg />
          </g>
          <g transform="translate(62, 66) scale(0.76)">
            <JollamanCharacterSvg faceMode="panic" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅔ" />
          </g>
          <g transform="translate(124, 76) scale(0.65)">
            <RedCrabSvg walkTime={0.3} grabbing={true} />
          </g>
          <g transform="translate(174, 66) scale(0.78)">
            <GirlfriendJollamanSvg walkTime={0.2} pose="tubeSwing" facing={-1} />
          </g>
        </>
      )}

      {item.char === 'ㅖ' && (
        <>
          <g transform="translate(148, 52) scale(0.45)">
            <HillChickenSvg laying={true} walkTime={0.3} />
          </g>
          <g transform="translate(96, 62) scale(0.52)">
            <RollingEggSvg rotDeg={25} />
          </g>
          <g transform="translate(58, 70) scale(0.76)">
            <JollamanCharacterSvg faceMode="dizzy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅖ" />
          </g>
          <g transform="translate(178, 66) scale(0.74)">
            <GirlfriendJollamanSvg walkTime={0.2} pose="shock" facing={-1} />
          </g>
        </>
      )}

      {item.char === 'ㅘ' && (
        <>
          <g transform="translate(46, 86) scale(0.42)">
            <AppleTreeSvg />
          </g>
          <g transform="translate(90, 68) scale(0.78)">
            <JollamanCharacterSvg faceMode="happy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅘ" />
          </g>
          <g transform="translate(114, 58) scale(0.55)">
            <RedAppleSvg />
          </g>
          <g transform="translate(146, 68) scale(0.78)">
            <GirlfriendJollamanSvg walkTime={0.2} pose="happy" facing={-1} />
          </g>
          <g transform="translate(116, 36) scale(0.5)">
            <FloatingHeartsSvg walkTime={0.3} big={true} />
          </g>
        </>
      )}

      {item.char === 'ㅙ' && (
        <>
          <g transform="translate(70, 68) scale(0.78)">
            <JollamanCharacterSvg faceMode="panic" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅙ" />
          </g>
          <g transform="translate(76, 36) scale(0.52)">
            <WhySpeechBubbleSvg />
          </g>
          <g transform="translate(142, 68) scale(0.78)">
            <GirlfriendJollamanSvg walkTime={0.2} pose="slap" facing={-1} />
          </g>
        </>
      )}

      {item.char === 'ㅚ' && (
        <>
          <g transform="translate(78, 92) scale(0.5)">
            <SwirlingTornadoSvg walkTime={0.3} />
          </g>
          <g transform="translate(152, 86) scale(0.85)">
            <UpsideDownGroundLegsSvg walkTime={0.3} />
          </g>
        </>
      )}

      {item.char === 'ㅝ' && (
        <>
          <g transform="translate(44, 88) scale(0.38)">
            <TallMonkeyTreeSvg />
          </g>
          <g transform="translate(52, 42) scale(0.55)">
            <MischievousMonkeySvg walkTime={0.3} throwing={true} />
          </g>
          <g transform="translate(96, 54) scale(0.65)">
            <YellowBananaSvg rotDeg={25} />
          </g>
          <g transform="translate(132, 46) rotate(12) scale(0.72)">
            <SupermanCapeSvg walkTime={0.3} flying={true} />
            <JollamanCharacterSvg faceMode="happy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅝ" />
          </g>
          <g transform="translate(178, 68) scale(0.76)">
            <GirlfriendJollamanSvg walkTime={0.2} pose="happy" facing={-1} />
          </g>
        </>
      )}

      {item.char === 'ㅞ' && (
        <>
          <g transform="translate(110, 74) scale(0.45)">
            <WeddingHallDecorSvg />
          </g>
          <g transform="translate(86, 68) scale(0.78)">
            <KneelingProposeJollamanSvg />
          </g>
          <g transform="translate(114, 58) scale(0.55)">
            <RingBoxSparkleSvg />
          </g>
          <g transform="translate(142, 68) scale(0.78)">
            <GirlfriendJollamanSvg walkTime={0.2} pose="happy" facing={-1} bridalVeil={true} />
          </g>
        </>
      )}

      {item.char === 'ㅟ' && (
        <>
          <rect x="0" y="0" width="220" height="112" fill="#E0F2FE" />
          <g transform="translate(110, 68) scale(0.6)">
            <MagicRideCloudSvg walkTime={0.3} rising={true} />
          </g>
          <g transform="translate(94, 48) scale(0.68)">
            <JollamanCharacterSvg faceMode="happy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅟ" />
          </g>
          <g transform="translate(128, 48) scale(0.68)">
            <GirlfriendJollamanSvg walkTime={0.2} pose="happy" facing={-1} />
          </g>
        </>
      )}

      {item.char === 'ㅢ' && (
        <>
          <g transform="translate(112, 74) scale(0.52)">
            <TeaTableAndChairsSvg showTableCups={true} />
          </g>
          <g transform="translate(82, 68) scale(0.72)">
            <SeatedCoffeeJollamanSvg walkTime={0.3} />
          </g>
          <g transform="translate(142, 68) scale(0.72)">
            <GirlfriendJollamanSvg walkTime={0.2} pose="sitCoffee" facing={-1} />
          </g>
        </>
      )}

      {/* Comic SFX Badge */}
      <g transform="translate(6, 6)">
        <rect
          x="0"
          y="0"
          width="88"
          height="17"
          rx="4"
          fill="#FFFFFF"
          stroke={item.color}
          strokeWidth="1.6"
        />
        <text x="44" y="12" textAnchor="middle" fontSize="9" fontWeight="900" fill={item.color}>
          {extra.sfx}
        </text>
      </g>
    </svg>
  );
};

export const CompoundVowelWorksheetView: React.FC<CompoundVowelWorksheetViewProps> = ({
  onClose,
}) => {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const page1Items = COMPOUND_VOWELS.slice(0, 6); // ㅐ ㅒ ㅔ ㅖ ㅘ ㅙ (3x2)
  const page2Items = COMPOUND_VOWELS.slice(6, 11); // ㅚ ㅝ ㅞ ㅟ ㅢ (5 + 1 Complete Card = 3x2)
  const totalPages = 5;

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderCompoundCard = (item: CompoundVowelItem) => {
    const extra = COMPOUND_EXTRAS[item.char];
    const bareRom = romanizeKorean(item.sound);
    const gaRom = romanizeKorean(extra.gaSyl);

    return (
      <div
        key={item.char}
        className="rounded-xl border-2 bg-white p-2.5 print:p-1.5 flex flex-col justify-between gap-1.5 print:gap-1 break-inside-avoid"
        style={{ borderColor: item.color }}
      >
        {/* Top half: Square Badge + Comic Scene */}
        <div className="grid grid-cols-12 gap-2 print:gap-1.5 items-stretch">
          <button
            type="button"
            onClick={() => speakWord(`${item.sound}, ${item.triggerWord}`)}
            title="클릭해서 발음 듣기"
            className="col-span-4 rounded-lg p-1.5 print:p-1 flex flex-col items-center justify-center text-center cursor-pointer transition-transform active:scale-95"
            style={{ backgroundColor: extra.pastelBg }}
          >
            <span
              className="font-game text-[34px] print:text-[28px] leading-none font-normal"
              style={{ color: item.color }}
            >
              {item.char}
            </span>
            <span className="mt-1 text-[10px] font-black text-slate-900 leading-tight whitespace-nowrap">
              {extra.formula}
            </span>
            {showRomanization && (
              <span
                className="mt-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-black text-white whitespace-nowrap"
                style={{ backgroundColor: item.color }}
              >
                [{bareRom}]
              </span>
            )}
          </button>

          <div className="col-span-8 flex flex-col gap-1">
            <JmanCompoundMiniScene item={item} size="normal" />
            <div className="px-0.5">
              <p className="text-[10px] print:text-[8.5px] font-extrabold text-slate-900 leading-tight truncate">
                {item.gagSummary}
              </p>
              <p className="text-[9px] print:text-[8px] font-bold text-slate-600 leading-tight truncate">
                {extra.enGag}
              </p>
            </div>
          </div>
        </div>

        {/* Middle: Tracing Strip + ㄱ+V Formula */}
        <div className="flex items-center justify-between gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 print:py-0.5">
          <div className="flex items-center gap-1">
            <span
              className="w-6 h-6 print:w-5 print:h-5 rounded border-2 flex items-center justify-center font-game text-base print:text-sm bg-white"
              style={{ borderColor: item.color, color: item.color }}
            >
              {item.char}
            </span>
            <span className="w-6 h-6 print:w-5 print:h-5 rounded border border-dashed border-slate-400 flex items-center justify-center font-game text-base print:text-sm text-slate-300 bg-white">
              {item.char}
            </span>
            <span
              className="w-6 h-6 print:w-5 print:h-5 rounded border-2 flex items-center justify-center font-game text-base print:text-sm bg-amber-50"
              style={{ borderColor: item.color, color: item.color }}
            >
              {item.sound}
            </span>
            <span className="w-6 h-6 print:w-5 print:h-5 rounded border border-dashed border-slate-400 flex items-center justify-center font-game text-base print:text-sm text-slate-300 bg-white">
              {item.sound}
            </span>
          </div>
          <div className="text-right leading-tight">
            <div className="text-[10px] font-black text-slate-800 whitespace-nowrap">
              ㄱ+{item.char}={' '}
              <span className="font-game text-sm" style={{ color: item.color }}>
                {extra.gaSyl}
              </span>
            </div>
            {showRomanization && (
              <div className="text-[8.5px] font-mono-num font-bold text-slate-500">
                [{gaRom}] · {extra.strokes}
              </div>
            )}
          </div>
        </div>

        {/* Bottom: 3 Vocabulary Words + Tip */}
        <div className="grid grid-cols-3 gap-1">
          {extra.words.map((w, wi) => (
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
                  <div className="text-[8px] font-bold text-rose-600 truncate">
                    {romanizeKorean(w.word)}
                  </div>
                )}
                <div className="text-[8.5px] font-extrabold text-slate-700 truncate">
                  {w.meaning}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="text-[8.5px] font-bold text-slate-500 px-0.5 flex items-center gap-1 truncate">
          <span>💡</span>
          <span className="truncate">{extra.tip}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-slate-100 print:bg-white text-slate-900 font-body pb-12 print:pb-0">
      <WorksheetTopControls
        title="4. J-복합모음맨 컬러 학습지"
        pageBadge="5쪽 · 40자 완성!"
        subtitle="복합모음·단어를 누르면 원어민 발음이 재생돼요!"
        showRomanization={showRomanization}
        onToggleRomanization={() => setShowRomanization((v) => !v)}
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
        onClose={onClose}
      />

      <div className="max-w-[920px] mx-auto px-3 sm:px-4 pt-4 print:pt-0 print:px-0 flex flex-col gap-6 print:gap-0">
        {/* ================================================================= */}
        {/* PAGE 1: COVER + 6 CARDS (ㅐ ~ ㅙ) · 3 ROWS x 2 COLS               */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetCoverHeader
            title="4. J-복합모음맨 · 11 Compound Vowels!"
            subtitle="모음 + 모음 합체 공식 & 여친 데이트 고생 배틀! · 한글 40자 완전정복!"
            gradientClass="from-pink-50 via-amber-50 to-emerald-50"
            hpLabel="Love Meter:"
            hpIcons="💖 💖 💖 💖 💖"
            mascot={
              <svg viewBox="-34 -64 68 122" className="w-8 h-10" aria-hidden="true">
                <GirlfriendJollamanSvg walkTime={0.2} pose="happy" facing={1} />
              </svg>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            {page1Items.map((item) => renderCompoundCard(item))}
          </div>

          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* ================================================================= */}
        {/* PAGE 2: 5 CARDS (ㅚ ~ ㅢ) + 40/40 HANGUL MASTER BADGE (3x2)        */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            {page2Items.map((item) => renderCompoundCard(item))}

            {/* 6th slot fills 3x2 grid cleanly: 40/40 Hangul Building Blocks Complete! */}
            <div className="rounded-xl border-2 border-slate-900 bg-gradient-to-br from-amber-50 via-rose-50 to-sky-50 p-3 flex flex-col justify-between gap-2 break-inside-avoid">
              <div>
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[9px] font-black">
                  <span>🎉 HANGUL 40/40 MILESTONE</span>
                </div>
                <h3 className="font-game text-lg text-slate-900 mt-1 leading-tight font-normal">
                  한글 40자 블록 조립 완성!
                </h3>
                <p className="text-[10px] font-bold text-slate-600 mt-0.5">
                  Congratulations! With these 11 compound vowels, you unlocked ALL 40 Korean letters!
                </p>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-[10px] font-extrabold">
                <div className="bg-white border border-slate-300 rounded-lg p-1.5">
                  <span className="text-rose-600 font-black">14</span> 기본자음 (ㄱ~ㅎ)
                </div>
                <div className="bg-white border border-slate-300 rounded-lg p-1.5">
                  <span className="text-blue-600 font-black">10</span> 기본모음 (ㅏ~ㅣ)
                </div>
                <div className="bg-white border border-slate-300 rounded-lg p-1.5">
                  <span className="text-violet-600 font-black">5</span> 쌍자음 (ㄲ~ㅉ)
                </div>
                <div className="bg-white border border-amber-500 rounded-lg p-1.5">
                  <span className="text-amber-600 font-black">11</span> 복합모음 (ㅐ~ㅢ)
                </div>
              </div>
              <div className="text-[9.5px] font-black text-slate-800 bg-white border border-slate-900 rounded-lg px-2 py-1 text-center">
                14 + 10 + 5 + 11 = <span className="text-[#DC2626]">40 Letters Complete!</span>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* ================================================================= */}
        {/* PAGE 3: BATTLE MISSIONS 1 & 2 (MATCH + COMPOUND GLIDE BUILDER)    */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2.5">
          <WorksheetMasthead
            badge="FUN MISSIONS"
            badgeColorClass="bg-pink-600"
            title="데이트 배틀 미션 & 조합 공식 퀴즈!"
            scoreTotal={17}
            gradientClass="from-pink-50 via-amber-50 to-emerald-50"
          />

          {/* MISSION 1: Match 6 Comic Scenes (Widened right-side spacing!) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3.5 print:p-3 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                💘 Mission 1. 어떤 데이트 에피소드일까? (Draw a line to match!)
              </h3>
              <span className="text-[11px] font-extrabold text-pink-600">6 points</span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-stretch">
              {/* Left 6 Scenes */}
              <div className="col-span-6 flex flex-col gap-2">
                {MATCH_QUIZ_ITEMS.map((q) => {
                  const item = COMPOUND_VOWELS.find((c) => c.char === q.char)!;
                  return (
                    <div
                      key={q.char}
                      className="flex items-center gap-2 rounded-xl border-2 p-1.5 bg-slate-50/70"
                      style={{ borderColor: item.color }}
                    >
                      <span
                        className="w-6 h-6 rounded-full text-white text-xs font-black flex items-center justify-center shrink-0"
                        style={{ backgroundColor: item.color }}
                      >
                        {q.answerNum}
                      </span>
                      <div className="w-24 shrink-0">
                        <JmanCompoundMiniScene item={item} size="compact" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[10.5px] font-black text-slate-900 leading-tight">
                          {q.clueKo}
                        </div>
                        <div className="text-[9.5px] font-bold text-slate-600 leading-tight">
                          {q.clueEn}
                        </div>
                      </div>
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                    </div>
                  );
                })}
              </div>

              {/* Center Line Space */}
              <div className="col-span-2 flex flex-col items-center justify-center text-center text-[10px] font-bold text-slate-400">
                <span>✏️</span>
                <span>Draw</span>
                <span>Lines!</span>
                <span>↔</span>
              </div>

              {/* Right 6 Answers (Spread evenly!) */}
              <div className="col-span-4 flex flex-col justify-between gap-3 py-1">
                {MATCH_RIGHT_ORDER.map((ch) => {
                  const item = COMPOUND_VOWELS.find((c) => c.char === ch)!;
                  const extra = COMPOUND_EXTRAS[ch];
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => speakWord(`${item.sound}, ${item.triggerWord}`)}
                      className="flex items-center gap-2 rounded-xl border-2 border-slate-900 bg-white px-2.5 py-2.5 cursor-pointer hover:bg-slate-50 text-left"
                    >
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                      <span
                        className="font-game text-2xl leading-none font-normal w-8 text-center"
                        style={{ color: item.color }}
                      >
                        {ch}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-black text-slate-900 leading-tight">
                          {extra.formula}
                        </div>
                        <div className="text-[9px] font-bold text-slate-500 truncate">
                          [{romanizeKorean(item.sound)}] · {extra.sfx}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* MISSION 2: Build the Compound Vowel + Add ㄱ */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3.5 print:p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🧪 Mission 2. 두 모음을 합치고 ㄱ과 결합해 써 보세요! (Add Formula + ㄱ!)
              </h3>
              <span className="text-[11px] font-extrabold text-emerald-700">11 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-2">
              {COMPOUND_VOWELS.map((item) => {
                const extra = COMPOUND_EXTRAS[item.char];
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => speakWord(`${item.sound}, ${extra.gaSyl}`)}
                    className="rounded-xl border-2 border-slate-200 bg-slate-50/70 px-2 py-2 flex items-center justify-between gap-1 text-left cursor-pointer hover:border-slate-400"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-black text-slate-800">{extra.formula}</div>
                      <div className="text-[8.5px] font-bold text-slate-500">
                        ㄱ + {item.char}
                        {showRomanization ? ` [${romanizeKorean(extra.gaSyl)}]` : ''}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span
                        className="w-8 h-8 rounded-lg border-2 border-dashed bg-white flex items-center justify-center font-game text-sm"
                        style={{ borderColor: item.color, color: showAnswers ? item.color : 'transparent' }}
                      >
                        {showAnswers ? item.char : ''}
                      </span>
                      <span
                        className="w-8 h-8 rounded-lg border-2 border-dashed bg-amber-50/70 flex items-center justify-center font-game text-sm"
                        style={{ borderColor: item.color, color: showAnswers ? '#0F172A' : 'transparent' }}
                      >
                        {showAnswers ? extra.gaSyl : ''}
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* 12th bonus summary slot */}
              <div className="rounded-xl border-2 border-slate-900 bg-amber-50 px-2 py-2 flex flex-col justify-center text-center">
                <div className="text-[10px] font-black text-rose-700">💡 Speed Secret!</div>
                <div className="text-[9px] font-bold text-slate-700 leading-tight mt-0.5">
                  Say both vowels fast in 1 beat! <strong>ㅗ+ㅏ = 와!</strong>
                </div>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* ================================================================= */}
        {/* PAGE 4: MISSION 3 (12 WORDS) + 11 CUT-OUTS + CERT + ANSWER KEY    */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetMasthead
            badge="WORD QUIZ & CARDS"
            badgeColorClass="bg-amber-600"
            title="빈칸 단어 퀴즈 & 오려 쓰는 복합모음 포카 11장!"
            scoreTotal={12}
            gradientClass="from-amber-50 via-pink-50 to-sky-50"
          />

          {/* MISSION 3: 12 Fill-in-the-blank Words (Doubled!) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✏️ Mission 3. 그림을 보고 빈칸에 알맞은 글자를 써넣으세요! (Fill in the blank!)
              </h3>
              <span className="text-[11px] font-extrabold text-amber-700">12 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-2">
              {FILL_COMPOUND_QUIZ.map((q) => (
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
                      <span
                        className="w-6 h-6 rounded border-2 border-dashed flex items-center justify-center text-xs bg-slate-50 shrink-0"
                        style={{ borderColor: q.color }}
                      />
                      {q.suffix && <span className="truncate">{q.suffix}</span>}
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

          {/* Cut-Out Mini Flashcards (All 11 Compound Vowels!) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✂️ 오려 쓰는 복합모음 포카 11장! (Cut-Out Mini Flashcards)
              </h3>
              <span className="text-[10px] font-bold text-slate-500">
                Cut along dotted lines &amp; quiz a friend!
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 print:grid-cols-6 gap-1.5">
              {COMPOUND_VOWELS.map((item) => {
                const extra = COMPOUND_EXTRAS[item.char];
                const w0 = extra.words[0];
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => speakWord(`${item.sound}, ${w0.word}`)}
                    className="rounded-lg border-2 border-dashed p-1.5 print:p-1 flex flex-col items-center text-center cursor-pointer hover:opacity-90"
                    style={{ borderColor: item.color, backgroundColor: extra.pastelBg }}
                  >
                    <span
                      className="font-game text-2xl print:text-xl leading-none font-normal"
                      style={{ color: item.color }}
                    >
                      {item.char}
                    </span>
                    <span className="text-[8px] font-black text-slate-900 mt-0.5">
                      {extra.formula}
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

              {/* 12th Bonus Card to complete 6x2 grid */}
              <div className="rounded-lg border-2 border-slate-900 bg-slate-900 text-white p-1.5 flex flex-col items-center justify-center text-center">
                <span className="text-base leading-none">🎓</span>
                <span className="font-game text-sm text-amber-300 mt-0.5">40/40!</span>
                <span className="text-[8px] font-bold text-slate-300 leading-tight mt-0.5">
                  All Hangul Letters Unlocked!
                </span>
              </div>
            </div>
          </div>

          {/* Official Certificate Strip */}
          <div className="rounded-2xl border-2 border-slate-900 bg-gradient-to-r from-pink-50 via-yellow-50 to-emerald-50 p-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <svg viewBox="-34 -64 68 122" className="w-9 h-12 shrink-0" aria-hidden="true">
                <JollamanCharacterSvg faceMode="happy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅢ" />
              </svg>
              <div>
                <div className="text-[10px] font-black text-pink-700">
                  🏆 OFFICIAL HANGUL 40-LETTER GRADUATE CERTIFICATE
                </div>
                <div className="font-game text-base text-slate-900 leading-tight">
                  I Mastered All 11 Compound Vowels (ㅐ ~ ㅢ)!
                </div>
                <div className="text-[10px] font-bold text-slate-600">
                  이제 한국어 글자 40개(자음14+모음10+쌍자음5+복합모음11)를 모두 읽을 수 있어요!
                </div>
              </div>
            </div>
            <svg viewBox="-34 -64 68 122" className="w-9 h-12 shrink-0" aria-hidden="true">
              <GirlfriendJollamanSvg walkTime={0.2} pose="happy" facing={-1} />
            </svg>
          </div>

          {showAnswers && (
            <WorksheetAnswerKey
              mission1="1(개구리)→ㅐ · 2(꽃게)→ㅔ · 3(사과)→ㅘ · 4(따귀)→ㅙ · 5(원숭이)→ㅝ · 6(커피)→ㅢ"
              mission2="개(gae) · 걔(gyae) · 게(ge) · 계(gye) · 과(gwa) · 괘(gwae) · 괴(goe) · 궈(gwo) · 궤(gwe) · 귀(gwi) · 긔(gui)"
              mission3="개구리 · 얘기 · 게 · 계란 · 사과 · 돼지 · 외국 · 원숭이 · 웨딩 · 가위 · 의자 · 시계"
            />
          )}

          <WorksheetFooter pageNum={4} totalPages={totalPages} />
        </section>

        {/* ================================================================= */}
        {/* PAGE 5: ULTIMATE 1-PAGE COMPOUND VOWEL MASTER SHEET               */}
        {/* ================================================================= */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetMasterHeader
            badge="ㅐ ~ ㅢ (11자 완전 정복)"
            title="한 장으로 끝내는 한국어 복합모음 총정리 & 발음 비법!"
            gradientClass="from-pink-50 via-amber-50 to-emerald-50"
          />

          {/* 11 Compact Comic Cards + Interactive Chant Card in 4x3 Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 print:gap-1">
            {COMPOUND_VOWELS.map((item) => {
              const extra = COMPOUND_EXTRAS[item.char];
              const w0 = extra.words[0];
              const rom = romanizeKorean(item.sound);

              return (
                <button
                  key={item.char}
                  type="button"
                  onClick={() => speakWord(`${item.sound}, ${w0.word}`)}
                  title={`${item.char} (${extra.formula}) · ${w0.word} 듣기`}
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
                      <span className="mt-0.5 text-[8.5px] font-black text-slate-900 leading-none">
                        {extra.formula}
                      </span>
                      {showRomanization && (
                        <span
                          className="mt-0.5 px-1 py-0.5 rounded-full text-[7.5px] font-black text-white leading-none whitespace-nowrap"
                          style={{ backgroundColor: item.color }}
                        >
                          [{rom}]
                        </span>
                      )}
                    </div>

                    <div className="col-span-7 flex flex-col justify-between gap-0.5">
                      <JmanCompoundMiniScene item={item} size="mini" />
                      <div className="text-[8.5px] font-extrabold text-slate-800 truncate px-0.5">
                        {w0.emoji} {w0.word} <span className="text-slate-500 font-bold">· {w0.meaning}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            {/* 12th slot fills 4x3 grid: Interactive Chant */}
            <div className="rounded-xl border-2 border-slate-900 bg-slate-900 text-white p-2 print:p-1.5 flex flex-col justify-between">
              <div className="text-[9.5px] font-black text-amber-300 leading-tight">
                🎵 복합모음 11자 챈트! (Tap!)
              </div>
              <button
                type="button"
                onClick={() => speakWord('애 얘 에 예 와 왜 외 워 웨 위 의')}
                className="text-left font-game text-xs sm:text-sm text-white hover:text-amber-200 cursor-pointer leading-snug"
              >
                애·얘·에·예·와·왜·외·워·웨·위·의
              </button>
              <div className="text-[8px] font-bold text-slate-300 leading-tight">
                Glide two base vowels in 1 smooth beat!
              </div>
            </div>
          </div>

          {/* Moved Here: Compound Formula Twins Strip */}
          <div className="rounded-xl border-2 border-slate-900 bg-amber-50 p-2 print:p-1.5">
            <div className="flex items-center justify-between mb-1 flex-wrap gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                🧪 Compound Glide Twins! (모음 합체 4대 공식)
              </span>
              <span className="text-[9.5px] font-bold text-rose-700">
                Bright (ㅗ·ㅏ) pairs with Bright · Dark (ㅜ·ㅓ) pairs with Dark!
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
              {FORMULA_TWINS.map((tw) => (
                <div
                  key={tw.formula}
                  className="bg-white border-2 rounded-lg px-2 py-1 text-center"
                  style={{ borderColor: tw.color }}
                >
                  <div className="flex items-center justify-center gap-1 font-game text-sm leading-none">
                    <span className="text-slate-600 text-xs">{tw.formula}</span>
                    <span className="text-xs text-slate-400">➔</span>
                    <span style={{ color: tw.color }}>{tw.result}</span>
                  </div>
                  <div className="text-[8.5px] font-bold text-slate-600 mt-0.5">
                    [{tw.sound}] · <span className="text-slate-800">{tw.tip}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expert Foreign-Learner Mastery Guide (2x2) */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            <div className="rounded-xl border-2 border-slate-900 bg-pink-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  1️⃣ &ldquo;애(ㅐ) vs 에(ㅔ)&rdquo; 정말 다르게 발음하나요?
                </span>
                <span className="px-1.5 py-0.5 rounded bg-pink-600 text-white text-[8px] font-black">
                  #1 Relief!
                </span>
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                In modern spoken Korean, <strong className="text-pink-700">ㅐ and ㅔ sound almost identical</strong> (like <em>eh</em> in <em>&ldquo;bed&rdquo;</em>)!
                Native speakers even clarify aloud: <em>&ldquo;아이 애(ㅐ)? 어이 에(ㅔ)?&rdquo;</em> So memorize spelling by meaning (<strong>개</strong> dog vs <strong>게</strong> crab)!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-sky-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  2️⃣ 똑같은 소리 3형제: ㅙ · ㅚ · ㅞ!
                </span>
                <span className="px-1.5 py-0.5 rounded bg-sky-700 text-white text-[8px] font-black">
                  Big Shortcut!
                </span>
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Romanized <strong>[wae] · [oe] · [we]</strong>, yet <strong className="text-sky-800">ㅙ, ㅚ, and ㅞ sound almost alike</strong> in daily Seoul speech!
                Quick spelling clue: <strong>왜</strong> (Why?) &amp; <strong>돼지</strong> (Pig) use ㅙ; loanwords like <strong>웨딩</strong> (wedding) use ㅞ; <strong>외국</strong> (abroad) uses ㅚ!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-emerald-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  3️⃣ 카멜레온 모음 &ldquo;ㅢ&rdquo;의 3단 변신!
                </span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-700 text-white text-[8px] font-black">
                  3 Rules
                </span>
              </div>
              <div className="text-[9px] font-bold text-slate-700 leading-snug space-y-0.5">
                <div>• <strong>Word Start:</strong> Full glide <strong>[ui]</strong> — e.g. <strong>의사</strong> [ui-sa]</div>
                <div>• <strong>After Consonant / Mid-word:</strong> Spoken like <strong>[i]</strong> — e.g. <strong>희망</strong> [히망], <strong>편의점</strong> [펴니점]</div>
                <div>• <strong>Possessive &apos;s (조사 의):</strong> Spoken like <strong>[e]</strong> — e.g. <strong>나의 책</strong> [나에 책]</div>
              </div>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-amber-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  4️⃣ 절대 깨지지 않는 모음조화 (Vowel Harmony!)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-amber-600 text-white text-[8px] font-black">
                  Grammar Key
                </span>
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Notice how <strong>ㅗ + ㅏ = ㅘ</strong> (bright + bright), while <strong>ㅜ + ㅓ = ㅝ</strong> (dark + dark)? Never mix ㅗ+ㅓ or ㅜ+ㅏ!
                This exact rule later unlocks verb endings <strong>-아요</strong> vs <strong>-어요</strong> automatically!
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>
      </div>
    </div>
  );
};
