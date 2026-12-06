import React, { useState } from 'react';
import {
  DOUBLE_BATCHIM_BACK_ITEMS,
  DOUBLE_BATCHIM_FRONT_ITEMS,
  DoubleBatchimItem,
} from './JollamanDoubleBatchimSimulation';
import { DoubleBatchimKey } from './JollamanSprites7';
import {
  ComicConceptScene,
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

interface DoubleBatchimWorksheetViewProps {
  onClose: () => void;
}

interface DoubleExtra {
  enGag: string;
  sfx: string;
  pastelBg: string;
  groupTag: '앞소리' | '뒷소리' | '예외' | 'ㅎ규칙';
  syllable: string;
  meaning: string;
  liaisonEx: string;
  words: { word: string; sound: string; meaning: string }[];
}

const DOUBLE_EXTRAS: Record<DoubleBatchimKey, DoubleExtra> = {
  ㄳ: {
    enGag: 'Last slice of 6-piece pizza is MY share [목]!',
    sfx: '내 몫! MINE!',
    pastelBg: '#FFF7ED',
    groupTag: '앞소리',
    syllable: '몫',
    meaning: 'share / portion',
    liaisonEx: '넋이 → [넉씨]',
    words: [
      { word: '몫', sound: '목', meaning: 'share' },
      { word: '넋', sound: '넉', meaning: 'soul' },
      { word: '삯', sound: '삭', meaning: 'wage' },
    ],
  },
  ㄵ: {
    enGag: 'Flying chair shoots into pool—only ㄴ stays [안따]!',
    sfx: '풍덩! SIT!',
    pastelBg: '#F0F9FF',
    groupTag: '앞소리',
    syllable: '앉',
    meaning: 'to sit',
    liaisonEx: '앉아 → [안자]',
    words: [
      { word: '앉다', sound: '안따', meaning: 'sit' },
      { word: '앉아', sound: '안자', meaning: 'sit!' },
      { word: '얹다', sound: '언따', meaning: 'place on' },
    ],
  },
  ㄶ: {
    enGag: 'Buried in a huge ball pit—only ㄴ peeks out [만네]!',
    sfx: '우르르! MANY!',
    pastelBg: '#EFF6FF',
    groupTag: '앞소리',
    syllable: '많',
    meaning: 'many / much',
    liaisonEx: '많아 → [마나]',
    words: [
      { word: '많네', sound: '만네', meaning: 'so many' },
      { word: '끊다', sound: '끈타', meaning: 'cut off' },
      { word: '않다', sound: '안타', meaning: 'not do' },
    ],
  },
  짧다: {
    enGag: '0.1-sec mini roller coaster—rule keeps front ㄹ [짤따]!',
    sfx: '쓩! SHORT!',
    pastelBg: '#FDF2F8',
    groupTag: '앞소리',
    syllable: '짧',
    meaning: 'short / wide',
    liaisonEx: '짧아 → [짤바]',
    words: [
      { word: '짧다', sound: '짤따', meaning: 'short' },
      { word: '여덟', sound: '여덜', meaning: 'eight' },
      { word: '넓다', sound: '널따', meaning: 'wide' },
    ],
  },
  ㄽ: {
    enGag: 'One-way rail track drops ㅅ—only ㄹ zooms ahead!',
    sfx: '직진! TRACK!',
    pastelBg: '#FEF2F2',
    groupTag: '앞소리',
    syllable: '곬',
    meaning: 'one-way',
    liaisonEx: '외곬이 → [외골씨]',
    words: [
      { word: '외곬', sound: '외골', meaning: 'one-track' },
      { word: '돐(돌)', sound: '돌', meaning: '1st bday' },
      { word: '외곬으로', sound: '외골쓰로', meaning: 'single-minded' },
    ],
  },
  ㄾ: {
    enGag: 'Cute puppy licks giant ice cream—only ㄹ left [할따]!',
    sfx: '낼름! LICK!',
    pastelBg: '#FFFBEB',
    groupTag: '앞소리',
    syllable: '핥',
    meaning: 'to lick',
    liaisonEx: '핥아 → [할타]',
    words: [
      { word: '핥다', sound: '할따', meaning: 'lick' },
      { word: '훑다', sound: '훌따', meaning: 'skim' },
      { word: '핥아', sound: '할타', meaning: 'lick!' },
    ],
  },
  ㅀ: {
    enGag: 'Ghost parade! Yell "No [시러]!"—ㅎ vanishes & ㄹ jumps!',
    sfx: '싫어! NOOO!',
    pastelBg: '#F0FDF4',
    groupTag: '앞소리',
    syllable: '싫',
    meaning: 'hate / dislike',
    liaisonEx: '싫다 → [실타]',
    words: [
      { word: '싫어', sound: '시러', meaning: 'hate / no!' },
      { word: '싫다', sound: '실타', meaning: 'dislike' },
      { word: '잃다', sound: '일타', meaning: 'lose' },
    ],
  },
  ㅄ: {
    enGag: 'Dead-end No-Exit plaza—ㅅ vanishes, only ㅂ stays [업따]!',
    sfx: '없음! NONE!',
    pastelBg: '#EEF2FF',
    groupTag: '앞소리',
    syllable: '없',
    meaning: 'not exist',
    liaisonEx: '없어 → [업써]',
    words: [
      { word: '없다', sound: '업따', meaning: 'none / no' },
      { word: '값', sound: '갑', meaning: 'price' },
      { word: '없어', sound: '업써', meaning: 'empty' },
    ],
  },
  ㄺ: {
    enGag: 'Angry rooster lays golden egg—BACK ㄱ wins [닥]!',
    sfx: '꼬끼오! CROW!',
    pastelBg: '#FEF2F2',
    groupTag: '뒷소리',
    syllable: '닭',
    meaning: 'chicken',
    liaisonEx: '닭이 → [달기]',
    words: [
      { word: '닭', sound: '닥', meaning: 'chicken' },
      { word: '흙', sound: '흑', meaning: 'soil / dirt' },
      { word: '맑다', sound: '막따', meaning: 'clear' },
    ],
  },
  ㄻ: {
    enGag: 'Empty fridge tornado—BACK ㅁ wins [굼따]!',
    sfx: '꼬르륵! HUNGRY!',
    pastelBg: '#F0F9FF',
    groupTag: '뒷소리',
    syllable: '굶',
    meaning: 'starve',
    liaisonEx: '삶이 → [살미]',
    words: [
      { word: '굶다', sound: '굼따', meaning: 'starve' },
      { word: '삶', sound: '삼', meaning: 'life' },
      { word: '젊다', sound: '점따', meaning: 'young' },
    ],
  },
  ㄿ: {
    enGag: 'Reciting poetry swallows mic—BACK ㅍ→[ㅂ] wins [읍따]!',
    sfx: '꿀꺽! POEM!',
    pastelBg: '#FFF7ED',
    groupTag: '뒷소리',
    syllable: '읊',
    meaning: 'recite',
    liaisonEx: '읊어 → [을퍼]',
    words: [
      { word: '읊다', sound: '읍따', meaning: 'recite' },
      { word: '읊고', sound: '읍꼬', meaning: 'recite &' },
      { word: '읊어', sound: '을퍼', meaning: 'recite!' },
    ],
  },
  ㄼ: {
    enGag: 'EXCEPTION! Giant bubblegum SPLAT on 밟다 → [밥따]!',
    sfx: '쩍!! BUBBLE!',
    pastelBg: '#FDF2F8',
    groupTag: '예외',
    syllable: '밟',
    meaning: 'to step on',
    liaisonEx: '밟아 → [발바]',
    words: [
      { word: '밟다', sound: '밥따', meaning: 'step on (예외!)' },
      { word: '밟고', sound: '밥꼬', meaning: 'step &' },
      { word: '밟아', sound: '발바', meaning: 'step!' },
    ],
  },
  읽고: {
    enGag: 'EXCEPTION! ㄺ before ㄱ drops ㄱ → Super ㄹ [일꼬]!',
    sfx: '반사! MAGIC!',
    pastelBg: '#ECFDF5',
    groupTag: '예외',
    syllable: '읽',
    meaning: 'read and...',
    liaisonEx: '읽다 → [익따]',
    words: [
      { word: '읽고', sound: '일꼬', meaning: 'read & (예외!)' },
      { word: '맑고', sound: '말꼬', meaning: 'clear &' },
      { word: '읽다', sound: '익따', meaning: 'to read' },
    ],
  },
  많아: {
    enGag: 'ㅎ vanishes before vowel & ㄴ jumps over → [마나]!',
    sfx: '뿅! VANISH!',
    pastelBg: '#F0F9FF',
    groupTag: 'ㅎ규칙',
    syllable: '많',
    meaning: 'is a lot',
    liaisonEx: '싫어 → [시러]',
    words: [
      { word: '많아', sound: '마나', meaning: 'many!' },
      { word: '좋아', sound: '조아', meaning: 'good!' },
      { word: '싫어', sound: '시러', meaning: 'no!' },
    ],
  },
  많고: {
    enGag: 'ㅎ + ㄱ collide like cannonball fire → [만코]!',
    sfx: '펑!! CANNON!',
    pastelBg: '#FEF2F2',
    groupTag: 'ㅎ규칙',
    syllable: '많',
    meaning: 'many and...',
    liaisonEx: '많지 → [만치]',
    words: [
      { word: '많고', sound: '만코', meaning: 'many &' },
      { word: '많다', sound: '만타', meaning: 'a lot' },
      { word: '싫고', sound: '실코', meaning: 'hate &' },
    ],
  },
};

const ALL_DOUBLE_ITEMS: DoubleBatchimItem[] = [
  ...DOUBLE_BATCHIM_FRONT_ITEMS,
  ...DOUBLE_BATCHIM_BACK_ITEMS,
];

const MATCH_QUIZ_ITEMS: { char: DoubleBatchimKey; clueKo: string; clueEn: string; answerNum: number }[] = [
  { char: 'ㄳ', clueKo: '피자 마지막 조각 내 몫!', clueEn: 'Last pizza slice share!', answerNum: 1 },
  { char: 'ㄵ', clueKo: '수영장 플라잉체어 착석!', clueEn: 'Pool flying chair sit!', answerNum: 2 },
  { char: '짧다', clueKo: '0.1초 초단축 롤러코스터!', clueEn: '0.1s short coaster!', answerNum: 3 },
  { char: 'ㄾ', clueKo: '강아지가 아이스크림 낼름!', clueEn: 'Puppy licks ice cream!', answerNum: 4 },
  { char: 'ㄺ', clueKo: '화난 수탉 황금알 퐁!', clueEn: 'Rooster golden egg!', answerNum: 5 },
  { char: 'ㄻ', clueKo: '텅 빈 냉장고 배고픔 회오리!', clueEn: 'Empty fridge starve!', answerNum: 6 },
  { char: 'ㄿ', clueKo: '시 읊다가 마이크 꿀꺽!', clueEn: 'Poetry mic gulp!', answerNum: 7 },
];

const MATCH_RIGHT_ORDER: DoubleBatchimKey[] = ['ㄺ', 'ㄳ', 'ㄿ', '짧다', 'ㄻ', 'ㄵ', 'ㄾ'];

const FILL_WORD_12 = [
  { emoji: '🍕', word: '몫', sound: '목', clue: 'share', color: '#EA580C' },
  { emoji: '🪑', word: '앉다', sound: '안따', clue: 'sit', color: '#0EA5E9' },
  { emoji: '🎢', word: '짧다', sound: '짤따', clue: 'short', color: '#EC4899' },
  { emoji: '🍦', word: '핥다', sound: '할따', clue: 'lick', color: '#D97706' },
  { emoji: '👻', word: '싫어', sound: '시러', clue: 'hate!', color: '#16A34A' },
  { emoji: '🚫', word: '없다', sound: '업따', clue: 'none', color: '#4F46E5' },
  { emoji: '🐓', word: '닭', sound: '닥', clue: 'chicken', color: '#DC2626' },
  { emoji: '❄️', word: '굶다', sound: '굼따', clue: 'starve', color: '#0284C7' },
  { emoji: '🎤', word: '읊다', sound: '읍따', clue: 'recite', color: '#EA580C' },
  { emoji: '🫧', word: '밟다', sound: '밥따', clue: 'step (예외!)', color: '#DB2777' },
  { emoji: '📖', word: '읽고', sound: '일꼬', clue: 'read & (예외!)', color: '#059669' },
  { emoji: '💣', word: '많고', sound: '만코', clue: 'many & (ㅎ축약)', color: '#B91C1C' },
];

export const DoubleBatchimWorksheetView: React.FC<DoubleBatchimWorksheetViewProps> = ({
  onClose,
}) => {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const page1Items = ALL_DOUBLE_ITEMS.slice(0, 4); // Front 1-4 (2x2)
  const page2Items = ALL_DOUBLE_ITEMS.slice(4, 10); // Front 5-8 + Back 1-2 (3x2)
  const page3Items = ALL_DOUBLE_ITEMS.slice(10, 15); // Back 3 + Exceptions + ㅎ (+ 1 Rule Card = 3x2)
  const totalPages = 6;

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderCard = (item: DoubleBatchimItem) => {
    const extra = DOUBLE_EXTRAS[item.char];
    return (
      <div
        key={item.char}
        className="rounded-xl border-2 bg-white p-2.5 print:p-1.5 flex flex-col justify-between gap-1.5 print:gap-1 break-inside-avoid"
        style={{ borderColor: item.color }}
      >
        <div className="grid grid-cols-12 gap-2 print:gap-1.5 items-stretch">
          <button
            type="button"
            onClick={() => speakWord(item.pronunciation)}
            className="col-span-4 rounded-lg p-1.5 flex flex-col items-center justify-center text-center cursor-pointer transition-transform active:scale-95"
            style={{ backgroundColor: extra.pastelBg }}
          >
            <span className="px-1.5 py-0.5 rounded bg-slate-900 text-white text-[8px] font-black mb-0.5">
              {extra.groupTag}
            </span>
            <span className="font-game text-2xl print:text-xl leading-none" style={{ color: item.color }}>
              {item.char}
            </span>
            <span className="mt-1 text-[10px] font-black text-slate-900 leading-tight">
              {item.triggerWord}
            </span>
            {showRomanization && (
              <span
                className="mt-0.5 px-1.5 py-0.5 rounded-full text-[8.5px] font-black text-white"
                style={{ backgroundColor: item.color }}
              >
                [{romanizeKorean(item.pronunciation)}]
              </span>
            )}
          </button>

          <div className="col-span-8 flex flex-col gap-1">
            <ComicConceptScene
              seriesNum={7}
              itemKey={item.char}
              color={item.color}
              pastelBg={extra.pastelBg}
              sfx={extra.sfx}
              ruleArrow={{ from: item.char, to: `[${item.repSound}]` }}
            />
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

        {/* Liaison vs Consonant Row */}
        <div className="flex items-center justify-between gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 print:py-0.5">
          <span className="text-[9.5px] font-black text-slate-800">
            발음: <span style={{ color: item.color }}>[{item.pronunciation}]</span>
          </span>
          <span className="text-[8.5px] font-black text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded">
            +모음: {extra.liaisonEx}
          </span>
        </div>

        {/* 3 Example Words */}
        <div className="grid grid-cols-3 gap-1">
          {extra.words.map((w, wi) => (
            <button
              key={w.word}
              type="button"
              onClick={() => speakWord(w.word)}
              className={`rounded-lg border px-1.5 py-1 print:py-0.5 text-left flex flex-col justify-between cursor-pointer hover:bg-slate-50 ${
                wi === 0 ? 'bg-amber-50/70' : 'bg-white'
              }`}
              style={{ borderColor: wi === 0 ? item.color : '#CBD5E1' }}
            >
              <span className="text-[10.5px] print:text-[9.5px] font-black text-slate-900 truncate">
                {w.word}
              </span>
              <span className="text-[8px] font-bold text-slate-600 truncate">
                [{w.sound}] · {w.meaning}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-slate-100 print:bg-white text-slate-900 font-body pb-12 print:pb-0">
      <WorksheetTopControls
        title="7. J-겹자음맨 (앞·뒷소리 겹받침) 컬러 학습지"
        pageBadge="6쪽 · 앞소리+뒷소리+예외 15종"
        subtitle="겹받침 1+2 통합 세트! 카드를 누르면 발음이 재생돼요!"
        showRomanization={showRomanization}
        onToggleRomanization={() => setShowRomanization((v) => !v)}
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
        onClose={onClose}
      />

      <div className="max-w-[920px] mx-auto px-3 sm:px-4 pt-4 print:pt-0 print:px-0 flex flex-col gap-6 print:gap-0">
        {/* PAGE 1: COVER + 4 FRONT CARDS */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetCoverHeader
            title="7. J-겹자음맨 (앞·뒷소리 겹받침) · All 15 Double Batchim Rules!"
            subtitle="놀이공원 대모험! 앞소리(8종) · 뒷소리(3종) · 필수예외(2종) · ㅎ규칙(2종) 완전 정복!"
            gradientClass="from-orange-50 via-rose-50 to-indigo-50"
            hpLabel="Tickets:"
            hpIcons="🎟️ 🎟️ 🎟️ 🎟️ 🎟️"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2 flex-1 content-start">
            {page1Items.map((item) => renderCard(item))}
          </div>

          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* PAGE 2: 6 CARDS (Front 5-8 + Back 1-2) · 3x2 */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            {page2Items.map((item) => renderCard(item))}
          </div>
          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: 5 CARDS (Back 3 + Exceptions + ㅎ) + GOLDEN LAW CARD · 3x2 */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            {page3Items.map((item) => renderCard(item))}

            <div className="rounded-xl border-2 border-slate-900 bg-gradient-to-br from-rose-50 via-amber-50 to-emerald-50 p-3 flex flex-col justify-between gap-1.5 break-inside-avoid">
              <div>
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[9px] font-black">
                  <span>🎡 AMUSEMENT PARK GOLDEN LAW</span>
                </div>
                <h3 className="font-game text-base text-slate-900 mt-1 font-normal">
                  겹받침 11종, 딱 이것만 기억하세요!
                </h3>
              </div>
              <div className="space-y-1 text-[9.5px] font-extrabold">
                <div className="bg-white border-2 border-orange-400 rounded-lg p-1.5">
                  <span className="text-orange-700 font-black">8개는 앞소리:</span> ㄳ·ㄵ·ㄶ·ㄼ·ㄽ·ㄾ·ㅀ·ㅄ
                </div>
                <div className="bg-white border-2 border-rose-500 rounded-lg p-1.5">
                  <span className="text-rose-700 font-black">3개만 뒷소리:</span> ㄺ(닭)·ㄻ(삶)·ㄿ(읊) → &ldquo;닭 삶아 읊다!&rdquo;
                </div>
                <div className="bg-white border-2 border-emerald-500 rounded-lg p-1.5">
                  <span className="text-emerald-700 font-black">2대 예외+ㅎ:</span> 밟다[밥따] · 읽고[일꼬] · 많아[마나] · 많고[만코]
                </div>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* PAGE 4: MISSIONS 1 & 2 */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetMasthead
            badge="FUN MISSIONS"
            badgeColorClass="bg-orange-600"
            title="겹받침 앞소리 vs 뒷소리 판별 배틀!"
            scoreTotal={22}
            gradientClass="from-orange-50 via-rose-50 to-indigo-50"
          />

          {/* Mission 1 (7 items, widened) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🎢 Mission 1. 놀이공원 에피소드 연결하기! (Draw a line!)
              </h3>
              <span className="text-[11px] font-extrabold text-orange-600">7 points</span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-6 flex flex-col gap-1.5">
                {MATCH_QUIZ_ITEMS.map((q) => {
                  const item = ALL_DOUBLE_ITEMS.find((b) => b.char === q.char)!;
                  const extra = DOUBLE_EXTRAS[q.char];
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
                        <ComicConceptScene
                          seriesNum={7}
                          itemKey={item.char}
                          color={item.color}
                          pastelBg={extra.pastelBg}
                          sfx={extra.sfx}
                          ruleArrow={{ from: item.char, to: `[${item.repSound}]` }}
                          size="compact"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-black text-slate-900 leading-tight">{q.clueKo}</div>
                        <div className="text-[9px] font-bold text-slate-600 leading-tight">{q.clueEn}</div>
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
                  const item = ALL_DOUBLE_ITEMS.find((b) => b.char === ch)!;
                  const extra = DOUBLE_EXTRAS[ch];
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => speakWord(item.pronunciation)}
                      className="flex items-center gap-2 rounded-xl border-2 border-slate-900 bg-white px-2.5 py-2 cursor-pointer hover:bg-slate-50 text-left"
                    >
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                      <span className="font-game text-lg w-9 text-center" style={{ color: item.color }}>
                        {item.sampleSyllable}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10.5px] font-black text-slate-900 leading-tight">
                          {item.triggerWord}
                        </div>
                        <div className="text-[8.5px] font-bold text-slate-500 truncate">
                          {extra.groupTag} · {extra.meaning}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mission 2: All 15 Pronunciation Lab */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🔬 Mission 2. 앞소리? 뒷소리? 15개 발음 [ ]를 완성하세요! (Write Exact Sound!)
              </h3>
              <span className="text-[11px] font-extrabold text-indigo-700">15 points</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 print:grid-cols-5 gap-1.5">
              {ALL_DOUBLE_ITEMS.map((item) => {
                const extra = DOUBLE_EXTRAS[item.char];
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => speakWord(item.pronunciation)}
                    className="rounded-lg border-2 border-slate-200 bg-slate-50/70 px-2 py-1.5 flex flex-col justify-between gap-1 text-left cursor-pointer hover:border-slate-400"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-game text-sm text-slate-900">
                        {item.triggerWord.split(' ')[0]}
                      </span>
                      <span className="text-[8px] font-black text-slate-500">{extra.groupTag}</span>
                    </div>
                    <div
                      className="h-6 rounded border border-dashed bg-white flex items-center justify-center font-game text-xs"
                      style={{ borderColor: item.color, color: showAnswers ? item.color : 'transparent' }}
                    >
                      {showAnswers ? `[${item.pronunciation}]` : ''}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <WorksheetFooter pageNum={4} totalPages={totalPages} />
        </section>

        {/* PAGE 5: MISSION 3 (12) + 15 CUT-OUTS + CERT + ANSWER KEY */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2.5 print:gap-1.5">
          <WorksheetMasthead
            badge="QUIZ & CUT-OUTS"
            badgeColorClass="bg-indigo-600"
            title="겹받침 실전 12문항 & 오려 쓰는 포카 15장!"
            scoreTotal={12}
            gradientClass="from-indigo-50 via-orange-50 to-rose-50"
          />

          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✏️ Mission 3. 소리와 뜻을 보고 빈칸에 알맞은 단어를 써 보세요! (Write Double Batchim Word!)
              </h3>
              <span className="text-[11px] font-extrabold text-indigo-700">12 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
              {FILL_WORD_12.map((q) => (
                <button
                  key={q.word}
                  type="button"
                  onClick={() => speakWord(q.sound)}
                  className="rounded-xl border-2 bg-white p-1.5 flex items-center gap-1.5 text-left cursor-pointer hover:bg-slate-50"
                  style={{ borderColor: q.color }}
                >
                  <span className="text-lg leading-none shrink-0">{q.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10.5px] font-black text-rose-600">[{q.sound}]</span>
                      <span className="w-12 h-5 rounded border border-dashed bg-slate-50 shrink-0" style={{ borderColor: q.color }} />
                    </div>
                    <div className="text-[8.5px] font-bold text-slate-600 truncate">{q.clue}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 15 Cut-Out Cards (5x3) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-sm text-slate-900 font-normal">
                ✂️ 오려 쓰는 겹받침 포카 15장! (Front = Word · Guess the Real Sound!)
              </h3>
              <span className="text-[9.5px] font-bold text-slate-500">Tap any card to hear!</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 print:grid-cols-5 gap-1">
              {ALL_DOUBLE_ITEMS.map((item) => {
                const extra = DOUBLE_EXTRAS[item.char];
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => speakWord(item.pronunciation)}
                    className="rounded-lg border-2 border-dashed p-1 flex flex-col items-center text-center cursor-pointer"
                    style={{ borderColor: item.color, backgroundColor: extra.pastelBg }}
                  >
                    <span className="font-game text-base leading-none" style={{ color: item.color }}>
                      {item.triggerWord.split(' ')[0]}
                    </span>
                    <span className="text-[8.5px] font-black text-slate-900">[{item.pronunciation}]</span>
                    <span className="text-[7.5px] font-bold text-slate-600 truncate max-w-full">
                      {extra.groupTag} · {extra.meaning}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <WorksheetCertificate
            badge="🏆 OFFICIAL DOUBLE BATCHIM MASTER"
            title="I Survived All 15 Double Batchim Rules & Exceptions!"
            subtitle="앞소리 8종 + 뒷소리 3종(닭·삶·읊) + 예외(밟다·읽고) + ㅎ규칙 완전 정복!"
            gradientClass="from-orange-50 via-rose-50 to-emerald-50"
            accentTextClass="text-orange-700"
            activeChar="닭"
          />

          {showAnswers && (
            <WorksheetAnswerKey
              mission1="1(피자)→몫 · 2(의자)→앉다 · 3(롤러코스터)→짧다 · 4(아이스크림)→핥다 · 5(수탉)→닭 · 6(냉장고)→굶다 · 7(마이크)→읊다"
              mission2="몫[목] · 앉다[안따] · 많네[만네] · 짧다[짤따] · 외곬[외골] · 핥다[할따] · 싫어[시러] · 없다[업따] · 닭[닥] · 굶다[굼따] · 읊다[읍따] · 밟다[밥따] · 읽고[일꼬] · 많아[마나] · 많고[만코]"
              mission3="몫 · 앉다 · 짧다 · 핥다 · 싫어 · 없다 · 닭 · 굶다 · 읊다 · 밟다 · 읽고 · 많고"
            />
          )}

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>

        {/* PAGE 6: ULTIMATE 1-PAGE DOUBLE BATCHIM MASTER SHEET */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-1.5">
          <WorksheetMasterHeader
            badge="겹받침 15종 완전 정복"
            title="한 장으로 끝내는 한국어 겹받침 총정리 & 예외 타파 비법!"
            gradientClass="from-orange-50 via-rose-50 to-indigo-50"
          />

          {/* All 15 Compact Cards + 1 Rule Banner = 4x4 Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1">
            {ALL_DOUBLE_ITEMS.map((item) => {
              const extra = DOUBLE_EXTRAS[item.char];
              return (
                <button
                  key={item.char}
                  type="button"
                  onClick={() => speakWord(item.pronunciation)}
                  className="rounded-lg border-2 bg-white p-1 flex flex-col gap-0.5 text-left cursor-pointer hover:bg-slate-50 break-inside-avoid"
                  style={{ borderColor: item.color }}
                >
                  <div className="grid grid-cols-12 gap-1 items-stretch">
                    <div
                      className="col-span-5 rounded p-0.5 flex flex-col items-center justify-center text-center"
                      style={{ backgroundColor: extra.pastelBg }}
                    >
                      <span className="text-[7px] font-black text-slate-500 leading-none">
                        {extra.groupTag}
                      </span>
                      <span className="font-game text-lg print:text-base leading-none" style={{ color: item.color }}>
                        {item.char}
                      </span>
                      <span className="text-[8.5px] font-black text-slate-900 leading-none mt-0.5">
                        [{item.pronunciation}]
                      </span>
                    </div>
                    <div className="col-span-7 flex flex-col justify-between">
                      <ComicConceptScene
                        seriesNum={7}
                        itemKey={item.char}
                        color={item.color}
                        pastelBg={extra.pastelBg}
                        sfx={extra.sfx}
                        ruleArrow={{ from: item.char, to: item.repSound }}
                        size="mini"
                      />
                      <div className="text-[7.5px] font-extrabold text-slate-800 truncate">
                        {item.triggerWord.split(' ')[0]} · {extra.meaning}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            {/* 16th slot fills 4x4 */}
            <button
              type="button"
              onClick={() => speakWord('닭 삶 읊다 밟다 읽고')}
              className="rounded-lg border-2 border-slate-900 bg-slate-900 text-white p-1.5 flex flex-col justify-between text-left cursor-pointer"
            >
              <div className="text-[8.5px] font-black text-amber-300">🎵 3-Word Mnemonic!</div>
              <div className="font-game text-xs text-white leading-tight">
                &ldquo;닭 삶아 읊다!&rdquo;
              </div>
              <div className="text-[7.5px] font-bold text-slate-300 leading-tight">
                ONLY ㄺ·ㄻ·ㄿ pick BACK! All rest pick FRONT!
              </div>
            </button>
          </div>

          {/* Expert Foreign-Learner Guide (2x2) */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-1.5">
            <div className="rounded-xl border-2 border-slate-900 bg-orange-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-0.5">
              <span className="text-[10px] font-black text-slate-900">
                1️⃣ 앞소리 vs 뒷소리: 왜 둘 중 하나만 읽을까요?
              </span>
              <p className="text-[8.5px] font-bold text-slate-700 leading-snug">
                Korean NEVER squeezes two consonants together at the end of a syllable (unlike English &ldquo;mi<strong>lk</strong>&rdquo;).
                Pick <strong>ONLY 1</strong>! Usually the <strong>FRONT</strong> wins (앉다→안따, 없다→업따). Only <strong>ㄺ·ㄻ·ㄿ</strong> pick the <strong>BACK</strong> (닭→닥, 삶→삼)!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-rose-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-0.5">
              <span className="text-[10px] font-black text-slate-900">
                2️⃣ 시험 1순위 예외: &ldquo;밟다 [밥따]&rdquo; &amp; &ldquo;읽고 [일꼬]&rdquo;!
              </span>
              <p className="text-[8.5px] font-bold text-slate-700 leading-snug">
                • <strong>ㄼ</strong> picks FRONT (짧다 [짤따], 여덟 [여덜]), <strong>EXCEPT 밟다</strong> (to step on) → <strong>[밥따]</strong>!<br />
                • <strong>ㄺ</strong> picks BACK (닭 [닥], 읽다 [익따]), <strong>EXCEPT before ㄱ</strong> → drops ㄱ so <strong>읽고</strong> = <strong>[일꼬]</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-sky-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-0.5">
              <span className="text-[10px] font-black text-slate-900">
                3️⃣ 둘 다 살아나는 기적! 뒤에 &lsquo;모음(ㅇ)&rsquo;이 올 때!
              </span>
              <p className="text-[8.5px] font-bold text-slate-700 leading-snug">
                Wait! Nothing was deleted—the 2nd consonant just sleeps until a vowel arrives!
                <strong> 앉다 [안따] → 앉아요 [안자요]</strong>! <strong>닭 [닥] → 닭이 [달기]</strong>! <strong>없다 [업따] → 없어요 [업써요]</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-emerald-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-0.5">
              <span className="text-[10px] font-black text-slate-900">
                4️⃣ ㄶ · ㅀ 겹받침의 &lsquo;ㅎ&rsquo; 슈퍼파워!
              </span>
              <p className="text-[8.5px] font-bold text-slate-700 leading-snug">
                • Before vowel (많아·싫어): ㅎ turns invisible, ㄴ/ㄹ jumps → <strong>[마나] · [시러]</strong>!<br />
                • Before ㄱ·ㄷ·ㅈ (많고·싫다): ㅎ fuses like fireworks → <strong>[만코] · [실타]</strong>!
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={6} totalPages={totalPages} />
        </section>
      </div>
    </div>
  );
};
