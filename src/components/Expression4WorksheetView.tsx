import React, { useMemo, useState } from 'react';
import {
  DEFAULT_EXPRESSION4_PREDICATE,
  EXPRESSION4_PREDICATES,
  Expression4Item,
  Expression4PredicateId,
  getExpression4PredicateById,
} from '../constants/expressionPredicates4';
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

interface Expression4WorksheetViewProps {
  onClose: () => void;
}

export const Expression4WorksheetView: React.FC<Expression4WorksheetViewProps> = ({ onClose }) => {
  const [selectedPredId, setSelectedPredId] = useState<Expression4PredicateId>(
    DEFAULT_EXPRESSION4_PREDICATE.id
  );
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const predicate = useMemo(() => getExpression4PredicateById(selectedPredId), [selectedPredId]);
  const items = predicate.items;
  const page1Items = items.slice(0, 5);
  const page2Items = items.slice(5, 10);
  const totalPages = 5;

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderCard = (item: Expression4Item) => (
    <div
      key={item.key}
      className="rounded-xl border-2 bg-white p-2.5 print:p-1.5 flex flex-col justify-between gap-1.5 print:gap-1 break-inside-avoid"
      style={{ borderColor: item.color }}
    >
      <div className="grid grid-cols-12 gap-2 print:gap-1.5 items-stretch">
        <button
          type="button"
          onClick={() => speakWord(`${item.key}. ${item.exampleSentence}`)}
          className="col-span-4 rounded-lg p-1.5 flex flex-col items-center justify-center text-center cursor-pointer transition-transform active:scale-95"
          style={{ backgroundColor: item.pastelBg }}
        >
          <span
            className="px-1.5 py-0.5 rounded-full text-[8px] font-black text-white mb-0.5"
            style={{ backgroundColor: item.color }}
          >
            {item.ruleBadge}
          </span>
          <span
            className={`font-game leading-tight text-slate-900 ${
              item.key.length >= 6 ? 'text-sm print:text-xs' : 'text-lg print:text-base'
            }`}
          >
            {item.emoji} {item.key}
          </span>
          <span className="mt-1 text-[8.5px] font-black" style={{ color: item.color }}>
            {item.endingText}
          </span>
          {showRomanization && (
            <span className="mt-0.5 text-[7.5px] font-bold text-slate-600">
              [{romanizeKorean(item.pronunciation)}]
            </span>
          )}
        </button>

        <div className="col-span-8 flex flex-col gap-1">
          <ComicConceptScene
            seriesNum={21}
            itemKey={item.slotId}
            color={item.color}
            pastelBg={item.pastelBg}
            sfx={item.sfx}
            ruleArrow={{ from: `${predicate.stem}+${item.endingText}`, to: item.key }}
            showSparkle={true}
          />
          <div className="px-0.5">
            <p className="text-[10px] print:text-[8.5px] font-extrabold text-slate-900 leading-tight truncate">
              {item.situationKo}
            </p>
            <p className="text-[9px] print:text-[8px] font-bold text-slate-600 leading-tight truncate">
              {item.englishMeaning}
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => speakWord(item.exampleSentence)}
        className="flex items-center justify-between gap-1 bg-slate-50 border border-slate-200 hover:bg-indigo-50 rounded-lg px-2 py-1 text-left cursor-pointer"
      >
        <span className="text-[9.5px] font-black text-slate-900 truncate">
          🔊 {item.exampleSentence}
        </span>
        <span className="text-[8px] font-bold text-slate-500 shrink-0">{item.trapNote}</span>
      </button>
    </div>
  );

  const m1AnsText = predicate.m1Pairs
    .map((p, idx) => {
      const item = items.find((it) => it.slotId === p.slotId)!;
      return `${idx + 1}-${item.key}`;
    })
    .join(' · ');

  const m2AnsText = predicate.m2Quiz.map((q, idx) => `${idx + 1}.${q.ans}`).join(' ');
  const m3AnsText = predicate.m3Blanks.map((q, idx) => `${idx + 1}.${q.ans}`).join(' ');

  return (
    <div className="min-h-screen w-full bg-slate-200 print:bg-white font-body text-slate-900 pb-10 print:pb-0">
      <WorksheetTopControls
        title={`J-man '${predicate.baseForm}' 연결표현 10종 워크북`}
        pageBadge="A4 컬러 5장 · 동사·형용사 9종 선택"
        showRomanization={showRomanization}
        onToggleRomanization={() => setShowRomanization((v) => !v)}
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
        onClose={onClose}
      />

      {/* Print-hidden Predicate Switcher Bar */}
      <div className="print:hidden max-w-[210mm] mx-auto px-2 sm:px-0 pt-3">
        <div className="bg-white border-2 border-slate-900 rounded-xl p-2 flex flex-wrap items-center gap-1.5 shadow-sm">
          <span className="text-[11px] font-black text-slate-500 px-1">용언 선택:</span>
          {EXPRESSION4_PREDICATES.map((p) => {
            const active = p.id === selectedPredId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  playCutePop();
                  setSelectedPredId(p.id);
                }}
                style={active ? { backgroundColor: p.themeColor, borderColor: p.themeColor } : undefined}
                className={`px-2.5 py-1 rounded-lg border text-xs font-extrabold cursor-pointer transition-colors flex items-center gap-1 ${
                  active
                    ? 'text-white'
                    : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                <span>{p.emoji}</span>
                <span>{p.baseForm}</span>
              </button>
            );
          })}
        </div>
      </div>

      <main className="py-5 px-2 sm:px-4 print:p-0 space-y-6 print:space-y-0">
        {/* PAGE 1 */}
        <section className="a4-sheet">
          <WorksheetCoverHeader
            title={`J-man한글 · '${predicate.baseForm}' (${predicate.englishBase}) 연결표현 10종`}
            subtitle={`19단원 · ${predicate.posBadge} (${predicate.ruleHint}) — 새 어미 10종 마스터!`}
            gradientClass="from-sky-50 via-indigo-50 to-amber-50"
          />
          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2">
            {page1Items.map(renderCard)}
          </div>
          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* PAGE 2 */}
        <section className="a4-sheet">
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2">
            {page2Items.map(renderCard)}
          </div>

          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-indigo-50/70 p-3">
            <div className="font-game text-base text-slate-900 mb-1.5">
              🗺️ &lsquo;{predicate.baseForm}&rsquo; 10종 표현 3단 지도 (연결 · 종결 · 문장 변형)
            </div>
            <div className="grid grid-cols-3 gap-2 text-[9.5px] font-bold">
              <div className="rounded-xl border-2 border-sky-600 bg-white p-2">
                <div className="text-sky-700 font-black">🔗 1. 연결어미 (Connective)</div>
                <div className="mt-1">
                  {items[0].key}(대조) · {items[1].key}(선택) · {items[2].key}(전환)
                </div>
              </div>
              <div className="rounded-xl border-2 border-indigo-600 bg-white p-2">
                <div className="text-indigo-700 font-black">🎙️ 2. 종결어미 (Sentence-Final)</div>
                <div className="mt-1">
                  {items[3].key}(격식) · {items[4].key}(이유) · {items[5].key}(공감) · {items[6].key}(추측)
                </div>
              </div>
              <div className="rounded-xl border-2 border-amber-600 bg-white p-2">
                <div className="text-amber-700 font-black">✨ 3. 문장 변형 (Transforming)</div>
                <div className="mt-1">
                  {items[7].key}(명사 -기) · {items[8].key}(꾸미기 -는/ㄴ) · {items[9].key}(부사 -게)
                </div>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: Mission 1 + Mission 2 */}
        <section className="a4-sheet">
          <WorksheetMasthead
            badge="EXPRESSION GRAMMAR 4"
            badgeColorClass="bg-indigo-600"
            title={`'${predicate.baseForm}' 연결표현 실전 미션`}
            scoreTotal={16}
            gradientClass="from-sky-50 via-indigo-50 to-amber-50"
          />

          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-white p-2.5">
            <h3 className="font-game text-base text-slate-900 mb-1.5">
              🎯 Mission 1. 의미·문법과 알맞은 &lsquo;{predicate.baseForm}&rsquo; 표현을 연결하세요! (6 points)
            </h3>
            <div className="grid grid-cols-12 gap-2 items-center">
              <div className="col-span-6 space-y-1.5">
                {predicate.m1Pairs.map((pair, idx) => {
                  const item = items.find((it) => it.slotId === pair.slotId)!;
                  return (
                    <div
                      key={item.slotId}
                      className="flex items-center justify-between gap-2 rounded-lg border-2 p-1"
                      style={{ borderColor: item.color }}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          className="w-4 h-4 rounded-full text-white text-[10px] font-black flex items-center justify-center shrink-0"
                          style={{ backgroundColor: item.color }}
                        >
                          {idx + 1}
                        </span>
                        <div className="w-20 shrink-0">
                          <ComicConceptScene
                            seriesNum={21}
                            itemKey={item.slotId}
                            color={item.color}
                            pastelBg={item.pastelBg}
                            sfx={item.sfx}
                            ruleArrow={{ from: `${predicate.stem}+${item.endingText}`, to: item.key }}
                            size="mini"
                          />
                        </div>
                        <span className="text-[10px] font-black text-slate-900 truncate">
                          {pair.clue}
                        </span>
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                    </div>
                  );
                })}
              </div>
              <div className="col-span-2 text-center text-[9px] font-black text-slate-400">
                ✏️ Draw Lines ↔
              </div>
              <div className="col-span-4 space-y-2">
                {predicate.m1RightSlots.map((slotId) => {
                  const item = items.find((it) => it.slotId === slotId)!;
                  return (
                    <div
                      key={slotId}
                      className="flex items-center gap-2 rounded-lg border-2 border-slate-900 bg-slate-50 px-2 py-1.5"
                    >
                      <span className="w-2.5 h-2.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                      <div className="min-w-0">
                        <div className="font-game text-xs sm:text-sm text-slate-900 leading-none truncate">
                          {item.key}
                        </div>
                        <div className="text-[8px] font-bold text-slate-500">{item.ruleBadge}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-white p-2.5">
            <h3 className="font-game text-base text-slate-900 mb-1.5">
              🧪 Mission 2. 규칙·불규칙 함정을 피해 알맞은 어미 고르기! (10 points)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {predicate.m2Quiz.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => speakWord(q.q.replace('___', q.ans))}
                  className="rounded-lg border border-slate-300 bg-slate-50/70 hover:bg-indigo-50 px-2 py-1.5 flex items-center justify-between gap-2 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-[10.5px] font-black text-slate-900">
                      {idx + 1}. {q.q}
                    </div>
                    <div className="text-[8.5px] font-bold text-slate-500">
                      [{q.opts}] · {q.why}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded border border-dashed border-slate-400 bg-white font-game text-xs text-indigo-700 shrink-0">
                    {showAnswers ? q.ans : '_____'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* PAGE 4: Mission 3 (12 Blanks) + 11 Cut-Out Cards + Certificate + Answer Key */}
        <section className="a4-sheet">
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5">
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="font-game text-base text-slate-900">
                ✍️ Mission 3. 문장 빈칸 12문제 완성하기! (12 points)
              </h3>
              <span className="text-[9.5px] font-black text-slate-500">눌러서 문장 듣기 🔊</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {predicate.m3Blanks.map((q, idx) => {
                const spoken = `${q.pre} ${q.ans}${q.post}`;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => speakWord(spoken)}
                    className="rounded-lg border border-slate-300 bg-slate-50/60 hover:bg-indigo-50 p-1.5 text-left cursor-pointer"
                  >
                    <div className="text-[8px] font-black text-indigo-600">
                      Q{idx + 1} · {q.hint}
                    </div>
                    <div className="text-[10px] font-extrabold text-slate-900 leading-snug mt-0.5">
                      {q.pre}{' '}
                      <span className="inline-block min-w-[34px] px-1 text-center border-b-2 border-slate-900 text-indigo-600 font-black">
                        {showAnswers ? q.ans : ''}
                      </span>
                      {q.post}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 10 Cut-Out Mini Flashcards */}
          <div className="mt-2 rounded-2xl border-2 border-dashed border-slate-500 bg-slate-50/60 p-2">
            <div className="text-[10px] font-black text-slate-700 mb-1">
              ✂️ 오려서 외우는 &lsquo;{predicate.baseForm}&rsquo; 10종 포켓 카드 (Cut-Out Flashcards)
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {items.map((item) => (
                <button
                  key={item.slotId}
                  type="button"
                  onClick={() => speakWord(item.exampleSentence)}
                  className="rounded-lg border-2 border-dashed bg-white p-1 text-center cursor-pointer"
                  style={{ borderColor: item.color }}
                >
                  <div className="font-game text-xs leading-none truncate" style={{ color: item.color }}>
                    {item.key}
                  </div>
                  <div className="text-[8px] font-bold text-slate-600 mt-0.5 truncate">
                    {item.englishMeaning}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2">
            <WorksheetCertificate
              badge="GRAMMAR ENDINGS MASTER"
              title={`'${predicate.baseForm}' 10종 연결표현 완벽 마스터!`}
              subtitle="-지만·-거나·-다가 · -습니다·-거든요·-잖아요·-겠어요 · -기·-는/ㄴ·-게까지 정복!"
              activeChar={predicate.stem.slice(0, 1)}
            />
          </div>

          {showAnswers && (
            <div className="mt-2">
              <WorksheetAnswerKey mission1={m1AnsText} mission2={m2AnsText} mission3={m3AnsText} />
            </div>
          )}

          <WorksheetFooter pageNum={4} totalPages={totalPages} />
        </section>

        {/* PAGE 5: ULTIMATE 1-PAGE MASTER SHEET */}
        <section className="a4-sheet">
          <WorksheetMasterHeader
            badge={`GRAMMAR EXPR 4 · ${predicate.baseForm} 10 FORMS`}
            title={`'${predicate.baseForm}' 10종 + 동사·형용사 9종 연결표현 비교 총정리`}
          />

          <div className="mt-1.5 grid grid-cols-5 gap-1.5">
            {items.map((item) => (
              <button
                key={item.slotId}
                type="button"
                onClick={() => speakWord(item.exampleSentence)}
                className="rounded-xl border-2 bg-white p-1 flex flex-col items-center text-center cursor-pointer hover:bg-slate-50"
                style={{ borderColor: item.color }}
              >
                <div className="font-game text-xs leading-none truncate w-full" style={{ color: item.color }}>
                  {item.emoji} {item.key}
                </div>
                <div className="w-full my-0.5">
                  <ComicConceptScene
                    seriesNum={21}
                    itemKey={item.slotId}
                    color={item.color}
                    pastelBg={item.pastelBg}
                    sfx={item.sfx}
                    ruleArrow={{ from: `${predicate.stem}+${item.endingText}`, to: item.key }}
                    size="mini"
                  />
                </div>
                <div className="text-[8px] font-black text-slate-900 truncate w-full">
                  {item.exampleSentence}
                </div>
              </button>
            ))}
          </div>

          {/* 9-Predicate Comparison Matrix */}
          <div className="mt-1.5 rounded-xl border-2 border-slate-900 bg-white p-1.5">
            <div className="text-[9.5px] font-black text-slate-900 mb-1 flex items-center justify-between">
              <span>📊 동사 6종 + 형용사 3종 한눈에 비교표 (눌러서 발음 듣기!)</span>
              <span className="text-[8px] text-indigo-700">울다(ㄹ탈락 웁니다) · 춥다(자음 앞 ㅂ유지) · 크다·바쁘다(부사형 -게)</span>
            </div>
            <div className="grid grid-cols-6 gap-0.5 text-[8px] font-bold text-center border border-slate-300 rounded overflow-hidden">
              <div className="bg-slate-900 text-white py-0.5">기본형</div>
              <div className="bg-rose-700 text-white py-0.5">대조 (-지만)</div>
              <div className="bg-indigo-700 text-white py-0.5">격식 (-습니다/ㅂ)</div>
              <div className="bg-orange-700 text-white py-0.5">명사형 (-기)</div>
              <div className="bg-blue-700 text-white py-0.5">명사 꾸미기 (-는/ㄴ)</div>
              <div className="bg-emerald-700 text-white py-0.5">부사형 (-게)</div>
              {EXPRESSION4_PREDICATES.map((p) => (
                <React.Fragment key={p.id}>
                  <button
                    type="button"
                    onClick={() => speakWord(`${p.baseForm}, ${p.items[3].key}`)}
                    className={`py-0.5 border-t border-slate-200 font-black cursor-pointer ${
                      p.id === selectedPredId ? 'bg-indigo-100 text-indigo-900' : 'bg-slate-50 text-slate-900'
                    }`}
                  >
                    {p.baseForm}
                  </button>
                  <div className="py-0.5 border-t border-slate-200">{p.items[0].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[3].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[7].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[8].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[9].key}</div>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            <div className="rounded-xl border-2 border-indigo-700 bg-indigo-50/40 p-1.5">
              <div className="text-[9.5px] font-black text-indigo-900">
                1️⃣ ㄹ탈락(울다 → 웁니다·우는) &amp; ㅂ불규칙(춥다 → 춥지만·추운)
              </div>
              <p className="text-[8.5px] font-bold text-slate-700 leading-tight mt-0.5">
                <strong>울다</strong>는 ㅂ·ㄴ 앞에서 ㄹ이 탈락해 <strong>웁니다·우는 아기</strong>!
                (ㅈ·ㄱ·ㄷ 앞 <strong>울지만·울거나·울다가</strong>는 유지).
                <strong>춥다</strong>는 자음 앞 <strong>춥지만·춥습니다</strong>, 꾸밈 어미 앞 ㅂ→우(<strong>추운 겨울</strong>)!
              </p>
            </div>
            <div className="rounded-xl border-2 border-amber-700 bg-amber-50/40 p-1.5">
              <div className="text-[9.5px] font-black text-amber-900">
                2️⃣ 문장 변형 3총사: 명사(-기) · 꾸미기(-는/ㄴ) · 부사(-게)
              </div>
              <p className="text-[8.5px] font-bold text-slate-700 leading-tight mt-0.5">
                용언의 품사 역할만 바꾼다! <strong>웃기·찾기·크기(명사처럼)</strong>,
                <strong>웃는 인형·큰 코끼리·추운 겨울(명사 꾸밈)</strong>,
                <strong>크게 웃다·바쁘게 움직이다(동사 꾸밈 부사)</strong>!
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>
      </main>
    </div>
  );
};
