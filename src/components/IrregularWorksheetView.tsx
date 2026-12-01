import React, { useState } from 'react';
import { IRREGULAR_ITEMS, IrregularItem } from './JollamanIrregularSimulation';
import { IrregularKey } from './JollamanSprites10';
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

interface IrregularWorksheetViewProps {
  onClose: () => void;
}

interface IrregularExtra {
  koGag: string;
  enGag: string;
  sfx: string;
  pastelBg: string;
  meaning: string;
  emoji: string;
  trapPair: string;
  twins: string[];
}

const IRREGULAR_EXTRAS: Record<IrregularKey, IrregularExtra> = {
  춥다: {
    koGag: '모닥불 앞 추위에 ㅂ이 녹아 "우"로 변신! 추+우+어요 → 추워요!',
    enGag: 'Stem ㅂ melts into "우" → 추 + 우 + 어요 = 추워요!',
    sfx: '오들! ㅂ→우',
    pastelBg: '#F0F9FF',
    meaning: 'to be cold',
    emoji: '🥶',
    trapPair: '입다 → 입어요 (Regular!)',
    twins: ['더워요 (덥다)', '도와요 (돕다 예외)'],
  },
  듣다: {
    koGag: '대왕 스피커 소리에 ㄷ이 리을[ㄹ]로 변신! 듣 → 들어요!',
    enGag: 'Loud speaker shakes stem ㄷ into ㄹ → 들어요!',
    sfx: '쿵쿵! ㄷ→ㄹ',
    pastelBg: '#FFFBEB',
    meaning: 'to listen',
    emoji: '🎧',
    trapPair: '닫다 → 닫아요 (Regular!)',
    twins: ['걸어요 (걷다)', '물어요 (묻다 ask)'],
  },
  짓다: {
    koGag: '집 짓다가 ㅅ 지붕이 쏙 빠지고 어요 합체! 짓 → 지어요!',
    enGag: 'Stem ㅅ drops silently before vowel → 지어요!',
    sfx: '뚝딱! ㅅ탈락',
    pastelBg: '#ECFDF5',
    meaning: 'to build / make',
    emoji: '🏠',
    trapPair: '웃다 → 웃어요 (Regular!)',
    twins: ['나아요 (낫다)', '부어요 (붓다)'],
  },
  부르다: {
    koGag: '확성기로 노래! "르"가 ㄹ+라/러 쌍둥이 리을로 변신 → 불러요!',
    enGag: 'Stem "르" splits into double ㄹ → 불러요!',
    sfx: '랄라! ㄹ+러',
    pastelBg: '#FFF1F2',
    meaning: 'to call / sing',
    emoji: '📢',
    trapPair: '빠르다 → 빨라요',
    twins: ['몰라요 (모르다)', '달라요 (다르다)'],
  },
  파랗다: {
    koGag: '파란 물감 펑! ㅎ 받침 사라지고 아 → 애로 변신! 파래요!',
    enGag: 'ㅎ vanishes & ㅏ+ㅣ fuses into 애/얘 → 파래요!',
    sfx: '철퍽! ㅎ→애',
    pastelBg: '#EFF6FF',
    meaning: 'to be blue',
    emoji: '💙',
    trapPair: '좋다 → 좋아요 (Regular!)',
    twins: ['노래요 (노랗다)', '어때요 (어떻다)'],
  },
  푸르다: {
    koGag: '초록빛 푸르다! 예외적으로 뒤 어미가 "러"로 변신 → 푸르러!',
    enGag: 'Rare 러-irregular: keeps 르 & turns 어 into 러 → 푸르러!',
    sfx: '싱싱! 르+러',
    pastelBg: '#F0FDFA',
    meaning: 'lush blue/green',
    emoji: '🌿',
    trapPair: '이르다 → 이르러',
    twins: ['이르러요 (도달)', '노르러요'],
  },
  푸다: {
    koGag: '국자로 물 푸다! 모음 ㅜ가 빠지고 어 합체 → 퍼(요)!',
    enGag: 'Unique ㅜ-irregular: ㅜ drops cleanly → 퍼(퍼요)!',
    sfx: '첨벙! ㅜ탈락',
    pastelBg: '#E0F2FE',
    meaning: 'to scoop out',
    emoji: '🥣',
    trapPair: '주다 → 줘요 (Regular!)',
    twins: ['퍼요 (푸다)', '따라 퍼!'],
  },
};

const REGULAR_VS_IRREGULAR_10 = [
  { verb: '춥다', kind: 'ㅂ 불규칙', ans: '추워요', meaning: 'cold', color: '#0284C7' },
  { verb: '입다', kind: '규칙 함정!', ans: '입어요', meaning: 'wear clothes', color: '#475569' },
  { verb: '듣다', kind: 'ㄷ 불규칙', ans: '들어요', meaning: 'listen', color: '#D97706' },
  { verb: '닫다', kind: '규칙 함정!', ans: '닫아요', meaning: 'close', color: '#475569' },
  { verb: '짓다', kind: 'ㅅ 불규칙', ans: '지어요', meaning: 'build', color: '#059669' },
  { verb: '웃다', kind: '규칙 함정!', ans: '웃어요', meaning: 'laugh', color: '#475569' },
  { verb: '부르다', kind: '르 불규칙', ans: '불러요', meaning: 'sing/call', color: '#E11D48' },
  { verb: '파랗다', kind: 'ㅎ 불규칙', ans: '파래요', meaning: 'blue', color: '#2563EB' },
  { verb: '돕다', kind: 'ㅂ(ㅗ) 예외!', ans: '도와요', meaning: 'help', color: '#0EA5E9' },
  { verb: '푸다', kind: 'ㅜ 불규칙', ans: '퍼요', meaning: 'scoop', color: '#0284C7' },
];

const EXTRA_12 = [
  { base: '덥다', ans: '더워요', hint: 'ㅂ→우 · hot', color: '#0284C7' },
  { base: '어렵다', ans: '어려워요', hint: 'ㅂ→우 · hard', color: '#0284C7' },
  { base: '걷다', ans: '걸어요', hint: 'ㄷ→ㄹ · walk', color: '#D97706' },
  { base: '묻다', ans: '물어요', hint: 'ㄷ→ㄹ · ask', color: '#D97706' },
  { base: '낫다', ans: '나아요', hint: 'ㅅ탈락 · better', color: '#059669' },
  { base: '모르다', ans: '몰라요', hint: '르→ㄹ라 · not know', color: '#E11D48' },
  { base: '다르다', ans: '달라요', hint: '르→ㄹ라 · different', color: '#E11D48' },
  { base: '빠르다', ans: '빨라요', hint: '르→ㄹ라 · fast', color: '#E11D48' },
  { base: '노랗다', ans: '노래요', hint: 'ㅎ→애 · yellow', color: '#2563EB' },
  { base: '어떻다', ans: '어때요', hint: 'ㅎ→애 · how is it', color: '#2563EB' },
  { base: '고맙다', ans: '고마워요', hint: 'ㅂ→우 · thankful', color: '#0EA5E9' },
  { base: '아름답다', ans: '아름다워요', hint: 'ㅂ→우 · beautiful', color: '#0EA5E9' },
];

export const IrregularWorksheetView: React.FC<IrregularWorksheetViewProps> = ({ onClose }) => {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const page1Items = IRREGULAR_ITEMS.slice(0, 4); // 춥다~부르다 (2x2)
  const page2Items = IRREGULAR_ITEMS.slice(4, 7); // 파랗다~푸다 (+1 Regular Trap Card = 2x2)
  const totalPages = 5;

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderCard = (item: IrregularItem) => {
    const extra = IRREGULAR_EXTRAS[item.key];
    return (
      <div
        key={item.key}
        className="rounded-xl border-2 bg-white p-2.5 print:p-2 flex flex-col justify-between gap-1.5 break-inside-avoid"
        style={{ borderColor: item.color }}
      >
        <div className="grid grid-cols-12 gap-2 items-stretch">
          <button
            type="button"
            onClick={() => speakWord(`${item.key}, ${item.completedWord}`)}
            className="col-span-4 rounded-lg p-1.5 flex flex-col items-center justify-center text-center cursor-pointer transition-transform active:scale-95"
            style={{ backgroundColor: extra.pastelBg }}
          >
            <span
              className="px-1.5 py-0.5 rounded-full text-[8px] font-black text-white mb-0.5"
              style={{ backgroundColor: item.color }}
            >
              {item.ruleBadge}
            </span>
            <span className="font-game text-xl leading-tight text-slate-900">
              {extra.emoji} {item.key}
            </span>
            <span className="mt-1 font-game text-sm leading-none" style={{ color: item.color }}>
              ➔ {item.completedWord}
            </span>
            {showRomanization && (
              <span className="mt-0.5 text-[8.5px] font-bold text-slate-600">
                [{romanizeKorean(item.completedWord)}]
              </span>
            )}
          </button>

          <div className="col-span-8 flex flex-col gap-1">
            <ComicConceptScene
              seriesNum={10}
              itemKey={item.key}
              color={item.color}
              pastelBg={extra.pastelBg}
              sfx={extra.sfx}
              ruleArrow={{ from: item.key, to: item.completedWord }}
            />
            <div className="px-0.5">
              <p className="text-[10px] print:text-[9px] font-extrabold text-slate-900 leading-tight">
                {extra.koGag}
              </p>
              <p className="text-[9px] print:text-[8px] font-bold text-slate-600 leading-tight">
                {extra.enGag}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
          <span className="text-[9px] font-black text-rose-700">⚠️ {extra.trapPair}</span>
          <div className="flex items-center gap-1">
            {extra.twins.map((tw) => (
              <button
                key={tw}
                type="button"
                onClick={() => speakWord(tw.split(' ')[0])}
                className="px-1.5 py-0.5 rounded border border-slate-300 bg-white text-[8.5px] font-black text-slate-800 hover:bg-amber-50 cursor-pointer"
              >
                {tw}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-slate-100 print:bg-white text-slate-900 font-body pb-12 print:pb-0">
      <WorksheetTopControls
        title="12. J-활용맨 2 (불규칙 활용 7종) 컬러 학습지"
        pageBadge="5쪽 · ㅂ·ㄷ·ㅅ·르·ㅎ·러·우"
        subtitle="춥다→추워요, 듣다→들어요! 한국어 불규칙 활용 7대 보스 총정리!"
        showRomanization={showRomanization}
        onToggleRomanization={() => setShowRomanization((v) => !v)}
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
        onClose={onClose}
      />

      <div className="max-w-[920px] mx-auto px-3 sm:px-4 pt-4 print:pt-0 print:px-0 flex flex-col gap-6 print:gap-0">
        {/* PAGE 1: COVER + 4 CARDS (춥다~부르다) */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetCoverHeader
            title="12. J-활용맨 2 · All 7 Irregular Conjugations (불규칙 7종)!"
            subtitle="모음 어미 앞에서 어간 모양이 변신하는 7가지 불규칙 (ㅂ·ㄷ·ㅅ·르·ㅎ·러·우) 완벽 정복!"
            gradientClass="from-sky-50 via-rose-50 to-amber-50"
            hpLabel="Shape-Shifts:"
            hpIcons="🪄 🪄 🪄 🪄 🪄"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2 flex-1 content-start">
            {page1Items.map((item) => renderCard(item))}
          </div>

          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* PAGE 2: 3 CARDS + REGULAR TWIN TRAP COMPARISON CARD */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2 flex-1 content-start">
            {page2Items.map((item) => renderCard(item))}

            {/* 4th Card: Regular Twin Trap Detector! */}
            <div className="rounded-xl border-2 border-slate-900 bg-gradient-to-br from-rose-50 via-amber-50 to-sky-50 p-3 flex flex-col justify-between gap-2 break-inside-avoid">
              <div>
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-black">
                  <span>🚨 WATCH OUT! REGULAR TWINS!</span>
                </div>
                <h3 className="font-game text-lg text-slate-900 mt-1 font-normal">
                  똑같이 생겼지만 규칙인 단골 함정 TOP 4!
                </h3>
              </div>
              <div className="space-y-1.5 text-[10px] font-extrabold">
                <div className="bg-white border-2 border-sky-400 rounded-lg px-2 py-1 flex justify-between">
                  <span>ㅂ: 춥다 → 추워요</span>
                  <span className="text-slate-700">vs 입다(wear) → <strong>입어요 ⭕</strong></span>
                </div>
                <div className="bg-white border-2 border-amber-400 rounded-lg px-2 py-1 flex justify-between">
                  <span>ㄷ: 듣다 → 들어요</span>
                  <span className="text-slate-700">vs 닫다(close) → <strong>닫아요 ⭕</strong></span>
                </div>
                <div className="bg-white border-2 border-emerald-400 rounded-lg px-2 py-1 flex justify-between">
                  <span>ㅅ: 짓다 → 지어요</span>
                  <span className="text-slate-700">vs 웃다(laugh) → <strong>웃어요 ⭕</strong></span>
                </div>
                <div className="bg-white border-2 border-blue-400 rounded-lg px-2 py-1 flex justify-between">
                  <span>ㅎ: 파랗다 → 파래요</span>
                  <span className="text-slate-700">vs 좋다(good) → <strong>좋아요 ⭕</strong></span>
                </div>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: MISSIONS 1 & 2 */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetMasthead
            badge="IRREGULAR MISSIONS"
            badgeColorClass="bg-sky-700"
            title="불규칙 변신 배틀 & 함정 동사 판별 테스트!"
            scoreTotal={17}
            gradientClass="from-sky-50 via-amber-50 to-rose-50"
          />

          {/* Mission 1: All 7 */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🪄 Mission 1. 불규칙 7대장과 변신 결과를 선으로 이어보세요! (Draw a line!)
              </h3>
              <span className="text-[11px] font-extrabold text-sky-700">7 points</span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-6 flex flex-col gap-1.5">
                {IRREGULAR_ITEMS.map((item, idx) => {
                  const extra = IRREGULAR_EXTRAS[item.key];
                  return (
                    <div
                      key={item.key}
                      className="flex items-center gap-2 rounded-xl border-2 p-1 bg-slate-50/70"
                      style={{ borderColor: item.color }}
                    >
                      <span
                        className="w-6 h-6 rounded-full text-white text-xs font-black flex items-center justify-center shrink-0"
                        style={{ backgroundColor: item.color }}
                      >
                        {idx + 1}
                      </span>
                      <div className="w-24 shrink-0">
                        <ComicConceptScene
                          seriesNum={10}
                          itemKey={item.key}
                          color={item.color}
                          pastelBg={extra.pastelBg}
                          sfx={extra.sfx}
                          ruleArrow={{ from: item.key, to: item.completedWord }}
                          size="compact"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-black text-slate-900">{item.ruleBadge}</div>
                        <div className="text-[9px] font-bold text-slate-600">{extra.meaning}</div>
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

              <div className="col-span-4 flex flex-col justify-between gap-2 py-1">
                {['짓다', '춥다', '파랗다', '듣다', '푸다', '부르다', '푸르다'].map((k) => {
                  const item = IRREGULAR_ITEMS.find((r) => r.key === k)!;
                  const extra = IRREGULAR_EXTRAS[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => speakWord(item.completedWord)}
                      className="flex items-center gap-2 rounded-xl border-2 border-slate-900 bg-white px-2.5 py-2 cursor-pointer hover:bg-slate-50 text-left"
                    >
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                      <span className="text-lg">{extra.emoji}</span>
                      <div className="min-w-0">
                        <div className="font-game text-base" style={{ color: item.color }}>
                          {item.completedWord}
                        </div>
                        <div className="text-[8.5px] font-bold text-slate-500">{item.key}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mission 2: Regular vs Irregular Trap Lab */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🚨 Mission 2. 불규칙 vs 규칙 함정! 알맞은 -아요/-어요형을 쓰세요! (Watch for Traps!)
              </h3>
              <span className="text-[11px] font-extrabold text-rose-600">10 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-1.5">
              {REGULAR_VS_IRREGULAR_10.map((q) => (
                <button
                  key={q.verb}
                  type="button"
                  onClick={() => speakWord(q.ans)}
                  className="rounded-xl border-2 border-slate-200 bg-slate-50/70 px-2 py-1.5 flex flex-col justify-between gap-1 text-left cursor-pointer hover:border-slate-400"
                >
                  <div>
                    <div className="font-game text-sm text-slate-900">{q.verb}</div>
                    <div className="text-[8px] font-bold text-rose-600 truncate">
                      {q.kind} · {q.meaning}
                    </div>
                  </div>
                  <div
                    className="h-6 rounded border-2 border-dashed bg-white flex items-center justify-center font-game text-xs"
                    style={{ borderColor: q.color, color: showAnswers ? q.color : 'transparent' }}
                  >
                    {showAnswers ? q.ans : ''}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* PAGE 4: MISSION 3 (12) + 7 CUT-OUTS + CERT + KEY */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2.5 print:gap-1.5">
          <WorksheetMasthead
            badge="DRILL & CARDS"
            badgeColorClass="bg-rose-600"
            title="필수 불규칙 단어 12문항 테스트 & 포카 7장!"
            scoreTotal={12}
            gradientClass="from-rose-50 via-sky-50 to-amber-50"
          />

          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✏️ Mission 3. 고빈도 불규칙 12단어를 -아요/-어요형으로 바꾸어 써 보세요!
              </h3>
              <span className="text-[11px] font-extrabold text-rose-600">12 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
              {EXTRA_12.map((q) => (
                <button
                  key={q.base}
                  type="button"
                  onClick={() => speakWord(q.ans)}
                  className="rounded-xl border-2 bg-white p-1.5 flex items-center justify-between gap-1 text-left cursor-pointer hover:bg-slate-50"
                  style={{ borderColor: q.color }}
                >
                  <div className="min-w-0">
                    <div className="font-game text-sm text-slate-900 truncate">{q.base}</div>
                    <div className="text-[8px] font-bold text-slate-500 truncate">{q.hint}</div>
                  </div>
                  <span className="w-16 h-7 rounded border-2 border-dashed bg-slate-50 shrink-0" style={{ borderColor: q.color }} />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-sm text-slate-900 font-normal">
                ✂️ 오려 쓰는 불규칙 7종 포카! (Cut-Out Flashcards)
              </h3>
              <span className="text-[9.5px] font-bold text-slate-500">Tap to hear!</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
              {IRREGULAR_ITEMS.map((item) => {
                const extra = IRREGULAR_EXTRAS[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => speakWord(`${item.key}, ${item.completedWord}`)}
                    className="rounded-lg border-2 border-dashed p-1.5 flex flex-col items-center text-center cursor-pointer"
                    style={{ borderColor: item.color, backgroundColor: extra.pastelBg }}
                  >
                    <span className="text-[7.5px] font-black text-white px-1 rounded" style={{ backgroundColor: item.color }}>
                      {item.ruleBadge}
                    </span>
                    <span className="font-game text-sm text-slate-900 mt-0.5">
                      {extra.emoji} {item.key}
                    </span>
                    <span className="text-[9.5px] font-black" style={{ color: item.color }}>
                      ➔ {item.completedWord}
                    </span>
                    <span className="text-[7.5px] font-bold text-slate-600">{extra.meaning}</span>
                  </button>
                );
              })}

              <div className="rounded-lg border-2 border-slate-900 bg-slate-900 text-white p-1.5 flex flex-col items-center justify-center text-center">
                <span className="font-game text-xs text-amber-300">🚨 Rule Alert!</span>
                <span className="text-[8.5px] font-black">돕다→도와요 (ㅗ!)</span>
                <span className="text-[7.5px] text-slate-300">곱다→고와요</span>
              </div>
            </div>
          </div>

          <WorksheetCertificate
            badge="🏆 CONJUGATION GRAND MASTER"
            title="I Survived All 7 Korean Irregular Verbs!"
            subtitle="ㅂ · ㄷ · ㅅ · 르 · ㅎ · 러 · ㅜ 불규칙 7대장과 규칙 함정까지 완벽 마스터!"
            gradientClass="from-sky-50 via-rose-50 to-amber-50"
            accentTextClass="text-sky-700"
            activeChar="추"
          />

          {showAnswers && (
            <WorksheetAnswerKey
              mission1="1→추워요 · 2→들어요 · 3→지어요 · 4→불러요 · 5→파래요 · 6→푸르러 · 7→퍼"
              mission2="추워요 · 입어요(규칙) · 들어요 · 닫아요(규칙) · 지어요 · 웃어요(규칙) · 불러요 · 파래요 · 도와요 · 퍼요"
              mission3="더워요 · 어려워요 · 걸어요 · 물어요 · 나아요 · 몰라요 · 달라요 · 빨라요 · 노래요 · 어때요 · 고마워요 · 아름다워요"
            />
          )}

          <WorksheetFooter pageNum={4} totalPages={totalPages} />
        </section>

        {/* PAGE 5: ULTIMATE 1-PAGE MASTER SHEET */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetMasterHeader
            badge="불규칙 7종 완전 정복"
            title="한 장으로 끝내는 불규칙 활용 7대장 총정리 & 함정 탈출 비법!"
            gradientClass="from-sky-50 via-rose-50 to-amber-50"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 print:gap-1">
            {IRREGULAR_ITEMS.map((item) => {
              const extra = IRREGULAR_EXTRAS[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => speakWord(item.completedWord)}
                  className="rounded-xl border-2 bg-white p-1.5 print:p-1 flex flex-col gap-0.5 text-left cursor-pointer hover:bg-slate-50 break-inside-avoid"
                  style={{ borderColor: item.color }}
                >
                  <div className="grid grid-cols-12 gap-1 items-stretch">
                    <div
                      className="col-span-5 rounded-md p-1 flex flex-col items-center justify-center text-center"
                      style={{ backgroundColor: extra.pastelBg }}
                    >
                      <span className="text-[7px] font-black text-slate-500">{item.ruleBadge}</span>
                      <span className="font-game text-sm text-slate-900">{item.key}</span>
                      <span className="text-[9.5px] font-black leading-tight" style={{ color: item.color }}>
                        ➔ {item.completedWord}
                      </span>
                    </div>
                    <div className="col-span-7 flex flex-col justify-between">
                      <ComicConceptScene
                        seriesNum={10}
                        itemKey={item.key}
                        color={item.color}
                        pastelBg={extra.pastelBg}
                        sfx={extra.sfx}
                        ruleArrow={{ from: item.key, to: item.completedWord }}
                        size="mini"
                      />
                      <div className="text-[7.5px] font-extrabold text-slate-800 truncate">
                        {extra.emoji} {extra.meaning}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => speakWord('추워요 들어요 지어요 불러요 파래요 푸르러 퍼')}
              className="rounded-xl border-2 border-slate-900 bg-slate-900 text-white p-1.5 flex flex-col justify-between text-left cursor-pointer"
            >
              <div className="text-[8.5px] font-black text-amber-300">🎵 불규칙 7종 챈트 (Tap!)</div>
              <div className="font-game text-xs text-white leading-tight">
                추워요·들어요·지어요·불러요·파래요!
              </div>
              <div className="text-[7.5px] font-bold text-slate-300">Only before VOWELS!</div>
            </button>
          </div>

          {/* 7 Irregular Cheat Strip */}
          <div className="rounded-xl border-2 border-slate-900 bg-amber-50 p-2 grid grid-cols-4 sm:grid-cols-7 print:grid-cols-7 gap-1 text-center">
            {[
              { tag: 'ㅂ→우', ex: '추워요' },
              { tag: 'ㄷ→ㄹ', ex: '들어요' },
              { tag: 'ㅅ탈락', ex: '지어요' },
              { tag: '르→ㄹㄹ', ex: '불러요' },
              { tag: 'ㅎ→애', ex: '파래요' },
              { tag: '러불규칙', ex: '푸르러' },
              { tag: 'ㅜ탈락', ex: '퍼(요)' },
            ].map((b) => (
              <div key={b.tag} className="bg-white border border-slate-300 rounded-lg p-1">
                <div className="text-[8.5px] font-black text-rose-700">{b.tag}</div>
                <div className="font-game text-xs text-slate-900">{b.ex}</div>
              </div>
            ))}
          </div>

          {/* Expert Foreign-Learner Guide (2x2) */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            <div className="rounded-xl border-2 border-slate-900 bg-sky-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                1️⃣ &ldquo;ㅂ → 우 (추워요)&rdquo; vs 유일한 오빠 &ldquo;도와요&rdquo;!
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Nearly every ㅂ-irregular adjective turns ㅂ into <strong>우 (+어요 = 워요)</strong>:
                <strong> 춥다→추워요, 덥다→더워요, 고맙다→고마워요</strong>.
                ONLY two classic words pick <strong>오 (+아요 = 와요)</strong>: <strong>돕다→도와요</strong> &amp; <strong>곱다→고와요</strong>! And watch out: <strong>입다</strong> (wear) is regular (<em>입어요</em>)!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-amber-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                2️⃣ 언제 변신하나요? ONLY before 모음 (Vowels)!
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Before consonants (<strong>-고, -지만, -네요</strong>), irregular stems NEVER change: <strong>춥고, 듣고, 짓고</strong>!
                They ONLY transform before a vowel (<strong>-아요/-어요, -았/-었, -(으)면</strong>): <strong>추워요, 들으면, 지었어요</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-emerald-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                3️⃣ &ldquo;ㄷ → ㄹ&rdquo; (들어요) vs &ldquo;ㅅ 탈락&rdquo; (지어요)!
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                • Essential ㄷ→ㄹ words: <strong>듣다→들어요</strong> (listen), <strong>걷다→걸어요</strong> (walk), <strong>묻다→물어요</strong> (ask). Regular traps: 닫다(닫아요), 믿다(믿어요), 받다(받아요).<br />
                • ㅅ-drop: <strong>짓다→지어요, 낫다→나아요</strong> (regular traps: 웃다→웃어요, 씻다→씻어요!).
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-rose-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                4️⃣ &ldquo;모르다 → 몰라요&rdquo; (르 쌍둥이 ㄹ) &amp; 색깔 ㅎ 불규칙!
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                • <strong>르-irregular:</strong> 르 splits into <strong>ㄹ(bottom) + 라/러</strong>: <strong>부르다→불러요, 모르다→몰라요, 다르다→달라요</strong>.<br />
                • <strong>ㅎ-irregular (Colors/어떻다):</strong> ㅎ vanishes &amp; blends to 애/얘: <strong>파랗다→파래요, 어떻다→어때요</strong>!
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>
      </div>
    </div>
  );
};
