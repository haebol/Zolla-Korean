import React, { useState } from 'react';
import { KOREAN_VOWELS, VowelItem } from './JollamanVowelSimulation';
import {
  CartoonHeartSvg,
  ComicImpactBurstSvg,
  ComicSquidSvg,
  ComicUfoSvg,
  CuteCryingBabyJollamanSvg,
  DizzyStarOrbitSvg,
  FieryBaseballSvg,
  GiantFloorFishbowlSvg,
  GiantYoyoSvg,
  JollamanCharacterSvg,
  NineTailFoxSvg,
  PictureBookSvg,
  SheetGhostSvg,
  TeethMonsterSvg,
} from './JollamanSprites';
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

interface VowelWorksheetViewProps {
  onClose: () => void;
}

interface VowelWorksheetExtra {
  enGag: string;
  sfx: string;
  strokes: string;
  mouthTip: string;
  gaSyl: string;
  pastelBg: string;
  sceneTheme: 'house' | 'flood' | 'ink' | 'night' | 'haunted';
}

const VOWEL_EXTRAS: Record<string, VowelWorksheetExtra> = {
  ㅏ: {
    enGag: 'WAHH! Nonstop crying baby makes Dad tear up!',
    sfx: '으앙~! WAHH!',
    strokes: '2 strokes',
    mouthTip: 'Open wide: "Ah!" (bright right-side stroke)',
    gaSyl: '가',
    pastelBg: '#FDF2F8',
    sceneTheme: 'house',
  },
  ㅑ: {
    enGag: 'CRASH! Fiery baseball blasts through J-man!',
    sfx: '깡!! CRASH!',
    strokes: '3 strokes',
    mouthTip: 'ㅏ + 1 extra bar = "Y + ah" = Ya!',
    gaSyl: '갸',
    pastelBg: '#FFF7ED',
    sceneTheme: 'house',
  },
  ㅓ: {
    enGag: 'SPLASH! Baby dives into fishbowl—house floods!',
    sfx: '풍덩! FLOOD!',
    strokes: '2 strokes',
    mouthTip: 'Relax jaw tall & oval: "eo" (like "uh/aw")',
    gaSyl: '거',
    pastelBg: '#F0F9FF',
    sceneTheme: 'flood',
  },
  ㅕ: {
    enGag: 'POOT! Leashed fox farts green gas—KO!',
    sfx: '뿡~! POOT!',
    strokes: '3 strokes',
    mouthTip: 'ㅓ + 1 extra bar = "Y + eo" = Yeo!',
    gaSyl: '겨',
    pastelBg: '#FFF7ED',
    sceneTheme: 'house',
  },
  ㅗ: {
    enGag: 'SQUIRT! Book squid blasts pitch-black ink!',
    sfx: '푸쉭! INK!',
    strokes: '2 strokes',
    mouthTip: 'Round lips small like a circle: "Oh!"',
    gaSyl: '고',
    pastelBg: '#FAF5FF',
    sceneTheme: 'ink',
  },
  ㅛ: {
    enGag: 'BOING! Sofa baby snipes J-man with a yo-yo!',
    sfx: '휘익! BONK!',
    strokes: '3 strokes',
    mouthTip: 'ㅗ + 1 extra bar = "Y + o" = Yo!',
    gaSyl: '교',
    pastelBg: '#FFF1F2',
    sceneTheme: 'house',
  },
  ㅜ: {
    enGag: 'ZAP! Alien UFO beams ONLY Baby J-man away!',
    sfx: '삐비빅! BEAM!',
    strokes: '2 strokes',
    mouthTip: 'Push lips forward: "Oo!" (like "moon")',
    gaSyl: '구',
    pastelBg: '#ECFDF5',
    sceneTheme: 'night',
  },
  ㅠ: {
    enGag: 'BOO! Night ghost spooks J-man out cold!',
    sfx: '으악!! BOO!',
    strokes: '3 strokes',
    mouthTip: 'ㅜ + 1 extra bar = "Y + oo" = Yu ("you")',
    gaSyl: '규',
    pastelBg: '#EFF6FF',
    sceneTheme: 'night',
  },
  ㅡ: {
    enGag: 'CREEPY! Haunted house door makes J-man shiver!',
    sfx: '오들! BRRR!',
    strokes: '1 stroke',
    mouthTip: 'Flat line! Pull corners back, teeth shut: "eu"',
    gaSyl: '그',
    pastelBg: '#F1F5F9',
    sceneTheme: 'haunted',
  },
  ㅣ: {
    enGag: 'HYAH! Flying kick wins—happy Baby reunion!',
    sfx: '이단차기! HUG!',
    strokes: '1 stroke',
    mouthTip: 'Big cheese smile: "Ee!" (like "tree")',
    gaSyl: '기',
    pastelBg: '#F0FDF4',
    sceneTheme: 'haunted',
  },
};

const MATCH_QUIZ_ITEMS = [
  { char: 'ㅏ', clueEn: 'Nonstop crying baby!', clueKo: '아기 울음 육아 눈물!', answerNum: 1 },
  { char: 'ㅑ', clueEn: 'Fiery baseball belly hole!', clueKo: '불꽃 야구공 배 관통!', answerNum: 2 },
  { char: 'ㅓ', clueEn: 'Fishbowl flood disaster!', clueKo: '어항 풍덩 거실 물바다!', answerNum: 3 },
  { char: 'ㅗ', clueEn: 'Book squid ink blast!', clueKo: '그림책 오징어 먹물!', answerNum: 4 },
  { char: 'ㅜ', clueEn: 'UFO beams Baby away!', clueKo: '우주선 아기 납치!', answerNum: 5 },
  { char: 'ㅣ', clueEn: 'Flying kick & Baby hug!', clueKo: '이단차기 후 아기 포옹!', answerNum: 6 },
];

const MATCH_RIGHT_ORDER = ['ㅗ', 'ㅏ', 'ㅜ', 'ㅣ', 'ㅑ', 'ㅓ'];

const FILL_VOWEL_QUIZ = [
  { emoji: '👶', missingSyl: '아', restWord: '기', fullWord: '아기', meaning: 'baby', color: '#EC4899' },
  { emoji: '⚾', missingSyl: '야', restWord: '구공', fullWord: '야구공', meaning: 'baseball', color: '#F97316' },
  { emoji: '🐠', missingSyl: '어', restWord: '항', fullWord: '어항', meaning: 'fishbowl', color: '#0EA5E9' },
  { emoji: '🦊', missingSyl: '여', restWord: '우', fullWord: '여우', meaning: 'fox', color: '#EA580C' },
  { emoji: '🦆', missingSyl: '오', restWord: '리', fullWord: '오리', meaning: 'duck', color: '#9333EA' },
  { emoji: '🪀', missingSyl: '요', restWord: '리사', fullWord: '요리사', meaning: 'chef', color: '#F43F5E' },
  { emoji: '🥛', missingSyl: '우', restWord: '유', fullWord: '우유', meaning: 'milk', color: '#10B981' },
  { emoji: '🚀', missingSyl: '유', restWord: '리', fullWord: '유리', meaning: 'glass', color: '#3B82F6' },
  { emoji: '🍚', missingSyl: '으', restWord: '악', fullWord: '으악', meaning: 'scream!', color: '#475569' },
  { emoji: '🦷', missingSyl: '이', restWord: '불', fullWord: '이불', meaning: 'blanket', color: '#16A34A' },
  { emoji: '🦁', missingSyl: '사', prefix: '', restWord: '자', fullWord: '사자', meaning: 'lion', color: '#DB2777' },
  { emoji: '🍇', missingSyl: '포', prefix: '', restWord: '도', fullWord: '포도', meaning: 'grape', color: '#7C3AED' },
];

const Y_POWER_PAIRS = [
  { plain: 'ㅏ', plainSound: 'a', yChar: 'ㅑ', ySound: 'ya', color: '#EC4899', rule: '+1 right' },
  { plain: 'ㅓ', plainSound: 'eo', yChar: 'ㅕ', ySound: 'yeo', color: '#0EA5E9', rule: '+1 left' },
  { plain: 'ㅗ', plainSound: 'o', yChar: 'ㅛ', ySound: 'yo', color: '#9333EA', rule: '+1 up' },
  { plain: 'ㅜ', plainSound: 'u', yChar: 'ㅠ', ySound: 'yu', color: '#10B981', rule: '+1 down' },
  { plain: 'ㅡ', plainSound: 'eu (flat)', yChar: 'ㅣ', ySound: 'i (tall)', color: '#16A34A', rule: 'Earth & Man' },
];

const JmanVowelMiniScene: React.FC<{
  item: VowelItem;
  size?: 'normal' | 'compact' | 'mini';
}> = ({ item, size = 'normal' }) => {
  const extra = VOWEL_EXTRAS[item.char];
  const isNight = extra.sceneTheme === 'night' || extra.sceneTheme === 'haunted';
  const isInk = extra.sceneTheme === 'ink';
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
      style={{
        borderColor: item.color,
        backgroundColor: isNight ? '#0F172A' : isInk ? '#1E293B' : extra.pastelBg,
      }}
      aria-hidden="true"
    >
      {isNight ? (
        <>
          <rect x="0" y="84" width="220" height="28" fill="#1E293B" />
          <circle cx="192" cy="18" r="10" fill="#FEF08A" opacity="0.9" />
          <circle cx="32" cy="20" r="1.8" fill="#FFFFFF" />
          <circle cx="96" cy="14" r="1.5" fill="#FDE047" />
          <circle cx="152" cy="26" r="1.8" fill="#FFFFFF" />
        </>
      ) : isInk ? (
        <>
          <rect x="0" y="84" width="220" height="28" fill="#334155" />
          <circle cx="72" cy="36" r="26" fill="#0F172A" opacity="0.55" />
          <circle cx="122" cy="54" r="22" fill="#020617" opacity="0.6" />
        </>
      ) : (
        <>
          <rect x="0" y="0" width="220" height="84" fill={extra.pastelBg} />
          <rect x="0" y="84" width="220" height="28" fill="#FDE68A" opacity="0.55" />
          <line x1="0" y1="84" x2="220" y2="84" stroke="#F59E0B" strokeWidth="1.8" />
        </>
      )}

      {item.char === 'ㅏ' && (
        <>
          <g transform="translate(68, 66) scale(0.84)">
            <JollamanCharacterSvg faceMode="parentTeary" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅏ" />
          </g>
          <path d="M58 26 Q62 34 58 38 Q54 34 58 26 Z" fill="#38BDF8" />
          <g transform="translate(152, 74) scale(0.95)">
            <CuteCryingBabyJollamanSvg walkTime={0.2} crying={true} />
          </g>
        </>
      )}

      {item.char === 'ㅑ' && (
        <>
          <g transform="translate(56, 66) scale(0.82)">
            <JollamanCharacterSvg faceMode="dizzy" isWalking={false} legSwing={0} armSwing={0} stomachHole={true} walkTime={0.2} activeChar="ㅑ" />
          </g>
          <g transform="translate(56, 22) scale(0.68)">
            <DizzyStarOrbitSvg walkTime={0.4} />
          </g>
          <g transform="translate(114, 58) scale(0.65)">
            <FieryBaseballSvg walkTime={0.3} />
          </g>
          <g transform="translate(88, 52) scale(0.42)">
            <ComicImpactBurstSvg />
          </g>
          <g transform="translate(174, 74) scale(0.86)">
            <CuteCryingBabyJollamanSvg walkTime={0.2} crying={false} />
          </g>
        </>
      )}

      {item.char === 'ㅓ' && (
        <>
          <rect x="0" y="54" width="220" height="58" fill="#38BDF8" opacity="0.45" />
          <g transform="translate(54, 56) scale(0.8)">
            <JollamanCharacterSvg faceMode="headClutch" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅓ" />
          </g>
          <g transform="translate(152, 66) scale(0.62)">
            <GiantFloorFishbowlSvg walkTime={0.3} splashing={true} hideGoldfish={false} />
          </g>
          <g transform="translate(148, 52) scale(0.75)">
            <CuteCryingBabyJollamanSvg walkTime={0.3} crying={false} />
          </g>
        </>
      )}

      {item.char === 'ㅕ' && (
        <>
          <g transform="translate(54, 86) rotate(-90) scale(0.76)">
            <JollamanCharacterSvg faceMode="greenPoison" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅕ" />
          </g>
          <circle cx="84" cy="60" r="10" fill="#84CC16" opacity="0.65" />
          <circle cx="96" cy="52" r="7" fill="#65A30D" opacity="0.65" />
          <g transform="translate(132, 70) scale(0.66)">
            <NineTailFoxSvg farting={true} walkTime={0.3} showCollar={true} />
          </g>
          <g transform="translate(186, 76) scale(0.78)">
            <CuteCryingBabyJollamanSvg walkTime={0.2} crying={false} />
          </g>
        </>
      )}

      {item.char === 'ㅗ' && (
        <>
          <g transform="translate(54, 66) scale(0.82)">
            <JollamanCharacterSvg faceMode="inked" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅗ" />
          </g>
          <g transform="translate(142, 86) scale(0.6)">
            <PictureBookSvg />
          </g>
          <g transform="translate(136, 48) scale(0.62)">
            <ComicSquidSvg walkTime={0.3} spraying={true} />
          </g>
          <g transform="translate(184, 76) scale(0.78)">
            <CuteCryingBabyJollamanSvg walkTime={0.2} crying={false} />
          </g>
        </>
      )}

      {item.char === 'ㅛ' && (
        <>
          <rect x="148" y="64" width="54" height="22" rx="5" fill="#F43F5E" stroke="#0F172A" strokeWidth="2" />
          <g transform="translate(175, 50) scale(0.76)">
            <CuteCryingBabyJollamanSvg walkTime={0.2} crying={false} />
          </g>
          <line x1="162" y1="54" x2="96" y2="56" stroke="#E11D48" strokeWidth="2.5" />
          <g transform="translate(96, 56) scale(0.55)">
            <GiantYoyoSvg />
          </g>
          <g transform="translate(50, 56) rotate(-55) scale(0.74)">
            <JollamanCharacterSvg faceMode="dizzy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅛ" />
          </g>
        </>
      )}

      {item.char === 'ㅜ' && (
        <>
          <g transform="translate(56, 66) scale(0.82)">
            <JollamanCharacterSvg faceMode="headClutch" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅜ" />
          </g>
          <g transform="translate(152, 26) scale(0.58)">
            <ComicUfoSvg beamOn={true} />
          </g>
          <g transform="translate(152, 66) scale(0.76)">
            <CuteCryingBabyJollamanSvg walkTime={0.3} crying={true} />
          </g>
        </>
      )}

      {item.char === 'ㅠ' && (
        <>
          <g transform="translate(64, 58) scale(0.74)">
            <SheetGhostSvg walkTime={0.3} />
          </g>
          <g transform="translate(148, 86) rotate(90) scale(0.74)">
            <JollamanCharacterSvg faceMode="fainted" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅠ" />
          </g>
          <text x="148" y="34" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FACC15">
            아기야ㅠㅠ
          </text>
        </>
      )}

      {item.char === 'ㅡ' && (
        <>
          <rect x="130" y="18" width="76" height="68" fill="#1E293B" stroke="#475569" strokeWidth="2" />
          <polygon points="134,84 166,22 198,84" fill="#0F172A" />
          <text x="167" y="58" textAnchor="middle" fontSize="18" fontWeight="900" fill="#94A3B8">
            ?
          </text>
          <g transform="translate(68, 64) scale(0.84)">
            <JollamanCharacterSvg faceMode="jellyMelt" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅡ" />
          </g>
        </>
      )}

      {item.char === 'ㅣ' && (
        <>
          <g transform="translate(52, 56) rotate(-18) scale(0.75)">
            <JollamanCharacterSvg faceMode="happy" isWalking={false} legSwing={24} armSwing={-20} walkTime={0.2} activeChar="ㅣ" />
          </g>
          <g transform="translate(104, 46) scale(0.45)">
            <ComicImpactBurstSvg />
          </g>
          <g transform="translate(136, 58) scale(0.55)">
            <TeethMonsterSvg jawOpenDeg={26} walkTime={0.2} shatterProgress={0.1} />
          </g>
          <g transform="translate(184, 74) scale(0.76)">
            <CuteCryingBabyJollamanSvg walkTime={0.2} crying={false} />
          </g>
          <g transform="translate(184, 42) scale(0.65)">
            <CartoonHeartSvg size={1} color="#EF4444" />
          </g>
        </>
      )}

      <g transform="translate(6, 6)">
        <rect x="0" y="0" width="84" height="17" rx="4" fill="#FFFFFF" stroke={item.color} strokeWidth="1.6" />
        <text x="42" y="12" textAnchor="middle" fontSize="9" fontWeight="900" fill={item.color}>
          {extra.sfx}
        </text>
      </g>
    </svg>
  );
};

export const VowelWorksheetView: React.FC<VowelWorksheetViewProps> = ({ onClose }) => {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const part1 = KOREAN_VOWELS.slice(0, 6); // ㅏ ~ ㅛ (Page 1: 3x2)
  const part2 = KOREAN_VOWELS.slice(6, 10); // ㅜ ~ ㅣ (Page 2: 2x2)

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderVowelCard = (item: VowelItem) => {
    const extra = VOWEL_EXTRAS[item.char];
    const bareRom = romanizeKorean(item.sound);
    const gaRom = romanizeKorean(extra.gaSyl);

    return (
      <div
        key={item.char}
        className="rounded-xl border-2 bg-white p-2.5 print:p-1.5 flex flex-col justify-between gap-1.5 print:gap-1 break-inside-avoid"
        style={{ borderColor: item.color }}
      >
        {/* Top Row: Square Vowel Badge + Comic Scene */}
        <div className="grid grid-cols-12 gap-2 print:gap-1.5 items-stretch">
          <button
            type="button"
            onClick={() => speakWord(`${item.sound}, ${item.triggerWord}`)}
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
              ㅇ+{item.char}={item.sound}
            </span>
            {showRomanization && (
              <span
                className="mt-1 print:mt-0.5 px-1.5 py-0.5 rounded-full text-[9px] print:text-[8px] font-black text-white whitespace-nowrap"
                style={{ backgroundColor: item.color }}
              >
                [{bareRom}]
              </span>
            )}
          </button>

          <div className="col-span-8 flex flex-col gap-1 print:gap-0.5">
            <JmanVowelMiniScene item={item} />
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

        {/* Middle Row: Tracing Boxes + ㄱ Combo */}
        <div className="flex items-center justify-between gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 print:py-0.5">
          <div className="flex items-center gap-1">
            <span
              className="w-7 h-7 print:w-[22px] print:h-[22px] rounded border-2 flex items-center justify-center font-game text-lg print:text-sm bg-white"
              style={{ borderColor: item.color, color: item.color }}
            >
              {item.char}
            </span>
            <span className="w-7 h-7 print:w-[22px] print:h-[22px] rounded border border-dashed border-slate-400 flex items-center justify-center font-game text-lg print:text-sm text-slate-300 bg-white">
              {item.char}
            </span>
            <span
              className="w-7 h-7 print:w-[22px] print:h-[22px] rounded border-2 flex items-center justify-center font-game text-lg print:text-sm bg-amber-50"
              style={{ borderColor: item.color, color: item.color }}
            >
              {item.sound}
            </span>
            <span className="w-7 h-7 print:w-[22px] print:h-[22px] rounded border border-dashed border-slate-400 flex items-center justify-center font-game text-lg print:text-sm text-slate-300 bg-white">
              {item.sound}
            </span>
            <span className="w-7 h-7 print:w-[22px] print:h-[22px] rounded border border-dashed border-slate-400 bg-white" />
          </div>
          <div className="text-right leading-tight shrink-0">
            <div className="text-[10px] print:text-[9px] font-black text-slate-800 whitespace-nowrap">
              ㄱ + {item.char} ={' '}
              <span className="font-game text-sm print:text-xs" style={{ color: item.color }}>
                {extra.gaSyl}
              </span>
            </div>
            {showRomanization && (
              <div className="text-[8.5px] print:text-[7.5px] font-mono-num font-bold text-slate-500 whitespace-nowrap">
                [{gaRom}] · {extra.strokes}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Row: 3 Vocabulary Words + Mouth Tip */}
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
            <span>👄</span>
            <span className="truncate">{extra.mouthTip}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-slate-100 print:bg-white text-slate-900 font-body pb-12 print:pb-0">
      <WorksheetTopControls
        title="2. 기본모음 컬러 학습지"
        pageBadge="A4 5쪽"
        subtitle="모음·단어를 누르면 발음이 재생돼요!"
        showRomanization={showRomanization}
        onToggleRomanization={() => setShowRomanization((v) => !v)}
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
        onClose={onClose}
      />

      <div className="max-w-[820px] mx-auto px-2 sm:px-4 pt-4 sm:pt-6 print:p-0 space-y-6 print:space-y-0">
        {/* PAGE 1: Cover Header + 6 Vowels (ㅏ ~ ㅛ, 3x2) */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetCoverHeader
            title="J-man한글 · 모음 나라 육아 대소동!"
            subtitle="Hangul Vowels Comic Workbook — Survive Baby J-man & Master 10 Korean Vowels!"
            gradientClass="from-pink-50 via-amber-50 to-purple-50"
            hpLabel="Dad HP:"
            mascot={
              <svg viewBox="-28 -36 56 64" className="w-9 h-10" aria-hidden="true">
                <g transform="translate(0, 8)">
                  <CuteCryingBabyJollamanSvg walkTime={0.2} crying={false} />
                </g>
              </svg>
            }
          />

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5 content-between">
            {part1.map((item) => renderVowelCard(item))}
          </div>

          <WorksheetFooter pageNum={1} totalPages={5} />
        </section>

        {/* PAGE 2: Remaining 4 Vowels (ㅜ ~ ㅣ, 2x2, No Subhead) */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2.5 print:gap-2">
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 print:gap-2 content-start">
            {part2.map((item) => renderVowelCard(item))}
          </div>

          {/* Interactive Placement Mini Reference to balance bottom whitespace cleanly */}
          <div className="mt-auto rounded-2xl border-2 border-slate-900 bg-gradient-to-r from-indigo-50 via-pink-50 to-emerald-50 p-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-black text-slate-900">
                🧱 Vertical vs. Horizontal Block Placement (모음 자리 약속!)
              </div>
              <div className="text-[9.5px] font-bold text-slate-700 mt-0.5">
                Tall vowels (<strong className="text-pink-600">ㅏ ㅑ ㅓ ㅕ ㅣ</strong>) stand{' '}
                <strong>beside</strong> the consonant (가, 나), while flat vowels (
                <strong className="text-emerald-700">ㅗ ㅛ ㅜ ㅠ ㅡ</strong>) sit{' '}
                <strong>under</strong> it (고, 누, 그)!
              </div>
            </div>
            <div className="flex items-center gap-2 font-game text-base">
              <span className="px-2.5 py-1 rounded-lg bg-white border-2 border-pink-400 text-pink-700">
                ㄱ + ㅏ = 가
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white border-2 border-emerald-500 text-emerald-700">
                ㄱ + ㅗ = 고
              </span>
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={5} />
        </section>

        {/* PAGE 3: Battle Missions 1 & 2 */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3.5 print:gap-2.5">
          <WorksheetMasthead
            badge="VOWEL MISSIONS · 1"
            badgeColorClass="bg-pink-600"
            title="아기 J-man 구출 모음 퀴즈!"
            scoreTotal={26}
            gradientClass="from-pink-50 via-amber-50 to-emerald-50"
          />

          {/* MISSION 1: Widened right-column matching */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 flex flex-col gap-2.5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-game text-sm sm:text-base text-slate-900 font-normal break-keep">
                🎯 Mission 1. 무슨 모음 사건일까요? (Draw a line to match!)
              </h3>
              <span className="text-[10px] font-bold text-rose-600 whitespace-nowrap shrink-0 mt-0.5">
                6 points
              </span>
            </div>

            <div className="grid grid-cols-12 gap-2 sm:gap-3 print:gap-3 items-stretch">
              <div className="col-span-7 sm:col-span-6 print:col-span-6 flex flex-col justify-between gap-2">
                {MATCH_QUIZ_ITEMS.map((m) => {
                  const item = KOREAN_VOWELS.find((v) => v.char === m.char)!;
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
                        <JmanVowelMiniScene item={item} size="compact" />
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

              <div className="hidden sm:flex print:flex col-span-2 flex-col items-center justify-center text-center text-[10px] font-bold text-slate-400">
                <span>✏️</span>
                <span>Draw</span>
                <span>Lines!</span>
                <span>↔</span>
              </div>

              <div className="col-span-5 sm:col-span-4 print:col-span-4 flex flex-col justify-between gap-3 py-1">
                {MATCH_RIGHT_ORDER.map((ch) => {
                  const item = KOREAN_VOWELS.find((v) => v.char === ch)!;
                  const extra = VOWEL_EXTRAS[ch];
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => speakWord(`${item.sound}, ${item.triggerWord}`)}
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
                          {item.sound} [{romanizeKorean(item.sound)}]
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

          {/* MISSION 2: Syllable Fusion Lab (ㅇ + Vowel & ㄱ + Vowel) */}
          <div className="mt-auto rounded-2xl border-2 border-slate-900 bg-sky-50/60 p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-sm sm:text-base text-slate-900 font-normal">
                🧪 Mission 2. 자음 + 모음 합체! (Combine silent ㅇ &amp; ㄱ with all 10 vowels!)
              </h3>
              <span className="text-[10px] font-bold text-sky-700">20 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-1.5">
              {KOREAN_VOWELS.map((item, idx) => {
                const rom = romanizeKorean(item.sound);
                const isEx = idx === 0;
                return (
                  <button
                    key={`o-${item.char}`}
                    type="button"
                    onClick={() => speakWord(item.sound)}
                    className="rounded-lg border-2 bg-white px-2 py-1.5 flex items-center justify-between gap-1 cursor-pointer hover:bg-slate-50"
                    style={{ borderColor: item.color }}
                  >
                    <div className="text-left leading-tight">
                      <div className="text-[11px] font-black text-slate-800">
                        ㅇ+<span style={{ color: item.color }}>{item.char}</span>
                      </div>
                      {showRomanization && (
                        <div className="text-[8.5px] font-mono-num font-bold text-slate-500">
                          [{rom}]
                        </div>
                      )}
                    </div>
                    <span
                      className={`w-8 h-8 rounded border-2 flex items-center justify-center font-game text-lg ${
                        isEx ? 'bg-amber-50 border-solid' : 'bg-slate-50 border-dashed border-slate-400'
                      }`}
                      style={isEx ? { borderColor: item.color, color: item.color } : undefined}
                    >
                      {isEx ? item.sound : ''}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-1.5">
              {KOREAN_VOWELS.map((item, idx) => {
                const syl = VOWEL_EXTRAS[item.char].gaSyl;
                const rom = romanizeKorean(syl);
                const isEx = idx === 0;
                return (
                  <button
                    key={`g-${item.char}`}
                    type="button"
                    onClick={() => speakWord(syl)}
                    className="rounded-lg border-2 bg-white px-2 py-1.5 flex items-center justify-between gap-1 cursor-pointer hover:bg-slate-50"
                    style={{ borderColor: item.color }}
                  >
                    <div className="text-left leading-tight">
                      <div className="text-[11px] font-black text-slate-800">
                        ㄱ+<span style={{ color: item.color }}>{item.char}</span>
                      </div>
                      {showRomanization && (
                        <div className="text-[8.5px] font-mono-num font-bold text-slate-500">
                          [{rom}]
                        </div>
                      )}
                    </div>
                    <span
                      className={`w-8 h-8 rounded border-2 flex items-center justify-center font-game text-lg ${
                        isEx ? 'bg-amber-50 border-solid' : 'bg-slate-50 border-dashed border-slate-400'
                      }`}
                      style={isEx ? { borderColor: item.color, color: item.color } : undefined}
                    >
                      {isEx ? syl : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={5} />
        </section>

        {/* PAGE 4: Mission 3 (Doubled to 12 items!) + Cut-Outs + Certificate + Key */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <div className="rounded-2xl border-2 border-slate-900 bg-rose-50/50 p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-game text-sm sm:text-base text-slate-900 font-normal">
                🧩 Mission 3. 빈칸에 알맞은 첫 글자를 써 보세요! (Write the missing vowel syllable!)
              </h3>
              <span className="text-[10px] font-bold text-rose-600 whitespace-nowrap shrink-0">
                12 points
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
              {FILL_VOWEL_QUIZ.map((q) => (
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

          {/* 10 Cut-Out Mini Flashcards */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✂️ 오려 쓰는 졸라맨 모음 포카 10장! (Cut-Out Vowel Flashcards)
              </h3>
              <span className="text-[10px] font-bold text-slate-500">
                Pair with Consonant cards to build real Korean syllables!
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-1.5">
              {KOREAN_VOWELS.map((item) => {
                const w0 = item.words[0];
                const extra = VOWEL_EXTRAS[item.char];
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => speakWord(`${item.sound}, ${w0.word}`)}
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
                      {item.sound} [{romanizeKorean(item.sound)}]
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

          {/* Happy Reunion Certificate */}
          <div className="rounded-2xl border-2 border-slate-900 bg-gradient-to-r from-pink-50 via-amber-50 to-emerald-50 p-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <svg viewBox="-32 -65 64 122" className="w-9 h-12 shrink-0" aria-hidden="true">
                <JollamanCharacterSvg faceMode="happy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅣ" />
              </svg>
              <div>
                <div className="text-[10px] font-black text-pink-700">🏆 HAPPY REUNION CERTIFICATE</div>
                <div className="font-game text-base text-slate-900 leading-tight">
                  I Rescued Baby J-man &amp; Mastered All 10 Hangul Vowels!
                </div>
                <div className="text-[10px] font-bold text-slate-600">
                  기본모음 ㅏ ~ ㅣ 마스터 완료! Next Stop: Double Consonants (쌍자음 ㄲ~ㅉ)!
                </div>
              </div>
            </div>
            <svg viewBox="-32 -42 64 72" className="w-10 h-12 shrink-0" aria-hidden="true">
              <CuteCryingBabyJollamanSvg walkTime={0.2} crying={false} />
            </svg>
          </div>

          {showAnswers && (
            <WorksheetAnswerKey
              mission1="1(Baby)→ㅏ · 2(Baseball)→ㅑ · 3(Fishbowl)→ㅓ · 4(Squid)→ㅗ · 5(UFO)→ㅜ · 6(Teeth Monster)→ㅣ"
              mission2="아·야·어·여·오·요·우·유·으·이 / 가·갸·거·겨·고·교·구·규·그·기"
              mission3="아기 · 야구공 · 어항 · 여우 · 오리 · 요리사 · 우유 · 유리 · 으악 · 이불 · 사자 · 포도"
            />
          )}

          <WorksheetFooter pageNum={4} totalPages={5} />
        </section>

        {/* PAGE 5: ULTIMATE 1-PAGE VOWEL MASTER SHEET (총정리 + 외국인 비법서) */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetMasterHeader
            badge="ㅏ ~ ㅣ (10자 완전 정복)"
            title="한 장으로 끝내는 한국어 기본모음 총정리 &amp; 발음 비법!"
            gradientClass="from-pink-50 via-amber-50 to-sky-50"
          />

          {/* 10 Compact Cards + 2-slot Chant Card (4x3 grid) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 print:gap-1">
            {KOREAN_VOWELS.map((item) => {
              const extra = VOWEL_EXTRAS[item.char];
              const w0 = item.words[0];
              return (
                <button
                  key={item.char}
                  type="button"
                  onClick={() => speakWord(`${item.sound}, ${w0.word}`)}
                  className="rounded-xl border-2 bg-white p-1.5 print:p-1 flex flex-col gap-1 text-left cursor-pointer hover:bg-slate-50 transition-colors break-inside-avoid"
                  style={{ borderColor: item.color }}
                >
                  <div className="grid grid-cols-12 gap-1 items-stretch">
                    <div
                      className="col-span-5 rounded-md p-1 flex flex-col items-center justify-center text-center"
                      style={{ backgroundColor: extra.pastelBg }}
                    >
                      <span className="font-game text-2xl print:text-[21px] leading-none font-normal" style={{ color: item.color }}>
                        {item.char}
                      </span>
                      <span className="mt-0.5 text-[9.5px] font-black text-slate-900 leading-none">
                        {item.sound}
                      </span>
                      {showRomanization && (
                        <span
                          className="mt-0.5 px-1 py-0.5 rounded-full text-[7.5px] font-black text-white leading-none whitespace-nowrap"
                          style={{ backgroundColor: item.color }}
                        >
                          [{romanizeKorean(item.sound)}]
                        </span>
                      )}
                    </div>
                    <div className="col-span-7 flex flex-col justify-between gap-0.5">
                      <JmanVowelMiniScene item={item} size="mini" />
                      <div className="text-[8.5px] font-extrabold text-slate-800 truncate px-0.5">
                        {w0.emoji} {w0.word} <span className="text-slate-500 font-bold">· {w0.meaning}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            <div className="col-span-2 rounded-xl border-2 border-slate-900 bg-slate-900 text-white p-2 print:p-1.5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-black text-amber-300">
                  🎵 아야어여오요우유으이 10모음 챈트 (Tap to Hear!)
                </span>
                <span className="text-[8.5px] font-bold text-pink-300">All 10 Basic Vowels</span>
              </div>
              <button
                type="button"
                onClick={() => speakWord('아 야 어 여 오 요 우 유 으 이')}
                className="my-0.5 text-left font-game text-sm sm:text-base tracking-wide text-white hover:text-amber-200 cursor-pointer leading-snug"
              >
                아 · 야 · 어 · 여 · 오 · 요 · 우 · 유 · 으 · 이
              </button>
              <div className="text-[8.5px] font-bold text-slate-300 leading-tight">
                Sing all 10 vowels in order! Every Korean syllable MUST contain at least one vowel.
              </div>
            </div>
          </div>

          {/* Moved Here: Y-Power Formula */}
          <div className="rounded-xl border-2 border-slate-900 bg-amber-50 p-2 print:p-1.5">
            <div className="flex items-center justify-between mb-1 flex-wrap gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                ⚡ Y-Power Formula! (+1 막대 = 앞에 Y 소리 추가!)
              </span>
              <span className="text-[9.5px] font-bold text-rose-700">
                Cheonjiin Secret: Sky(·) · Earth(ㅡ) · Human(ㅣ)!
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-1.5">
              {Y_POWER_PAIRS.map((pair, idx) => (
                <button
                  key={pair.plain}
                  type="button"
                  onClick={() => speakWord(`아, 야, 어, 여, 오, 요, 우, 유, 으, 이`)}
                  className={`bg-white border-2 rounded-lg px-1.5 py-1 text-center cursor-pointer hover:bg-slate-50 ${
                    idx === 4 ? 'col-span-2 sm:col-span-1 print:col-span-1' : ''
                  }`}
                  style={{ borderColor: pair.color }}
                >
                  <div className="flex items-center justify-center gap-1 font-game text-sm sm:text-base leading-none">
                    <span className="text-slate-700">{pair.plain}</span>
                    <span className="text-xs text-slate-400">➔</span>
                    <span style={{ color: pair.color }}>{pair.yChar}</span>
                  </div>
                  <div className="text-[8.5px] font-bold text-slate-600 leading-tight mt-0.5">
                    [{pair.plainSound}] → [{pair.ySound}]
                  </div>
                  <div className="text-[8px] font-extrabold text-amber-700">{pair.rule}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Expert Foreign-Learner Vowel Mastery Guide (2x2) */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            <div className="rounded-xl border-2 border-slate-900 bg-sky-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  1️⃣ ㅓ [eo] vs ㅗ [o] — The #1 Foreign Learner Trap!
                </span>
                <span className="px-1.5 py-0.5 rounded bg-sky-700 text-white text-[8px] font-black">
                  Mouth Shape
                </span>
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                • <strong className="text-sky-800">ㅓ [eo]:</strong> Keep lips <strong>RELAXED</strong> (not round!), drop jaw like <em>&ldquo;s<strong>aw</strong>&rdquo; / &ldquo;<strong>uh</strong>&rdquo;</em>.<br />
                • <strong className="text-purple-700">ㅗ [o]:</strong> Push lips into a <strong>TIGHT small circle</strong> like blowing a kiss!
              </p>
              <div className="grid grid-cols-2 gap-1 text-[8.5px] font-extrabold text-center">
                <div className="bg-white border border-sky-300 rounded px-1 py-0.5">
                  커피 (<strong>keo</strong>-pi = coffee)
                </div>
                <div className="bg-white border border-purple-300 rounded px-1 py-0.5">
                  코끼리 (<strong>ko</strong>-kki-ri = elephant)
                </div>
              </div>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-emerald-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  2️⃣ &ldquo;Flat Smile&rdquo; ㅡ [eu] vs ㅜ [u]
                </span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-700 text-white text-[8px] font-black">
                  Unique Sound!
                </span>
              </div>
              <div className="text-[9px] font-bold text-slate-700 leading-snug space-y-0.5">
                <div>
                  • <strong className="text-slate-900">ㅡ [eu]</strong> has NO exact English vowel! Put teeth together, pull mouth corners sideways like a <strong>flat robot smile</strong>, and hum!
                </div>
                <div>
                  • <strong>Loanword Secret:</strong> Koreans add <strong>ㅡ</strong> after stray consonants: <em><strong>스</strong>트<strong>레</strong>스 (stress), 아이<strong>스</strong>크림 (ice cream)</em>!
                </div>
              </div>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-rose-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  3️⃣ 어디에 붙을까? (Right vs. Bottom Placement!)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[8px] font-black">
                  Reading Rule
                </span>
              </div>
              <div className="text-[9px] font-bold text-slate-700 leading-snug space-y-0.5">
                <div>
                  • <strong className="text-rose-700">Standing / Vertical (ㅏㅑㅓㅕㅣ):</strong> Always sit to the <strong>RIGHT</strong> of the consonant (<strong>나, 서, 기</strong>).
                </div>
                <div>
                  • <strong className="text-emerald-700">Lying / Horizontal (ㅗㅛㅜㅠㅡ):</strong> Always sit <strong>BELOW</strong> the consonant (<strong>소, 우, 그</strong>).
                </div>
                <div>
                  • <strong>Silent ㅇ Starter:</strong> A vowel can NEVER float alone — put silent <strong>ㅇ</strong> on top/left!
                </div>
              </div>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-violet-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  4️⃣ 천지인 (天地人): Sky · Earth · Human Philosophy!
                </span>
                <span className="px-1.5 py-0.5 rounded bg-violet-700 text-white text-[8px] font-black">
                  5-Sec Logic
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1 text-center">
                <div className="bg-white border border-amber-400 rounded-lg p-1">
                  <div className="font-game text-base text-amber-600 leading-none">· (하늘)</div>
                  <div className="text-[8px] font-black text-slate-800 mt-0.5">Sun / Dot</div>
                  <div className="text-[7px] font-bold text-slate-500">Short stroke!</div>
                </div>
                <div className="bg-white border border-emerald-500 rounded-lg p-1">
                  <div className="font-game text-base text-emerald-700 leading-none">ㅡ (땅)</div>
                  <div className="text-[8px] font-black text-slate-800 mt-0.5">Flat Earth</div>
                  <div className="text-[7px] font-bold text-slate-500">ㅗ · ㅜ · ㅡ</div>
                </div>
                <div className="bg-white border border-pink-500 rounded-lg p-1">
                  <div className="font-game text-base text-pink-600 leading-none">ㅣ (사람)</div>
                  <div className="text-[8px] font-black text-slate-800 mt-0.5">Standing Human</div>
                  <div className="text-[7px] font-bold text-slate-500">ㅏ · ㅓ · ㅣ</div>
                </div>
              </div>
              <div className="text-[8.5px] font-bold text-slate-700 leading-tight">
                ✨ Dot above Earth = Bright <strong>ㅗ</strong>, below = Dark <strong>ㅜ</strong>; right of Human = Bright <strong>ㅏ</strong>, left = Dark <strong>ㅓ</strong>!
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={5} />
        </section>
      </div>
    </div>
  );
};
