import React, { useMemo, useState } from 'react';
import {
  DEFAULT_EXPRESSION2_PREDICATE,
  EXPRESSION2_PREDICATES,
  Expression2Item,
  Expression2PredicateId,
  getExpression2PredicateById,
} from '../constants/expressionPredicates2';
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

interface Expression2WorksheetViewProps {
  onClose: () => void;
}

export const Expression2WorksheetView: React.FC<Expression2WorksheetViewProps> = ({ onClose }) => {
  const [selectedPredId, setSelectedPredId] = useState<Expression2PredicateId>(
    DEFAULT_EXPRESSION2_PREDICATE.id
  );
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const predicate = useMemo(() => getExpression2PredicateById(selectedPredId), [selectedPredId]);
  const items = predicate.items;
  const page1Items = items.slice(0, 6);
  const page2Items = items.slice(6, 11);
  const totalPages = 5;

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderCard = (item: Expression2Item) => (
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
            seriesNum={19}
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
        className="flex items-center justify-between gap-1 bg-slate-50 border border-slate-200 hover:bg-amber-50 rounded-lg px-2 py-1 text-left cursor-pointer"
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
        title={`J-man '${predicate.baseForm}' 생활 표현 11종 워크북`}
        pageBadge="A4 컬러 5장 · 생활 용언 9종 선택"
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
          {EXPRESSION2_PREDICATES.map((p) => {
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
                {p.partOfSpeech === '형용사' && (
                  <span
                    className={`text-[9px] px-1 rounded ${
                      active ? 'bg-white/25 text-white' : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    형
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <main className="py-5 px-2 sm:px-4 print:p-0 space-y-6 print:space-y-0">
        {/* PAGE 1 */}
        <section className="a4-sheet">
          <WorksheetCoverHeader
            title={`J-man한글 · '${predicate.baseForm}' (${predicate.englishBase}) 생활 표현 11종`}
            subtitle={`17단원 · ${predicate.posBadge} (${predicate.ruleHint}) — 부정·금지·가능·의무·제안 마스터!`}
            gradientClass="from-rose-50 via-amber-50 to-emerald-50"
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

          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-rose-50/70 p-3">
            <div className="font-game text-base text-slate-900 mb-1.5">
              🚦 &lsquo;{predicate.baseForm}&rsquo; 11종 생활 표현 3단 지도 (Negation · Ability · Social)
            </div>
            <div className="grid grid-cols-3 gap-2 text-[9.5px] font-bold">
              <div className="rounded-xl border-2 border-rose-600 bg-white p-2">
                <div className="text-rose-700 font-black">🛑 1. 부정·금지 (Negative)</div>
                <div className="mt-1">
                  {items[0].key}(의지) · {items[1].key}(불가) · {items[2].key}(금지)
                </div>
              </div>
              <div className="rounded-xl border-2 border-emerald-600 bg-white p-2">
                <div className="text-emerald-700 font-black">💪 2. 가능·시도·의무 (Ability)</div>
                <div className="mt-1">
                  {items[3].key} · {items[4].key} · {items[5].key} · {items[6].key}
                </div>
              </div>
              <div className="rounded-xl border-2 border-indigo-600 bg-white p-2">
                <div className="text-indigo-700 font-black">🤝 3. 허락·제안·배경 (Social)</div>
                <div className="mt-1">
                  {items[7].key}(허락) · {items[8].key}(제안) · {items[9].key}(의지) · {items[10].key}(배경)
                </div>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: Mission 1 + Mission 2 */}
        <section className="a4-sheet">
          <WorksheetMasthead
            badge="DAILY EXPRESSION 2"
            badgeColorClass="bg-rose-600"
            title={`'${predicate.baseForm}' 11종 생활 표현 실전 미션`}
            scoreTotal={16}
            gradientClass="from-rose-50 via-amber-50 to-emerald-50"
          />

          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-white p-2.5">
            <h3 className="font-game text-base text-slate-900 mb-1.5">
              🎯 Mission 1. 상황과 알맞은 &lsquo;{predicate.baseForm}&rsquo; 표현을 연결하세요! (6 points)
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
                            seriesNum={19}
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
              🧪 Mission 2. 함정을 피해 딱 맞는 표현 고르기! (10 points)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {predicate.m2Quiz.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => speakWord(q.q.replace('___', q.ans))}
                  className="rounded-lg border border-slate-300 bg-slate-50/70 hover:bg-rose-50 px-2 py-1.5 flex items-center justify-between gap-2 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-[10.5px] font-black text-slate-900">
                      {idx + 1}. {q.q}
                    </div>
                    <div className="text-[8.5px] font-bold text-slate-500">
                      [{q.opts}] · {q.why}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded border border-dashed border-slate-400 bg-white font-game text-xs text-rose-700 shrink-0">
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
                    className="rounded-lg border border-slate-300 bg-slate-50/60 hover:bg-rose-50 p-1.5 text-left cursor-pointer"
                  >
                    <div className="text-[8px] font-black text-rose-600">
                      Q{idx + 1} · {q.hint}
                    </div>
                    <div className="text-[10px] font-extrabold text-slate-900 leading-snug mt-0.5">
                      {q.pre}{' '}
                      <span className="inline-block min-w-[34px] px-1 text-center border-b-2 border-slate-900 text-rose-600 font-black">
                        {showAnswers ? q.ans : ''}
                      </span>
                      {q.post}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 11 Cut-Out Mini Flashcards */}
          <div className="mt-2 rounded-2xl border-2 border-dashed border-slate-500 bg-slate-50/60 p-2">
            <div className="text-[10px] font-black text-slate-700 mb-1">
              ✂️ 오려서 외우는 &lsquo;{predicate.baseForm}&rsquo; 11종 포켓 카드 (Cut-Out Flashcards)
            </div>
            <div className="grid grid-cols-4 gap-1.5">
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
              badge="DAILY EXPRESSION PRO"
              title={`'${predicate.baseForm}' 11종 생활 회화·불규칙 함정 완벽 마스터!`}
              subtitle="안 vs 못 · 금지 · 가능 · 의무 · 허락 · 제안까지 원어민처럼 구사할 수 있어요!"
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
            badge={`DAILY EXPR 2 · ${predicate.baseForm} 11 FORMS`}
            title={`'${predicate.baseForm}' 11종 + 생활 용언 9종 함정 총정리 시트`}
          />

          <div className="mt-1.5 grid grid-cols-4 gap-1.5">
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
                    seriesNum={19}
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
              <span>📊 생활 용언 9종 한눈에 비교표 (눌러서 발음 듣기 · 함정 체크!)</span>
              <span className="text-[8px] text-rose-700">겹받침 ㄺ · ㅡ탈락 · ㄷ불규칙 · ㄹ탈락 · 형용사!</span>
            </div>
            <div className="grid grid-cols-6 gap-0.5 text-[8px] font-bold text-center border border-slate-300 rounded overflow-hidden">
              <div className="bg-slate-900 text-white py-0.5">기본형</div>
              <div className="bg-rose-700 text-white py-0.5">부정 (안 ~)</div>
              <div className="bg-emerald-700 text-white py-0.5">가능 (수 있어요)</div>
              <div className="bg-sky-700 text-white py-0.5">시도 (-아 보세요)</div>
              <div className="bg-amber-700 text-white py-0.5">제안 (-ㄹ까요?)</div>
              <div className="bg-indigo-700 text-white py-0.5">배경 (-는데/-ㄴ데요)</div>
              {EXPRESSION2_PREDICATES.map((p) => (
                <React.Fragment key={p.id}>
                  <button
                    type="button"
                    onClick={() => speakWord(`${p.baseForm}, ${p.items[3].key}`)}
                    className={`py-0.5 border-t border-slate-200 font-black cursor-pointer ${
                      p.id === selectedPredId ? 'bg-rose-100 text-rose-900' : 'bg-slate-50 text-slate-900'
                    }`}
                  >
                    {p.baseForm} {p.partOfSpeech === '형용사' ? '(형)' : ''}
                  </button>
                  <div className="py-0.5 border-t border-slate-200">{p.items[0].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[3].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[5].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[8].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[10].key}</div>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            <div className="rounded-xl border-2 border-rose-700 bg-rose-50/40 p-1.5">
              <div className="text-[9.5px] font-black text-rose-900">
                1️⃣ 안 vs 못 (Choice vs Ability) &amp; 형용사 *못 아파요 ❌
              </div>
              <p className="text-[8.5px] font-bold text-slate-700 leading-tight mt-0.5">
                <strong>안</strong>은 내 선택/단순 부정, <strong>못 [몬]</strong>은 능력·상황 불가!
                단, 형용사(아프다)엔 <strong>못❌ → 아프지 않아요⭕</strong>, 추측은 <strong>아파 보여요</strong>, 배경은 <strong>아픈데요</strong>!
              </p>
            </div>
            <div className="rounded-xl border-2 border-emerald-700 bg-emerald-50/40 p-1.5">
              <div className="text-[9.5px] font-black text-emerald-900">
                2️⃣ 외국인 3대 최다 오답: ㄷ불규칙(걷다) · ㄹ탈락(만들다·놀다) · ㄺ(읽다)
              </div>
              <p className="text-[8.5px] font-bold text-slate-700 leading-tight mt-0.5">
                <strong>걷다</strong>는 모음 앞 ㄷ→ㄹ(<strong>걸어요·걸을 수</strong>), 자음 앞 ㄷ 유지(<strong>걷지·걷는데 [건는데]</strong>)!
                <strong>만들다·놀다</strong>는 <strong>*만들을❌ → 만들 수⭕</strong>, ㄴ 앞 ㄹ탈락(<strong>만드는데·노는데</strong>)!
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>
      </main>
    </div>
  );
};
