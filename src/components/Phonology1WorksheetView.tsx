import React, { useState } from 'react';
import { PHONOLOGY_ITEMS, PhonologyItem } from './JollamanPhonologySimulation';
import { PhonologyKey } from './JollamanSprites8';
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

interface Phonology1WorksheetViewProps {
  onClose: () => void;
}

interface Phonology1Extra {
  fromParts: string;
  koGag: string;
  enGag: string;
  sfx: string;
  pastelBg: string;
  meaning: string;
  lawCategory: '연음' | '거센소리' | '된소리';
  moreExamples: string[];
}

const PHONOLOGY1_EXTRAS: Record<PhonologyKey, Phonology1Extra> = {
  먹어: {
    fromParts: '먹 + 어',
    koGag: '힘없는 이응(ㅇ) 집으로 기역(ㄱ)이 쏙 점프! [머거]',
    enGag: 'Final ㄱ slides smoothly into empty ㅇ seat → [meo-geo]!',
    sfx: '쏙! JUMP!',
    pastelBg: '#F0F9FF',
    meaning: 'Eat!',
    lawCategory: '연음',
    moreExamples: ['집이 [지비]', '음악 [으막]'],
  },
  앉아: {
    fromParts: '앉(ㄴㅈ) + 아',
    koGag: 'ㄴ은 남고 두 번째 지읒(ㅈ)이 이응 집으로 점프! [안자]',
    enGag: 'Front ㄴ stays put while 2nd ㅈ hops into ㅇ → [an-ja]!',
    sfx: '점프! HOP!',
    pastelBg: '#E0F2FE',
    meaning: 'Sit down!',
    lawCategory: '연음',
    moreExamples: ['읽어 [일거]', '없어 [업써]'],
  },
  축하: {
    fromParts: 'ㄱ + ㅎ = ㅋ',
    koGag: '히읗 미사일이 기역을 찔러 ㅋ으로 폭발 축약! [추카]',
    enGag: 'ㄱ + ㅎ rocket fuse together into strong ㅋ → [chu-ka]!',
    sfx: '쾅! ㄱ+ㅎ=ㅋ',
    pastelBg: '#FFF7ED',
    meaning: 'Congrats!',
    lawCategory: '거센소리',
    moreExamples: ['백화점 [배콰점]', '약하다 [야카다]'],
  },
  좋다: {
    fromParts: 'ㅎ + ㄷ = ㅌ',
    koGag: '히읗 미사일이 디귿을 찔러 ㅌ으로 폭발 축약! [조타]',
    enGag: 'ㅎ + ㄷ collide and explode into strong ㅌ → [jo-ta]!',
    sfx: '쾅! ㅎ+ㄷ=ㅌ',
    pastelBg: '#FFFBEB',
    meaning: 'Good!',
    lawCategory: '거센소리',
    moreExamples: ['많다 [만타]', '어떻다 [어떠타]'],
  },
  입학: {
    fromParts: 'ㅂ + ㅎ = ㅍ',
    koGag: '히읗 미사일이 비읍과 충돌해 ㅍ으로 변신! [이팍]',
    enGag: 'ㅂ + ㅎ merge cleanly into aspirated ㅍ → [i-pak]!',
    sfx: '쾅! ㅂ+ㅎ=ㅍ',
    pastelBg: '#FFEDD5',
    meaning: 'School admission',
    lawCategory: '거센소리',
    moreExamples: ['급하다 [그파다]', '대답해 [대다패]'],
  },
  잊히다: {
    fromParts: 'ㅈ + ㅎ = ㅊ',
    koGag: '히읗 미사일이 지읒을 찔러 ㅊ으로 폭발! [이치다]',
    enGag: 'ㅈ + ㅎ fuse together into strong ㅊ → [i-chi-da]!',
    sfx: '쾅! ㅈ+ㅎ=ㅊ',
    pastelBg: '#FEF2F2',
    meaning: 'Be forgotten',
    lawCategory: '거센소리',
    moreExamples: ['맞히다 [마치다]', '그렇지 [그러치]'],
  },
  학교: {
    fromParts: 'ㄱ + ㄱ → ㄲ',
    koGag: '기역 받침 뒤에 온 ㄱ이 쌍기역으로 두 배 복사! [학꾜]',
    enGag: 'After stop ㄱ, the next ㄱ tenses up into ㄲ → [hak-kkyo]!',
    sfx: '찌릿! x2',
    pastelBg: '#EEF2FF',
    meaning: 'School',
    lawCategory: '된소리',
    moreExamples: ['국수 [국쑤]', '약국 [약꾹]'],
  },
  국밥: {
    fromParts: 'ㄱ + ㅂ → ㅃ',
    koGag: '기역 받침이 뒤 비읍을 찌릿 감전시켜 ㅃ 복사! [국빱]',
    enGag: 'Stop ㄱ charges up the next ㅂ into strong ㅃ → [guk-ppap]!',
    sfx: '찌릿! ㅃ',
    pastelBg: '#F5F3FF',
    meaning: 'Soup & rice',
    lawCategory: '된소리',
    moreExamples: ['식당 [식땅]', '학생 [학쌩]'],
  },
  잡자: {
    fromParts: 'ㅂ + ㅈ → ㅉ',
    koGag: '비읍 받침 뒤에 온 지읒이 쌍지읒으로 복사! [잡짜]',
    enGag: 'Stop ㅂ charges the next ㅈ into sharp ㅉ → [jap-jja]!',
    sfx: '찌릿! ㅉ',
    pastelBg: '#FAF5FF',
    meaning: "Let's catch!",
    lawCategory: '된소리',
    moreExamples: ['입구 [입꾸]', '덮밥 [덥빱]'],
  },
  신고: {
    fromParts: '어간 ㄴ + ㄱ → ㄲ',
    koGag: '동사 어간 ㄴ 받침이 뒤 기역을 복사해 ㄲ 변신! [신꼬]',
    enGag: 'Verb stem ㄴ/ㅁ before ㄱ/ㄷ/ㅅ/ㅈ tenses it → [sin-kko]!',
    sfx: '동사 ㄴ→ㄲ',
    pastelBg: '#E0E7FF',
    meaning: 'Put on shoes &',
    lawCategory: '된소리',
    moreExamples: ['안고 [안꼬]', '감다 [감따]'],
  },
  갈등: {
    fromParts: '한자 ㄹ + ㄷ → ㄸ',
    koGag: '한자어 리을 받침 뒤에 디귿이 와서 ㄸ 복사! [갈뜽]',
    enGag: 'Sino-Korean ㄹ tenses following ㄷ/ㅅ/ㅈ → [gal-tteung]!',
    sfx: '한자 ㄹ→ㄸ',
    pastelBg: '#EDE9FE',
    meaning: 'Conflict',
    lawCategory: '된소리',
    moreExamples: ['발전 [발쩐]', '결심 [결씸]'],
  },
  '할 수': {
    fromParts: '관형사형 ㄹ + ㅅ → ㅆ',
    koGag: '미래 관형사형 -(으)ㄹ 뒤 ㅅ이 쌍시옷으로 파워 업! [할쑤]',
    enGag: 'Future -(으)ㄹ ending ALWAYS tenses next sound → [hal-ssu]!',
    sfx: 'ㄹ+ㅅ→ㅆ',
    pastelBg: '#F3E8FF',
    meaning: 'Can do',
    lawCategory: '된소리',
    moreExamples: ['할 거 [할꺼]', '갈 곳 [갈꼳]'],
  },
};

const MATCH_QUIZ_ITEMS: { key: PhonologyKey; clueKo: string; clueEn: string; answerNum: number }[] = [
  { key: '먹어', clueKo: '빈 이응 자리로 기역 점프!', clueEn: 'Liaison jump into empty ㅇ!', answerNum: 1 },
  { key: '앉아', clueKo: '겹받침 둘째 ㅈ만 점프!', clueEn: '2nd batchim hops into ㅇ!', answerNum: 2 },
  { key: '축하', clueKo: 'ㄱ+ㅎ 미사일 충돌 → ㅋ!', clueEn: 'ㄱ+ㅎ rocket makes ㅋ!', answerNum: 3 },
  { key: '입학', clueKo: 'ㅂ+ㅎ 충돌 → ㅍ 폭발!', clueEn: 'ㅂ+ㅎ burst makes ㅍ!', answerNum: 4 },
  { key: '학교', clueKo: '받침 ㄱ 뒤에서 ㄲ 복사!', clueEn: 'Stop tenses next ㄱ → ㄲ!', answerNum: 5 },
  { key: '할 수', clueKo: '-(으)ㄹ 뒤 시옷 → ㅆ!', clueEn: '-(으)ㄹ future tenses ㅅ!', answerNum: 6 },
];

const MATCH_RIGHT_ORDER: PhonologyKey[] = ['학교', '먹어', '입학', '할 수', '앉아', '축하'];

const FILL_CONVERTER_12 = [
  { word: '밥을', sound: '바블', rule: '연음', meaning: 'rice (obj)', color: '#0284C7' },
  { word: '옷이', sound: '오시', rule: '연음', meaning: 'clothes (subj)', color: '#0EA5E9' },
  { word: '꽃을', sound: '꼬츨', rule: '연음', meaning: 'flower (obj)', color: '#0284C7' },
  { word: '읽어', sound: '일거', rule: '겹받침 연음', meaning: 'read!', color: '#0EA5E9' },
  { word: '노랗다', sound: '노라타', rule: 'ㅎ+ㄷ=ㅌ', meaning: 'yellow', color: '#D97706' },
  { word: '백화점', sound: '배콰점', rule: 'ㄱ+ㅎ=ㅋ', meaning: 'dept. store', color: '#EA580C' },
  { word: '대답해', sound: '대다패', rule: 'ㅂ+ㅎ=ㅍ', meaning: 'answer!', color: '#F97316' },
  { word: '맞히다', sound: '마치다', rule: 'ㅈ+ㅎ=ㅊ', meaning: 'guess right', color: '#DC2626' },
  { word: '식당', sound: '식땅', rule: '된소리', meaning: 'restaurant', color: '#6366F1' },
  { word: '약국', sound: '약꾹', rule: '된소리', meaning: 'pharmacy', color: '#7C3AED' },
  { word: '안고', sound: '안꼬', rule: '어간 ㄴ', meaning: 'hug and...', color: '#4F46E5' },
  { word: '갈 곳', sound: '갈꼳', rule: '관형사형 ㄹ', meaning: 'place to go', color: '#6D28D9' },
];

export const Phonology1WorksheetView: React.FC<Phonology1WorksheetViewProps> = ({ onClose }) => {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const page1Items = PHONOLOGY_ITEMS.slice(0, 6); // 먹어~잊히다 (3x2)
  const page2Items = PHONOLOGY_ITEMS.slice(6, 12); // 학교~할 수 (3x2)
  const totalPages = 5;

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderCard = (item: PhonologyItem) => {
    const extra = PHONOLOGY1_EXTRAS[item.key];
    return (
      <div
        key={item.key}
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
            <span
              className="px-1.5 py-0.5 rounded-full text-[8px] font-black text-white mb-0.5"
              style={{ backgroundColor: item.color }}
            >
              {item.ruleBadge}
            </span>
            <span className="font-game text-2xl print:text-xl leading-none text-slate-900">
              {item.skyLabel}
            </span>
            <span className="mt-1 font-game text-sm leading-none" style={{ color: item.color }}>
              ➔ [{item.pronunciation}]
            </span>
            {showRomanization && (
              <span className="mt-0.5 text-[8.5px] font-bold text-slate-600">
                [{romanizeKorean(item.pronunciation)}]
              </span>
            )}
          </button>

          <div className="col-span-8 flex flex-col gap-1">
            <ComicConceptScene
              seriesNum={8}
              itemKey={item.key}
              color={item.color}
              pastelBg={extra.pastelBg}
              sfx={extra.sfx}
              ruleArrow={{ from: extra.fromParts, to: `[${item.pronunciation}]` }}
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

        {/* Formula + 2 Twin Practice Words */}
        <div className="flex items-center justify-between gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
          <span className="text-[9px] font-black text-slate-700">
            뜻: <strong className="text-rose-600">{extra.meaning}</strong>
          </span>
          <div className="flex items-center gap-1">
            {extra.moreExamples.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => speakWord(ex.split(' ')[0])}
                className="px-1.5 py-0.5 rounded border border-slate-300 bg-white text-[8.5px] font-black text-slate-800 hover:bg-amber-50 cursor-pointer"
              >
                {ex}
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
        title="8. J-발음맨 (연음·거센·된소리) 컬러 학습지"
        pageBadge="5쪽 · 연음·거센소리·된소리"
        subtitle="글자·단어를 누르면 원어민 발음으로 변화 결과를 들려줘요!"
        showRomanization={showRomanization}
        onToggleRomanization={() => setShowRomanization((v) => !v)}
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
        onClose={onClose}
      />

      <div className="max-w-[920px] mx-auto px-3 sm:px-4 pt-4 print:pt-0 print:px-0 flex flex-col gap-6 print:gap-0">
        {/* PAGE 1: COVER + 6 CARDS (연음 2 + 거센소리 4) */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetCoverHeader
            title="8. J-발음맨 (연음·거센·된소리) · 3 Core Korean Sound Laws!"
            subtitle="연음(Liaison) · 거센소리(ㅎ+ㄱㄷㅂㅈ) · 된소리(Tensification) 12가지 핵심 배틀!"
            gradientClass="from-sky-50 via-orange-50 to-indigo-50"
            hpLabel="Voice Power:"
            hpIcons="🔊 🔊 🔊 🔊 🔊"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            {page1Items.map((item) => renderCard(item))}
          </div>

          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* PAGE 2: 6 CARDS (된소리 6종) */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            {page2Items.map((item) => renderCard(item))}
          </div>
          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: MISSIONS 1 & 2 */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetMasthead
            badge="SOUND MISSIONS"
            badgeColorClass="bg-indigo-600"
            title="발음 법칙 짝짓기 & 12단어 발음 변환기!"
            scoreTotal={18}
            gradientClass="from-indigo-50 via-sky-50 to-orange-50"
          />

          {/* Mission 1 */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ⚡ Mission 1. 어떤 음운 변동 규칙일까? (Draw a line!)
              </h3>
              <span className="text-[11px] font-extrabold text-indigo-700">6 points</span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-6 flex flex-col gap-1.5">
                {MATCH_QUIZ_ITEMS.map((q) => {
                  const item = PHONOLOGY_ITEMS.find((p) => p.key === q.key)!;
                  const extra = PHONOLOGY1_EXTRAS[q.key];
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
                          seriesNum={8}
                          itemKey={item.key}
                          color={item.color}
                          pastelBg={extra.pastelBg}
                          sfx={extra.sfx}
                          ruleArrow={{ from: extra.fromParts, to: `[${item.pronunciation}]` }}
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
                  const item = PHONOLOGY_ITEMS.find((p) => p.key === k)!;
                  const extra = PHONOLOGY1_EXTRAS[k];
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => speakWord(item.pronunciation)}
                      className="flex items-center gap-2 rounded-xl border-2 border-slate-900 bg-white px-2.5 py-2 cursor-pointer hover:bg-slate-50 text-left"
                    >
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                      <span className="font-game text-lg" style={{ color: item.color }}>
                        {item.skyLabel}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10.5px] font-black text-slate-900">
                          → [{item.pronunciation}]
                        </div>
                        <div className="text-[8.5px] font-bold text-slate-500 truncate">
                          {extra.lawCategory} · {extra.meaning}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mission 2: 12-Item Sound Converter */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🔊 Mission 2. 12개 단어를 실제 발음 [ ]로 변환해 적어 보세요! (Pronunciation Converter!)
              </h3>
              <span className="text-[11px] font-extrabold text-sky-700">12 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
              {PHONOLOGY_ITEMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => speakWord(item.pronunciation)}
                  className="rounded-xl border-2 border-slate-200 bg-slate-50/70 px-2 py-1.5 flex items-center justify-between gap-1 text-left cursor-pointer hover:border-slate-400"
                >
                  <div className="min-w-0">
                    <div className="font-game text-sm text-slate-900">{item.skyLabel}</div>
                    <div className="text-[8px] font-bold text-slate-500 truncate">{item.ruleBadge}</div>
                  </div>
                  <span
                    className="min-w-[46px] h-7 px-1 rounded-lg border-2 border-dashed bg-white flex items-center justify-center font-game text-xs shrink-0"
                    style={{ borderColor: item.color, color: showAnswers ? item.color : 'transparent' }}
                  >
                    {showAnswers ? `[${item.pronunciation}]` : ''}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* PAGE 4: MISSION 3 (12) + 12 CUT-OUTS + CERT + KEY */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2.5 print:gap-1.5">
          <WorksheetMasthead
            badge="EXPANSION QUIZ & CARDS"
            badgeColorClass="bg-orange-600"
            title="실전 응용 12문항 & 오려 쓰는 발음 포카 12장!"
            scoreTotal={12}
            gradientClass="from-orange-50 via-sky-50 to-indigo-50"
          />

          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✏️ Mission 3. 응용 단어 12개를 규칙에 맞게 소리 나는 대로 [ ] 써 보세요!
              </h3>
              <span className="text-[11px] font-extrabold text-orange-600">12 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
              {FILL_CONVERTER_12.map((q) => (
                <button
                  key={q.word}
                  type="button"
                  onClick={() => speakWord(q.sound)}
                  className="rounded-xl border-2 bg-white p-1.5 flex items-center justify-between gap-1 text-left cursor-pointer hover:bg-slate-50"
                  style={{ borderColor: q.color }}
                >
                  <div className="min-w-0">
                    <div className="font-game text-sm text-slate-900">{q.word}</div>
                    <div className="text-[8px] font-bold text-slate-500 truncate">
                      {q.rule} · {q.meaning}
                    </div>
                  </div>
                  <span className="w-12 h-7 rounded border-2 border-dashed bg-slate-50 shrink-0" style={{ borderColor: q.color }} />
                </button>
              ))}
            </div>
          </div>

          {/* 12 Cut-Outs (6x2) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-sm text-slate-900 font-normal">
                ✂️ 오려 쓰는 발음맨 1 포카 12장! (Front = Spelling · Read Aloud!)
              </h3>
              <span className="text-[9.5px] font-bold text-slate-500">Tap to hear!</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 print:grid-cols-6 gap-1.5">
              {PHONOLOGY_ITEMS.map((item) => {
                const extra = PHONOLOGY1_EXTRAS[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => speakWord(item.pronunciation)}
                    className="rounded-lg border-2 border-dashed p-1.5 flex flex-col items-center text-center cursor-pointer"
                    style={{ borderColor: item.color, backgroundColor: extra.pastelBg }}
                  >
                    <span className="text-[7.5px] font-black px-1 rounded text-white" style={{ backgroundColor: item.color }}>
                      {extra.lawCategory}
                    </span>
                    <span className="font-game text-base text-slate-900 mt-0.5">{item.skyLabel}</span>
                    <span className="text-[9px] font-black" style={{ color: item.color }}>
                      [{item.pronunciation}]
                    </span>
                    <span className="text-[7.5px] font-bold text-slate-600 truncate max-w-full">
                      {extra.meaning}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <WorksheetCertificate
            badge="🏆 PHONOLOGY HERO STAGE 1"
            title="I Mastered Liaison, Aspiration & Tensification!"
            subtitle="연음 · 거센소리(ㅋㅌㅍㅊ) · 된소리(ㄲㄸㅃㅆㅉ) 12개 패턴 정복!"
            gradientClass="from-sky-50 via-orange-50 to-indigo-50"
            accentTextClass="text-indigo-700"
            activeChar="ㅎ"
          />

          {showAnswers && (
            <WorksheetAnswerKey
              mission1="1→먹어 · 2→앉아 · 3→축하 · 4→입학 · 5→학교 · 6→할 수"
              mission2="[머거] · [안자] · [추카] · [조타] · [이팍] · [이치다] · [학꾜] · [국빱] · [잡짜] · [신꼬] · [갈뜽] · [할쑤]"
              mission3="[바블] · [오시] · [꼬츨] · [일거] · [노라타] · [배콰점] · [대다패] · [마치다] · [식땅] · [약꾹] · [안꼬] · [갈꼳]"
            />
          )}

          <WorksheetFooter pageNum={4} totalPages={totalPages} />
        </section>

        {/* PAGE 5: ULTIMATE 1-PAGE MASTER SHEET */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetMasterHeader
            badge="연음 · 거센소리 · 된소리 12종"
            title="한 장으로 끝내는 음운변동 1단계 총정리 & 외국인 발음 비법!"
            gradientClass="from-sky-50 via-orange-50 to-indigo-50"
          />

          {/* 12 Compact Cards (4x3 Grid) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 print:gap-1">
            {PHONOLOGY_ITEMS.map((item) => {
              const extra = PHONOLOGY1_EXTRAS[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => speakWord(item.pronunciation)}
                  className="rounded-xl border-2 bg-white p-1.5 print:p-1 flex flex-col gap-0.5 text-left cursor-pointer hover:bg-slate-50 break-inside-avoid"
                  style={{ borderColor: item.color }}
                >
                  <div className="grid grid-cols-12 gap-1 items-stretch">
                    <div
                      className="col-span-5 rounded-md p-1 flex flex-col items-center justify-center text-center"
                      style={{ backgroundColor: extra.pastelBg }}
                    >
                      <span className="text-[7px] font-black text-slate-500">{extra.lawCategory}</span>
                      <span className="font-game text-base print:text-sm leading-tight text-slate-900">
                        {item.skyLabel}
                      </span>
                      <span className="text-[9px] font-black leading-none mt-0.5" style={{ color: item.color }}>
                        [{item.pronunciation}]
                      </span>
                    </div>
                    <div className="col-span-7 flex flex-col justify-between">
                      <ComicConceptScene
                        seriesNum={8}
                        itemKey={item.key}
                        color={item.color}
                        pastelBg={extra.pastelBg}
                        sfx={extra.sfx}
                        ruleArrow={{ from: extra.fromParts, to: `[${item.pronunciation}]` }}
                        size="mini"
                      />
                      <div className="text-[7.5px] font-extrabold text-slate-800 truncate">
                        {extra.meaning} · {extra.moreExamples[0]}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 3 Sound Laws Cheat Strip */}
          <div className="rounded-xl border-2 border-slate-900 bg-amber-50 p-2 print:p-1.5 grid grid-cols-3 gap-1.5 text-center">
            <div className="bg-white border-2 border-sky-500 rounded-lg p-1.5">
              <div className="font-black text-[10px] text-sky-700">1. 연음 (Liaison)</div>
              <div className="text-[8.5px] font-bold text-slate-700">Batchim + ㅇ ➔ Jumps right in! (먹어→[머거])</div>
            </div>
            <div className="bg-white border-2 border-orange-500 rounded-lg p-1.5">
              <div className="font-black text-[10px] text-orange-700">2. 거센소리 (ㅎ+ㄱㄷㅂㅈ)</div>
              <div className="text-[8.5px] font-bold text-slate-700">4 Explosive Pairs: ㅋ · ㅌ · ㅍ · ㅊ! (좋다→[조타])</div>
            </div>
            <div className="bg-white border-2 border-indigo-500 rounded-lg p-1.5">
              <div className="font-black text-[10px] text-indigo-700">3. 된소리 (Tensification)</div>
              <div className="text-[8.5px] font-bold text-slate-700">Doubles to ㄲ·ㄸ·ㅃ·ㅆ·ㅉ! (학교→[학꾜])</div>
            </div>
          </div>

          {/* Expert Foreign-Learner Guide (2x2) */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            <div className="rounded-xl border-2 border-slate-900 bg-sky-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                1️⃣ &ldquo;먹-어&rdquo; 끊지 말고 &ldquo;머거&rdquo;로 굴려 읽으세요!
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Top beginner mistake: pausing between syllables like <em>&ldquo;meok - eo&rdquo;</em>.
                Think of <strong>ㅇ</strong> as an <strong>empty chair</strong>! Final consonant <strong>ㄱ</strong> leaps smoothly over → <strong>[머거]</strong>. Even double batchim sends its 2nd friend over: <strong>앉아 → [안자]</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-orange-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                2️⃣ ㅎ 미사일 4종 폭발 공식 (순서 바뀌어도 똑같아요!)
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Whether <strong>ㅎ</strong> comes first (<strong>좋다 → [조타]</strong>) or second (<strong>축하 → [추카], 입학 → [이팍], 잊히다 → [이치다]</strong>),
                it ALWAYS explodes with ㄱ·ㄷ·ㅂ·ㅈ into <strong>ㅋ·ㅌ·ㅍ·ㅊ</strong>! Never pronounce an awkward separate H!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-indigo-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                3️⃣ 왜 &ldquo;학-교&rdquo;를 [학꾜]로 세게 발음할까?
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                When your mouth freezes on a stop batchim (<strong>ㄱ·ㄷ·ㅂ</strong>), tension builds up behind it!
                Releasing that pressure naturally snaps the next ㄱ·ㄷ·ㅂ·ㅅ·ㅈ into a tight double consonant: <strong>학교 [학꾜], 국밥 [국빱], 식당 [식땅]</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-violet-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                4️⃣ 명사 vs 동사 함정! &ldquo;신고(Report)&rdquo; vs &ldquo;신고(Wear shoes)&rdquo;
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                <strong>신고</strong> (noun: police report) = calm <strong>[신고]</strong>!
                <strong>신고</strong> (verb <em>신다</em> + <em>-고</em>: wear shoes &) = tense <strong className="text-violet-800">[신꼬]</strong>!
                Also future <strong>-(으)ㄹ</strong> ALWAYS tenses: <strong>할 수 있어요 [할쑤]</strong>, <strong>먹을 거 [머글꺼]</strong>!
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>
      </div>
    </div>
  );
};
