import React, { useMemo, useState } from 'react';
import {
  DEFAULT_EXPRESSION_PREDICATE,
  EXPRESSION_PREDICATES,
  ExpressionItem,
  ExpressionPredicateId,
  getPredicateById,
} from '../constants/expressionPredicates';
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

interface ExpressionWorksheetViewProps {
  onClose: () => void;
}

export const ExpressionWorksheetView: React.FC<ExpressionWorksheetViewProps> = ({ onClose }) => {
  const [selectedPredId, setSelectedPredId] = useState<ExpressionPredicateId>(
    DEFAULT_EXPRESSION_PREDICATE.id
  );
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const predicate = useMemo(() => getPredicateById(selectedPredId), [selectedPredId]);
  const items = predicate.items;
  const page1Items = items.slice(0, 6);
  const page2Items = items.slice(6, 11);
  const totalPages = 5;

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderCard = (item: ExpressionItem) => (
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
            seriesNum={18}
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
        title={`J-man '${predicate.baseForm}' 11종 한국어 표현 워크북`}
        pageBadge="A4 컬러 5장 · 용언 9종 선택"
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
          {EXPRESSION_PREDICATES.map((p) => {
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
                      active ? 'bg-white/25 text-white' : 'bg-pink-100 text-pink-700'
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
            title={`J-man한글 · '${predicate.baseForm}' (${predicate.englishBase}) 11종 표현 워크북`}
            subtitle={`16단원 · ${predicate.posBadge} (${predicate.ruleHint}) — 시제·마음·문장 연결 마스터!`}
            gradientClass="from-indigo-50 via-rose-50 to-emerald-50"
          />
          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2">
            {page1Items.map(renderCard)}
          </div>
          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* PAGE 2 (No Subheader Banner) */}
        <section className="a4-sheet">
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2">
            {page2Items.map(renderCard)}
          </div>

          <div className="mt-2.5 rounded-2xl border-2 border-slate-900 bg-indigo-50/70 p-3">
            <div className="font-game text-base text-slate-900 mb-1.5">
              🧭 &lsquo;{predicate.baseForm}&rsquo; 11종 표현 3단 지도 (Time · Mood · Connectors)
            </div>
            <div className="grid grid-cols-3 gap-2 text-[9.5px] font-bold">
              <div className="rounded-xl border-2 border-blue-600 bg-white p-2">
                <div className="text-blue-700 font-black">⏰ 1. 시제 (Time)</div>
                <div className="mt-1">
                  {items[1].key}(과거) · {items[0].key}(현재) · {items[2].key}(미래)
                </div>
              </div>
              <div className="rounded-xl border-2 border-rose-600 bg-white p-2">
                <div className="text-rose-700 font-black">🎭 2. 마음·행동 (Mood)</div>
                <div className="mt-1">
                  {items[3].key} · {items[4].key} · {items[5].key} · {items[6].key}
                </div>
              </div>
              <div className="rounded-xl border-2 border-emerald-600 bg-white p-2">
                <div className="text-emerald-700 font-black">🔗 3. 문장 연결 (Logic)</div>
                <div className="mt-1">
                  {items[7].key}(나열) · {items[8].key}(조건) · {items[9].key}(순서/이유) · {items[10].key}(발견/권유)
                </div>
              </div>
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: Mission 1 + Mission 2 */}
        <section className="a4-sheet">
          <WorksheetMasthead
            badge="EXPRESSION WORKSHEET"
            badgeColorClass="bg-indigo-600"
            title={`'${predicate.baseForm}' 11종 실전 표현 마스터 미션`}
            scoreTotal={16}
            gradientClass="from-indigo-50 via-sky-50 to-emerald-50"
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
                            seriesNum={18}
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
              🧪 Mission 2. 상황에 딱 맞는 표현 고르기! (10 points)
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
              badge="KOREAN EXPRESSION MASTER"
              title={`'${predicate.baseForm}' 11종 한국어 핵심 표현 완벽 마스터!`}
              subtitle="이제 시제·마음·문장 연결까지 한국어로 자유자재로 말할 수 있어요!"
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

        {/* PAGE 5: ULTIMATE 1-PAGE MASTER SHEET (Selected Predicate + 9-Predicate Comparison Matrix) */}
        <section className="a4-sheet">
          <WorksheetMasterHeader
            badge={`EXPRESSION · ${predicate.baseForm} 11 FORMS`}
            title={`'${predicate.baseForm}' 11종 + 9대 용언 총정리 마스터 시트`}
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
                    seriesNum={18}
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
              <span>📊 9대 핵심 용언 한눈에 비교표 (동사 7 + 형용사 2 — 눌러서 발음 듣기!)</span>
              <span className="text-[8px] text-indigo-700">받침·모음축약·여불규칙·형용사 한눈에!</span>
            </div>
            <div className="grid grid-cols-6 gap-0.5 text-[8px] font-bold text-center border border-slate-300 rounded overflow-hidden">
              <div className="bg-slate-900 text-white py-0.5">기본형</div>
              <div className="bg-emerald-700 text-white py-0.5">현재 (-아/어요)</div>
              <div className="bg-blue-700 text-white py-0.5">과거 (-았/었)</div>
              <div className="bg-violet-700 text-white py-0.5">미래 (-(으)ㄹ)</div>
              <div className="bg-amber-700 text-white py-0.5">조건 (-(으)면)</div>
              <div className="bg-purple-700 text-white py-0.5">이유 (-아/어서)</div>
              {EXPRESSION_PREDICATES.map((p) => (
                <React.Fragment key={p.id}>
                  <button
                    type="button"
                    onClick={() => speakWord(`${p.baseForm}, ${p.items[0].key}`)}
                    className={`py-0.5 border-t border-slate-200 font-black cursor-pointer ${
                      p.id === selectedPredId ? 'bg-indigo-100 text-indigo-900' : 'bg-slate-50 text-slate-900'
                    }`}
                  >
                    {p.baseForm} {p.partOfSpeech === '형용사' ? '(형)' : ''}
                  </button>
                  <div className="py-0.5 border-t border-slate-200">{p.items[0].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[1].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[2].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[8].key}</div>
                  <div className="py-0.5 border-t border-slate-200">{p.items[9].key}</div>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            <div className="rounded-xl border-2 border-violet-700 bg-violet-50/40 p-1.5">
              <div className="text-[9.5px] font-black text-violet-900">
                1️⃣ 받침 &amp; 모음 3대 법칙 + 맞춤법 *거에요 ❌ → 거예요 ⭕
              </div>
              <p className="text-[8.5px] font-bold text-slate-700 leading-tight mt-0.5">
                받침 없으면 <strong>-ㄹ 거예요/-면</strong>(갈·가면), 받침 있으면 <strong>-을 거예요/-으면</strong>(먹을·먹으면)!
                모음 <strong>오+아→와</strong>(와요·봐요), <strong>하+여→해</strong>(해요), <strong>ㅡ탈락</strong>(예뻐요)을 기억하세요!
              </p>
            </div>
            <div className="rounded-xl border-2 border-emerald-700 bg-emerald-50/40 p-1.5">
              <div className="text-[9.5px] font-black text-emerald-900">
                2️⃣ 동사 vs 형용사 + 높임말(드세요·주무세요) &amp; -고 vs -아서
              </div>
              <p className="text-[8.5px] font-bold text-slate-700 leading-tight mt-0.5">
                형용사(좋다·예쁘다)엔 <strong>-자❌ → -네요!⭕</strong>, 진행은 <strong>-아/어지고 있어요</strong>!
                어른께는 먹다→<strong>드세요</strong>, 자다→<strong>주무세요</strong>! 또 <strong>-고</strong>(나열) vs <strong>-아서</strong>(순서·원인)를 구별해요!
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>
      </main>
    </div>
  );
};
