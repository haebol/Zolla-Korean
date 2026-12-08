import React, { useState } from 'react';
import { BATCHIM2_ITEMS, Batchim2Item } from './JollamanBatchim2Simulation';
import { Batchim2Key } from './JollamanSprites6';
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

interface Batchim2WorksheetViewProps {
  onClose: () => void;
}

interface Batchim2Extra {
  enGag: string;
  sfx: string;
  pastelBg: string;
  repRom: string;
  meaning: string;
  liaisonEx: string;
  words: { word: string; sound: string; emoji: string; meaning: string }[];
}

const BATCHIM2_EXTRAS: Record<Batchim2Key, Batchim2Extra> = {
  ㅋ: {
    enGag: 'Skillet flips pancake—extra stroke snaps into [ㄱ]!',
    sfx: '뚝!! SNAP!',
    pastelBg: '#F0F9FF',
    repRom: 'k',
    meaning: 'kitchen',
    liaisonEx: '부엌에 → [부어케]',
    words: [
      { word: '부엌', sound: '부억', emoji: '🍳', meaning: 'kitchen' },
      { word: '동녘', sound: '동녁', emoji: '🌅', meaning: 'east' },
      { word: '키읔', sound: '키윽', emoji: '🔤', meaning: 'letter ㅋ' },
    ],
  },
  ㄲ: {
    enGag: 'Snowstorm freezes twin ㄲ into one calm [ㄱ]!',
    sfx: '꽁꽁! FREEZE!',
    pastelBg: '#E0F2FE',
    repRom: 'k',
    meaning: 'outside',
    liaisonEx: '밖에 → [바께]',
    words: [
      { word: '밖', sound: '박', emoji: '🚪', meaning: 'outside' },
      { word: '깎다', sound: '깍따', emoji: '✂️', meaning: 'peel / cut' },
      { word: '볶다', sound: '복따', emoji: '🥘', meaning: 'stir-fry' },
    ],
  },
  ㅌ: {
    enGag: 'Pulling giant radish drops middle bar into [ㄷ]!',
    sfx: '뻥!! POP!',
    pastelBg: '#FFF1F2',
    repRom: 't',
    meaning: 'farm field',
    liaisonEx: '밭에 → [바테]',
    words: [
      { word: '밭', sound: '받', emoji: '🌾', meaning: 'field' },
      { word: '밑', sound: '믿', emoji: '⬇️', meaning: 'bottom' },
      { word: '끝', sound: '끋', emoji: '🏁', meaning: 'end' },
    ],
  },
  ㅅ: {
    enGag: 'Chef puts on crisp white coat & ties apron belt!',
    sfx: '질끈! TIE!',
    pastelBg: '#FEF2F2',
    repRom: 't',
    meaning: 'chef clothes',
    liaisonEx: '옷이 → [오시]',
    words: [
      { word: '옷', sound: '옫', emoji: '👨‍🍳', meaning: 'chef coat' },
      { word: '빗', sound: '빋', emoji: '🪮', meaning: 'comb' },
      { word: '다섯', sound: '다섣', emoji: '5️⃣', meaning: 'five' },
    ],
  },
  ㅆ: {
    enGag: 'Secret box pops golden [ㄷ] broth pack into hotpot!',
    sfx: '쏙!! SPLASH!',
    pastelBg: '#FFE4E6',
    repRom: 't',
    meaning: 'to exist',
    liaisonEx: '있어 → [이써]',
    words: [
      { word: '있다', sound: '읻따', emoji: '🍲', meaning: 'exist / have' },
      { word: '갔다', sound: '갇따', emoji: '🏃', meaning: 'went' },
      { word: '맛있다', sound: '마싣따', emoji: '😋', meaning: 'delicious' },
    ],
  },
  ㅈ: {
    enGag: 'Chef shapes angular ㅈ dough into plump [ㄷ] dumpling!',
    sfx: '조물! SHAPE!',
    pastelBg: '#FFFBEB',
    repRom: 't',
    meaning: 'shape dumplings',
    liaisonEx: '빚어 → [비저]',
    words: [
      { word: '빚다', sound: '빋따', emoji: '🥟', meaning: 'shape' },
      { word: '맞다', sound: '맏따', emoji: '⭕', meaning: 'correct' },
      { word: '찾다', sound: '찯따', emoji: '🔍', meaning: 'find' },
    ],
  },
  ㅊ: {
    enGag: 'Snaps ㅊ flower -> top dot & bar vanish into ㅅ -> wilts to [ㄷ]!',
    sfx: '뚝~ 축! WILT!',
    pastelBg: '#FDF2F8',
    repRom: 't',
    meaning: 'flower',
    liaisonEx: '꽃이 → [꼬치]',
    words: [
      { word: '꽃', sound: '꼳', emoji: '🌸', meaning: 'flower' },
      { word: '빛', sound: '빋', emoji: '✨', meaning: 'light' },
      { word: '몇', sound: '멷', emoji: '❓', meaning: 'how many' },
    ],
  },
  ㅍ: {
    enGag: 'Sky-high dumpling tower crushes ㅍ table flat into [ㅂ]!',
    sfx: '우지직!! 우승!',
    pastelBg: '#ECFDF5',
    repRom: 'p',
    meaning: 'to be high',
    liaisonEx: '높아 → [노파]',
    words: [
      { word: '높다', sound: '놉따', emoji: '👑', meaning: 'to be high' },
      { word: '숲', sound: '숩', emoji: '🌲', meaning: 'forest' },
      { word: '잎', sound: '입', emoji: '🍃', meaning: 'leaf' },
    ],
  },
};

const MATCH_QUIZ_ITEMS: { char: Batchim2Key; clueEn: string; clueKo: string; answerNum: number }[] = [
  { char: 'ㅋ', clueKo: '반죽이 머리 위 철푸덕! 납작 [ㄱ]!', clueEn: 'Kitchen skillet splat!', answerNum: 1 },
  { char: 'ㅅ', clueKo: '흰 요리사 옷 입고 앞치마 질끈!', clueEn: 'Chef coat & apron tie!', answerNum: 2 },
  { char: 'ㅈ', clueKo: '만두 10개 빠르게 빚어 찜통에!', clueEn: 'Rapidly shaping 10 dumplings!', answerNum: 3 },
  { char: 'ㅊ', clueKo: '꽃 꺾자 ㅅ 되고 축 쳐져 [ㄷ]!', clueEn: 'Picked flower wilts to [ㄷ]!', answerNum: 4 },
  { char: 'ㅆ', clueKo: '헤매다 비밀육수 발견! "있다!!!"', clueEn: 'Secret [ㄷ] broth splash!', answerNum: 5 },
  { char: 'ㅍ', clueKo: '만두 탑 높다! 테이블 주저앉아 [ㅂ] 우승!', clueEn: 'High dumpling tower wins!', answerNum: 6 },
];

const MATCH_RIGHT_ORDER: Batchim2Key[] = ['ㅊ', 'ㅋ', 'ㅍ', 'ㅅ', 'ㅆ', 'ㅈ'];

const FILL_QUIZ_12 = [
  { emoji: '🍳', word: '부엌', sound: '부억', missingTop: '어', prefix: '부', meaning: 'kitchen', rep: '[ㄱ]', color: '#0284C7' },
  { emoji: '🚪', word: '밖', sound: '박', missingTop: '바', prefix: '', meaning: 'outside', rep: '[ㄱ]', color: '#0284C7' },
  { emoji: '👑', word: '높', sound: '놉', missingTop: '노', prefix: '', suffix: '다', meaning: 'high', rep: '[ㅂ]', color: '#059669' },
  { emoji: '🌾', word: '밭', sound: '받', missingTop: '바', prefix: '', meaning: 'farm field', rep: '[ㄷ]', color: '#E11D48' },
  { emoji: '🌸', word: '꽃', sound: '꼳', missingTop: '꼬', prefix: '', meaning: 'flower', rep: '[ㄷ]', color: '#E11D48' },
  { emoji: '👨‍🍳', word: '옷', sound: '옫', missingTop: '오', prefix: '', meaning: 'chef coat', rep: '[ㄷ]', color: '#E11D48' },
  { emoji: '🥟', word: '빚', sound: '빋', missingTop: '비', prefix: '', suffix: '다', meaning: 'shape', rep: '[ㄷ]', color: '#E11D48' },
  { emoji: '🍲', word: '있', sound: '읻', missingTop: '이', prefix: '', suffix: '다', meaning: 'exist', rep: '[ㄷ]', color: '#E11D48' },
  { emoji: '🌲', word: '숲', sound: '숩', missingTop: '수', prefix: '', meaning: 'forest', rep: '[ㅂ]', color: '#059669' },
  { emoji: '🍃', word: '잎', sound: '입', missingTop: '이', prefix: '', meaning: 'leaf', rep: '[ㅂ]', color: '#059669' },
  { emoji: '➡️', word: '앞', sound: '압', missingTop: '아', prefix: '', meaning: 'front', rep: '[ㅂ]', color: '#059669' },
  { emoji: '🏁', word: '끝', sound: '끋', missingTop: '끄', prefix: '', meaning: 'end', rep: '[ㄷ]', color: '#E11D48' },
];

export const Batchim2WorksheetView: React.FC<Batchim2WorksheetViewProps> = ({ onClose }) => {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const page1Items = BATCHIM2_ITEMS.slice(0, 4); // ㅋ ㄲ ㅌ ㅊ (2x2)
  const page2Items = BATCHIM2_ITEMS.slice(4, 8); // ㅅ ㅈ ㅆ ㅍ (+ Boss Map)
  const totalPages = 5;

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderCard = (item: Batchim2Item) => {
    const extra = BATCHIM2_EXTRAS[item.char];
    return (
      <div
        key={item.char}
        className="rounded-xl border-2 bg-white p-2.5 print:p-1.5 flex flex-col justify-between gap-1.5 print:gap-1 break-inside-avoid"
        style={{ borderColor: item.color }}
      >
        <div className="grid grid-cols-12 gap-2 print:gap-1.5 items-stretch">
          <button
            type="button"
            onClick={() => speakWord(`${item.triggerWord}, ${item.pronunciation}`)}
            className="col-span-4 rounded-lg p-1.5 flex flex-col items-center justify-center text-center cursor-pointer transition-transform active:scale-95"
            style={{ backgroundColor: extra.pastelBg }}
          >
            <div className="flex items-center gap-1 leading-none">
              <span className="font-game text-2xl print:text-xl text-slate-600">{item.char}</span>
              <span className="text-xs font-black text-slate-400">➔</span>
              <span className="font-game text-3xl print:text-2xl" style={{ color: item.color }}>
                [{item.repSound}]
              </span>
            </div>
            <span className="mt-1 text-xs font-black text-slate-900">
              {item.triggerWord} [{item.pronunciation}]
            </span>
            {showRomanization && (
              <span
                className="mt-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-black text-white"
                style={{ backgroundColor: item.color }}
              >
                [-{extra.repRom}]
              </span>
            )}
          </button>

          <div className="col-span-8 flex flex-col gap-1">
            <ComicConceptScene
              seriesNum={6}
              itemKey={item.char}
              color={item.color}
              pastelBg={extra.pastelBg}
              sfx={extra.sfx}
              ruleArrow={{ from: `${item.triggerWord}`, to: `[${item.pronunciation}]` }}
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

        {/* Tracing + Liaison Contrast */}
        <div className="flex items-center justify-between gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 print:py-0.5">
          <div className="flex items-center gap-1">
            <span
              className="w-7 h-6 rounded border-2 flex items-center justify-center font-game text-sm bg-white"
              style={{ borderColor: item.color, color: item.color }}
            >
              {item.sampleSyllable}
            </span>
            <span className="w-7 h-6 rounded border border-dashed border-slate-400 flex items-center justify-center font-game text-sm text-slate-300 bg-white">
              {item.sampleSyllable}
            </span>
            <span className="text-[9px] font-black text-slate-700 ml-1">
              = [{item.pronunciation}]
            </span>
          </div>
          <span className="text-[8.5px] font-black text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded">
            +{`ㅇ`}: {extra.liaisonEx}
          </span>
        </div>

        {/* 3 Vocabulary Words */}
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
              <div className="flex items-center justify-between gap-0.5">
                <span className="text-xs leading-none">{w.emoji}</span>
                <span className="text-[10.5px] print:text-[9.5px] font-black text-slate-900 truncate">
                  {w.word}
                </span>
              </div>
              <div className="text-[8.5px] font-bold text-slate-600 truncate">
                [{w.sound}] · {w.meaning}
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-slate-100 print:bg-white text-slate-900 font-body pb-12 print:pb-0">
      <WorksheetTopControls
        title="6. J-받침맨 2 컬러 학습지"
        pageBadge="5쪽 · 대표음화 8종"
        subtitle="대표음화 3대장([ㄱ][ㄷ][ㅂ]) 카드를 눌러 발음을 확인하세요!"
        showRomanization={showRomanization}
        onToggleRomanization={() => setShowRomanization((v) => !v)}
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
        onClose={onClose}
      />

      <div className="max-w-[920px] mx-auto px-3 sm:px-4 pt-4 print:pt-0 print:px-0 flex flex-col gap-6 print:gap-0">
        {/* PAGE 1: COVER + 4 CARDS (ㅋ ㄲ ㅌ ㅊ) */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetCoverHeader
            title="6. J-받침맨 2 · Representative Sounds (음절의 끝소리 규칙)!"
            subtitle="8개 고난도 받침(ㅋ·ㄲ / ㅌ·ㅊ·ㅅ·ㅈ·ㅆ / ㅍ)이 대표음 [ㄱ·ㄷ·ㅂ]로 변신하는 마법!"
            gradientClass="from-sky-50 via-rose-50 to-emerald-50"
            hpLabel="Shields:"
            hpIcons="🛡️ 🛡️ 🛡️ 🛡️ 🛡️"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2 flex-1 content-start">
            {page1Items.map((item) => renderCard(item))}
          </div>

          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* PAGE 2: 4 CARDS (ㅅ ㅈ ㅆ ㅍ) + 3-BOSS FUNNEL CARD */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            {page2Items.map((item) => renderCard(item))}

            {/* 5th Card: 3 Boss Funnel */}
            <div className="sm:col-span-2 print:col-span-2 rounded-xl border-2 border-slate-900 bg-gradient-to-br from-sky-50 via-rose-50 to-emerald-50 p-3 flex flex-col justify-between gap-1.5 break-inside-avoid">
              <div>
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[9px] font-black">
                  <span>🎯 THE 3 BOSS FUNNEL RULE</span>
                </div>
                <h3 className="font-game text-base text-slate-900 mt-1 font-normal">
                  모든 받침 → 오직 7개 대표음으로 합체!
                </h3>
              </div>
              <div className="space-y-1.5 text-[10px] font-extrabold">
                <div className="bg-white border-2 border-sky-500 rounded-lg px-2 py-1.5 flex items-center justify-between">
                  <span>ㄱ · ㅋ · ㄲ</span>
                  <span className="font-black text-sky-700">➔ [ㄱ] (-k)</span>
                </div>
                <div className="bg-white border-2 border-rose-500 rounded-lg px-2 py-1.5 flex items-center justify-between">
                  <span>ㄷ · ㅌ · ㅅ · ㅆ · ㅈ · ㅊ</span>
                  <span className="font-black text-rose-700">➔ [ㄷ] (-t)</span>
                </div>
                <div className="bg-white border-2 border-emerald-500 rounded-lg px-2 py-1.5 flex items-center justify-between">
                  <span>ㅂ · ㅍ</span>
                  <span className="font-black text-emerald-700">➔ [ㅂ] (-p)</span>
                </div>
              </div>
              <div className="text-[9px] font-bold text-slate-600 text-center">
                + ㄴ·ㄹ·ㅁ·ㅇ stay unchanged → <strong>Total 7 Sounds!</strong>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: MISSIONS 1 & 2 */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetMasthead
            badge="FUN MISSIONS"
            badgeColorClass="bg-rose-600"
            title="대표음화 3대장 변신 배틀 & 발음 변환 실험실!"
            scoreTotal={14}
            gradientClass="from-rose-50 via-sky-50 to-emerald-50"
          />

          {/* Mission 1 */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3.5 print:p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🛡️ Mission 1. 어떤 대표음 변신 에피소드일까? (Draw a line!)
              </h3>
              <span className="text-[11px] font-extrabold text-rose-600">6 points</span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-6 flex flex-col gap-1.5">
                {MATCH_QUIZ_ITEMS.map((q) => {
                  const item = BATCHIM2_ITEMS.find((b) => b.char === q.char)!;
                  const extra = BATCHIM2_EXTRAS[q.char];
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
                          seriesNum={6}
                          itemKey={item.char}
                          color={item.color}
                          pastelBg={extra.pastelBg}
                          sfx={extra.sfx}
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
                  const item = BATCHIM2_ITEMS.find((b) => b.char === ch)!;
                  const extra = BATCHIM2_EXTRAS[ch];
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => speakWord(item.triggerWord)}
                      className="flex items-center gap-2 rounded-xl border-2 border-slate-900 bg-white px-2.5 py-2 cursor-pointer hover:bg-slate-50 text-left"
                    >
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                      <span className="font-game text-xl w-7 text-center" style={{ color: item.color }}>
                        {ch}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-black text-slate-900 leading-tight">
                          {item.triggerWord} → [{item.repSound}]
                        </div>
                        <div className="text-[9px] font-bold text-slate-500 truncate">{extra.sfx}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mission 2: Neutralization Sound Converter (All 8) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3.5 print:p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🔬 Mission 2. 글자를 대표음 발음 [ ]로 바꾸어 써 보세요! (Convert to Neutralized Sound!)
              </h3>
              <span className="text-[11px] font-extrabold text-sky-700">8 points</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {BATCHIM2_ITEMS.map((item) => {
                const extra = BATCHIM2_EXTRAS[item.char];
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => speakWord(item.triggerWord)}
                    className="rounded-xl border-2 border-slate-200 bg-slate-50/70 px-2.5 py-2 flex items-center justify-between gap-1 text-left cursor-pointer hover:border-slate-400"
                  >
                    <div>
                      <div className="font-game text-lg text-slate-900 leading-none">
                        {item.triggerWord}
                      </div>
                      <div className="text-[8.5px] font-bold text-slate-500 mt-0.5">
                        받침 {item.char} · {extra.meaning}
                      </div>
                    </div>
                    <span
                      className="min-w-[48px] h-8 px-1.5 rounded-lg border-2 border-dashed bg-white flex items-center justify-center font-game text-sm"
                      style={{ borderColor: item.color, color: showAnswers ? item.color : 'transparent' }}
                    >
                      {showAnswers ? `[${item.pronunciation}]` : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* PAGE 4: MISSION 3 (12 WORDS) + 8 CUT-OUTS + CERT + ANSWER KEY */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetMasthead
            badge="WORD QUIZ & CARDS"
            badgeColorClass="bg-sky-600"
            title="고난도 받침 12문항 퀴즈 & 오려 쓰는 포카 8장!"
            scoreTotal={12}
            gradientClass="from-sky-50 via-rose-50 to-emerald-50"
          />

          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✏️ Mission 3. 대표음 힌트와 그림을 보고 진짜 스펠링 받침을 채우세요! (Write Real Spelling!)
              </h3>
              <span className="text-[11px] font-extrabold text-sky-700">12 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-2">
              {FILL_QUIZ_12.map((q) => (
                <button
                  key={q.word}
                  type="button"
                  onClick={() => speakWord(q.word)}
                  className="rounded-xl border-2 bg-white p-1.5 flex items-center gap-1.5 text-left cursor-pointer hover:bg-slate-50"
                  style={{ borderColor: q.color }}
                >
                  <span className="text-xl leading-none shrink-0">{q.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-0.5 font-game text-base leading-none text-slate-900">
                      {q.prefix && <span>{q.prefix}</span>}
                      <span className="inline-flex flex-col items-center leading-none">
                        <span className="text-sm">{q.missingTop}</span>
                        <span
                          className="w-5 h-3.5 rounded border border-dashed bg-slate-50"
                          style={{ borderColor: q.color }}
                        />
                      </span>
                      {q.suffix && <span className="text-xs">{q.suffix}</span>}
                      <span className="text-[9px] font-black text-slate-500 ml-0.5">→{q.rep}</span>
                    </div>
                    <div className="text-[8.5px] font-extrabold text-slate-700 mt-0.5 truncate">
                      [{q.sound}] · <span className="text-rose-600">{q.meaning}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 8 Cut-Outs + 2 Rule Cards in 5x2 */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✂️ 오려 쓰는 받침 2 포카 8장! (Cut-Out Flashcards)
              </h3>
              <span className="text-[10px] font-bold text-slate-500">
                Front = Real Spelling · Shout the Representative Sound!
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-1.5">
              {BATCHIM2_ITEMS.map((item) => {
                const extra = BATCHIM2_EXTRAS[item.char];
                const w0 = extra.words[0];
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => speakWord(w0.word)}
                    className="rounded-lg border-2 border-dashed p-1.5 flex flex-col items-center text-center cursor-pointer hover:opacity-90"
                    style={{ borderColor: item.color, backgroundColor: extra.pastelBg }}
                  >
                    <span className="font-game text-xl leading-none" style={{ color: item.color }}>
                      {item.char} → [{item.repSound}]
                    </span>
                    <span className="text-base leading-none my-0.5">{w0.emoji}</span>
                    <span className="text-[10px] font-black text-slate-900 leading-tight">
                      {w0.word} [{w0.sound}]
                    </span>
                    <span className="text-[8px] font-bold text-slate-600 leading-tight">
                      {w0.meaning}
                    </span>
                  </button>
                );
              })}

              <div className="rounded-lg border-2 border-slate-900 bg-slate-900 text-white p-1.5 flex flex-col items-center justify-center text-center">
                <span className="text-sm leading-none">🛡️</span>
                <span className="font-game text-xs text-amber-300 mt-0.5">3 Bosses</span>
                <span className="text-[8.5px] font-black text-white">[ㄱ] [ㄷ] [ㅂ]</span>
                <span className="text-[7px] text-slate-300">8 Letters → 3!</span>
              </div>

              <div className="rounded-lg border-2 border-violet-700 bg-violet-50 text-violet-950 p-1.5 flex flex-col items-center justify-center text-center">
                <span className="text-sm leading-none">✨</span>
                <span className="font-game text-xs text-violet-700 mt-0.5">ㅎ 별도</span>
                <span className="text-[8px] font-black">좋다 → [조타]</span>
                <span className="text-[7px] text-violet-700">좋아 → [조아]</span>
              </div>
            </div>
          </div>

          <WorksheetCertificate
            badge="🏆 OFFICIAL BATCHIM-2 NEUTRALIZATION MASTER"
            title="I Mastered All 8 High-Level Final Consonants!"
            subtitle="ㅋ·ㄲ·ㅌ·ㅊ·ㅅ·ㅈ·ㅆ·ㅍ 대표음화 완료! Next Stop: Double Batchim (겹받침)!"
            gradientClass="from-sky-50 via-rose-50 to-emerald-50"
            accentTextClass="text-sky-700"
            activeChar="ㅍ"
          />

          {showAnswers && (
            <WorksheetAnswerKey
              mission1="1(반죽철푸덕)→ㅋ · 2(요리사옷)→ㅅ · 3(만두10개)→ㅈ · 4(꽃시듬)→ㅊ · 5(비밀육수)→ㅆ · 6(만두탑높다)→ㅍ"
              mission2="[부억] · [박] · [놉따] · [받] · [꼳] · [옫] · [빋따] · [읻따]"
              mission3="부엌(ㅋ) · 밖(ㄲ) · 높다(ㅍ) · 밭(ㅌ) · 꽃(ㅊ) · 옷(ㅅ) · 빚다(ㅈ) · 있다(ㅆ) · 숲(ㅍ) · 잎(ㅍ) · 앞(ㅍ) · 끝(ㅌ)"
            />
          )}

          <WorksheetFooter pageNum={4} totalPages={totalPages} />
        </section>

        {/* PAGE 5: ULTIMATE 1-PAGE MASTER SHEET */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetMasterHeader
            badge="받침 8종 → [ㄱ][ㄷ][ㅂ] 총정리"
            title="한 장으로 끝내는 대표음화 8종 총정리 & 외국인 함정 탈출 비법!"
            gradientClass="from-sky-50 via-rose-50 to-emerald-50"
          />

          {/* 8 Compact Comic Cards + 4-Col Boss Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 print:gap-1">
            {BATCHIM2_ITEMS.map((item) => {
              const extra = BATCHIM2_EXTRAS[item.char];
              const w0 = extra.words[0];
              return (
                <button
                  key={item.char}
                  type="button"
                  onClick={() => speakWord(w0.word)}
                  className="rounded-xl border-2 bg-white p-1.5 print:p-1 flex flex-col gap-1 text-left cursor-pointer hover:bg-slate-50 break-inside-avoid"
                  style={{ borderColor: item.color }}
                >
                  <div className="grid grid-cols-12 gap-1 items-stretch">
                    <div
                      className="col-span-5 rounded-md p-1 flex flex-col items-center justify-center text-center"
                      style={{ backgroundColor: extra.pastelBg }}
                    >
                      <span className="font-game text-xl print:text-[18px] leading-none" style={{ color: item.color }}>
                        {item.char}→{item.repSound}
                      </span>
                      <span className="mt-0.5 text-[9.5px] font-black text-slate-900 leading-none">
                        [{item.pronunciation}]
                      </span>
                      {showRomanization && (
                        <span
                          className="mt-0.5 px-1 py-0.5 rounded-full text-[7px] font-black text-white leading-none"
                          style={{ backgroundColor: item.color }}
                        >
                          [-{extra.repRom}]
                        </span>
                      )}
                    </div>

                    <div className="col-span-7 flex flex-col justify-between gap-0.5">
                      <ComicConceptScene
                        seriesNum={6}
                        itemKey={item.char}
                        color={item.color}
                        pastelBg={extra.pastelBg}
                        sfx={extra.sfx}
                        size="mini"
                      />
                      <div className="text-[8px] font-extrabold text-slate-800 truncate px-0.5">
                        {w0.emoji} {w0.word} · {w0.meaning}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Boss Card filling the bottom row cleanly */}
            <div className="col-span-2 sm:col-span-4 print:col-span-4 rounded-xl border-2 border-slate-900 bg-slate-900 text-white p-2 print:p-1.5 flex items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="text-[10px] font-black text-amber-300">
                  🎵 끝소리 변신 8종 ➔ 3대장 공식 (Tap to Hear!)
                </div>
                <button
                  type="button"
                  onClick={() => speakWord('부억 박 받 꼳 옫 빋따 읻따 놉따')}
                  className="text-left font-game text-xs sm:text-sm text-white hover:text-amber-200 cursor-pointer"
                >
                  부엌[부억] · 밖[박] · 밭[받] · 꽃[꼳] · 옷[옫] · 빚다[빋따] · 있다[읻따] · 높다[놉따]
                </button>
                <div className="text-[8px] font-bold text-slate-300">
                  Every single final stop locks your tongue or lips silently!
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1 text-center shrink-0">
                <div className="bg-sky-600 rounded-lg px-2 py-1">
                  <div className="font-game text-sm">[ㄱ]</div>
                  <div className="text-[7.5px] font-bold">ㄱ·ㅋ·ㄲ</div>
                </div>
                <div className="bg-rose-600 rounded-lg px-2 py-1">
                  <div className="font-game text-sm">[ㄷ]</div>
                  <div className="text-[7.5px] font-bold">ㄷ·ㅌ·ㅅ·ㅆ·ㅈ·ㅊ</div>
                </div>
                <div className="bg-emerald-600 rounded-lg px-2 py-1">
                  <div className="font-game text-sm">[ㅂ]</div>
                  <div className="text-[7.5px] font-bold">ㅂ·ㅍ</div>
                </div>
              </div>
            </div>
          </div>

          {/* Expert Foreign-Learner Guide (2x2) */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            <div className="rounded-xl border-2 border-slate-900 bg-rose-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  1️⃣ 왜 &ldquo;옷(clothes)&rdquo;이 [오스]가 아니라 [옫]일까?
                </span>
                <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[8px] font-black">
                  #1 Shock!
                </span>
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Foreign learners always want to hiss <strong>&ldquo;oh-s&rdquo;</strong> on <strong>옷, 꽃, 낮</strong>!
                In Korean, you CANNOT hiss or blow air at the end of a syllable—so <strong>ㅅ, ㅆ, ㅈ, ㅊ, ㅌ</strong> all freeze the tongue tip silently like <strong>[t / ㄷ]</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-indigo-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  2️⃣ 부활의 마법: 뒤에 &lsquo;ㅇ&rsquo;이 오면 원래 소리 부활!
                </span>
                <span className="px-1.5 py-0.5 rounded bg-indigo-700 text-white text-[8px] font-black">
                  Liaison Trap!
                </span>
              </div>
              <div className="text-[9px] font-bold text-slate-700 leading-snug space-y-0.5">
                <div>• Alone: <strong>꽃</strong> [꼳] · <strong>옷</strong> [옫] · <strong>부엌</strong> [부억] · <strong>밖</strong> [박]</div>
                <div>• + Vowel (ㅇ): <strong className="text-indigo-800">꽃이 [꼬치] · 옷이 [오시] · 부엌에 [부어케] · 밖에 [바께]</strong>!</div>
                <div>That&apos;s why Korean keeps the real spelling (꽃, 부엌) even if they sound alike alone!</div>
              </div>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-sky-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  3️⃣ 쌍받침 ㄲ·ㅆ도 혼자 있으면 단음 [ㄱ]·[ㄷ]!
                </span>
                <span className="px-1.5 py-0.5 rounded bg-sky-700 text-white text-[8px] font-black">
                  Double Rule
                </span>
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                When <strong>밖</strong> (outside) or <strong>있다</strong> (exist) ends a syllable before a consonant/pause, it sounds calm: <strong>[박], [읻따]</strong>.
                Only when a vowel follows does the twin power wake up: <strong>밖에 [바께]</strong>, <strong>있어요 [이써요]</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-violet-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-black text-slate-900">
                  4️⃣ ㅎ 받침은 별도 규칙으로 분리! (참고)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-violet-700 text-white text-[8px] font-black">
                  ㅎ Rule
                </span>
              </div>
              <div className="text-[9px] font-bold text-slate-700 leading-snug space-y-0.5">
                <div>• Before ㄱ·ㄷ·ㅈ (좋다): merges into <strong>ㅋ·ㅌ·ㅊ</strong> ([조타])</div>
                <div>• Before vowel ㅇ (좋아요): <strong>vanishes silently</strong> ([조아요])!</div>
                <div>• So standard school rules teach <strong>8</strong> core shifts here!</div>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>
      </div>
    </div>
  );
};
