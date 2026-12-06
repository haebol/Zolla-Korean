import React, { useMemo, useState } from 'react';
import {
  DEFAULT_EXPRESSION5_PREDICATE,
  EXPRESSION5_PREDICATES,
  Expression5Item,
  Expression5PredicateId,
  getExpression5PredicateById,
} from '../constants/expressionPredicates5';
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

interface Expression5WorksheetViewProps {
  onClose: () => void;
}

export const Expression5WorksheetView: React.FC<Expression5WorksheetViewProps> = ({ onClose }) => {
  const [selectedPredId, setSelectedPredId] = useState<Expression5PredicateId>(
    DEFAULT_EXPRESSION5_PREDICATE.id
  );
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const predicate = useMemo(() => getExpression5PredicateById(selectedPredId), [selectedPredId]);
  const items = predicate.items;
  const page1Items = items.slice(0, 5);
  const page2Items = items.slice(5, 10);
  const totalPages = 5;

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderCard = (item: Expression5Item) => (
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
            seriesNum={22}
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
        className="flex items-center justify-between gap-1 bg-slate-50 border border-slate-200 hover:bg-sky-50 rounded-lg px-2 py-1 text-left cursor-pointer"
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
        title={`J-man '${predicate.baseForm}' 추측·변화·비교 표현 10종 워크북`}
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
          {EXPRESSION5_PREDICATES.map((p) => {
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
            title={`J-man한글 · '${predicate.baseForm}' (${predicate.englishBase}) 추측·변화 표현 10종`}
            subtitle={`20단원 · ${predicate.posBadge} (${predicate.ruleHint}) — 실전 추측·변화·비교 10종!`}
            gradientClass="from-sky-50 via-cyan-50 to-emerald-50"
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

          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-sky-50/70 p-3">
            <div className="font-game text-base text-slate-900 mb-1.5">
              🗺️ &lsquo;{predicate.baseForm}&rsquo; 10종 표현 3단 지도 (추측 · 시간/이유/강조 · 변화/비교/경향)
            </div>
            <div className="grid grid-cols-3 gap-2 text-[9.5px] font-bold">
              <div className="rounded-xl border-2 border-sky-600 bg-white p-2">
                <div className="text-sky-700 font-black">💭 1. 추측·생각 (Guess)</div>
                <div className="mt-1">
                  {items[0].key}(추측) · {items[1].key}(근거) · {items[2].key}(가능)
                </div>
              </div>
              <div className="rounded-xl border-2 border-amber-600 bg-white p-2">
                <div className="text-amber-700 font-black">⏰ 2. 시간·이유·강조 (Logic)</div>
                <div className="mt-1">
                  {items[3].key}(시간) · {items[4].key}(이유) · {items[5].key}(추가) · {items[6].key}(단독)
                </div>
              </div>
              <div className="rounded-xl border-2 border-emerald-600 bg-white p-2">
                <div className="text-emerald-700 font-black">📈 3. 변화·비교·경향 (Shift)</div>
                <div className="mt-1">
                  {items[7].key}(변화) · {items[8].key}(비례) · {items[9].key}(경향)
                </div>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: Mission 1 + Mission 2 */}
        <section className="a4-sheet">
          <WorksheetMasthead
            badge="EXPRESSION GRAMMAR 5"
            badgeColorClass="bg-sky-600"
            title={`'${predicate.baseForm}' 추측·변화·비교 실전 미션`}
            scoreTotal={16}
            gradientClass="from-sky-50 via-cyan-50 to-emerald-50"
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
                            seriesNum={22}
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
              🧪 Mission 2. 불규칙 함정(ㄹ·ㅅ·르·ㅂ)을 피해 알맞은 표현 고르기! (10 points)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {predicate.m2Quiz.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => speakWord(q.q.replace('___', q.ans))}
                  className="rounded-lg border border-slate-300 bg-slate-50/70 hover:bg-sky-50 px-2 py-1.5 flex items-center justify-between gap-2 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-[10.5px] font-black text-slate-900">
                      {idx + 1}. {q.q}
                    </div>
                    <div className="text-[8.5px] font-bold text-slate-500">
                      [{q.opts}] · {q.why}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded border border-dashed border-slate-400 bg-white font-game text-xs text-sky-700 shrink-0">
                    {showAnswers ? q.ans : '_____'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* PAGE 4: Mission 3 (11 Blanks) + 10 Cut-Out Cards + Certificate + Answer Key */}
        <section className="a4-sheet">
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5">
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="font-game text-base text-slate-900">
                ✍️ Mission 3. 문장 빈칸 11문제 완성하기! (11 points)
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
                    className="rounded-lg border border-slate-300 bg-slate-50/60 hover:bg-sky-50 p-1.5 text-left cursor-pointer"
                  >
                    <div className="text-[8px] font-black text-sky-600">
                      Q{idx + 1} · {q.hint}
                    </div>
                    <div className="text-[10px] font-extrabold text-slate-900 leading-snug mt-0.5">
                      {q.pre}{' '}
                      <span className="inline-block min-w-[34px] px-1 text-center border-b-2 border-slate-900 text-sky-600 font-black">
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
              badge="GUESS & CHANGE MASTER"
              title={`'${predicate.baseForm}' 10종 추측·변화·비교 완벽 마스터!`}
              subtitle="-는/ㄴ 것 같아요·-나/ㄴ가 봐요 · -(으)ㄹ 때·-기 때문에 · -게 돼요/아·어져요·-(으)ㄹ수록 정복!"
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
            badge={`GRAMMAR EXPR 5 · ${predicate.baseForm} 10 FORMS`}
            title={`'${predicate.baseForm}' 10종 + 동사·형용사 9종 추측·변화·비교 총정리`}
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
                    seriesNum={22}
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
              <span>📊 동사 6종 + 형용사 3종 핵심 비교표 (눌러서 발음 듣기!)</span>
              <span className="text-[8px] text-sky-700">
                알다·멀다(ㄹ탈락) · 짓다(ㅅ불규칙) · 빠르다(르불규칙) · 쉽다(ㅂ불규칙)
              </span>
            </div>
            <div className="grid grid-cols-6 gap-0.5 text-[8px] font-bold text-center border border-slate-300 rounded overflow-hidden">
              <div className="bg-slate-900 text-white py-0.5">기본형</div>
              <div className="bg-sky-700 text-white py-0.5">추측 (-것 같아요)</div>
              <div className="bg-amber-700 text-white py-0.5">시간 (-(으)ㄹ 때)</div>
              <div className="bg-rose-700 text-white py-0.5">이유 (-기 때문에)</div>
              <div className="bg-blue-700 text-white py-0.5">변화 (-게 돼요/아·어져요)</div>
              <div className="bg-teal-700 text-white py-0.5">비례 (-(으)ㄹ수록)</div>
              {EXPRESSION5_PREDICATES.map((p) => (
                <React.Fragment key={p.id}>
                  <button
                    type="button"
                    onClick={() => speakWord(`${p.baseForm}, ${p.items[7].key}`)}
                    className={`py-0.5 border-t border-slate-200 font-black cursor-pointer ${
                      p.id === selectedPredId ? 'bg-sky-100 text-sky-900' : 'bg-slate-50 text-slate-900'
                    }`}
                  >
                    {p.baseForm}
                  </button>
                  <div className="py-0.5 border-t border-slate-200">{p.items[0].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[3].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[4].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[7].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[8].key}</div>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            <div className="rounded-xl border-2 border-sky-700 bg-sky-50/40 p-1.5">
              <div className="text-[9.5px] font-black text-sky-900">
                1️⃣ ㄹ탈락(알다·멀다) &amp; ㅅ불규칙(짓다) 완벽 비교!
              </div>
              <p className="text-[8.5px] font-bold text-slate-700 leading-tight mt-0.5">
                <strong>알다·멀다</strong>는 ㄴ앞에서 ㄹ이 빠져 <strong>아는·먼</strong>! (ㄹ앞엔 유지: <strong>알 때·멀수록</strong>).{' '}
                <strong>짓다</strong>는 자음 앞 ㅅ유지(<strong>짓는·짓기</strong>), 모음 앞 ㅅ탈락(<strong>지을 때·지을수록</strong>)!
              </p>
            </div>
            <div className="rounded-xl border-2 border-emerald-700 bg-emerald-50/40 p-1.5">
              <div className="text-[9.5px] font-black text-emerald-900">
                2️⃣ 르불규칙(빨라져요) &amp; ㅂ불규칙(쉬워져요) 변화 마법!
              </div>
              <p className="text-[8.5px] font-bold text-slate-700 leading-tight mt-0.5">
                <strong>빠르다</strong>는 르→ㄹㄹ로 변해 <strong>빨라져요</strong>!{' '}
                <strong>쉽다</strong>는 자음 앞 ㅂ유지(<strong>쉽기 때문에</strong>), 모음 앞 ㅂ→우(<strong>쉬운·쉬울·쉬워져요</strong>)!
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>
      </main>
    </div>
  );
};
