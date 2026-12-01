import React, { useState } from 'react';
import { JOLLAMAN3_ITEMS, Episode3Item } from './JollamanAdvancedSimulation';
import {
  CartoonHeartSvg,
  ComicImpactBurstSvg,
  DizzyStarOrbitSvg,
  JollamanCharacterSvg,
} from './JollamanSprites';
import {
  BuddyJollamanSvg,
  CapBoyJollamanSvg,
  CrowFlockSvg,
  CuteWalkingDogSvg,
  GarbageTruckSvg,
  KneelingDespairJollamanSvg,
  RibbonGirlJollamanSvg,
  SteamingPoopPileSvg,
} from './JollamanSprites3';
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

interface DoubleConsonantWorksheetViewProps {
  onClose: () => void;
}

interface DoubleWord {
  word: string;
  emoji: string;
  meaning: string;
}

interface DoubleWorksheetExtra {
  koGag: string;
  enGag: string;
  sfx: string;
  soundCue: string;
  ttsCue: string;
  strokes: string;
  tenseTip: string;
  plainChar: string;
  plainSyl: string;
  tenseSyl: string;
  pastelBg: string;
  words: DoubleWord[];
}

const DOUBLE_EXTRAS: Record<string, DoubleWorksheetExtra> = {
  ㄲ: {
    koGag: '노을 숲길에서 까마귀 떼가 머리를 콕콕 쪼아 뿔혹 발생!!',
    enGag: 'CAW! Angry crows peck J-man’s head into a bump!',
    sfx: '까악!! CAW!',
    soundCue: 'kk (tense)',
    ttsCue: '끄',
    strokes: '2 strokes',
    tenseTip: 'Twin ㄱ+ㄱ! Sharp "kk" with ZERO air puff',
    plainChar: 'ㄱ',
    plainSyl: '가',
    tenseSyl: '까',
    pastelBg: '#FEF2F2',
    words: [
      { word: '까마귀', emoji: '🐦‍⬛', meaning: 'crow' },
      { word: '꼬리', emoji: '🦊', meaning: 'tail' },
      { word: '꿈', emoji: '💭', meaning: 'dream' },
    ],
  },
  ㄸ: {
    koGag: '강아지가 남긴 똥을 모르고 걷던 J-man이 그대로 밟았다!!',
    enGag: 'SPLAT! Oblivious J-man steps right in dog poop!',
    sfx: '철퍽!! SPLAT!',
    soundCue: 'tt (tense)',
    ttsCue: '뜨',
    strokes: '4 strokes',
    tenseTip: 'Twin ㄷ+ㄷ! Crisp hard "tt" sound',
    plainChar: 'ㄷ',
    plainSyl: '다',
    tenseSyl: '따',
    pastelBg: '#FFFBEB',
    words: [
      { word: '똥', emoji: '💩', meaning: 'poop' },
      { word: '딸기', emoji: '🍓', meaning: 'strawberry' },
      { word: '땅콩', emoji: '🥜', meaning: 'peanut' },
    ],
  },
  ㅃ: {
    koGag: '리본 여자가 J-man 뺨을 때리고 모자 남에게 뽀뽀!! 멘붕!',
    enGag: 'SMACK & KISS! Slapped while she kisses another guy!',
    sfx: '쪽! SMACK!',
    soundCue: 'pp (tense)',
    ttsCue: '쁘',
    strokes: '8 strokes',
    tenseTip: 'Twin ㅂ+ㅂ! Pop lips tight: "pp" (no breath)',
    plainChar: 'ㅂ',
    plainSyl: '바',
    tenseSyl: '빠',
    pastelBg: '#FDF2F8',
    words: [
      { word: '뽀뽀', emoji: '💋', meaning: 'kiss' },
      { word: '빵', emoji: '🍞', meaning: 'bread' },
      { word: '뼈', emoji: '🦴', meaning: 'bone' },
    ],
  },
  ㅆ: {
    koGag: '쓰러진 J-man을 쓰레기차가 싣고 그대로 달려가버렸다!!',
    enGag: 'VROOM! Garbage truck scoops heartbroken J-man away!',
    sfx: '부릉~ VROOM!',
    soundCue: 'ss (hiss)',
    ttsCue: '쓰',
    strokes: '4 strokes',
    tenseTip: 'Twin ㅅ+ㅅ! Sharp snake hiss: "ss"!',
    plainChar: 'ㅅ',
    plainSyl: '사',
    tenseSyl: '싸',
    pastelBg: '#F0FDF4',
    words: [
      { word: '쓰레기차', emoji: '🚛', meaning: 'trash truck' },
      { word: '쌀', emoji: '🍚', meaning: 'rice' },
      { word: '씨앗', emoji: '🌱', meaning: 'seed' },
    ],
  },
  ㅉ: {
    koGag: '돌아온 트럭에서 내린 J-man을 짝꿍이 따뜻하게 안아준다!!',
    enGag: 'HUG! Best buddy comforts crying J-man at sunset!',
    sfx: '토닥! BUDDY!',
    soundCue: 'jj (tense)',
    ttsCue: '쯔',
    strokes: '4~6 strokes',
    tenseTip: 'Twin ㅈ+ㅈ! Bouncy tight "jj" sound',
    plainChar: 'ㅈ',
    plainSyl: '자',
    tenseSyl: '짜',
    pastelBg: '#F0FDFA',
    words: [
      { word: '짝꿍', emoji: '🤝', meaning: 'best buddy' },
      { word: '찌개', emoji: '🍲', meaning: 'stew' },
      { word: '짜장면', emoji: '🍜', meaning: 'noodles' },
    ],
  },
};

const MATCH_QUIZ_ITEMS = [
  { char: 'ㄲ', clueKo: '까마귀 떼 머리 콕콕!', clueEn: 'Crows peck a bump!', answerNum: 1 },
  { char: 'ㄸ', clueKo: '강아지 똥 철퍽!', clueEn: 'Stepped in poop!', answerNum: 2 },
  { char: 'ㅃ', clueKo: '뺨 맞고 뽀뽀 목격!', clueEn: 'Slap & kiss heartbreak!', answerNum: 3 },
  { char: 'ㅆ', clueKo: '쓰레기차에 실려감!', clueEn: 'Scooped by truck!', answerNum: 4 },
  { char: 'ㅉ', clueKo: '짝꿍과 감동 포옹!', clueEn: 'Best buddy warm hug!', answerNum: 5 },
];

const MATCH_RIGHT_ORDER = ['ㅃ', 'ㄲ', 'ㅉ', 'ㄸ', 'ㅆ'];

const THREE_WAY_FAMILIES = [
  { plain: 'ㄱ', aspirated: 'ㅋ', tense: 'ㄲ', sounds: '[g] · [k] · [kk]', color: '#DC2626' },
  { plain: 'ㄷ', aspirated: 'ㅌ', tense: 'ㄸ', sounds: '[d] · [t] · [tt]', color: '#92400E' },
  { plain: 'ㅂ', aspirated: 'ㅍ', tense: 'ㅃ', sounds: '[b] · [p] · [pp]', color: '#EC4899' },
  { plain: 'ㅅ', aspirated: '—', tense: 'ㅆ', sounds: '[s] · — · [ss]', color: '#16A34A' },
  { plain: 'ㅈ', aspirated: 'ㅊ', tense: 'ㅉ', sounds: '[j] · [ch] · [jj]', color: '#0D9488' },
];

const FILL_DOUBLE_QUIZ = [
  { emoji: '🐦‍⬛', restWord: '마귀', fullWord: '까마귀', meaning: 'crow', color: '#DC2626' },
  { emoji: '🦊', restWord: '리', fullWord: '꼬리', meaning: 'tail', color: '#EA580C' },
  { emoji: '🍓', restWord: '기', fullWord: '딸기', meaning: 'strawberry', color: '#92400E' },
  { emoji: '🥜', restWord: '콩', fullWord: '땅콩', meaning: 'peanut', color: '#B45309' },
  { emoji: '💋', restWord: '뽀', fullWord: '뽀뽀', meaning: 'kiss', color: '#EC4899' },
  { emoji: '🍞', restWord: '', blankOnly: true, fullWord: '빵', meaning: 'bread', color: '#DB2777' },
  { emoji: '🚛', restWord: '레기차', fullWord: '쓰레기차', meaning: 'trash truck', color: '#16A34A' },
  { emoji: '🍚', restWord: '', blankOnly: true, fullWord: '쌀', meaning: 'rice', color: '#15803D' },
  { emoji: '🤝', restWord: '꿍', fullWord: '짝꿍', meaning: 'buddy', color: '#0D9488' },
  { emoji: '🍲', restWord: '개', fullWord: '찌개', meaning: 'stew', color: '#0F766E' },
];

const JmanDoubleMiniScene: React.FC<{
  item: Episode3Item;
  size?: 'normal' | 'compact' | 'mini';
}> = ({ item, size = 'normal' }) => {
  const extra = DOUBLE_EXTRAS[item.char];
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
      style={{ borderColor: item.color, backgroundColor: '#FFF7ED' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sunset-${item.char}-${size}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="220" height="84" fill={`url(#sunset-${item.char}-${size})`} />
      <circle cx="188" cy="22" r="14" fill="#FB7185" opacity="0.45" />
      <rect x="0" y="84" width="220" height="28" fill="#FDE68A" />
      <line x1="0" y1="84" x2="220" y2="84" stroke="#D97706" strokeWidth="1.8" />

      {item.char === 'ㄲ' && (
        <>
          <g transform="translate(64, 66) scale(0.82)">
            <JollamanCharacterSvg faceMode="dizzy" isWalking={false} legSwing={0} armSwing={0} showHeadBump={true} walkTime={0.2} activeChar="ㄲ" />
          </g>
          <g transform="translate(64, 22) scale(0.68)">
            <DizzyStarOrbitSvg walkTime={0.4} />
          </g>
          <g transform="translate(152, 42) scale(0.62)">
            <CrowFlockSvg walkTime={0.3} attacking={true} />
          </g>
        </>
      )}

      {item.char === 'ㄸ' && (
        <>
          <g transform="translate(66, 62) scale(0.82)">
            <JollamanCharacterSvg faceMode="muddy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㄸ" />
          </g>
          <g transform="translate(104, 86) scale(0.8)">
            <SteamingPoopPileSvg walkTime={0.3} squished={true} />
          </g>
          <g transform="translate(114, 52) scale(0.45)">
            <ComicImpactBurstSvg />
          </g>
          <g transform="translate(178, 72) scale(0.82)">
            <CuteWalkingDogSvg walkTime={0.3} />
          </g>
        </>
      )}

      {item.char === 'ㅃ' && (
        <>
          <g transform="translate(46, 66) scale(0.76)">
            <KneelingDespairJollamanSvg />
          </g>
          <g transform="translate(132, 66) scale(0.76)">
            <RibbonGirlJollamanSvg facing={1} isWalking={false} kissing={true} walkTime={0.2} />
          </g>
          <g transform="translate(174, 66) scale(0.76)">
            <CapBoyJollamanSvg blushing={true} />
          </g>
          <g transform="translate(154, 28) scale(0.62)">
            <CartoonHeartSvg size={1} color="#EC4899" />
          </g>
        </>
      )}

      {item.char === 'ㅆ' && (
        <>
          <g transform="translate(46, 66) scale(0.76)">
            <KneelingDespairJollamanSvg />
          </g>
          <g transform="translate(148, 74) scale(0.64)">
            <GarbageTruckSvg walkTime={0.3} carryingJollaman={true} />
          </g>
        </>
      )}

      {item.char === 'ㅉ' && (
        <>
          <g transform="translate(86, 64) scale(0.82)">
            <JollamanCharacterSvg faceMode="happy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅉ" />
          </g>
          <g transform="translate(132, 64) scale(0.82)">
            <BuddyJollamanSvg isWalking={false} hugging={true} walkTime={0.2} />
          </g>
          <g transform="translate(110, 22) scale(0.7)">
            <CartoonHeartSvg size={1} color="#EF4444" />
          </g>
        </>
      )}

      <g transform="translate(6, 6)">
        <rect x="0" y="0" width="86" height="17" rx="4" fill="#FFFFFF" stroke={item.color} strokeWidth="1.6" />
        <text x="43" y="12" textAnchor="middle" fontSize="9" fontWeight="900" fill={item.color}>
          {extra.sfx}
        </text>
      </g>
    </svg>
  );
};

export const DoubleConsonantWorksheetView: React.FC<DoubleConsonantWorksheetViewProps> = ({
  onClose,
}) => {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  return (
    <div className="min-h-screen w-full bg-slate-100 print:bg-white text-slate-900 font-body pb-12 print:pb-0">
      <WorksheetTopControls
        title="3. 쌍자음 컬러 학습지"
        pageBadge="A4 4쪽"
        subtitle="글자·단어를 누르면 발음이 재생돼요!"
        showRomanization={showRomanization}
        onToggleRomanization={() => setShowRomanization((v) => !v)}
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
        onClose={onClose}
      />

      <div className="max-w-[820px] mx-auto px-2 sm:px-4 pt-4 sm:pt-6 print:p-0 space-y-6 print:space-y-0">
        {/* PAGE 1: Cover Header + 5 Double Consonant Cards + 1 Minimal Pair Bonus Card (3x2) */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetCoverHeader
            title="J-man한글 · 쌍자음 노을 수난기!"
            subtitle="Hangul Tense Double Consonants (ㄲ~ㅉ) — Tight, Sharp & Zero Air Puff!"
            gradientClass="from-orange-50 via-rose-50 to-teal-50"
            hpLabel="Buddy HP:"
          />

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5 content-between">
            {JOLLAMAN3_ITEMS.map((item) => {
              const extra = DOUBLE_EXTRAS[item.char];
              const soundRom = romanizeKorean(item.sound);
              const tenseRom = romanizeKorean(extra.tenseSyl);

              return (
                <div
                  key={item.char}
                  className="rounded-xl border-2 bg-white p-2.5 print:p-1.5 flex flex-col justify-between gap-1.5 print:gap-1 break-inside-avoid"
                  style={{ borderColor: item.color }}
                >
                  <div className="grid grid-cols-12 gap-2 print:gap-1.5 items-stretch">
                    <button
                      type="button"
                      onClick={() => speakWord(`${item.sound}, ${extra.ttsCue}, ${item.triggerWord}`)}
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
                        {item.sound}
                      </span>
                      {showRomanization && (
                        <span className="text-[9px] print:text-[8px] font-bold text-slate-500 leading-tight">
                          ({soundRom})
                        </span>
                      )}
                      <span
                        className="mt-1 print:mt-0.5 px-1.5 py-0.5 rounded-full text-[9px] print:text-[8px] font-black text-white whitespace-nowrap"
                        style={{ backgroundColor: item.color }}
                      >
                        [{extra.soundCue}]
                      </span>
                    </button>

                    <div className="col-span-8 flex flex-col gap-1 print:gap-0.5">
                      <JmanDoubleMiniScene item={item} />
                      <div className="px-0.5">
                        <p className="text-[9.5px] print:text-[8px] font-extrabold text-slate-900 leading-tight line-clamp-1">
                          {extra.koGag}
                        </p>
                        <p className="text-[9px] print:text-[7.5px] font-bold text-slate-600 leading-tight line-clamp-1">
                          {extra.enGag}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Middle Row: Tracing Boxes + +ㅏ Syllable */}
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
                      <span className="w-7 h-7 print:w-[22px] print:h-[22px] rounded border border-dashed border-slate-400 bg-white" />
                    </div>
                    <div className="text-right leading-tight shrink-0">
                      <div className="text-[10px] print:text-[9px] font-black text-slate-800 whitespace-nowrap">
                        + ㅏ ={' '}
                        <span className="font-game text-sm print:text-xs" style={{ color: item.color }}>
                          {extra.tenseSyl}
                        </span>
                      </div>
                      {showRomanization && (
                        <div className="text-[8.5px] print:text-[7.5px] font-mono-num font-bold text-slate-500 whitespace-nowrap">
                          [{tenseRom}] · {extra.strokes}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom Row: 3 Words + Tip */}
                  <div className="flex flex-col gap-1 print:gap-0.5">
                    <div className="grid grid-cols-3 gap-1">
                      {extra.words.map((w, wi) => (
                        <button
                          key={w.word}
                          type="button"
                          onClick={() => speakWord(w.word)}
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
                      <span>⚡</span>
                      <span className="truncate">{extra.tenseTip}</span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* 6th Grid Card: Interactive 3-Way Sound Minimal Pairs (Plain vs Strong vs Tense) */}
            <div className="rounded-xl border-2 border-slate-900 bg-gradient-to-br from-amber-50 via-white to-teal-50 p-2.5 print:p-1.5 flex flex-col justify-between gap-1.5 break-inside-avoid">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black text-slate-900">
                  🔊 3-Way Sound Showdown! (Tap to Hear!)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-slate-900 text-white text-[8px] font-black">
                  예사 · 거센 · 된
                </span>
              </div>
              <div className="space-y-1.5 flex-1 flex flex-col justify-center">
                {[
                  { words: ['불', '풀', '뿔'], meanings: 'fire / grass / horn', color: '#EC4899' },
                  { words: ['달', '탈', '딸'], meanings: 'moon / mask / daughter', color: '#92400E' },
                  { words: ['자', '차', '짜'], meanings: 'sleep / tea / salty', color: '#0D9488' },
                ].map((row) => (
                  <button
                    key={row.meanings}
                    type="button"
                    onClick={() => speakWord(row.words.join(', '))}
                    className="w-full rounded-lg border-2 bg-white px-2.5 py-1.5 flex items-center justify-between gap-2 cursor-pointer hover:bg-amber-50/40 text-left"
                    style={{ borderColor: row.color }}
                  >
                    <span className="font-game text-base text-slate-900">
                      {row.words[0]} · {row.words[1]} ·{' '}
                      <span style={{ color: row.color }}>{row.words[2]}</span>
                    </span>
                    <span className="text-[9px] font-bold text-slate-600 truncate">
                      {row.meanings}
                    </span>
                  </button>
                ))}
              </div>
              <div className="text-[8.5px] font-bold text-slate-600 bg-white/80 rounded px-2 py-1 border border-slate-200">
                🧻 <strong>Tissue stays STILL</strong> on ㄲ·ㄸ·ㅃ·ㅆ·ㅉ — just pinch throat &amp; pop!
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={1} totalPages={4} />
        </section>

        {/* PAGE 2: Battle Missions 1 & 2 */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3.5 print:gap-2.5">
          <WorksheetMasthead
            badge="TENSE MISSIONS · 1"
            badgeColorClass="bg-amber-600"
            title="쌍자음 노을 수난기 배틀 퀴즈!"
            scoreTotal={20}
            gradientClass="from-amber-50 via-rose-50 to-teal-50"
          />

          {/* MISSION 1: Widened right-side matching */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 flex flex-col gap-2.5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-game text-sm sm:text-base text-slate-900 font-normal break-keep">
                🎯 Mission 1. 노을 수난 장면과 쌍자음을 연결하세요! (Draw a line to match!)
              </h3>
              <span className="text-[10px] font-bold text-rose-600 whitespace-nowrap shrink-0 mt-0.5">
                5 points
              </span>
            </div>

            <div className="grid grid-cols-12 gap-2 sm:gap-3 print:gap-3 items-stretch">
              <div className="col-span-7 sm:col-span-6 print:col-span-6 flex flex-col justify-between gap-2">
                {MATCH_QUIZ_ITEMS.map((m) => {
                  const item = JOLLAMAN3_ITEMS.find((c) => c.char === m.char)!;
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
                        <JmanDoubleMiniScene item={item} size="compact" />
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
                  const item = JOLLAMAN3_ITEMS.find((c) => c.char === ch)!;
                  const extra = DOUBLE_EXTRAS[ch];
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => speakWord(`${item.sound}, ${item.triggerWord}`)}
                      className="flex-1 flex items-center gap-1.5 sm:gap-2.5 rounded-lg border-2 border-slate-900 bg-white px-2 sm:px-3 py-2 cursor-pointer hover:bg-slate-50 text-left"
                    >
                      <span className="w-2.5 h-2.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                      <span className="font-game text-xl sm:text-2xl leading-none shrink-0" style={{ color: item.color }}>
                        {item.char}
                      </span>
                      <div className="leading-tight min-w-0">
                        <div className="text-[9.5px] sm:text-[10.5px] font-black text-slate-900 whitespace-nowrap truncate">
                          {item.sound} [{extra.soundCue.split(' ')[0]}]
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

          {/* MISSION 2: Plain vs Tense Sound Contrast Lab (10 slots: +ㅏ and +ㅗ) */}
          <div className="mt-auto rounded-2xl border-2 border-slate-900 bg-sky-50/60 p-3 flex flex-col gap-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-game text-sm sm:text-base text-slate-900 font-normal break-keep">
                ⚔️ Mission 2. 예사소리 vs 쌍자음 합체 실험실! (Combine Plain &amp; Tense with ㅏ/ㅗ!)
              </h3>
              <span className="text-[10px] font-bold text-sky-700 whitespace-nowrap shrink-0 mt-0.5">
                15 points
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-1.5">
              {JOLLAMAN3_ITEMS.map((item, idx) => {
                const extra = DOUBLE_EXTRAS[item.char];
                const isExample = idx === 0;
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => speakWord(`${extra.plainSyl}, ${extra.tenseSyl}`)}
                    className={`rounded-xl border-2 bg-white p-2 flex flex-col items-center gap-1 cursor-pointer hover:bg-slate-50 ${
                      idx === 4 ? 'col-span-2 sm:col-span-1 print:col-span-1' : ''
                    }`}
                    style={{ borderColor: item.color }}
                  >
                    <div className="text-[11px] font-black text-slate-700">
                      {extra.plainChar} vs <span style={{ color: item.color }}>{item.char}</span> (+ㅏ)
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-7 h-7 rounded border border-slate-300 bg-slate-50 flex items-center justify-center font-game text-sm text-slate-600">
                        {extra.plainSyl}
                      </span>
                      <span
                        className={`w-7 h-7 rounded border-2 flex items-center justify-center font-game text-sm ${
                          isExample ? 'bg-amber-50 border-solid' : 'bg-slate-50 border-dashed border-slate-400'
                        }`}
                        style={isExample ? { borderColor: item.color, color: item.color } : undefined}
                      >
                        {isExample ? extra.tenseSyl : ''}
                      </span>
                    </div>
                    {showRomanization && (
                      <span className="text-[8.5px] font-mono-num font-bold text-slate-500">
                        [{romanizeKorean(extra.plainSyl)}] vs [{romanizeKorean(extra.tenseSyl)}]
                      </span>
                    )}
                  </button>
                );
              })}

              {[
                { p: '고', t: '꼬', c: '#DC2626' },
                { p: '도', t: '또', c: '#92400E' },
                { p: '보', t: '뽀', c: '#EC4899' },
                { p: '소', t: '쏘', c: '#16A34A' },
                { p: '조', t: '쪼', c: '#0D9488' },
              ].map((row, idx) => (
                <button
                  key={row.t}
                  type="button"
                  onClick={() => speakWord(`${row.p}, ${row.t}`)}
                  className={`rounded-xl border-2 bg-white p-2 flex flex-col items-center gap-1 cursor-pointer hover:bg-slate-50 ${
                    idx === 4 ? 'col-span-2 sm:col-span-1 print:col-span-1' : ''
                  }`}
                  style={{ borderColor: row.c }}
                >
                  <div className="text-[11px] font-black text-slate-700">
                    {row.p} vs <span style={{ color: row.c }}>{row.t}</span> (+ㅗ)
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-7 h-7 rounded border border-slate-300 bg-slate-50 flex items-center justify-center font-game text-sm text-slate-600">
                      {row.p}
                    </span>
                    <span className="w-7 h-7 rounded border-2 border-dashed border-slate-400 bg-slate-50 flex items-center justify-center font-game text-sm" />
                  </div>
                  {showRomanization && (
                    <span className="text-[8.5px] font-mono-num font-bold text-slate-500">
                      [{romanizeKorean(row.p)}] vs [{romanizeKorean(row.t)}]
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={4} />
        </section>

        {/* PAGE 3: Mission 3 (Doubled to 10 items!) + Cut-Outs + Certificate + Key */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <div className="rounded-2xl border-2 border-slate-900 bg-rose-50/50 p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-game text-sm sm:text-base text-slate-900 font-normal">
                🧩 Mission 3. 빈칸에 알맞은 쌍자음 글자를 써 보세요! (Write the missing syllable!)
              </h3>
              <span className="text-[10px] font-bold text-rose-600 whitespace-nowrap shrink-0">
                10 points
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-1.5">
              {FILL_DOUBLE_QUIZ.map((q) => (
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
                      <span
                        className="w-6 h-6 rounded border-2 border-dashed flex items-center justify-center text-xs bg-slate-50 shrink-0"
                        style={{ borderColor: q.color }}
                      />
                      {!q.blankOnly && <span className="truncate">{q.restWord}</span>}
                    </div>
                    <div className="text-[8px] font-extrabold text-slate-700 mt-0.5 truncate">
                      {showRomanization ? `${romanizeKorean(q.fullWord)} · ` : ''}
                      <span className="text-rose-600">{q.meaning}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 5 Cut-Out Cards */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-start justify-between flex-wrap gap-1">
              <h3 className="font-game text-sm sm:text-base text-slate-900 font-normal break-keep">
                ✂️ 오려 쓰는 졸라맨 쌍자음 포카 5장! (Cut-Out Double Consonant Cards)
              </h3>
              <span className="text-[10px] font-bold text-slate-500 whitespace-nowrap">
                Cut along dotted lines &amp; review anywhere!
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-2">
              {JOLLAMAN3_ITEMS.map((item, idx) => {
                const extra = DOUBLE_EXTRAS[item.char];
                const w0 = extra.words[0];
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => speakWord(`${item.sound}, ${w0.word}`)}
                    className={`rounded-xl border-2 border-dashed p-2 flex flex-col items-center text-center cursor-pointer hover:opacity-90 ${
                      idx === 4 ? 'col-span-2 sm:col-span-1 print:col-span-1' : ''
                    }`}
                    style={{ borderColor: item.color, backgroundColor: extra.pastelBg }}
                  >
                    <span className="font-game text-3xl leading-none font-normal" style={{ color: item.color }}>
                      {item.char}
                    </span>
                    <span className="text-[9px] font-black text-slate-900 mt-0.5">[{extra.soundCue}]</span>
                    <span className="text-lg leading-none my-0.5">{w0.emoji}</span>
                    <span className="text-[11px] font-black text-slate-900 leading-tight">{w0.word}</span>
                    {showRomanization && (
                      <span className="text-[8.5px] font-bold text-rose-600 leading-tight">
                        {romanizeKorean(w0.word)}
                      </span>
                    )}
                    <span className="text-[9px] font-extrabold text-slate-700 leading-tight">{w0.meaning}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border-2 border-slate-900 bg-gradient-to-r from-orange-50 via-rose-50 to-teal-50 p-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <svg viewBox="-32 -65 64 122" className="w-9 h-12 shrink-0" aria-hidden="true">
                <JollamanCharacterSvg faceMode="happy" isWalking={false} legSwing={0} armSwing={0} walkTime={0.2} activeChar="ㅉ" />
              </svg>
              <div>
                <div className="text-[9.5px] font-black text-teal-700">🏆 BEST BUDDY SURVIVOR CERTIFICATE</div>
                <div className="font-game text-base text-slate-900 leading-tight">
                  I Mastered All 5 Hangul Double Consonants (ㄲ ~ ㅉ)!
                </div>
                <div className="text-[9.5px] font-bold text-slate-600">
                  노을 수난기 생존 완료! Next Stop: Compound Vowels (복합모음 ㅐ~ㅢ)!
                </div>
              </div>
            </div>
            <svg viewBox="-36 -60 72 115" className="w-10 h-12 shrink-0" aria-hidden="true">
              <BuddyJollamanSvg isWalking={false} hugging={true} walkTime={0.2} />
            </svg>
          </div>

          {showAnswers && (
            <WorksheetAnswerKey
              mission1="1(Crows)→ㄲ · 2(Poop)→ㄸ · 3(Slap)→ㅃ · 4(Truck)→ㅆ · 5(Buddy)→ㅉ"
              mission2="까·따·빠·싸·짜 / 꼬·또·뽀·쏘·쪼"
              mission3="까마귀 · 꼬리 · 딸기 · 땅콩 · 뽀뽀 · 빵 · 쓰레기차 · 쌀 · 짝꿍 · 찌개"
            />
          )}

          <WorksheetFooter pageNum={3} totalPages={4} />
        </section>

        {/* PAGE 4: ULTIMATE 1-PAGE DOUBLE CONSONANT MASTER SHEET */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetMasterHeader
            badge="ㄲ ~ ㅉ (쌍자음 5자 완전 정복)"
            title="한 장으로 끝내는 한국어 쌍자음(된소리) 총정리 &amp; 발음 비법!"
            gradientClass="from-orange-50 via-rose-50 to-teal-50"
          />

          {/* 5 Compact Comic Cards + 3-Slot Tense Chant Card (4x2 Grid) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 print:gap-1">
            {JOLLAMAN3_ITEMS.map((item) => {
              const extra = DOUBLE_EXTRAS[item.char];
              const w0 = extra.words[0];
              return (
                <button
                  key={item.char}
                  type="button"
                  onClick={() => speakWord(`${item.sound}, ${extra.ttsCue}, ${w0.word}`)}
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
                      <span className="mt-0.5 text-[8.5px] font-black text-slate-900 leading-tight">
                        {item.sound}
                      </span>
                      <span
                        className="mt-0.5 px-1 py-0.5 rounded-full text-[7.5px] font-black text-white leading-none whitespace-nowrap"
                        style={{ backgroundColor: item.color }}
                      >
                        [{extra.soundCue.split(' ')[0]}]
                      </span>
                    </div>
                    <div className="col-span-7 flex flex-col justify-between gap-0.5">
                      <JmanDoubleMiniScene item={item} size="mini" />
                      <div className="text-[8.5px] font-extrabold text-slate-800 truncate px-0.5">
                        {w0.emoji} {w0.word} <span className="text-slate-500 font-bold">· {w0.meaning}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            <div className="col-span-2 sm:col-span-3 print:col-span-3 rounded-xl border-2 border-slate-900 bg-slate-900 text-white p-2 print:p-1.5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-black text-amber-300">
                  🎵 5쌍자음 챈트 &amp; 3단 비교 배틀 (Tap to Hear!)
                </span>
                <span className="text-[8.5px] font-bold text-teal-300">Zero Air Puff · High Pitch!</span>
              </div>
              <button
                type="button"
                onClick={() => speakWord('까 따 빠 싸 짜, 불 풀 뿔, 달 탈 딸, 자 차 짜')}
                className="my-0.5 text-left font-game text-sm sm:text-base tracking-wide text-white hover:text-amber-200 cursor-pointer leading-snug"
              >
                까 · 따 · 빠 · 싸 · 짜 &nbsp;|&nbsp; 불(fire) · 풀(grass) · 뿔(horn) &nbsp;|&nbsp; 달 · 탈 · 딸
              </button>
              <div className="text-[8.5px] font-bold text-slate-300 leading-tight">
                Never blow air on ㄲ ㄸ ㅃ ㅆ ㅉ! Squeeze your vocal cords tight and pop out at a slightly higher pitch!
              </div>
            </div>
          </div>

          {/* Moved Here: 3-Way Sound Power-Up */}
          <div className="rounded-xl border-2 border-slate-900 bg-amber-50 p-2 print:p-1.5">
            <div className="flex items-center justify-between mb-1 flex-wrap gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                🔥 3-Way Korean Sound Power-Up! (예사소리 Plain → 거센소리 Air → 된소리 Tense!)
              </span>
              <span className="text-[9.5px] font-bold text-rose-700">
                5 Pairs Only: No ㄲ/ㅉ equivalents for ㄴ·ㄹ·ㅁ·ㅇ·ㅎ!
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-1.5">
              {THREE_WAY_FAMILIES.map((f, idx) => (
                <button
                  key={f.tense}
                  type="button"
                  onClick={() => speakWord(`${f.plain}아, ${f.tense}아`)}
                  className={`bg-white border-2 rounded-lg px-1.5 py-1 text-center cursor-pointer hover:bg-slate-50 ${
                    idx === 4 ? 'col-span-2 sm:col-span-1 print:col-span-1' : ''
                  }`}
                  style={{ borderColor: f.color }}
                >
                  <div className="font-game text-sm text-slate-800">
                    {f.plain} · {f.aspirated} ·{' '}
                    <span className="text-base" style={{ color: f.color }}>
                      {f.tense}
                    </span>
                  </div>
                  <div className="text-[8.5px] font-mono-num font-bold text-slate-600">{f.sounds}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Expert Foreign-Learner Tense Consonants Mastery Guide (2x2) */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            <div className="rounded-xl border-2 border-slate-900 bg-sky-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  1️⃣ 영어의 P/T/K와 무엇이 다를까? (Zero-Air Secret!)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-sky-700 text-white text-[8px] font-black">
                  #1 Confusing!
                </span>
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                English <em>&ldquo;<strong>p</strong>ie / <strong>t</strong>ie / <strong>k</strong>ey&rdquo;</em> bursts air — that&apos;s Korean <strong>ㅍ · ㅌ · ㅋ</strong>!
                For <strong className="text-rose-700">ㅃ · ㄸ · ㄲ</strong>, think of English after <strong>&ldquo;s&rdquo;</strong>:
                <em> s<strong>p</strong>in, s<strong>t</strong>op, s<strong>k</strong>y</em> — zero puff!
              </p>
              <div className="grid grid-cols-3 gap-1 text-[8px] font-extrabold text-center">
                <div className="bg-white border border-sky-300 rounded px-1 py-0.5">ㅃ ≈ s<strong>p</strong>y</div>
                <div className="bg-white border border-sky-300 rounded px-1 py-0.5">ㄸ ≈ s<strong>t</strong>ar</div>
                <div className="bg-white border border-sky-300 rounded px-1 py-0.5">ㄲ ≈ s<strong>k</strong>i</div>
              </div>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-emerald-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  2️⃣ 🧻 휴지 &amp; 음높이 테스트 (Tissue + Pitch Hack!)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-700 text-white text-[8px] font-black">
                  Pro Drill
                </span>
              </div>
              <div className="text-[9px] font-bold text-slate-700 leading-snug space-y-0.5">
                <div>• <strong>Plain (ㄱ·ㄷ·ㅂ·ㅈ):</strong> Relaxed breath, slightly <strong>lower pitch</strong>.</div>
                <div>• <strong>Aspirated (ㅋ·ㅌ·ㅍ·ㅊ):</strong> Tissue <strong>FLIES</strong>! Big burst of air.</div>
                <div>• <strong>Tense (ㄲ·ㄸ·ㅃ·ㅆ·ㅉ):</strong> Tissue stays <strong>100% STILL</strong> + crisp <strong>higher pitch</strong>!</div>
              </div>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-rose-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  3️⃣ 헷갈리면 큰일 나는 최소대립쌍 (Minimal Pair Traps!)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[8px] font-black">
                  Must Avoid
                </span>
              </div>
              <div className="text-[9px] font-bold text-slate-700 leading-snug space-y-0.5">
                <div>• <strong>방</strong> (room) vs <strong>빵</strong> (bread) | <strong>자다</strong> (sleep) vs <strong>짜다</strong> (salty)</div>
                <div>• <strong>사다</strong> (to buy) vs <strong>싸다</strong> (cheap / to wrap / poop!)</div>
                <div>• <strong>딸기</strong> (strawberry) vs <strong>달</strong> (moon) — hold breath before ㄸ!</div>
              </div>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-violet-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  4️⃣ ㅅ vs ㅆ (Why Doesn&apos;t ㅅ Have an Aspirated Twin?)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-violet-700 text-white text-[8px] font-black">
                  Insider Secret
                </span>
              </div>
              <div className="text-[9px] font-bold text-slate-700 leading-snug space-y-0.5">
                <div>
                  • Single <strong>ㅅ</strong> is naturally soft and airy (almost like breathy <em>s/sh</em>).
                </div>
                <div>
                  • Double <strong className="text-emerald-700">ㅆ</strong> presses tongue tight against teeth for a laser-sharp, strong <strong>&ldquo;SS&rdquo;</strong> hiss (like English <em>&ldquo;<strong>s</strong>orry / bu<strong>s</strong>&rdquo;</em>)!
                </div>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={4} totalPages={4} />
        </section>
      </div>
    </div>
  );
};
