import React, { useState } from 'react';
import { REGULAR_ITEMS, RegularItem, RegularKey } from './JollamanRegularSimulation';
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

interface RegularWorksheetViewProps {
  onClose: () => void;
}

interface RegularExtra {
  stem: string;
  formula: string;
  meaning: string;
  emoji: string;
  koGag: string;
  enGag: string;
  sfx: string;
  pastelBg: string;
  twins: string[];
}

const REGULAR_EXTRAS: Record<RegularKey, RegularExtra> = {
  잡다: {
    stem: '잡',
    formula: '잡(ㅏ) + 아요',
    meaning: 'to catch',
    emoji: '✊',
    koGag: '어간 끝 모음이 밝은 ㅏ! 짝꿍 -아요와 찰떡 합체!',
    enGag: 'Bright vowel ㅏ grabs bright -아요 → 잡아요!',
    sfx: '찰떡! ㅏ+아요',
    pastelBg: '#FFF1F2',
    twins: ['앉아요', '받아요'],
  },
  먹다: {
    stem: '먹',
    formula: '먹(ㅓ) + 어요',
    meaning: 'to eat',
    emoji: '🍚',
    koGag: '어간 모음이 어두운 ㅓ! 짝꿍 -어요와 딱 붙음!',
    enGag: 'Dark vowel ㅓ grabs dark -어요 → 먹어요!',
    sfx: '냠냠! ㅓ+어요',
    pastelBg: '#FFFBEB',
    twins: ['입어요', '읽어요'],
  },
  가다: {
    stem: '가',
    formula: '가 + 아요 → 가요',
    meaning: 'to go',
    emoji: '🚶',
    koGag: '가 + 아? ㅏ가 두 개 겹쳐 하나 쏙 탈락 → 가요!',
    enGag: 'Duplicate ㅏ merges cleanly into 1 beat → 가요!',
    sfx: '합체! 가+아요',
    pastelBg: '#ECFDF5',
    twins: ['자요 (자다)', '사요 (사다)'],
  },
  서다: {
    stem: '서',
    formula: '서 + 어요 → 서요',
    meaning: 'to stand',
    emoji: '🧍',
    koGag: '서 + 어? ㅓ가 두 개 겹쳐 하나 쏙 합체 → 서요!',
    enGag: 'Duplicate ㅓ merges into 1 smooth beat → 서요!',
    sfx: '합체! 서+어요',
    pastelBg: '#F0FDFA',
    twins: ['켜요 (켜다)', '펴요 (펴다)'],
  },
  아프다: {
    stem: '아프',
    formula: '아프 − ㅡ + 아요',
    meaning: 'to hurt / sick',
    emoji: '🤕',
    koGag: '약한 ㅡ 탈락! 앞 글자 "아"가 밝아서 -아요 선택!',
    enGag: 'Weak ㅡ drops! Look back at 아 (bright) → 아파요!',
    sfx: '아야! ㅡ탈락',
    pastelBg: '#FEF2F2',
    twins: ['바빠요 (바쁘다)', '나빠요 (나쁘다)'],
  },
  쓰다: {
    stem: '쓰',
    formula: '쓰 − ㅡ + 어요',
    meaning: 'to write / use',
    emoji: '✍️',
    koGag: '1음절 ㅡ 탈락! 앞 모음 없으니 기본 -어요 → 써요!',
    enGag: '1-syllable ㅡ drops & defaults to -어요 → 써요!',
    sfx: '쓱쓱! ㅡ탈락',
    pastelBg: '#EFF6FF',
    twins: ['커요 (크다)', '예뻐요 (예쁘다)'],
  },
  오다: {
    stem: '오',
    formula: '오 + 아요 → 와요',
    meaning: 'to come',
    emoji: '🏃',
    koGag: 'ㅗ와 ㅏ가 합쳐져 복합모음 ㅘ로 변신 → 와요!',
    enGag: 'ㅗ + ㅏ glide fast into ㅘ → 와요!',
    sfx: '합체! ㅗ+ㅏ=ㅘ',
    pastelBg: '#FDF2F8',
    twins: ['봐요 (보다)', '나요 (나오다)'],
  },
  주다: {
    stem: '주',
    formula: '주 + 어요 → 줘요',
    meaning: 'to give',
    emoji: '🎁',
    koGag: 'ㅜ와 ㅓ가 합쳐져 복합모음 ㅝ로 변신 → 줘요!',
    enGag: 'ㅜ + ㅓ glide fast into ㅝ → 줘요!',
    sfx: '합체! ㅜ+ㅓ=ㅝ',
    pastelBg: '#FAF5FF',
    twins: ['배워요 (배우다)', '춰요 (추다)'],
  },
  만들다: {
    stem: '만들',
    formula: '만들 − ㄹ + 세요',
    meaning: 'to make',
    emoji: '🛠️',
    koGag: 'ㄹ 받침이 ㄴ·ㅂ·ㅅ(세요) 앞에서 스르르 탈락! 만드세요!',
    enGag: 'Stem ㄹ drops before ㄴ/ㅂ/ㅅ endings → 만드세요!',
    sfx: '뚝딱! ㄹ탈락',
    pastelBg: '#F5F3FF',
    twins: ['사세요 (살다)', '아세요 (알다)'],
  },
  하다: {
    stem: '하',
    formula: '하 + 어요 → 해요',
    meaning: 'to do',
    emoji: '💪',
    koGag: '슈퍼 스타 하다! 어요 만나면 무조건 해요로 변신!',
    enGag: 'King of Korean verbs! 하다 ALWAYS conjugates to 해요!',
    sfx: '파워! 하→해',
    pastelBg: '#FFF7ED',
    twins: ['공부해요', '사랑해요'],
  },
};

const MATCH_QUIZ_ITEMS: { key: RegularKey; clueKo: string; clueEn: string; answerNum: number }[] = [
  { key: '잡다', clueKo: '밝은 ㅏ 모음 + 아요!', clueEn: 'Bright vowel ㅏ + 아요!', answerNum: 1 },
  { key: '먹다', clueKo: '어두운 ㅓ 모음 + 어요!', clueEn: 'Dark vowel ㅓ + 어요!', answerNum: 2 },
  { key: '아프다', clueKo: 'ㅡ 탈락 후 앞 아(ㅏ) 보고 아요!', clueEn: 'ㅡ drops, look back at 아!', answerNum: 3 },
  { key: '오다', clueKo: 'ㅗ+ㅏ 합체 → 와요!', clueEn: 'ㅗ + ㅏ glues to 와요!', answerNum: 4 },
  { key: '만들다', clueKo: '세요(ㅅ) 앞에서 ㄹ 탈락!', clueEn: 'ㄹ drops before -세요!', answerNum: 5 },
  { key: '하다', clueKo: '무조건 해(해요)로 변신!', clueEn: 'King 하다 → 해요!', answerNum: 6 },
];

const MATCH_RIGHT_ORDER: RegularKey[] = ['오다', '잡다', '만들다', '먹다', '하다', '아프다'];

const QUIZ_12 = [
  { base: '받다', meaning: 'receive', ans: '받아요', rule: '밝은 ㅏ', color: '#E11D48' },
  { base: '입다', meaning: 'wear', ans: '입어요', rule: '어두운 ㅣ', color: '#D97706' },
  { base: '자다', meaning: 'sleep', ans: '자요', rule: 'ㅏ 탈락', color: '#059669' },
  { base: '켜다', meaning: 'turn on', ans: '켜요', rule: 'ㅓ 탈락', color: '#0D9488' },
  { base: '바쁘다', meaning: 'busy', ans: '바빠요', rule: 'ㅡ 탈락(ㅏ)', color: '#DC2626' },
  { base: '예쁘다', meaning: 'pretty', ans: '예뻐요', rule: 'ㅡ 탈락(ㅓ)', color: '#2563EB' },
  { base: '보다', meaning: 'see/watch', ans: '봐요', rule: 'ㅗ+ㅏ=ㅘ', color: '#DB2777' },
  { base: '배우다', meaning: 'learn', ans: '배워요', rule: 'ㅜ+ㅓ=ㅝ', color: '#9333EA' },
  { base: '살다', meaning: 'live (-세요)', ans: '사세요', rule: 'ㄹ 탈락', color: '#7C3AED' },
  { base: '알다', meaning: 'know (-세요)', ans: '아세요', rule: 'ㄹ 탈락', color: '#6D28D9' },
  { base: '공부하다', meaning: 'study', ans: '공부해요', rule: '하다→해요', color: '#EA580C' },
  { base: '좋아하다', meaning: 'like', ans: '좋아해요', rule: '하다→해요', color: '#F97316' },
];

export const RegularWorksheetView: React.FC<RegularWorksheetViewProps> = ({ onClose }) => {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const page1Items = REGULAR_ITEMS.slice(0, 6); // 잡다~쓰다 (3x2)
  const page2Items = REGULAR_ITEMS.slice(6, 10); // 오다~하다 (2x2)
  const totalPages = 5;

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderCard = (item: RegularItem) => {
    const extra = REGULAR_EXTRAS[item.key];
    return (
      <div
        key={item.key}
        className="rounded-xl border-2 bg-white p-2.5 print:p-1.5 flex flex-col justify-between gap-1.5 print:gap-1 break-inside-avoid"
        style={{ borderColor: item.color }}
      >
        <div className="grid grid-cols-12 gap-2 print:gap-1.5 items-stretch">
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
            <span className="font-game text-xl print:text-lg leading-tight text-slate-900">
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
              seriesNum={9}
              itemKey={item.key}
              color={item.color}
              pastelBg={extra.pastelBg}
              sfx={extra.sfx}
              ruleArrow={{ from: extra.formula, to: item.completedWord }}
              showSparkle={true}
            />
            <div className="px-0.5">
              <p className="text-[10px] print:text-[8.5px] font-extrabold text-slate-900 leading-tight truncate">
                {extra.koGag}
              </p>
              <p className="text-[9px] print:text-[8px] font-bold text-slate-600 leading-tight truncate">
                {extra.enGag}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
          <span className="text-[9px] font-black text-slate-700">
            뜻: <strong className="text-rose-600">{extra.meaning}</strong>
          </span>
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
        title="11. J-활용맨 1 (규칙 활용) 컬러 학습지"
        pageBadge="5쪽 · 동사·형용사 -아요/-어요"
        subtitle="기본형 '-다'를 떼고 -아요/-어요/-해요 붙이는 10가지 핵심 공식!"
        showRomanization={showRomanization}
        onToggleRomanization={() => setShowRomanization((v) => !v)}
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
        onClose={onClose}
      />

      <div className="max-w-[920px] mx-auto px-3 sm:px-4 pt-4 print:pt-0 print:px-0 flex flex-col gap-6 print:gap-0">
        {/* PAGE 1: COVER + 6 CARDS (잡다~쓰다) */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetCoverHeader
            title="11. J-활용맨 1 · 10 Regular Conjugation Rules (-아요/-어요)!"
            subtitle="잡아요 · 먹어요 · 가요 · 아파요 · 와요 · 만드세요 · 해요! 동사 활용의 모든 기초!"
            gradientClass="from-rose-50 via-amber-50 to-emerald-50"
            hpLabel="Verbs:"
            hpIcons="⚡ ⚡ ⚡ ⚡ ⚡"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            {page1Items.map((item) => renderCard(item))}
          </div>

          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* PAGE 2: 4 CARDS (오다~하다) */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2 flex-1 content-start">
            {page2Items.map((item) => renderCard(item))}
          </div>
          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: MISSIONS 1 & 2 */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetMasthead
            badge="CONJUGATION MISSIONS"
            badgeColorClass="bg-rose-600"
            title="규칙 활용 짝짓기 & 10동사 -아요/-어요 변신소!"
            scoreTotal={16}
            gradientClass="from-rose-50 via-amber-50 to-emerald-50"
          />

          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ⚡ Mission 1. 활용 규칙과 완성형을 선으로 이어보세요! (Draw a line!)
              </h3>
              <span className="text-[11px] font-extrabold text-rose-600">6 points</span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-6 flex flex-col gap-1.5">
                {MATCH_QUIZ_ITEMS.map((q) => {
                  const item = REGULAR_ITEMS.find((r) => r.key === q.key)!;
                  const extra = REGULAR_EXTRAS[q.key];
                  return (
                    <div
                      key={q.key}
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
                          seriesNum={9}
                          itemKey={item.key}
                          color={item.color}
                          pastelBg={extra.pastelBg}
                          sfx={extra.sfx}
                          ruleArrow={{ from: item.key, to: item.completedWord }}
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
                {MATCH_RIGHT_ORDER.map((k) => {
                  const item = REGULAR_ITEMS.find((r) => r.key === k)!;
                  const extra = REGULAR_EXTRAS[k];
                  return (
                    <button
                      key={k}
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
                        <div className="text-[8.5px] font-bold text-slate-500 truncate">
                          {item.key} · {extra.meaning}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🧪 Mission 2. 동사 기본형 10개를 -아요/-어요(-세요) 형태로 바꾸세요!
              </h3>
              <span className="text-[11px] font-extrabold text-emerald-700">10 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-1.5">
              {REGULAR_ITEMS.map((item) => {
                const extra = REGULAR_EXTRAS[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => speakWord(item.completedWord)}
                    className="rounded-xl border-2 border-slate-200 bg-slate-50/70 px-2 py-1.5 flex flex-col justify-between gap-1 text-left cursor-pointer hover:border-slate-400"
                  >
                    <div>
                      <div className="font-game text-sm text-slate-900">
                        {extra.emoji} {item.key}
                      </div>
                      <div className="text-[8px] font-bold text-slate-500 truncate">{extra.meaning}</div>
                    </div>
                    <div
                      className="h-6 rounded border-2 border-dashed bg-white flex items-center justify-center font-game text-xs"
                      style={{ borderColor: item.color, color: showAnswers ? item.color : 'transparent' }}
                    >
                      {showAnswers ? item.completedWord : ''}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* PAGE 4: MISSION 3 (12) + 10 CUT-OUTS + CERT + KEY */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2.5 print:gap-1.5">
          <WorksheetMasthead
            badge="DRILL & CARDS"
            badgeColorClass="bg-emerald-700"
            title="실생활 동사 12문항 테스트 & 규칙활용 포카 10장!"
            scoreTotal={12}
            gradientClass="from-emerald-50 via-rose-50 to-amber-50"
          />

          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✏️ Mission 3. 응용 동사·형용사 12개를 정중체(-아요/-어요)로 완성하세요!
              </h3>
              <span className="text-[11px] font-extrabold text-emerald-700">12 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
              {QUIZ_12.map((q) => (
                <button
                  key={q.base}
                  type="button"
                  onClick={() => speakWord(q.ans)}
                  className="rounded-xl border-2 bg-white p-1.5 flex items-center justify-between gap-1 text-left cursor-pointer hover:bg-slate-50"
                  style={{ borderColor: q.color }}
                >
                  <div className="min-w-0">
                    <div className="font-game text-sm text-slate-900 truncate">{q.base}</div>
                    <div className="text-[8px] font-bold text-slate-500 truncate">
                      {q.rule} · {q.meaning}
                    </div>
                  </div>
                  <span className="w-14 h-7 rounded border-2 border-dashed bg-slate-50 shrink-0" style={{ borderColor: q.color }} />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-sm text-slate-900 font-normal">
                ✂️ 오려 쓰는 규칙활용 포카 10장! (Front = Base Verb · Say Polite -요 Form!)
              </h3>
              <span className="text-[9.5px] font-bold text-slate-500">Tap to hear!</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-1">
              {REGULAR_ITEMS.map((item) => {
                const extra = REGULAR_EXTRAS[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => speakWord(`${item.key}, ${item.completedWord}`)}
                    className="rounded-lg border-2 border-dashed p-1.5 flex flex-col items-center text-center cursor-pointer"
                    style={{ borderColor: item.color, backgroundColor: extra.pastelBg }}
                  >
                    <span className="text-sm">{extra.emoji}</span>
                    <span className="font-game text-sm text-slate-900">{item.key}</span>
                    <span className="text-[9.5px] font-black" style={{ color: item.color }}>
                      ➔ {item.completedWord}
                    </span>
                    <span className="text-[7.5px] font-bold text-slate-600">{extra.meaning}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <WorksheetCertificate
            badge="🏆 CONJUGATION MASTER STAGE 1"
            title="I Can Conjugate Any Regular Korean Verb!"
            subtitle="모음조화 · 동모음탈락 · ㅡ탈락 · 모음축약(와요/줘요) · ㄹ탈락 · 하다→해요 완료!"
            gradientClass="from-rose-50 via-amber-50 to-emerald-50"
            accentTextClass="text-rose-700"
            activeChar="해"
          />

          {showAnswers && (
            <WorksheetAnswerKey
              mission1="1→잡아요 · 2→먹어요 · 3→아파요 · 4→와요 · 5→만드세요 · 6→해요"
              mission2="잡아요 · 먹어요 · 가요 · 서요 · 아파요 · 써요 · 와요 · 줘요 · 만드세요 · 해요"
              mission3="받아요 · 입어요 · 자요 · 켜요 · 바빠요 · 예뻐요 · 봐요 · 배워요 · 사세요 · 아세요 · 공부해요 · 좋아해요"
            />
          )}

          <WorksheetFooter pageNum={4} totalPages={totalPages} />
        </section>

        {/* PAGE 5: ULTIMATE 1-PAGE MASTER SHEET */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetMasterHeader
            badge="규칙 활용 10종 완전 정복"
            title="한 장으로 끝내는 동사·형용사 -아요/-어요 총정리 & 외국인 비법!"
            gradientClass="from-rose-50 via-amber-50 to-emerald-50"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 print:gap-1">
            {REGULAR_ITEMS.map((item) => {
              const extra = REGULAR_EXTRAS[item.key];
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
                      <span className="text-[7px] font-black text-slate-500 truncate max-w-full">
                        {item.ruleBadge}
                      </span>
                      <span className="font-game text-sm text-slate-900">{item.key}</span>
                      <span className="text-[9.5px] font-black leading-tight" style={{ color: item.color }}>
                        ➔ {item.completedWord}
                      </span>
                    </div>
                    <div className="col-span-7 flex flex-col justify-between">
                      <ComicConceptScene
                        seriesNum={9}
                        itemKey={item.key}
                        color={item.color}
                        pastelBg={extra.pastelBg}
                        sfx={extra.sfx}
                        ruleArrow={{ from: extra.stem, to: item.completedWord }}
                        size="mini"
                      />
                      <div className="text-[7.5px] font-extrabold text-slate-800 truncate">
                        {extra.emoji} {extra.meaning} · {extra.twins[0]}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            <div className="col-span-2 rounded-xl border-2 border-slate-900 bg-slate-900 text-white p-2 flex flex-col justify-between">
              <div className="text-[9.5px] font-black text-amber-300">
                ⚡ 3-Second -아요/-어요 Decision Flow!
              </div>
              <div className="text-[10px] font-black leading-snug text-white">
                ① Drop <strong>-다</strong> → ② Check last stem vowel: <span className="text-rose-300">ㅏ/ㅗ = -아요</span>, <span className="text-sky-300">All else = -어요</span>, <span className="text-amber-300">하다 = 해요</span>!
              </div>
              <div className="text-[8px] font-bold text-slate-300">
                This exact rule also builds Past Tense (-았어요 / -었어요 / 했어요)!
              </div>
            </div>
          </div>

          {/* Expert Foreign-Learner Guide (2x2) */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            <div className="rounded-xl border-2 border-slate-900 bg-rose-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                1️⃣ STEP 1: 무조건 &lsquo;-다&rsquo;부터 떼고 모음만 보세요!
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Every Korean dictionary verb ends in <strong>-다</strong> (잡다, 먹다). Chop off <strong>-다</strong> first!
                Only look at the <strong>LAST vowel of the stem</strong>: if it&apos;s bright <strong>ㅏ or ㅗ</strong> → attach <strong>-아요</strong>! Everything else (ㅓ, ㅜ, ㅡ, ㅣ) → <strong>-어요</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-pink-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                2️⃣ 왜 &ldquo;오아요&rdquo; / &ldquo;주어요&rdquo;가 안 될까? (모음 합체!)
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                When there is NO final batchim, vowels fuse in 1 syllable!
                • Same vowel merges: <strong>가+아 = 가요</strong>, <strong>서+어 = 서요</strong>.<br />
                • Glides fuse: <strong>오+아 = 와요</strong> (보다→<strong>봐요</strong>), <strong>주+어 = 줘요</strong> (배우다→<strong>배워요</strong>)!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-blue-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                3️⃣ 모음 &lsquo;ㅡ&rsquo; 탈락 비법: 앞 글자를 뒤돌아보세요!
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Vowel <strong>ㅡ</strong> is so weak it disappears before -아요/-어요!
                Check the syllable <strong>right before ㅡ</strong>: in <strong>아프다</strong>, the previous vowel is <strong>아 (ㅏ)</strong> → <strong className="text-blue-800">아파요</strong>! In <strong>예쁘다</strong>, previous is 예 (ㅔ) → <strong>예뻐요</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-amber-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                4️⃣ &lsquo;ㄹ&rsquo; 받침 동사의 비밀 (만들다 → 만드세요!)
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Notice <strong>만들다, 살다, 알다</strong> don&apos;t change before -아요/-어요 (만들어요, 살아요),
                BUT when followed by <strong>ㄴ, ㅂ, ㅅ</strong> (like <strong>-세요, -ㅂ니다, -는</strong>), stem <strong>ㄹ</strong> vanishes → <strong>만드세요, 삽니다, 아는 사람</strong>!
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>
      </div>
    </div>
  );
};
