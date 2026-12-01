import React, { useState } from 'react';
import { ADDITION_ITEMS, AdditionItem } from './JollamanAdditionSimulation';
import { AdditionKey } from './JollamanSprites11';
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

interface AdditionWorksheetViewProps {
  onClose: () => void;
}

interface AdditionExtra {
  fromParts: string;
  koGag: string;
  enGag: string;
  sfx: string;
  pastelBg: string;
  meaning: string;
  emoji: string;
  twins: string[];
}

const ADDITION_EXTRAS: Record<AdditionKey, AdditionExtra> = {
  콧물: {
    fromParts: '코 + ㅅ + 물',
    koGag: '사이시옷(ㅅ)이 ㅁ 코감기 만나 [ㄴ]으로 변신! [콘물]',
    enGag: 'Bridge ㅅ catches nose-hum ㅁ → turns into [ㄴ] [kon-mul]!',
    sfx: '훌쩍! ㅅ→ㄴ',
    pastelBg: '#FFF1F2',
    meaning: 'Runny nose',
    emoji: '🤧',
    twins: ['잇몸 [인몸]', '아랫니 [아랜니]'],
  },
  촛불: {
    fromParts: '초 + ㅅ + 불',
    koGag: '사이시옷(ㅅ)이 뒤 불꽃 비읍(ㅂ)을 ㅃ으로 점화! [초뿔]',
    enGag: 'Bridge ㅅ sparks next ㅂ into fiery [ㅃ] → [cho-ppul]!',
    sfx: '활활! ㅅ→ㅃ',
    pastelBg: '#FFF7ED',
    meaning: 'Candlelight',
    emoji: '🕯️',
    twins: ['바닷가 [바다까]', '나뭇잎 [나문닙]'],
  },
  깻잎: {
    fromParts: '깨 + ㅅ + (ㄴ)잎',
    koGag: '깻잎에 없던 ㄴ이 뿅 첨가! [깬닙] 이중 변신!',
    enGag: 'Hidden ㄴ pops in before 잎 (i/ya/yeo/yo/yu) → [kkaen-nip]!',
    sfx: '뿅! ㄴ첨가!',
    pastelBg: '#F0FDF4',
    meaning: 'Perilla leaf',
    emoji: '🌿',
    twins: ['나뭇잎 [나문닙]', '베갯잇 [베갠닏]'],
  },
  한여름: {
    fromParts: '한 + (ㄴ)여름',
    koGag: '단어 합체 시 모음 "여" 앞에 ㄴ이 뿅 첨가! [한녀름]',
    enGag: 'Compound prefix + "여" triggers hidden ㄴ → [han-nyeo-reum]!',
    sfx: '이글! +ㄴ!',
    pastelBg: '#FFFBEB',
    meaning: 'Midsummer',
    emoji: '☀️',
    twins: ['솜이불 [솜니불]', '내복약 [내봉냑]'],
  },
  색연필: {
    fromParts: '색 + (ㄴ)연필',
    koGag: 'ㄴ 첨가 후 ㄱ이 ㅇ으로 비음화 연쇄 폭발! [생년필]',
    enGag: 'ㄴ pops in (색년필), then ㄱ turns nasal ㅇ → [saeng-nyeon-pil]!',
    sfx: '연쇄! +ㄴ→ㅇ',
    pastelBg: '#F5F3FF',
    meaning: 'Colored pencil',
    emoji: '🖍️',
    twins: ['부엌일 [부엉닐]', '꽃잎 [꼰닙]'],
  },
  서울역: {
    fromParts: '서울 + (ㄴ)역',
    koGag: 'ㄴ 첨가 후 ㄹ 옆이라 유음화까지 합체! [서울력]',
    enGag: 'ㄴ pops in (서울녁), then ㄹ turns it to LL → [seo-ul-lyeok]!',
    sfx: '기차! ㄹ+ㄴ→ㄹㄹ',
    pastelBg: '#F0F9FF',
    meaning: 'Seoul Station',
    emoji: '🚉',
    twins: ['물약 [물략]', '알약 [알략]'],
  },
};

const MATCH_RIGHT_ORDER: AdditionKey[] = ['깻잎', '콧물', '서울역', '촛불', '색연필', '한여름'];

const QUIZ_12 = [
  { word: '콧물', sound: '콘물', rule: '사잇소리+비음', meaning: 'runny nose', color: '#E11D48' },
  { word: '잇몸', sound: '인몸', rule: '사잇소리+비음', meaning: 'gums', color: '#E11D48' },
  { word: '촛불', sound: '초뿔', rule: '사잇소리+된소리', meaning: 'candlelight', color: '#EA580C' },
  { word: '바닷가', sound: '바다까', rule: '사잇소리+된소리', meaning: 'beach', color: '#EA580C' },
  { word: '깻잎', sound: '깬닙', rule: 'ㄴ첨가+비음', meaning: 'perilla leaf', color: '#16A34A' },
  { word: '나뭇잎', sound: '나문닙', rule: 'ㄴ첨가+비음', meaning: 'tree leaf', color: '#16A34A' },
  { word: '한여름', sound: '한녀름', rule: 'ㄴ첨가', meaning: 'midsummer', color: '#D97706' },
  { word: '솜이불', sound: '솜니불', rule: 'ㄴ첨가', meaning: 'cotton quilt', color: '#D97706' },
  { word: '색연필', sound: '생년필', rule: 'ㄴ첨가+비음', meaning: 'colored pencil', color: '#7C3AED' },
  { word: '꽃잎', sound: '꼰닙', rule: 'ㄴ첨가+비음', meaning: 'flower petal', color: '#7C3AED' },
  { word: '서울역', sound: '서울력', rule: 'ㄴ첨가+유음', meaning: 'Seoul Station', color: '#0284C7' },
  { word: '물약', sound: '물략', rule: 'ㄴ첨가+유음', meaning: 'liquid medicine', color: '#0284C7' },
];

export const AdditionWorksheetView: React.FC<AdditionWorksheetViewProps> = ({ onClose }) => {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);
  const totalPages = 4;

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderCard = (item: AdditionItem) => {
    const extra = ADDITION_EXTRAS[item.key];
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
              {extra.emoji} {item.key}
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
              seriesNum={11}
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
        title="10. J-발음맨 3 (사잇소리·ㄴ첨가) 컬러 학습지"
        pageBadge="4쪽 · 첨가 규칙 6종"
        subtitle="콧물[콘물], 깻잎[깬닙], 서울역[서울력]! 숨은 ㄴ을 찾아보세요!"
        showRomanization={showRomanization}
        onToggleRomanization={() => setShowRomanization((v) => !v)}
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
        onClose={onClose}
      />

      <div className="max-w-[920px] mx-auto px-3 sm:px-4 pt-4 print:pt-0 print:px-0 flex flex-col gap-6 print:gap-0">
        {/* PAGE 1: COVER + ALL 6 CARDS (3x2) */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetCoverHeader
            title="10. J-발음맨 3 · Saitsori (ㅅ Bridge) & Hidden ㄴ Addition!"
            subtitle="합성어가 되면 갑자기 [ㄴ]이 튀어나오거나 뒤 글자가 세지는 사잇소리·ㄴ첨가 마법 6종!"
            gradientClass="from-rose-50 via-amber-50 to-sky-50"
            hpLabel="Hidden ㄴ:"
            hpIcons="✨ ✨ ✨ ✨ ✨"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            {ADDITION_ITEMS.map((item) => renderCard(item))}
          </div>

          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* PAGE 2: MISSIONS 1 & 2 */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetMasthead
            badge="ADDITION MISSIONS"
            badgeColorClass="bg-rose-600"
            title="사잇소리·ㄴ첨가 탐정 배틀 & 합체 발음 계산기!"
            scoreTotal={18}
            gradientClass="from-rose-50 via-amber-50 to-sky-50"
          />

          {/* Mission 1 (6 items widened) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🔍 Mission 1. 그림 단서와 실제 소리를 선으로 연결하세요! (Draw a line!)
              </h3>
              <span className="text-[11px] font-extrabold text-rose-600">6 points</span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-6 flex flex-col gap-1.5">
                {ADDITION_ITEMS.map((item, idx) => {
                  const extra = ADDITION_EXTRAS[item.key];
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
                          seriesNum={11}
                          itemKey={item.key}
                          color={item.color}
                          pastelBg={extra.pastelBg}
                          sfx={extra.sfx}
                          ruleArrow={{ from: extra.fromParts, to: `[${item.pronunciation}]` }}
                          size="compact"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-black text-slate-900 leading-tight">{item.ruleBadge}</div>
                        <div className="text-[9px] font-bold text-slate-600 leading-tight">{extra.meaning}</div>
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
                  const item = ADDITION_ITEMS.find((a) => a.key === k)!;
                  const extra = ADDITION_EXTRAS[k];
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => speakWord(item.pronunciation)}
                      className="flex items-center gap-2 rounded-xl border-2 border-slate-900 bg-white px-2.5 py-2 cursor-pointer hover:bg-slate-50 text-left"
                    >
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-900 bg-white shrink-0" />
                      <span className="text-lg">{extra.emoji}</span>
                      <div className="min-w-0">
                        <div className="font-game text-base" style={{ color: item.color }}>
                          [{item.pronunciation}]
                        </div>
                        <div className="text-[8.5px] font-bold text-slate-500 truncate">{extra.fromParts}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mission 2: Compound Sound Lab (12 items) */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🧪 Mission 2. 합성어의 실제 발음 [ ]를 완성하세요! (Write Compound Sound!)
              </h3>
              <span className="text-[11px] font-extrabold text-amber-700">12 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
              {QUIZ_12.map((q) => (
                <button
                  key={q.word}
                  type="button"
                  onClick={() => speakWord(q.sound)}
                  className="rounded-xl border-2 border-slate-200 bg-slate-50/70 px-2 py-1.5 flex items-center justify-between gap-1 text-left cursor-pointer hover:border-slate-400"
                >
                  <div className="min-w-0">
                    <div className="font-game text-sm text-slate-900">{q.word}</div>
                    <div className="text-[8px] font-bold text-slate-500 truncate">{q.meaning}</div>
                  </div>
                  <span
                    className="min-w-[46px] h-7 px-1 rounded-lg border-2 border-dashed bg-white flex items-center justify-center font-game text-xs shrink-0"
                    style={{ borderColor: q.color, color: showAnswers ? q.color : 'transparent' }}
                  >
                    {showAnswers ? `[${q.sound}]` : ''}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: MISSION 3 (12) + 6 CUT-OUTS + CERT + KEY */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetMasthead
            badge="WORD QUIZ & CARDS"
            badgeColorClass="bg-amber-600"
            title="단어 받아쓰기 12문항 & 오려 쓰는 첨가 포카 6장!"
            scoreTotal={12}
            gradientClass="from-amber-50 via-rose-50 to-sky-50"
          />

          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✏️ Mission 3. 소리와 뜻을 보고 빈칸에 알맞은 원래 철자(Spelling)를 쓰세요!
              </h3>
              <span className="text-[11px] font-extrabold text-amber-700">12 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-2">
              {QUIZ_12.map((q) => (
                <button
                  key={q.word}
                  type="button"
                  onClick={() => speakWord(q.sound)}
                  className="rounded-xl border-2 bg-white p-1.5 flex items-center justify-between gap-1 text-left cursor-pointer hover:bg-slate-50"
                  style={{ borderColor: q.color }}
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-black" style={{ color: q.color }}>
                      [{q.sound}]
                    </div>
                    <div className="text-[8px] font-bold text-slate-500 truncate">
                      {q.rule} · {q.meaning}
                    </div>
                  </div>
                  <span className="w-12 h-7 rounded border-2 border-dashed bg-slate-50 shrink-0" style={{ borderColor: q.color }} />
                </button>
              ))}
            </div>
          </div>

          {/* 6 Cut-Outs */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✂️ 오려 쓰는 사잇소리·ㄴ첨가 포카 6장! (Cut-Out Flashcards)
              </h3>
              <span className="text-[10px] font-bold text-slate-500">Cut &amp; quiz hidden [ㄴ]!</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 print:grid-cols-3 gap-2">
              {ADDITION_ITEMS.map((item) => {
                const extra = ADDITION_EXTRAS[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => speakWord(item.pronunciation)}
                    className="rounded-xl border-2 border-dashed p-2 flex items-center justify-between gap-2 text-left cursor-pointer"
                    style={{ borderColor: item.color, backgroundColor: extra.pastelBg }}
                  >
                    <div>
                      <div className="font-game text-lg text-slate-900">
                        {extra.emoji} {item.key}
                      </div>
                      <div className="text-[9px] font-bold text-slate-600">{extra.meaning}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-game text-base" style={{ color: item.color }}>
                        [{item.pronunciation}]
                      </div>
                      <div className="text-[8px] font-black text-slate-500">{item.ruleBadge}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <WorksheetCertificate
            badge="🏆 HIDDEN ㄴ DETECTIVE CERTIFICATE"
            title="I Uncovered Saitsori & Hidden ㄴ Addition!"
            subtitle="사잇소리(ㅅ)·ㄴ첨가(깻잎→깬닙)·연쇄 음운변동까지 완벽 정복!"
            gradientClass="from-rose-50 via-amber-50 to-sky-50"
            accentTextClass="text-rose-700"
            activeChar="깻"
          />

          {showAnswers && (
            <WorksheetAnswerKey
              mission1="1(콧물)→[콘물] · 2(촛불)→[초뿔] · 3(깻잎)→[깬닙] · 4(한여름)→[한녀름] · 5(색연필)→[생년필] · 6(서울역)→[서울력]"
              mission2="[콘물] · [인몸] · [초뿔] · [바다까] · [깬닙] · [나문닙] · [한녀름] · [솜니불] · [생년필] · [꼰닙] · [서울력] · [물략]"
              mission3="콧물 · 잇몸 · 촛불 · 바닷가 · 깻잎 · 나뭇잎 · 한여름 · 솜이불 · 색연필 · 꽃잎 · 서울역 · 물약"
            />
          )}

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* PAGE 4: ULTIMATE 1-PAGE MASTER SHEET */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetMasterHeader
            badge="사잇소리 · ㄴ첨가 완전 정복"
            title="한 장으로 끝내는 사잇소리·ㄴ첨가 총정리 & 외국인 비법!"
            gradientClass="from-rose-50 via-amber-50 to-sky-50"
          />

          {/* 6 Compact Cards + 2 Formula Cards in 4x2 Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 print:gap-1">
            {ADDITION_ITEMS.map((item) => {
              const extra = ADDITION_EXTRAS[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => speakWord(item.pronunciation)}
                  className="rounded-xl border-2 bg-white p-1.5 flex flex-col gap-0.5 text-left cursor-pointer hover:bg-slate-50 break-inside-avoid"
                  style={{ borderColor: item.color }}
                >
                  <div className="grid grid-cols-12 gap-1 items-stretch">
                    <div
                      className="col-span-5 rounded-md p-1 flex flex-col items-center justify-center text-center"
                      style={{ backgroundColor: extra.pastelBg }}
                    >
                      <span className="text-sm leading-none">{extra.emoji}</span>
                      <span className="font-game text-base leading-tight text-slate-900 mt-0.5">
                        {item.key}
                      </span>
                      <span className="text-[9px] font-black leading-none mt-0.5" style={{ color: item.color }}>
                        [{item.pronunciation}]
                      </span>
                    </div>
                    <div className="col-span-7 flex flex-col justify-between">
                      <ComicConceptScene
                        seriesNum={11}
                        itemKey={item.key}
                        color={item.color}
                        pastelBg={extra.pastelBg}
                        sfx={extra.sfx}
                        size="mini"
                      />
                      <div className="text-[7.5px] font-extrabold text-slate-800 truncate">
                        {extra.meaning} · {extra.twins[0]}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => speakWord('콘물 초뿔 깬닙 한녀름 생년필 서울력')}
              className="col-span-2 rounded-xl border-2 border-slate-900 bg-slate-900 text-white p-2 flex flex-col justify-between text-left cursor-pointer"
            >
              <div className="text-[9.5px] font-black text-amber-300">
                🎵 사잇소리·ㄴ첨가 6대 보스 챈트 (Tap!)
              </div>
              <div className="font-game text-xs sm:text-sm text-white">
                콧물[콘물] · 촛불[초뿔] · 깻잎[깬닙] · 한여름[한녀름] · 색연필[생년필] · 서울역[서울력]
              </div>
              <div className="text-[8px] font-bold text-slate-300">
                Compound nouns add hidden [ㄴ] before <strong>이·야·여·요·유</strong>!
              </div>
            </button>
          </div>

          {/* 3 Saitsori / N-Insertion Trigger Strip */}
          <div className="rounded-xl border-2 border-slate-900 bg-amber-50 p-2 grid grid-cols-3 gap-1.5 text-center">
            <div className="bg-white border-2 border-rose-500 rounded-lg p-1.5">
              <div className="font-black text-[10px] text-rose-700">1. 사잇소리 + 비음 (ㅅ→ㄴ)</div>
              <div className="text-[8.5px] font-bold text-slate-700">코+ㅅ+물 ➔ [콘물], 이+ㅅ+몸 ➔ [인몸]</div>
            </div>
            <div className="bg-white border-2 border-orange-500 rounded-lg p-1.5">
              <div className="font-black text-[10px] text-orange-700">2. 사잇소리 + 된소리 (ㅅ→ㅃ)</div>
              <div className="text-[8.5px] font-bold text-slate-700">초+ㅅ+불 ➔ [초뿔], 바다+ㅅ+가 ➔ [바다까]</div>
            </div>
            <div className="bg-white border-2 border-emerald-600 rounded-lg p-1.5">
              <div className="font-black text-[10px] text-emerald-700">3. ㄴ첨가 + 연쇄 변신!</div>
              <div className="text-[8.5px] font-bold text-slate-700">색+연필 → 색년필 → [생년필]! 서울+역 → [서울력]!</div>
            </div>
          </div>

          {/* Expert Foreign-Learner Guide (2x2) */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            <div className="rounded-xl border-2 border-slate-900 bg-emerald-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                1️⃣ &ldquo;깻잎&rdquo;은 왜 [깨십]이 아니라 [깬닙]일까요?
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Two words glued together (깨 + ㅅ + 잎)! Whenever the 2nd word starts with <strong>이, 야, 여, 요, 유</strong>,
                Korean inserts a brand-new <strong>[ㄴ]</strong> (깻 + 닢 → 깬닙)! Never read 깻잎 as [깨십]!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-rose-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                2️⃣ 글자 속 &lsquo;ㅅ(사이시옷)&rsquo;은 정체가 뭐예요?
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Think of middle <strong>ㅅ</strong> as a <strong>glue sign</strong> for compound nouns!
                1) Before ㄱ·ㄷ·ㅂ·ㅅ·ㅈ, it pops them stronger: <strong>촛불 [초뿔], 바닷가 [바다까]</strong>.<br />
                2) Before ㄴ·ㅁ, it sounds like nasal <strong>[ㄴ]</strong>: <strong>콧물 [콘물], 잇몸 [인몸]</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-sky-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                3️⃣ 지하철 타기 필수! &ldquo;서울역 [서울력]&rdquo; 법칙!
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Seoul Station = <strong>서울 + 역</strong>! Step 1: <strong>역</strong> starts with 여 → adds ㄴ (<em>서울녁</em>).
                Step 2: <strong>ㄹ + ㄴ</strong> doubles into <strong>[ㄹㄹ]</strong> → <strong className="text-sky-800">[서울력]</strong>! Same for <strong>물약 [물략], 알약 [알략]</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-violet-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                4️⃣ 연쇄 콤보! &ldquo;색연필 → 색년필 → [생년필]&rdquo;!
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                In <strong>색 + 연필</strong> and <strong>한 + 여름</strong>, step 1 adds <strong>ㄴ</strong> before 여/연.
                For <strong>색연필</strong>, step 2 turns <strong>ㄱ</strong> before ㄴ into nasal <strong>ㅇ</strong> → <strong className="text-violet-800">[생년필]</strong>! (Same for <strong>꽃잎 → [꼰닙]</strong>!)
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={4} totalPages={totalPages} />
        </section>
      </div>
    </div>
  );
};
