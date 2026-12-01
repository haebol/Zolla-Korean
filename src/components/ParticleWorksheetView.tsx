import React, { useState } from 'react';
import { PARTICLE_EPISODES } from './JollamanParticleV2Simulation';
import { PARTICLE_EXT_ITEMS, ParticleExtItem } from './JollamanParticleExtSimulation';
import { PARTICLE3_EPISODES, Particle3Episode } from './JollamanParticle3Simulation';
import { ParticleEpisode } from './JollamanSprites13';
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

export type ParticleUnitId = 'particleV2' | 'particleExt' | 'particle3';

interface ParticleWorksheetViewProps {
  initialUnit?: ParticleUnitId;
  onClose: () => void;
}

const V2_META: Record<
  ParticleEpisode['id'],
  {
    pairLabel: string;
    color: string;
    pastelBg: string;
    sfx: string;
    koTip: string;
    enTip: string;
    ruleFrom: string;
    ruleTo: string;
  }
> = {
  'eun-neun': {
    pairLabel: '은 / 는',
    color: '#2563EB',
    pastelBg: '#EFF6FF',
    sfx: '주제! 은/는',
    koTip: '받침 있으면 은, 받침 없으면 는! 화제·대조를 말해요.',
    enTip: 'Topic marker: Batchim ⭕ → 은, Batchim ❌ → 는.',
    ruleFrom: 'J-man(ㄴ) + 은',
    ruleTo: 'J-man은',
  },
  'i-ga': {
    pairLabel: '이 / 가',
    color: '#0EA5E9',
    pastelBg: '#F0F9FF',
    sfx: '주어! 이/가',
    koTip: '받침 있으면 이, 받침 없으면 가! 동작의 주인을 강조해요.',
    enTip: 'Subject marker: Batchim ⭕ → 이, Batchim ❌ → 가.',
    ruleFrom: '괴물(ㄹ) + 이',
    ruleTo: '괴물이',
  },
  'eul-reul': {
    pairLabel: '을 / 를',
    color: '#7C3AED',
    pastelBg: '#F5F3FF',
    sfx: '목적! 을/를',
    koTip: '받침 있으면 을, 받침 없으면 를! 동작이 닿는 대상이에요.',
    enTip: 'Object marker: Batchim ⭕ → 을, Batchim ❌ → 를.',
    ruleFrom: '괴물(ㄹ) + 을',
    ruleTo: '괴물을',
  },
  'wa-gwa': {
    pairLabel: '와 / 과',
    color: '#EC4899',
    pastelBg: '#FDF2F8',
    sfx: '함께! 와/과',
    koTip: '받침 있으면 과, 받침 없으면 와! 주의: 여긴 모음이 와!',
    enTip: 'With/And: Batchim ⭕ → 과, Batchim ❌ → 와 (careful!).',
    ruleFrom: '친구(×) + 와',
    ruleTo: '친구와',
  },
};

const EXT_META: Record<
  ParticleExtItem['key'],
  { pastelBg: string; sfx: string; koTip: string; ruleFrom: string; ruleTo: string }
> = {
  '에 (도착)': {
    pastelBg: '#F0F9FF',
    sfx: '도착! 에',
    koTip: '가다·오다·있다 앞에 붙어 도착지·위치·시간을 나타내요.',
    ruleFrom: '집 + 에',
    ruleTo: '집에 가요',
  },
  에서: {
    pastelBg: '#FFF7ED',
    sfx: '동작! 에서',
    koTip: '뛰다·먹다·공부하다처럼 움직이는 동작의 무대(장소)예요.',
    ruleFrom: '공원 + 에서',
    ruleTo: '공원에서 뛰어요',
  },
  '에게·한테': {
    pastelBg: '#FDF2F8',
    sfx: '사람! 한테',
    koTip: '장소엔 에, 사람·동물에게 줄 때는 에게(문어) / 한테(구어)!',
    ruleFrom: '친구 + 한테',
    ruleTo: '친구한테 줘요',
  },
  '로 (모음)': {
    pastelBg: '#F0FDF4',
    sfx: '수단! 로',
    koTip: '모음으로 끝나면 으 없이 가볍게 바로 로!',
    ruleFrom: '버스(×) + 로',
    ruleTo: '버스로 가요',
  },
  으로: {
    pastelBg: '#EFF6FF',
    sfx: '방향! 으로',
    koTip: 'ㄹ이 아닌 자음 받침 뒤엔 부드럽게 으를 넣어 으로!',
    ruleFrom: '집(ㅂ) + 으로',
    ruleTo: '집으로 가요',
  },
  'ㄹ + 로': {
    pastelBg: '#FEF2F2',
    sfx: '함정! ㄹ+로',
    koTip: '최고 함정! ㄹ 받침 뒤에 르가 부딪히므로 서울로가 정답!',
    ruleFrom: '서울(ㄹ) + 로',
    ruleTo: '서울로 가요',
  },
  '부터~까지': {
    pastelBg: '#F5F3FF',
    sfx: '범위! 부터~까지',
    koTip: '시간·날짜의 시작은 부터, 끝 목표 지점은 까지!',
    ruleFrom: '오늘 ~ 내일',
    ruleTo: '오늘부터 내일까지',
  },
  '도 · 만': {
    pastelBg: '#FDF2F8',
    sfx: '추가도 · 오직만',
    koTip: '도는 Me too(추가), 만은 Only(단독)! 은/는/이/가 대신 써요.',
    ruleFrom: '우리 + 만',
    ruleTo: '우리만 VIP!',
  },
};

const P3_META: Record<
  Particle3Episode['id'],
  { pastelBg: string; sfx: string; koTip: string; ruleFrom: string; ruleTo: string }
> = {
  'ui-possessive': {
    pastelBg: '#EFF6FF',
    sfx: '소유! 의',
    koTip: '누구의 물건인지 표시해요. 말할 땐 [에]처럼 발음돼요!',
    ruleFrom: 'J-man + 의',
    ruleTo: 'J-man의 모자',
  },
  'irang-batchim': {
    pastelBg: '#ECFDF5',
    sfx: '받침⭕ 이랑',
    koTip: '말할 때 가장 많이 쓰는 함께/그리고! 받침 있으면 이랑!',
    ruleFrom: '수박(ㄱ) + 이랑',
    ruleTo: '수박이랑 우유',
  },
  'rang-vowel': {
    pastelBg: '#FFFBEB',
    sfx: '받침❌ 랑',
    koTip: '모음으로 끝나는 단어엔 이 없이 바로 랑!',
    ruleFrom: '커피(×) + 랑',
    ruleTo: '커피랑 케이크',
  },
  'a-ya-vocative': {
    pastelBg: '#FAF5FF',
    sfx: '호격! 아/야',
    koTip: '친한 이름을 부를 때! 받침 있으면 아, 없으면 야!',
    ruleFrom: '괴물(ㄹ) + 아',
    ruleTo: '괴물아, 안녕!',
  },
  'hanteseo-from': {
    pastelBg: '#FDF2F8',
    sfx: '출발! 한테서',
    koTip: '한테는 주는 방향(To), 한테서는 사람에게서 받는 방향(From)!',
    ruleFrom: '친구 + 한테서',
    ruleTo: '친구한테서 받았어요',
  },
  'boda-than': {
    pastelBg: '#F0FDF4',
    sfx: '비교! 보다',
    koTip: '두 대상을 비교할 때 기준 단어 뒤에 보다를 붙여요.',
    ruleFrom: '거북이 + 보다',
    ruleTo: '거북이보다 빨라요',
  },
  'cheoreom-like': {
    pastelBg: '#FEFCE8',
    sfx: '비유! 처럼',
    koTip: '무엇과 똑같이 닮았을 때 Like/As 느낌으로 처럼!',
    ruleFrom: '번개 + 처럼',
    ruleTo: '번개처럼 빨라요',
  },
  'mada-every': {
    pastelBg: '#FEF2F2',
    sfx: '반복! 마다',
    koTip: '하루, 사람, 아침 등 빠짐없이 매번 반복될 땐 마다!',
    ruleFrom: '아침 + 마다',
    ruleTo: '아침마다 운동해요',
  },
};

export const ParticleWorksheetView: React.FC<ParticleWorksheetViewProps> = ({
  initialUnit = 'particleV2',
  onClose,
}) => {
  const [activeUnit, setActiveUnit] = useState<ParticleUnitId>(initialUnit);
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const unitTabs = (
    <div className="flex items-center gap-1 mr-1">
      {(
        [
          { id: 'particleV2', label: '13. 조사1 (은·이·을·와)' },
          { id: 'particleExt', label: '14. 조사2 (에·에서·로)' },
          { id: 'particle3', label: '15. 조사3 (의·랑·보다)' },
        ] as { id: ParticleUnitId; label: string }[]
      ).map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => {
            playCutePop();
            setActiveUnit(tab.id);
          }}
          className={`px-2 py-1 text-[10.5px] font-black border-2 cursor-pointer transition-colors whitespace-nowrap ${
            activeUnit === tab.id
              ? 'border-slate-900 bg-amber-300 text-slate-950'
              : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );

  /* ============================================================================
   * UNIT 13: PARTICLE V2 (은/는, 이/가, 을/를, 와/과) — 4 PAGES
   * ========================================================================== */
  const renderParticleV2 = () => {
    const totalPages = 4;
    const m2Items = [
      { word: '밥', batchim: 'ㅂ (O)', pair: '은 / 는', ans: '밥은' },
      { word: '사과', batchim: '× (Vowel)', pair: '이 / 가', ans: '사과가' },
      { word: '책', batchim: 'ㄱ (O)', pair: '을 / 를', ans: '책을' },
      { word: '우유', batchim: '× (Vowel)', pair: '와 / 과', ans: '우유와' },
      { word: '물', batchim: 'ㄹ (O)', pair: '은 / 는', ans: '물은' },
      { word: '고양이', batchim: '× (Vowel)', pair: '이 / 가', ans: '고양이가' },
      { word: '빵', batchim: 'ㅇ (O)', pair: '을 / 를', ans: '빵을' },
      { word: '수박', batchim: 'ㄱ (O)', pair: '와 / 과', ans: '수박과' },
    ];
    const m3Items = [
      { before: '저', after: '학생이에요.', pair: '은/는', ans: '는', full: '저는 학생이에요.' },
      { before: '오늘', after: '금요일이에요.', pair: '은/는', ans: '은', full: '오늘은 금요일이에요.' },
      { before: '강아지', after: '뛰어요.', pair: '이/가', ans: '가', full: '강아지가 뛰어요.' },
      { before: '바람', after: '시원해요.', pair: '이/가', ans: '이', full: '바람이 시원해요.' },
      { before: '김치', after: '먹어요.', pair: '을/를', ans: '를', full: '김치를 먹어요.' },
      { before: '라면', after: '끓여요.', pair: '을/를', ans: '을', full: '라면을 끓여요.' },
      { before: '친구', after: '놀아요.', pair: '와/과', ans: '와', full: '친구와 놀아요.' },
      { before: '형', after: '산책해요.', pair: '와/과', ans: '과', full: '형과 산책해요.' },
      { before: '케이크', after: '달콤해요.', pair: '은/는', ans: '는', full: '케이크는 달콤해요.' },
      { before: '별', after: '반짝여요.', pair: '이/가', ans: '이', full: '별이 반짝여요.' },
      { before: '영화', after: '봐요.', pair: '을/를', ans: '를', full: '영화를 봐요.' },
      { before: '딸기', after: '바나나', pair: '와/과', ans: '와', full: '딸기와 바나나' },
    ];

    return (
      <>
        {/* PAGE 1: Cover + All 4 Basic Particle Cards (2x2) */}
        <section className="a4-sheet">
          <WorksheetCoverHeader
            title="J-man한글 · 기본 조사 워크북 (은·이·을·와)"
            subtitle="13단원 · 받침 유무로 고르는 한국어 핵심 조사 4세트!"
            gradientClass="from-blue-50 via-violet-50 to-pink-50"
          />

          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5">
            {PARTICLE_EPISODES.map((ep) => {
              const meta = V2_META[ep.id];
              return (
                <div
                  key={ep.id}
                  className="rounded-xl border-2 bg-white p-2.5 print:p-2 flex flex-col justify-between gap-2 break-inside-avoid"
                  style={{ borderColor: meta.color }}
                >
                  <div className="grid grid-cols-12 gap-2 items-stretch">
                    <button
                      type="button"
                      onClick={() => speakWord(ep.completedSentence)}
                      className="col-span-4 rounded-lg p-2 flex flex-col items-center justify-center text-center cursor-pointer transition-transform active:scale-95"
                      style={{ backgroundColor: meta.pastelBg }}
                    >
                      <span
                        className="px-1.5 py-0.5 rounded-full text-[8px] font-black text-white mb-1"
                        style={{ backgroundColor: meta.color }}
                      >
                        {ep.breakdown.badgeLabel}
                      </span>
                      <span className="font-game text-2xl leading-none" style={{ color: meta.color }}>
                        {meta.pairLabel}
                      </span>
                      <span className="mt-1.5 font-game text-sm text-slate-900 leading-none">
                        {ep.breakdown.mergedWord}
                      </span>
                      {showRomanization && (
                        <span className="mt-0.5 text-[8.5px] font-bold text-slate-600">
                          [{romanizeKorean(ep.breakdown.mergedWord)}]
                        </span>
                      )}
                    </button>

                    <div className="col-span-8 flex flex-col gap-1">
                      <ComicConceptScene
                        seriesNum={12}
                        itemKey={ep.id}
                        color={meta.color}
                        pastelBg={meta.pastelBg}
                        sfx={meta.sfx}
                        ruleArrow={{ from: meta.ruleFrom, to: meta.ruleTo }}
                        showSparkle={true}
                      />
                      <div className="px-0.5">
                        <p className="text-[10px] font-extrabold text-slate-900 leading-tight">
                          {meta.koTip}
                        </p>
                        <p className="text-[9px] font-bold text-slate-600 leading-tight">
                          {meta.enTip}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
                    <button
                      type="button"
                      onClick={() => speakWord(ep.completedSentence)}
                      className="text-left text-[10px] font-black text-slate-900 hover:text-blue-700 cursor-pointer"
                    >
                      🔊 {ep.completedSentence}{' '}
                      <span className="text-slate-500 font-bold">({ep.englishCue})</span>
                    </button>
                    <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[8.5px] font-black shrink-0">
                      ✕ {ep.wrongSentenceTag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-2.5 rounded-xl border-2 border-slate-900 bg-amber-50 p-2.5">
            <div className="font-black text-xs text-slate-900 mb-1.5">
              ⚡ 황금 규칙 한눈에 보기 (Batchim O vs X Magic Table)
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
              <div className="rounded-lg border-2 border-blue-600 bg-white p-2">
                <div className="text-blue-700 font-black">🧱 받침 있어요 (Batchim ⭕)</div>
                <div className="mt-1 text-slate-900">
                  은 · 이 · 을 · 과 <span className="text-slate-500">(예: 책은 · 책이 · 책을 · 책과)</span>
                </div>
              </div>
              <div className="rounded-lg border-2 border-rose-600 bg-white p-2">
                <div className="text-rose-700 font-black">💨 받침 없어요 (Batchim ❌)</div>
                <div className="mt-1 text-slate-900">
                  는 · 가 · 를 · 와 <span className="text-slate-500">(예: 사과는 · 사과가 · 사과를 · 사과와)</span>
                </div>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* PAGE 2: Mission 1 + Mission 2 */}
        <section className="a4-sheet">
          <WorksheetMasthead
            badge="WORKSHEET · PART 1"
            badgeColorClass="bg-blue-600"
            title="기본 조사 실전 미션 (은/는 · 이/가 · 을/를 · 와/과)"
            scoreTotal={12}
            gradientClass="from-blue-50 via-indigo-50 to-pink-50"
          />

          {/* Mission 1 */}
          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-white p-3">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-game text-base text-slate-900">
                🎯 Mission 1. 그림과 조사 공식 연결하기! (Draw a line to match!)
              </h3>
              <span className="text-[10px] font-black text-blue-700">4 points</span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-center">
              <div className="col-span-6 space-y-2">
                {PARTICLE_EPISODES.map((ep, idx) => {
                  const meta = V2_META[ep.id];
                  return (
                    <div
                      key={ep.id}
                      className="flex items-center justify-between gap-2 rounded-xl border-2 p-1.5"
                      style={{ borderColor: meta.color }}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-5 h-5 rounded-full text-white text-[11px] font-black flex items-center justify-center shrink-0"
                          style={{ backgroundColor: meta.color }}
                        >
                          {idx + 1}
                        </span>
                        <div className="w-24 shrink-0">
                          <ComicConceptScene
                            seriesNum={12}
                            itemKey={ep.id}
                            color={meta.color}
                            pastelBg={meta.pastelBg}
                            sfx={meta.sfx}
                            ruleArrow={{ from: meta.ruleFrom, to: meta.ruleTo }}
                            size="mini"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10.5px] font-black text-slate-900 truncate">
                            {ep.completedSentence}
                          </div>
                          <div className="text-[8.5px] font-bold text-slate-500 truncate">
                            {ep.englishCue}
                          </div>
                        </div>
                      </div>
                      <span className="w-3 h-3 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                    </div>
                  );
                })}
              </div>

              <div className="col-span-2 flex flex-col items-center justify-center text-center text-[9.5px] font-black text-slate-400 select-none">
                <span>✏️</span>
                <span>Draw</span>
                <span>Lines!</span>
                <span>↔</span>
              </div>

              <div className="col-span-4 space-y-3">
                {[
                  { pair: '을 / 를', role: '목적어 (Object)', ex: '괴물을 차요' },
                  { pair: '은 / 는', role: '주제 (Topic)', ex: 'J-man은 남자' },
                  { pair: '와 / 과', role: '함께 (With/And)', ex: '여자친구와' },
                  { pair: '이 / 가', role: '주어 (Subject)', ex: '괴물이 자요' },
                ].map((opt) => (
                  <div
                    key={opt.pair}
                    className="flex items-center gap-2 rounded-xl border-2 border-slate-900 bg-slate-50 px-2.5 py-2"
                  >
                    <span className="w-3 h-3 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                    <div className="min-w-0">
                      <div className="font-game text-base text-slate-900 leading-none">{opt.pair}</div>
                      <div className="text-[8.5px] font-bold text-slate-500">{opt.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mission 2 */}
          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-white p-3">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-game text-base text-slate-900">
                🔍 Mission 2. 받침 탐정! 알맞은 조사를 붙여 쓰세요! (8 points)
              </h3>
              <span className="text-[10px] font-black text-rose-600">Batchim O/X Test</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {m2Items.map((q) => (
                <button
                  key={q.word + q.pair}
                  type="button"
                  onClick={() => speakWord(q.ans)}
                  className="rounded-xl border-2 border-slate-300 hover:border-blue-600 bg-slate-50/70 p-2 text-center cursor-pointer transition-colors"
                >
                  <div className="text-[8.5px] font-black text-slate-500">
                    받침: {q.batchim}
                  </div>
                  <div className="font-game text-lg text-slate-900 my-0.5">
                    {q.word} + ({q.pair})
                  </div>
                  <div className="h-7 rounded-lg border-2 border-dashed border-slate-400 bg-white flex items-center justify-center font-game text-sm text-blue-700">
                    {showAnswers ? q.ans : '________'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: Mission 3 (12 Sentences) + Cut-Out Mini Flashcards + Certificate + Answer Key */}
        <section className="a4-sheet">
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-game text-base text-slate-900">
                ✍️ Mission 3. 문장 빈칸 12문제 완성하기! (Fill in the 12 Blanks)
              </h3>
              <span className="text-[10px] font-black text-emerald-700">12 points ·🔊 Tap to check</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {m3Items.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => speakWord(q.full)}
                  className="rounded-lg border border-slate-300 bg-slate-50/60 hover:bg-blue-50 p-1.5 text-left cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[8.5px] font-black text-slate-500">
                    <span>Q{idx + 1}.</span>
                    <span className="text-blue-700">[{q.pair}]</span>
                  </div>
                  <div className="text-[11px] font-extrabold text-slate-900 mt-0.5 leading-snug">
                    {q.before}{' '}
                    <span className="inline-block min-w-[24px] px-1 text-center border-b-2 border-slate-900 text-rose-600 font-black">
                      {showAnswers ? q.ans : ''}
                    </span>{' '}
                    {q.after}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Cut-Out Mini Flashcards */}
          <div className="mt-2.5 rounded-2xl border-2 border-dashed border-slate-500 bg-slate-50/60 p-2">
            <div className="text-[10px] font-black text-slate-700 mb-1.5">
              ✂️ 오려서 쓰는 조사 짝꿍 미니 카드 4종 (Cut-Out Mini Reference Cards)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {PARTICLE_EPISODES.map((ep) => {
                const meta = V2_META[ep.id];
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => speakWord(ep.completedSentence)}
                    className="rounded-lg border-2 border-dashed bg-white p-1.5 text-center cursor-pointer"
                    style={{ borderColor: meta.color }}
                  >
                    <div className="font-game text-base leading-none" style={{ color: meta.color }}>
                      {meta.pairLabel}
                    </div>
                    <div className="text-[8.5px] font-black text-slate-800 mt-0.5">
                      {ep.completedSentence}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-2.5">
            <WorksheetCertificate
              badge="PARTICLE 1 MASTER"
              title="기본 조사 4대 천왕 완벽 마스터!"
              subtitle="은/는 · 이/가 · 을/를 · 와/과 받침 구분을 정복했어요!"
              activeChar="은"
            />
          </div>

          {showAnswers && (
            <div className="mt-2">
              <WorksheetAnswerKey
                mission1="1-은/는 · 2-이/가 · 3-을/를 · 4-와/과"
                mission2="밥은 · 사과가 · 책을 · 우유와 · 물은 · 고양이가 · 빵을 · 수박과"
                mission3="1.는 2.은 3.가 4.이 5.를 6.을 7.와 8.과 9.는 10.이 11.를 12.와"
              />
            </div>
          )}

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* PAGE 4: ULTIMATE 1-PAGE MASTER SHEET */}
        <section className="a4-sheet">
          <WorksheetMasterHeader
            badge="PARTICLE 1 · 4 PAIRS"
            title="기본 조사 총정리 마스터 시트 (Core Particles Cheat Sheet)"
          />

          <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-2">
            {PARTICLE_EPISODES.map((ep) => {
              const meta = V2_META[ep.id];
              return (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() => speakWord(ep.completedSentence)}
                  className="rounded-xl border-2 bg-white p-2 flex flex-col items-center text-center cursor-pointer hover:bg-slate-50"
                  style={{ borderColor: meta.color }}
                >
                  <div className="font-game text-2xl leading-none" style={{ color: meta.color }}>
                    {meta.pairLabel}
                  </div>
                  <div className="w-full my-1">
                    <ComicConceptScene
                      seriesNum={12}
                      itemKey={ep.id}
                      color={meta.color}
                      pastelBg={meta.pastelBg}
                      sfx={meta.sfx}
                      ruleArrow={{ from: meta.ruleFrom, to: meta.ruleTo }}
                      size="mini"
                    />
                  </div>
                  <div className="text-[10px] font-black text-slate-900">{ep.completedSentence}</div>
                  <div className="text-[8.5px] font-bold text-slate-500">{ep.englishCue}</div>
                </button>
              );
            })}
          </div>

          {/* All-4 Batchim Golden Matrix Strip */}
          <div className="mt-2.5 rounded-xl border-2 border-slate-900 bg-amber-50/70 p-2.5">
            <div className="text-[10.5px] font-black text-slate-900 mb-1.5">
              🎵 리듬 챈트 암기표! 받침(Consonant) vs 모음(Vowel) 짝꿍 매트릭스
            </div>
            <div className="grid grid-cols-4 gap-1.5 text-center text-[9.5px] font-bold">
              {[
                { role: 'Topic (은/는)', b: '받침⭕ 은', nb: '받침❌ 는', ex: '책은 / 나는' },
                { role: 'Subject (이/가)', b: '받침⭕ 이', nb: '받침❌ 가', ex: '물이 / 바다가' },
                { role: 'Object (을/를)', b: '받침⭕ 을', nb: '받침❌ 를', ex: '밥을 / 커피를' },
                { role: 'With (과/와)', b: '받침⭕ 과', nb: '받침❌ 와', ex: '형과 / 친구와' },
              ].map((m) => (
                <div key={m.role} className="rounded-lg border border-slate-900 bg-white p-1.5">
                  <div className="text-[8.5px] font-black text-slate-500">{m.role}</div>
                  <div className="font-black text-blue-700 mt-0.5">{m.b}</div>
                  <div className="font-black text-rose-600">{m.nb}</div>
                  <div className="text-[8px] text-slate-600 mt-0.5">{m.ex}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 2x2 Expert Foreign-Learner Guide */}
          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2">
            <div className="rounded-xl border-2 border-blue-700 bg-blue-50/40 p-2.5">
              <div className="text-[11px] font-black text-blue-900 mb-1">
                1️⃣ 은/는 vs 이/가 — 외국인 최다 질문 1위!
              </div>
              <p className="text-[9.5px] font-bold text-slate-700 leading-relaxed">
                • <strong>은/는 (Topic / Contrast):</strong> &ldquo;As for X...&rdquo; 이미 아는 주제나 대조할 때 (<em>사과는 빨개요, 바나나는 노래요</em>).
                <br />• <strong>이/가 (Subject / Focus):</strong> 누가/무엇이? 새 정보나 주어 콕 집기 (<em>누가 했어요? <strong>제가</strong> 했어요!</em>).
              </p>
            </div>
            <div className="rounded-xl border-2 border-emerald-700 bg-emerald-50/40 p-2.5">
              <div className="text-[11px] font-black text-emerald-900 mb-1">
                2️⃣ 왜 받침 뒤에 은·이·을이 올까? (발음 원리)
              </div>
              <p className="text-[9.5px] font-bold text-slate-700 leading-relaxed">
                받침이 있는 말(책, 물) 뒤에 ㅇ으로 시작하는 조사(은·이·을)가 오면{' '}
                <strong>연음</strong>이 되어 [채근, 무리, 바블]처럼 물 흐르듯 발음돼요! 와/과만 반대(받침⭕ 과 / ❌ 와)임을 기억하세요!
              </p>
            </div>
            <div className="rounded-xl border-2 border-violet-700 bg-violet-50/40 p-2.5">
              <div className="text-[11px] font-black text-violet-900 mb-1">
                3️⃣ 한국어 어순 마법: 동사는 항상 맨 끝 (S-O-V)
              </div>
              <p className="text-[9.5px] font-bold text-slate-700 leading-relaxed">
                영어는 어순(Order)이 뜻이지만, 한국어는 <strong>조사(Particles)</strong>가 역할 이름표예요!{' '}
                <em>&ldquo;내가 사과를 먹어요&rdquo;</em>나 <em>&ldquo;사과를 내가 먹어요&rdquo;</em> 모두 뜻이 같아요!
              </p>
            </div>
            <div className="rounded-xl border-2 border-rose-700 bg-rose-50/40 p-2.5">
              <div className="text-[11px] font-black text-rose-900 mb-1">
                4️⃣ 일상 회화 생략 팁 (Casual Korean Secret)
              </div>
              <p className="text-[9.5px] font-bold text-slate-700 leading-relaxed">
                친한 대화에서는 주어(나/너)와 을/를을 자주 생략해요 (<em>&ldquo;밥 먹었어?&rdquo;</em>). 하지만{' '}
                <strong>가/이</strong>가 <strong>저·나·너</strong>와 만나면 <strong>제가 / 내가 / 네가</strong>로 줄어들어요!
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={4} totalPages={totalPages} />
        </section>
      </>
    );
  };

  /* ============================================================================
   * UNIT 14: PARTICLE EXT (에, 에서, 한테, 로, 으로, ㄹ+로, 부터~까지, 도·만) — 5 PAGES
   * ========================================================================== */
  const renderParticleExt = () => {
    const totalPages = 5;
    const page1Items = PARTICLE_EXT_ITEMS.slice(0, 4);
    const page2Items = PARTICLE_EXT_ITEMS.slice(4, 8);
    const matchLeft = PARTICLE_EXT_ITEMS.slice(0, 6);
    const matchRight = [
      PARTICLE_EXT_ITEMS[3],
      PARTICLE_EXT_ITEMS[0],
      PARTICLE_EXT_ITEMS[5],
      PARTICLE_EXT_ITEMS[1],
      PARTICLE_EXT_ITEMS[4],
      PARTICLE_EXT_ITEMS[2],
    ];
    const m2Items = [
      { prompt: '학교 ___ 가요.', opts: '에 / 에서', ans: '에', note: 'Destination' },
      { prompt: '도서관 ___ 공부해요.', opts: '에 / 에서', ans: '에서', note: 'Action Place' },
      { prompt: '지하철 ___ 가요.', opts: '로 / 으로', ans: '로', note: '⚠️ ㄹ Batchim!' },
      { prompt: '기차 ___ 여행해요.', opts: '로 / 으로', ans: '로', note: 'No Batchim' },
      { prompt: '부산 ___ 출발해요.', opts: '로 / 으로', ans: '으로', note: 'Batchim ㄴ' },
      { prompt: '강아지 ___ 밥을 줘요.', opts: '에 / 한테', ans: '한테', note: 'Living Being' },
      { prompt: '비행기 ___ 탔어요? 아니, 택시 ___ 가요.', opts: '로 / 으로', ans: '로', note: 'No Batchim' },
      { prompt: '한국 ___ 김치를 먹어요.', opts: '에 / 에서', ans: '에서', note: 'Action Place' },
      { prompt: '오른쪽 ___ 돌아요.', opts: '로 / 으로', ans: '으로', note: 'Batchim ㄱ' },
      { prompt: '연필 ___ 써요.', opts: '로 / 으로', ans: '로', note: '⚠️ ㄹ Batchim!' },
    ];
    const m3Items = [
      { before: '내일 백화점', after: '가요.', ans: '에', full: '내일 백화점에 가요.' },
      { before: '카페', after: '커피를 마셔요.', ans: '에서', full: '카페에서 커피를 마셔요.' },
      { before: '선생님', after: '질문해요.', ans: '한테', full: '선생님한테 질문해요.' },
      { before: '택시', after: '빨리 가요.', ans: '로', full: '택시로 빨리 가요.' },
      { before: '왼쪽', after: '가세요.', ans: '으로', full: '왼쪽으로 가세요.' },
      { before: '칼', after: '사과를 잘라요.', ans: '로', full: '칼로 사과를 잘라요.' },
      { before: '아침 9시', after: '일해요.', ans: '부터', full: '아침 9시부터 일해요.' },
      { before: '밤 10시', after: '공부해요.', ans: '까지', full: '밤 10시까지 공부해요.' },
      { before: '저', after: '갈래요! (Me too)', ans: '도', full: '저도 갈래요!' },
      { before: '물', after: '마셨어요. (Only water)', ans: '만', full: '물만 마셨어요.' },
      { before: '의자', after: '앉으세요.', ans: '에', full: '의자에 앉으세요.' },
      { before: '식당', after: '점심을 먹어요.', ans: '에서', full: '식당에서 점심을 먹어요.' },
    ];

    const renderExtCard = (item: ParticleExtItem) => {
      const meta = EXT_META[item.key];
      return (
        <div
          key={item.key}
          className="rounded-xl border-2 bg-white p-2.5 print:p-2 flex flex-col justify-between gap-2 break-inside-avoid"
          style={{ borderColor: item.color }}
        >
          <div className="grid grid-cols-12 gap-2 items-stretch">
            <button
              type="button"
              onClick={() => speakWord(item.completedSentence)}
              className="col-span-4 rounded-lg p-2 flex flex-col items-center justify-center text-center cursor-pointer transition-transform active:scale-95"
              style={{ backgroundColor: meta.pastelBg }}
            >
              <span
                className="px-1.5 py-0.5 rounded-full text-[8px] font-black text-white mb-1"
                style={{ backgroundColor: item.color }}
              >
                {item.badgeLabel}
              </span>
              <span className="font-game text-2xl leading-none" style={{ color: item.color }}>
                {item.tabLabel}
              </span>
              <span className="mt-1.5 font-game text-xs text-slate-900 leading-none">
                {item.resultDisplay}
              </span>
              {showRomanization && (
                <span className="mt-0.5 text-[8.5px] font-bold text-slate-600">
                  [{romanizeKorean(item.resultDisplay)}]
                </span>
              )}
            </button>

            <div className="col-span-8 flex flex-col gap-1">
              <ComicConceptScene
                seriesNum={13}
                itemKey={item.key}
                color={item.color}
                pastelBg={meta.pastelBg}
                sfx={meta.sfx}
                ruleArrow={{ from: meta.ruleFrom, to: meta.ruleTo }}
                showSparkle={true}
              />
              <div className="px-0.5">
                <p className="text-[10px] font-extrabold text-slate-900 leading-tight">{meta.koTip}</p>
                <p className="text-[9px] font-bold text-slate-600 leading-tight">{item.englishMeaning}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
            <button
              type="button"
              onClick={() => speakWord(item.completedSentence)}
              className="text-left text-[10px] font-black text-slate-900 hover:text-blue-700 cursor-pointer"
            >
              🔊 {item.completedSentence}
            </button>
            <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[8.5px] font-black shrink-0">
              ✕ {item.wrongSentenceTag}
            </span>
          </div>
        </div>
      );
    };

    return (
      <>
        {/* PAGE 1 */}
        <section className="a4-sheet">
          <WorksheetCoverHeader
            title="J-man한글 · 확장 조사 워크북 (에·에서·한테·로)"
            subtitle="14단원 · 장소·사람·수단·방향·범위까지 생활 필수 조사 8종!"
            gradientClass="from-sky-50 via-amber-50 to-emerald-50"
          />
          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5">
            {page1Items.map(renderExtCard)}
          </div>
          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* PAGE 2 (No Subheader Banner!) */}
        <section className="a4-sheet">
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5">
            {page2Items.map(renderExtCard)}
          </div>

          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-amber-50/80 p-3">
            <div className="font-game text-base text-slate-900 mb-1.5">
              🧭 장소·수단 3단 구분표 (Where vs Action vs Tool/Direction)
            </div>
            <div className="grid grid-cols-3 gap-2 text-[10px] font-bold">
              <div className="rounded-xl border-2 border-sky-600 bg-white p-2">
                <div className="text-sky-700 font-black">📍 에 (도착·존재)</div>
                <div className="mt-1">집에 있어요 · 학교에 가요</div>
                <div className="text-[8.5px] text-slate-500">Static location / Goal</div>
              </div>
              <div className="rounded-xl border-2 border-orange-600 bg-white p-2">
                <div className="text-orange-700 font-black">🏃 에서 (동작·출발)</div>
                <div className="mt-1">공원에서 뛰어요 · 카페에서 일해요</div>
                <div className="text-[8.5px] text-slate-500">Action stage / From</div>
              </div>
              <div className="rounded-xl border-2 border-rose-600 bg-white p-2">
                <div className="text-rose-700 font-black">🚇 로/으로 (수단·방향)</div>
                <div className="mt-1">버스로 · 집으로 · ⚠️ 서울로</div>
                <div className="text-[8.5px] text-slate-500">Tool / Direction / ㄹ trap</div>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: Mission 1 + Mission 2 */}
        <section className="a4-sheet">
          <WorksheetMasthead
            badge="WORKSHEET · PART 2"
            badgeColorClass="bg-sky-600"
            title="장소·수단·사람 조사 마스터 미션"
            scoreTotal={16}
            gradientClass="from-sky-50 via-teal-50 to-indigo-50"
          />

          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-white p-2.5">
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="font-game text-base text-slate-900">
                🎯 Mission 1. 상황과 올바른 조사를 선으로 연결하세요! (6 points)
              </h3>
            </div>
            <div className="grid grid-cols-12 gap-2 items-center">
              <div className="col-span-6 space-y-1.5">
                {matchLeft.map((ep, idx) => (
                  <div
                    key={ep.key}
                    className="flex items-center justify-between gap-2 rounded-lg border-2 p-1"
                    style={{ borderColor: ep.color }}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className="w-4 h-4 rounded-full text-white text-[10px] font-black flex items-center justify-center shrink-0"
                        style={{ backgroundColor: ep.color }}
                      >
                        {idx + 1}
                      </span>
                      <div className="w-20 shrink-0">
                        <ComicConceptScene
                          seriesNum={13}
                          itemKey={ep.key}
                          color={ep.color}
                          pastelBg={EXT_META[ep.key].pastelBg}
                          sfx={EXT_META[ep.key].sfx}
                          ruleArrow={{ from: EXT_META[ep.key].ruleFrom, to: EXT_META[ep.key].ruleTo }}
                          size="mini"
                        />
                      </div>
                      <span className="text-[10px] font-black text-slate-900 truncate">
                        {ep.englishMeaning}
                      </span>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                  </div>
                ))}
              </div>
              <div className="col-span-2 text-center text-[9px] font-black text-slate-400">
                ✏️ Draw Lines ↔
              </div>
              <div className="col-span-4 space-y-2">
                {matchRight.map((opt) => (
                  <div
                    key={opt.key}
                    className="flex items-center gap-2 rounded-lg border-2 border-slate-900 bg-slate-50 px-2 py-1.5"
                  >
                    <span className="w-2.5 h-2.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                    <div className="min-w-0">
                      <div className="font-game text-sm text-slate-900 leading-none">
                        {opt.tabLabel} ({opt.badgeLabel})
                      </div>
                      <div className="text-[8.5px] font-bold text-slate-500">{opt.completedSentence}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mission 2 */}
          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-white p-2.5">
            <h3 className="font-game text-base text-slate-900 mb-1.5">
              🧪 Mission 2. 헷갈리는 짝꿍 골라 쓰기! (10 points)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {m2Items.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => speakWord(q.prompt.replace('___', q.ans))}
                  className="rounded-lg border border-slate-300 bg-slate-50/70 hover:bg-sky-50 px-2 py-1.5 flex items-center justify-between gap-2 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-[10.5px] font-black text-slate-900">
                      {idx + 1}. {q.prompt}
                    </div>
                    <div className="text-[8.5px] font-bold text-slate-500">
                      [{q.opts}] · {q.note}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded border border-dashed border-slate-400 bg-white font-game text-xs text-sky-700 shrink-0">
                    {showAnswers ? q.ans : '____'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* PAGE 4: Mission 3 (12 Blanks) + 8 Cut-Outs + Certificate + Answer Key */}
        <section className="a4-sheet">
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5">
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="font-game text-base text-slate-900">
                ✍️ Mission 3. 생활 문장 12문제 완성하기! (12 points)
              </h3>
              <span className="text-[9.5px] font-black text-slate-500">에·에서·한테·로·으로·부터·까지·도·만</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {m3Items.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => speakWord(q.full)}
                  className="rounded-lg border border-slate-300 bg-slate-50/60 hover:bg-amber-50 p-1.5 text-left cursor-pointer"
                >
                  <div className="text-[10.5px] font-extrabold text-slate-900 leading-snug">
                    {idx + 1}. {q.before}
                    <span className="inline-block min-w-[24px] px-1 text-center border-b-2 border-slate-900 text-rose-600 font-black">
                      {showAnswers ? q.ans : ''}
                    </span>{' '}
                    {q.after}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2 rounded-2xl border-2 border-dashed border-slate-500 bg-slate-50/60 p-2">
            <div className="text-[10px] font-black text-slate-700 mb-1">
              ✂️ 오려서 쓰는 확장 조사 미니 카드 8종 (Cut-Out Flashcards)
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {PARTICLE_EXT_ITEMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => speakWord(item.completedSentence)}
                  className="rounded-lg border-2 border-dashed bg-white p-1 text-center cursor-pointer"
                  style={{ borderColor: item.color }}
                >
                  <div className="font-game text-sm leading-none" style={{ color: item.color }}>
                    {item.tabLabel}
                  </div>
                  <div className="text-[8px] font-black text-slate-800 mt-0.5 truncate">
                    {item.resultDisplay}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2">
            <WorksheetCertificate
              badge="PARTICLE 2 MASTER"
              title="장소·방향·사람 확장 조사 마스터!"
              subtitle="에 vs 에서, ㄹ+로 함정까지 100% 통과했어요!"
              activeChar="로"
            />
          </div>

          {showAnswers && (
            <div className="mt-2">
              <WorksheetAnswerKey
                mission1="1-에 · 2-에서 · 3-한테 · 4-로 · 5-으로 · 6-ㄹ+로"
                mission2="1.에 2.에서 3.로 4.로 5.으로 6.한테 7.로 8.에서 9.으로 10.로"
                mission3="1.에 2.에서 3.한테 4.로 5.으로 6.로 7.부터 8.까지 9.도 10.만 11.에 12.에서"
              />
            </div>
          )}

          <WorksheetFooter pageNum={4} totalPages={totalPages} />
        </section>

        {/* PAGE 5: ULTIMATE 1-PAGE MASTER SHEET */}
        <section className="a4-sheet">
          <WorksheetMasterHeader
            badge="PARTICLE 2 · 8 RULES"
            title="장소·수단·사람·범위 확장 조사 총정리 (1-Page Master)"
          />

          <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
            {PARTICLE_EXT_ITEMS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => speakWord(item.completedSentence)}
                className="rounded-xl border-2 bg-white p-1.5 flex flex-col items-center text-center cursor-pointer hover:bg-slate-50"
                style={{ borderColor: item.color }}
              >
                <div className="font-game text-lg leading-none" style={{ color: item.color }}>
                  {item.tabLabel}
                </div>
                <div className="w-full my-1">
                  <ComicConceptScene
                    seriesNum={13}
                    itemKey={item.key}
                    color={item.color}
                    pastelBg={EXT_META[item.key].pastelBg}
                    sfx={EXT_META[item.key].sfx}
                    ruleArrow={{ from: EXT_META[item.key].ruleFrom, to: EXT_META[item.key].ruleTo }}
                    size="mini"
                  />
                </div>
                <div className="text-[9.5px] font-black text-slate-900">{item.resultDisplay}</div>
                <div className="text-[8px] font-bold text-slate-500">{item.englishMeaning}</div>
              </button>
            ))}
          </div>

          <div className="mt-2 rounded-xl border-2 border-slate-900 bg-rose-50/70 p-2">
            <div className="text-[10px] font-black text-rose-900 mb-1">
              ⚠️ 로 vs 으로 3단 공식 (특히 ㄹ 받침 함정 주의!)
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center text-[9.5px] font-bold">
              <div className="rounded-lg border border-emerald-600 bg-white p-1.5">
                <div className="text-emerald-700 font-black">1. 모음 끝 + 로</div>
                <div>버스 + 로 → 버스로</div>
              </div>
              <div className="rounded-lg border border-blue-600 bg-white p-1.5">
                <div className="text-blue-700 font-black">2. 자음 끝 + 으로</div>
                <div>집(ㅂ) + 으로 → 집으로</div>
              </div>
              <div className="rounded-lg border border-rose-600 bg-rose-50 p-1.5">
                <div className="text-rose-700 font-black">3. ㄹ 받침 + 로 (예외!)</div>
                <div>서울(ㄹ) + 로 → 서울로!</div>
              </div>
            </div>
          </div>

          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2">
            <div className="rounded-xl border-2 border-sky-700 bg-sky-50/40 p-2">
              <div className="text-[10.5px] font-black text-sky-900 mb-0.5">
                1️⃣ 에 (Static/Goal) vs 에서 (Action Stage)
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                동사를 먼저 보세요! <strong>있다·없다·살다·가다·오다</strong>처럼 가만히 있거나 도착하면{' '}
                <strong>에</strong>, <strong>먹다·자다·일하다·놀다</strong>처럼 행동하면 무조건 <strong>에서</strong>!
              </p>
            </div>
            <div className="rounded-xl border-2 border-rose-700 bg-rose-50/40 p-2">
              <div className="text-[10.5px] font-black text-rose-900 mb-0.5">
                2️⃣ 외국인 단골 실수: *서울으로 / *지하철으로 ❌
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                받침이 있다고 무조건 으로를 붙이면 안 돼요! <strong>ㄹ 받침</strong>(서울, 지하철, 연필, 칼)은
                이미 로와 소리가 같아 <strong>서울로·지하철로·연필로</strong>가 맞아요!
              </p>
            </div>
            <div className="rounded-xl border-2 border-pink-700 bg-pink-50/40 p-2">
              <div className="text-[10.5px] font-black text-pink-900 mb-0.5">
                3️⃣ 사람에겐 한테 / 에게 (절대 *친구에 ❌)
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                영어의 &ldquo;to&rdquo;가 다 같지 않아요! 장소엔 <strong>에</strong>(학교에), 사람·동물에겐{' '}
                <strong>한테</strong>(말하기) 또는 <strong>에게</strong>(글쓰기), 윗사람에겐 <strong>께</strong>!
              </p>
            </div>
            <div className="rounded-xl border-2 border-violet-700 bg-violet-50/40 p-2">
              <div className="text-[10.5px] font-black text-violet-900 mb-0.5">
                4️⃣ 도 / 만은 은·는·이·가·을·를 자리에 직접 들어가요!
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                <em>*저도은 ❌ → 저도 ⭕!</em> <strong>도(also)</strong>와 <strong>만(only)</strong>은 주격/목적격
                조사를 밀어내고 단독으로 붙어요. (단, <em>집에도 / 집에만</em>처럼 에·에서는 결합 가능!)
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>
      </>
    );
  };

  /* ============================================================================
   * UNIT 15: PARTICLE 3 (의, 이랑/랑, 아/야, 한테서, 보다, 처럼, 마다) — 5 PAGES
   * ========================================================================== */
  const renderParticle3 = () => {
    const totalPages = 5;
    const page1Items = PARTICLE3_EPISODES.slice(0, 4);
    const page2Items = PARTICLE3_EPISODES.slice(4, 8);
    const matchLeft = PARTICLE3_EPISODES.slice(0, 6);
    const matchRight = [
      PARTICLE3_EPISODES[2],
      PARTICLE3_EPISODES[0],
      PARTICLE3_EPISODES[5],
      PARTICLE3_EPISODES[1],
      PARTICLE3_EPISODES[4],
      PARTICLE3_EPISODES[3],
    ];
    const m2Items = [
      { prompt: '빵 ___ 우유를 먹어요.', opts: '이랑 / 랑', ans: '이랑', note: 'Batchim ㅇ' },
      { prompt: '바나나 ___ 사과를 사요.', opts: '이랑 / 랑', ans: '랑', note: 'No Batchim' },
      { prompt: '민수 ___! 같이 가자!', opts: '아 / 야', ans: '야', note: 'No Batchim' },
      { prompt: '수진 ___! 숙제했어?', opts: '아 / 야', ans: '아', note: 'Batchim ㄴ' },
      { prompt: '엄마 ___ 선물을 받았어요.', opts: '한테 / 한테서', ans: '한테서', note: 'Receive FROM' },
      { prompt: '비행기 ___ 기차가 느려요.', opts: '보다 / 처럼', ans: '보다', note: 'Comparison' },
      { prompt: '천사 ___ 마음이 착해요.', opts: '보다 / 처럼', ans: '처럼', note: 'Like an angel' },
      { prompt: '주말 ___ 영화를 봐요.', opts: '마다 / 만', ans: '마다', note: 'Every weekend' },
    ];
    const m3Items = [
      { before: '선생님', after: '이름이 뭐예요?', ans: '의', full: '선생님의 이름이 뭐예요?' },
      { before: '김밥', after: '떡볶이를 먹어요.', ans: '이랑', full: '김밥이랑 떡볶이를 먹어요.' },
      { before: '피자', after: '콜라 주세요.', ans: '랑', full: '피자랑 콜라 주세요.' },
      { before: '하늘', after: ', 잘 잤어?', ans: '아', full: '하늘아, 잘 잤어?' },
      { before: '지우', after: ', 밥 먹자!', ans: '야', full: '지우야, 밥 먹자!' },
      { before: '할머니', after: '용돈을 받았어요.', ans: '한테서', full: '할머니한테서 용돈을 받았어요.' },
      { before: '어제', after: '오늘이 더 추워요.', ans: '보다', full: '어제보다 오늘이 더 추워요.' },
      { before: '눈', after: '피부가 하얘요.', ans: '처럼', full: '눈처럼 피부가 하얘요.' },
      { before: '사람', after: '성격이 달라요.', ans: '마다', full: '사람마다 성격이 달라요.' },
      { before: '우리', after: '약속을 잊지 마!', ans: '의', full: '우리의 약속을 잊지 마!' },
      { before: '동생', after: '놀아 줬어요.', ans: '이랑', full: '동생이랑 놀아 줬어요.' },
      { before: '겨울', after: '여름이 좋아요.', ans: '보다', full: '겨울보다 여름이 좋아요.' },
    ];

    const renderP3Card = (ep: Particle3Episode) => {
      const meta = P3_META[ep.id];
      return (
        <div
          key={ep.id}
          className="rounded-xl border-2 bg-white p-2.5 print:p-2 flex flex-col justify-between gap-2 break-inside-avoid"
          style={{ borderColor: ep.accentColor }}
        >
          <div className="grid grid-cols-12 gap-2 items-stretch">
            <button
              type="button"
              onClick={() => speakWord(ep.completedSentence)}
              className="col-span-4 rounded-lg p-2 flex flex-col items-center justify-center text-center cursor-pointer transition-transform active:scale-95"
              style={{ backgroundColor: meta.pastelBg }}
            >
              <span
                className="px-1.5 py-0.5 rounded-full text-[8px] font-black text-white mb-1"
                style={{ backgroundColor: ep.accentColor }}
              >
                {ep.badgeLabel}
              </span>
              <span className="font-game text-2xl leading-none" style={{ color: ep.accentColor }}>
                {ep.tabLabel}
              </span>
              <span className="mt-1.5 font-game text-xs text-slate-900 leading-none">
                {ep.breakdown.mergedWord}
              </span>
              {showRomanization && (
                <span className="mt-0.5 text-[8.5px] font-bold text-slate-600">
                  [{romanizeKorean(ep.breakdown.mergedWord)}]
                </span>
              )}
            </button>

            <div className="col-span-8 flex flex-col gap-1">
              <ComicConceptScene
                seriesNum={16}
                itemKey={ep.id}
                color={ep.accentColor}
                pastelBg={meta.pastelBg}
                sfx={meta.sfx}
                ruleArrow={{ from: meta.ruleFrom, to: meta.ruleTo }}
                showSparkle={true}
              />
              <div className="px-0.5">
                <p className="text-[10px] font-extrabold text-slate-900 leading-tight">{meta.koTip}</p>
                <p className="text-[9px] font-bold text-slate-600 leading-tight">{ep.englishMeaning}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
            <button
              type="button"
              onClick={() => speakWord(ep.completedSentence)}
              className="text-left text-[10px] font-black text-slate-900 hover:text-blue-700 cursor-pointer"
            >
              🔊 {ep.completedSentence}
            </button>
            <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[8.5px] font-black shrink-0">
              ✕ {ep.wrongSentenceTag}
            </span>
          </div>
        </div>
      );
    };

    return (
      <>
        {/* PAGE 1 */}
        <section className="a4-sheet">
          <WorksheetCoverHeader
            title="J-man한글 · 심화 조사 워크북 (의·랑·아/야·보다)"
            subtitle="15단원 · 소유·친근한 연결·이름 부르기·비교·비유까지 원어민 레벨 완성!"
            gradientClass="from-violet-50 via-rose-50 to-amber-50"
          />
          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5">
            {page1Items.map(renderP3Card)}
          </div>
          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* PAGE 2 (No subheader banner!) */}
        <section className="a4-sheet">
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5">
            {page2Items.map(renderP3Card)}
          </div>

          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-violet-50/70 p-3">
            <div className="font-game text-base text-slate-900 mb-1.5">
              💬 말하기 vs 쓰기 짝꿍 매칭 (Spoken vs Formal Particles)
            </div>
            <div className="grid grid-cols-3 gap-2 text-[10px] font-bold">
              <div className="rounded-xl border-2 border-emerald-600 bg-white p-2">
                <div className="text-emerald-700 font-black">🗣️ 친근한 말하기 (이랑/랑)</div>
                <div className="mt-1">수박이랑 우유 · 커피랑 케이크</div>
              </div>
              <div className="rounded-xl border-2 border-pink-600 bg-white p-2">
                <div className="text-pink-700 font-black">✍️ 단정한 글쓰기 (와/과)</div>
                <div className="mt-1">수박과 우유 · 커피와 케이크</div>
              </div>
              <div className="rounded-xl border-2 border-indigo-600 bg-white p-2">
                <div className="text-indigo-700 font-black">🎁 방향 구별 (한테 vs 한테서)</div>
                <div className="mt-1">주다 → 한테 / 받다 ← 한테서</div>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: Mission 1 + Mission 2 */}
        <section className="a4-sheet">
          <WorksheetMasthead
            badge="WORKSHEET · PART 3"
            badgeColorClass="bg-violet-600"
            title="심화 조사 마스터 미션 (의·랑·아/야·보다·처럼·마다)"
            scoreTotal={14}
            gradientClass="from-violet-50 via-pink-50 to-amber-50"
          />

          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-white p-2.5">
            <h3 className="font-game text-base text-slate-900 mb-1.5">
              🎯 Mission 1. 장면과 알맞은 조사 카드를 연결하세요! (6 points)
            </h3>
            <div className="grid grid-cols-12 gap-2 items-center">
              <div className="col-span-6 space-y-1.5">
                {matchLeft.map((ep, idx) => (
                  <div
                    key={ep.id}
                    className="flex items-center justify-between gap-2 rounded-lg border-2 p-1"
                    style={{ borderColor: ep.accentColor }}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className="w-4 h-4 rounded-full text-white text-[10px] font-black flex items-center justify-center shrink-0"
                        style={{ backgroundColor: ep.accentColor }}
                      >
                        {idx + 1}
                      </span>
                      <div className="w-20 shrink-0">
                        <ComicConceptScene
                          seriesNum={16}
                          itemKey={ep.id}
                          color={ep.accentColor}
                          pastelBg={P3_META[ep.id].pastelBg}
                          sfx={P3_META[ep.id].sfx}
                          ruleArrow={{ from: P3_META[ep.id].ruleFrom, to: P3_META[ep.id].ruleTo }}
                          size="mini"
                        />
                      </div>
                      <span className="text-[10px] font-black text-slate-900 truncate">
                        {ep.englishMeaning}
                      </span>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                  </div>
                ))}
              </div>
              <div className="col-span-2 text-center text-[9px] font-black text-slate-400">
                ✏️ Draw Lines ↔
              </div>
              <div className="col-span-4 space-y-2">
                {matchRight.map((opt) => (
                  <div
                    key={opt.id}
                    className="flex items-center gap-2 rounded-lg border-2 border-slate-900 bg-slate-50 px-2 py-1.5"
                  >
                    <span className="w-2.5 h-2.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                    <div className="min-w-0">
                      <div className="font-game text-sm text-slate-900 leading-none">
                        {opt.tabLabel} ({opt.badgeLabel})
                      </div>
                      <div className="text-[8.5px] font-bold text-slate-500">{opt.completedSentence}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-white p-2.5">
            <h3 className="font-game text-base text-slate-900 mb-1.5">
              🔍 Mission 2. 받침 &amp; 의미 조사 선택 훈련! (8 points)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {m2Items.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => speakWord(q.prompt.replace('___', q.ans))}
                  className="rounded-lg border border-slate-300 bg-slate-50/70 hover:bg-violet-50 px-2 py-1.5 flex items-center justify-between gap-2 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-[10.5px] font-black text-slate-900">
                      {idx + 1}. {q.prompt}
                    </div>
                    <div className="text-[8.5px] font-bold text-slate-500">
                      [{q.opts}] · {q.note}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded border border-dashed border-slate-400 bg-white font-game text-xs text-violet-700 shrink-0">
                    {showAnswers ? q.ans : '____'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* PAGE 4: Mission 3 (12 Blanks) + 8 Cut-Outs + Certificate + Answer Key */}
        <section className="a4-sheet">
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5">
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="font-game text-base text-slate-900">
                ✍️ Mission 3. 심화 조사 문장 12문제 완성! (12 points)
              </h3>
              <span className="text-[9.5px] font-black text-slate-500">의·이랑·랑·아·야·한테서·보다·처럼·마다</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {m3Items.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => speakWord(q.full)}
                  className="rounded-lg border border-slate-300 bg-slate-50/60 hover:bg-violet-50 p-1.5 text-left cursor-pointer"
                >
                  <div className="text-[10.5px] font-extrabold text-slate-900 leading-snug">
                    {idx + 1}. {q.before}
                    <span className="inline-block min-w-[24px] px-1 text-center border-b-2 border-slate-900 text-rose-600 font-black">
                      {showAnswers ? q.ans : ''}
                    </span>
                    {q.after}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2 rounded-2xl border-2 border-dashed border-slate-500 bg-slate-50/60 p-2">
            <div className="text-[10px] font-black text-slate-700 mb-1">
              ✂️ 오려서 쓰는 심화 조사 미니 카드 8종 (Cut-Out Flashcards)
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {PARTICLE3_EPISODES.map((ep) => (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() => speakWord(ep.completedSentence)}
                  className="rounded-lg border-2 border-dashed bg-white p-1 text-center cursor-pointer"
                  style={{ borderColor: ep.accentColor }}
                >
                  <div className="font-game text-sm leading-none" style={{ color: ep.accentColor }}>
                    {ep.tabLabel}
                  </div>
                  <div className="text-[8px] font-black text-slate-800 mt-0.5 truncate">
                    {ep.completedSentence}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2">
            <WorksheetCertificate
              badge="PARTICLE 3 MASTER"
              title="한국어 조사 전체 시리즈 최종 마스터!"
              subtitle="은/는부터 보다·처럼·마다까지 한국어 문법의 날개를 달았어요!"
              activeChar="의"
            />
          </div>

          {showAnswers && (
            <div className="mt-2">
              <WorksheetAnswerKey
                mission1="1-의 · 2-이랑 · 3-랑 · 4-아/야 · 5-한테서 · 6-보다"
                mission2="1.이랑 2.랑 3.야 4.아 5.한테서 6.보다 7.처럼 8.마다"
                mission3="1.의 2.이랑 3.랑 4.아 5.야 6.한테서 7.보다 8.처럼 9.마다 10.의 11.이랑 12.보다"
              />
            </div>
          )}

          <WorksheetFooter pageNum={4} totalPages={totalPages} />
        </section>

        {/* PAGE 5: ULTIMATE 1-PAGE MASTER SHEET */}
        <section className="a4-sheet">
          <WorksheetMasterHeader
            badge="PARTICLE 3 · 8 RULES"
            title="심화 조사 & 조사 총정리 마스터 시트 (Advanced Particles)"
          />

          <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
            {PARTICLE3_EPISODES.map((ep) => (
              <button
                key={ep.id}
                type="button"
                onClick={() => speakWord(ep.completedSentence)}
                className="rounded-xl border-2 bg-white p-1.5 flex flex-col items-center text-center cursor-pointer hover:bg-slate-50"
                style={{ borderColor: ep.accentColor }}
              >
                <div className="font-game text-lg leading-none" style={{ color: ep.accentColor }}>
                  {ep.tabLabel}
                </div>
                <div className="w-full my-1">
                  <ComicConceptScene
                    seriesNum={16}
                    itemKey={ep.id}
                    color={ep.accentColor}
                    pastelBg={P3_META[ep.id].pastelBg}
                    sfx={P3_META[ep.id].sfx}
                    ruleArrow={{ from: P3_META[ep.id].ruleFrom, to: P3_META[ep.id].ruleTo }}
                    size="mini"
                  />
                </div>
                <div className="text-[9.5px] font-black text-slate-900">{ep.breakdown.mergedWord}</div>
                <div className="text-[8px] font-bold text-slate-500">{ep.englishMeaning}</div>
              </button>
            ))}
          </div>

          {/* All-3 Particle Tiers Golden Cheat Table */}
          <div className="mt-2 rounded-xl border-2 border-slate-900 bg-amber-50/70 p-2">
            <div className="text-[10px] font-black text-slate-900 mb-1">
              🏆 받침 유무 짝꿍 총결산 (All Batchim-Paired Particles at a Glance)
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center text-[9px] font-bold">
              <div className="rounded-lg border border-blue-600 bg-white p-1.5">
                <div className="text-blue-700 font-black">받침 있어요 ⭕</div>
                <div>은 · 이 · 을 · 과 · 으로 · 이랑 · 아</div>
              </div>
              <div className="rounded-lg border border-rose-600 bg-white p-1.5">
                <div className="text-rose-700 font-black">받침 없어요 ❌</div>
                <div>는 · 가 · 를 · 와 · 로 · 랑 · 야</div>
              </div>
              <div className="rounded-lg border border-emerald-600 bg-white p-1.5">
                <div className="text-emerald-700 font-black">받침 무관 (항상 고정!)</div>
                <div>에·에서·한테(서)·의·보다·처럼·마다·도·만</div>
              </div>
            </div>
          </div>

          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2">
            <div className="rounded-xl border-2 border-blue-700 bg-blue-50/40 p-2">
              <div className="text-[10.5px] font-black text-blue-900 mb-0.5">
                1️⃣ 소유격 &ldquo;의&rdquo; 발음 비밀 → 말할 땐 [에]!
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                &ldquo;의사&rdquo;의 첫소리 의는 [의]지만, 소유 조사 <strong>의</strong>는 실제 발음에서 99%{' '}
                <strong>[에]</strong>로 읽어요! (<em>나의 친구 = [나에 친구], 제이맨의 모자 = [제이매네 모자]</em>)
              </p>
            </div>
            <div className="rounded-xl border-2 border-emerald-700 bg-emerald-50/40 p-2">
              <div className="text-[10.5px] font-black text-emerald-900 mb-0.5">
                2️⃣ 나의+의 → 내 / 저의+의 → 제 (축약 규칙)
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                한국인은 &ldquo;나의 모자&rdquo;, &ldquo;저의 이름&rdquo;을 줄여서 <strong>내 모자</strong>,{' '}
                <strong>제 이름</strong>이라고 말해요! (&ldquo;우리&rdquo;는 그냥 <em>우리 집, 우리 엄마</em>처럼 의를 빼요!)
              </p>
            </div>
            <div className="rounded-xl border-2 border-pink-700 bg-pink-50/40 p-2">
              <div className="text-[10.5px] font-black text-pink-900 mb-0.5">
                3️⃣ 한테 (To) vs 한테서 (From) &amp; 아/야 호격
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                <strong>아/야</strong>는 이름 부를 때만 써요(성인·존댓말 ❌). <strong>한테서</strong>의 &ldquo;서&rdquo;는{' '}
                <strong>에서(From)</strong>에서 왔으므로 &ldquo;누구로부터 받음&rdquo;을 바로 떠올리세요!
              </p>
            </div>
            <div className="rounded-xl border-2 border-amber-700 bg-amber-50/40 p-2">
              <div className="text-[10.5px] font-black text-amber-900 mb-0.5">
                4️⃣ 보다 (Than) vs 처럼 (Like) &amp; 마다 (Every)
              </div>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                <em>거북이<strong>보다</strong> 빨라요</em> = 🐢 &lt; 나! / <em>번개<strong>처럼</strong> 빨라요</em> = ⚡ == 나!{' '}
                <strong>마다</strong>는 &ldquo;매~&rdquo;(매일·매주) 대신 명사 뒤에 붙여 <em>날마다·사람마다</em>로 써요.
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>
      </>
    );
  };

  const titleByUnit: Record<ParticleUnitId, { title: string; badge: string }> = {
    particleV2: { title: 'J-man 기본 조사 워크북', badge: 'A4 컬러 4장' },
    particleExt: { title: 'J-man 확장 조사 워크북', badge: 'A4 컬러 5장' },
    particle3: { title: 'J-man 심화 조사 워크북', badge: 'A4 컬러 5장' },
  };

  return (
    <div className="min-h-screen w-full bg-slate-200 print:bg-white font-body text-slate-900 pb-10 print:pb-0">
      <WorksheetTopControls
        title={titleByUnit[activeUnit].title}
        pageBadge={titleByUnit[activeUnit].badge}
        showRomanization={showRomanization}
        onToggleRomanization={() => setShowRomanization((v) => !v)}
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
        onClose={onClose}
        extraTabs={unitTabs}
      />

      <main className="py-5 px-2 sm:px-4 print:p-0 space-y-6 print:space-y-0">
        {activeUnit === 'particleV2'
          ? renderParticleV2()
          : activeUnit === 'particleExt'
          ? renderParticleExt()
          : renderParticle3()}
      </main>
    </div>
  );
};
