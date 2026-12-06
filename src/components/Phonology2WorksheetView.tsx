import React, { useState } from 'react';
import { PHONOLOGY2_ITEMS, Phonology2Item } from './JollamanPhonology2Simulation';
import { Phonology2Key } from './JollamanSprites9';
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

interface Phonology2WorksheetViewProps {
  onClose: () => void;
}

interface Phonology2Extra {
  fromParts: string;
  koGag: string;
  enGag: string;
  sfx: string;
  pastelBg: string;
  meaning: string;
  lawTag: '비음화' | '유음화' | '구개음화' | 'ㅎ탈락';
  twins: string[];
}

const PHONOLOGY2_EXTRAS: Record<Phonology2Key, Phonology2Extra> = {
  국물: {
    fromParts: 'ㄱ + ㅁ → ㅇ + ㅁ',
    koGag: 'ㅁ 냄새에 코 킁킁! 기역이 이응[ㅇ] 왕코로 변신! [궁물]',
    enGag: 'Nose-hum ㅁ pulls ㄱ into nasal [ㅇ] → [gung-mul]!',
    sfx: '킁킁! ㄱ→ㅇ',
    pastelBg: '#F0FDFA',
    meaning: 'Soup broth',
    lawTag: '비음화',
    twins: ['한국말 [한궁말]', '먹는 [멍는]'],
  },
  닫는다: {
    fromParts: 'ㄷ + ㄴ → ㄴ + ㄴ',
    koGag: '니은 옆 디귿이 콧소리 감기 걸려 [ㄴ]으로 변신! [단는다]',
    enGag: 'Nose-hum ㄴ pulls ㄷ into nasal [ㄴ] → [dan-neun-da]!',
    sfx: '코맹! ㄷ→ㄴ',
    pastelBg: '#CCFBF1',
    meaning: 'Closes',
    lawTag: '비음화',
    twins: ['있는 [인는]', '끝나다 [끈나다]'],
  },
  입니다: {
    fromParts: 'ㅂ + ㄴ → ㅁ + ㄴ',
    koGag: '비읍이 니은 만나 네모 입술 미음[ㅁ]으로 변신! [임니다]',
    enGag: 'Nose-hum ㄴ turns lips-shut ㅂ into [ㅁ] → [im-ni-da]!',
    sfx: '입꾹! ㅂ→ㅁ',
    pastelBg: '#ECFDF5',
    meaning: 'Is / Am / Are',
    lawTag: '비음화',
    twins: ['감사합니다 [감사함니다]', '집마다 [짐마다]'],
  },
  강릉: {
    fromParts: 'ㅇ + ㄹ → ㅇ + ㄴ',
    koGag: '이응 코 뒤에 선 리을이 콧소리 맞아 니은[ㄴ] 변신! [강능]',
    enGag: 'After nasal ㅇ/ㅁ, smooth ㄹ becomes [ㄴ] → [gang-neung]!',
    sfx: 'ㄹ→ㄴ! 킁!',
    pastelBg: '#F0FDF4',
    meaning: 'Gangneung',
    lawTag: '비음화',
    twins: ['대통령 [대통녕]', '종로 [종노]'],
  },
  연락: {
    fromParts: 'ㄴ + ㄹ → ㄹ + ㄹ',
    koGag: '반듯한 니은이 물결 리을 옆에서 흐물흐물 ㄹ 변신! [열락]',
    enGag: 'Liquid ㄹ melts neighbor ㄴ into soft LL → [yeol-lak]!',
    sfx: '흐물! ㄴ→ㄹ',
    pastelBg: '#F0F9FF',
    meaning: 'Contact',
    lawTag: '유음화',
    twins: ['신라 [실라]', '난로 [날로]'],
  },
  설날: {
    fromParts: 'ㄹ + ㄴ → ㄹ + ㄹ',
    koGag: '리을 스프링에 튕긴 니은도 덩달아 리을[ㄹ] 변신! [설랄]',
    enGag: 'Liquid ㄹ bounces trailing ㄴ into soft LL → [seol-lal]!',
    sfx: '출렁! ㄴ→ㄹ',
    pastelBg: '#E0F2FE',
    meaning: 'Lunar New Year',
    lawTag: '유음화',
    twins: ['일년 [일련]', '칼날 [칼랄]'],
  },
  같이: {
    fromParts: 'ㅌ + 이 → 치',
    koGag: '티읕이 모음 "이" 앞에서 카메라 플래시 찰칵 → 치! [가치]',
    enGag: 'ㅌ + 이 NEVER sounds "ga-ti"! Morphs to [ga-chi]!',
    sfx: '찰칵! ㅌ→ㅊ',
    pastelBg: '#FFF1F2',
    meaning: 'Together / Like',
    lawTag: '구개음화',
    twins: ['붙이다 [부치다]', '끝이 [끄치]'],
  },
  굳이: {
    fromParts: 'ㄷ + 이 → 지',
    koGag: '디귿이 모음 "이" 만나 뾰족 뿔 지읒 변신! [구지]',
    enGag: 'ㄷ + 이 morphs smoothly into [ji] → [gu-ji]!',
    sfx: '변신! ㄷ→ㅈ',
    pastelBg: '#FFE4E6',
    meaning: 'Intentionally',
    lawTag: '구개음화',
    twins: ['해돋이 [해도지]', '미닫이 [미다지]'],
  },
  좋아: {
    fromParts: 'ㅎ + 아 → 아',
    koGag: '히읗 비눗방울이 모음 만나 뽕! 투명 탈락! [조아]',
    enGag: 'Soft ㅎ bubble POP! Vanishes between vowels → [jo-a]!',
    sfx: '뽕! ㅎ사라짐',
    pastelBg: '#F5F3FF',
    meaning: 'Like / Good!',
    lawTag: 'ㅎ탈락',
    twins: ['좋아요 [조아요]', '많이 [마니]'],
  },
  넣어: {
    fromParts: 'ㅎ + 어 → 어',
    koGag: '넣어 속 히읗도 모음 앞에서 뽕 사라져 [너어]!',
    enGag: 'ㅎ drops out silently before vowel 어 → [neo-eo]!',
    sfx: '뽕! 투명ㅎ',
    pastelBg: '#FAF5FF',
    meaning: 'Put in!',
    lawTag: 'ㅎ탈락',
    twins: ['놓아 [노아]', '쌓여 [싸여]'],
  },
};

const MATCH_QUIZ_ITEMS: { key: Phonology2Key; clueKo: string; clueEn: string; answerNum: number }[] = [
  { key: '국물', clueKo: 'ㅁ 앞에서 기역이 ㅇ 왕코로!', clueEn: 'ㄱ turns nasal [ㅇ]!', answerNum: 1 },
  { key: '입니다', clueKo: 'ㄴ 앞에서 비읍이 ㅁ 네모로!', clueEn: 'ㅂ turns nasal [ㅁ]!', answerNum: 2 },
  { key: '연락', clueKo: '리을 만나 니은도 ㄹ 변신!', clueEn: 'Liquid ㄹ doubles ㄴ!', answerNum: 3 },
  { key: '설날', clueKo: 'ㄹ 뒤 니은이 스프링 ㄹ 변신!', clueEn: 'ㄹ bounces ㄴ to [ㄹ]!', answerNum: 4 },
  { key: '같이', clueKo: 'ㅌ+이 카메라 찰칵 → 치!', clueEn: 'ㅌ+이 becomes [치]!', answerNum: 5 },
  { key: '좋아', clueKo: 'ㅎ 비눗방울 뽕! 투명 탈락!', clueEn: 'ㅎ bubble pops silently!', answerNum: 6 },
];

const MATCH_RIGHT_ORDER: Phonology2Key[] = ['연락', '국물', '같이', '입니다', '좋아', '설날'];

const EXTRA_QUIZ_12 = [
  { word: '감사합니다', sound: '감사함니다', rule: 'ㅂ→ㅁ 비음화', meaning: 'Thank you!', color: '#0F766E' },
  { word: '한국말', sound: '한궁말', rule: 'ㄱ→ㅇ 비음화', meaning: 'Korean language', color: '#0D9488' },
  { word: '끝나다', sound: '끈나다', rule: 'ㄷ→ㄴ 비음화', meaning: 'To finish', color: '#14B8A6' },
  { word: '대통령', sound: '대통녕', rule: 'ㅇ+ㄹ→ㄴ', meaning: 'President', color: '#059669' },
  { word: '종로', sound: '종노', rule: 'ㅇ+ㄹ→ㄴ', meaning: 'Jongno (Seoul)', color: '#10B981' },
  { word: '신라', sound: '실라', rule: 'ㄴ+ㄹ→ㄹㄹ', meaning: 'Silla Kingdom', color: '#0284C7' },
  { word: '일년', sound: '일련', rule: 'ㄹ+ㄴ→ㄹㄹ', meaning: '1 year', color: '#0EA5E9' },
  { word: '칼날', sound: '칼랄', rule: 'ㄹ+ㄴ→ㄹㄹ', meaning: 'Knife blade', color: '#0369A1' },
  { word: '해돋이', sound: '해도지', rule: 'ㄷ+이→지', meaning: 'Sunrise', color: '#F43F5E' },
  { word: '붙이다', sound: '부치다', rule: 'ㅌ+이→치', meaning: 'To stick/attach', color: '#E11D48' },
  { word: '좋아요', sound: '조아요', rule: 'ㅎ탈락', meaning: "It's good!", color: '#7C3AED' },
  { word: '많이', sound: '마니', rule: 'ㅎ탈락', meaning: 'A lot!', color: '#9333EA' },
];

export const Phonology2WorksheetView: React.FC<Phonology2WorksheetViewProps> = ({ onClose }) => {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showAnswers, setShowAnswers] = useState(true);

  const page1Items = PHONOLOGY2_ITEMS.slice(0, 6); // 국물~설날 (3x2)
  const page2Items = PHONOLOGY2_ITEMS.slice(6, 10); // 같이~넣어 (2x2)
  const totalPages = 5;

  const speakWord = (text: string) => {
    playCutePop();
    speakKorean(text, 0.9, 1.04);
  };

  const renderCard = (item: Phonology2Item) => {
    const extra = PHONOLOGY2_EXTRAS[item.key];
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
              {extra.lawTag}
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
              seriesNum={9}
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
        title="9. J-발음맨 (비음·유음·구개·ㅎ) 컬러 학습지"
        pageBadge="5쪽 · 비음화·유음화·구개음화·ㅎ탈락"
        subtitle="감사합니다[감사함니다], 같이[가치]! 원어민처럼 부드럽게 말하는 비법!"
        showRomanization={showRomanization}
        onToggleRomanization={() => setShowRomanization((v) => !v)}
        showAnswers={showAnswers}
        onToggleAnswers={() => setShowAnswers((v) => !v)}
        onClose={onClose}
      />

      <div className="max-w-[920px] mx-auto px-3 sm:px-4 pt-4 print:pt-0 print:px-0 flex flex-col gap-6 print:gap-0">
        {/* PAGE 1: COVER + 6 CARDS (비음화 4 + 유음화 2) */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetCoverHeader
            title="9. J-발음맨 (비음·유음·구개·ㅎ) · Smooth Native Sound Secrets!"
            subtitle="비음화(국물→궁물) · 유음화(연락→열락) · 구개음화(같이→가치) · ㅎ탈락(좋아→조아)!"
            gradientClass="from-teal-50 via-sky-50 to-purple-50"
            hpLabel="Smoothness:"
            hpIcons="✨ ✨ ✨ ✨ ✨"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            {page1Items.map((item) => renderCard(item))}
          </div>

          <WorksheetFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* PAGE 2: 4 CARDS (구개음화 2 + ㅎ탈락 2) · 2x2 */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2 flex-1 content-start">
            {page2Items.map((item) => renderCard(item))}
          </div>

          <WorksheetFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* PAGE 3: MISSIONS 1 & 2 */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-3 print:gap-2">
          <WorksheetMasthead
            badge="SOUND MISSIONS"
            badgeColorClass="bg-teal-700"
            title="비음·유음·구개음화 연결 & 원어민 발음 변환!"
            scoreTotal={16}
            gradientClass="from-teal-50 via-sky-50 to-purple-50"
          />

          {/* Mission 1 */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                👃 Mission 1. 그림 단서와 실제 발음을 선으로 이어보세요! (Draw a line!)
              </h3>
              <span className="text-[11px] font-extrabold text-teal-700">6 points</span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-6 flex flex-col gap-1.5">
                {MATCH_QUIZ_ITEMS.map((q) => {
                  const item = PHONOLOGY2_ITEMS.find((p) => p.key === q.key)!;
                  const extra = PHONOLOGY2_EXTRAS[q.key];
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
                  const item = PHONOLOGY2_ITEMS.find((p) => p.key === k)!;
                  const extra = PHONOLOGY2_EXTRAS[k];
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
                        <div className="text-[10.5px] font-black text-slate-900">→ [{item.pronunciation}]</div>
                        <div className="text-[8.5px] font-bold text-slate-500 truncate">{extra.lawTag}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mission 2: 10 Core Words Converter */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-3 print:p-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                🎧 Mission 2. 핵심 10단어의 원어민 실제 발음 [ ]를 써 보세요! (Write Smooth Sound!)
              </h3>
              <span className="text-[11px] font-extrabold text-sky-700">10 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-1.5">
              {PHONOLOGY2_ITEMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => speakWord(item.pronunciation)}
                  className="rounded-xl border-2 border-slate-200 bg-slate-50/70 px-2 py-1.5 flex flex-col justify-between gap-1 text-left cursor-pointer hover:border-slate-400"
                >
                  <div>
                    <div className="font-game text-sm text-slate-900">{item.skyLabel}</div>
                    <div className="text-[8px] font-bold text-slate-500 truncate">{item.ruleBadge}</div>
                  </div>
                  <div
                    className="h-6 rounded border-2 border-dashed bg-white flex items-center justify-center font-game text-xs"
                    style={{ borderColor: item.color, color: showAnswers ? item.color : 'transparent' }}
                  >
                    {showAnswers ? `[${item.pronunciation}]` : ''}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <WorksheetFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* PAGE 4: MISSION 3 (12) + 10 CUT-OUTS + CERT + KEY */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2.5 print:gap-1.5">
          <WorksheetMasthead
            badge="NATIVE DRILL & CARDS"
            badgeColorClass="bg-purple-700"
            title="고빈도 회화 12문항 테스트 & 발음맨 2 포카 10장!"
            scoreTotal={12}
            gradientClass="from-purple-50 via-teal-50 to-sky-50"
          />

          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-base text-slate-900 font-normal">
                ✏️ Mission 3. 한국어 회화 1위 표현 12개! 실제 발음 [ ]를 완성하세요!
              </h3>
              <span className="text-[11px] font-extrabold text-purple-700">12 points</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5">
              {EXTRA_QUIZ_12.map((q) => (
                <button
                  key={q.word}
                  type="button"
                  onClick={() => speakWord(q.sound)}
                  className="rounded-xl border-2 bg-white p-1.5 flex items-center justify-between gap-1 text-left cursor-pointer hover:bg-slate-50"
                  style={{ borderColor: q.color }}
                >
                  <div className="min-w-0">
                    <div className="font-game text-sm text-slate-900 truncate">{q.word}</div>
                    <div className="text-[8px] font-bold text-slate-500 truncate">
                      {q.rule} · {q.meaning}
                    </div>
                  </div>
                  <span className="w-12 h-7 rounded border-2 border-dashed bg-slate-50 shrink-0" style={{ borderColor: q.color }} />
                </button>
              ))}
            </div>
          </div>

          {/* 10 Cut-Outs + 2 Rule Cards in 6x2 */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-game text-sm text-slate-900 font-normal">
                ✂️ 오려 쓰는 발음맨 2 포카 10장! (Cut-Out Smooth Sound Cards)
              </h3>
              <span className="text-[9.5px] font-bold text-slate-500">Tap any card to listen!</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 print:grid-cols-6 gap-1">
              {PHONOLOGY2_ITEMS.map((item) => {
                const extra = PHONOLOGY2_EXTRAS[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => speakWord(item.pronunciation)}
                    className="rounded-lg border-2 border-dashed p-1.5 flex flex-col items-center text-center cursor-pointer"
                    style={{ borderColor: item.color, backgroundColor: extra.pastelBg }}
                  >
                    <span className="text-[7.5px] font-black text-white px-1 rounded" style={{ backgroundColor: item.color }}>
                      {extra.lawTag}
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
              <div className="col-span-2 rounded-lg border-2 border-slate-900 bg-slate-900 text-white p-1.5 flex flex-col justify-center text-center">
                <div className="font-game text-xs text-amber-300">👃 비음화 황금 공식</div>
                <div className="text-[8.5px] font-black">ㄱ·ㄷ·ㅂ + ㄴ/ㅁ ➔ ㅇ·ㄴ·ㅁ!</div>
                <div className="text-[7.5px] text-slate-300">감사합니다 = [감사함니다]!</div>
              </div>
            </div>
          </div>

          <WorksheetCertificate
            badge="🏆 NATIVE SOUND MASTER STAGE 2"
            title="I Speak Smooth Korean Like a Native!"
            subtitle="비음화·유음화·구개음화(같이→가치)·ㅎ탈락 10대 규칙 정복!"
            gradientClass="from-teal-50 via-sky-50 to-purple-50"
            accentTextClass="text-teal-700"
            activeChar="ㅎ"
          />

          {showAnswers && (
            <WorksheetAnswerKey
              mission1="1→국물 · 2→입니다 · 3→연락 · 4→설날 · 5→같이 · 6→좋아"
              mission2="[궁물] · [단는다] · [임니다] · [강능] · [열락] · [설랄] · [가치] · [구지] · [조아] · [너어]"
              mission3="[감사함니다] · [한궁말] · [끈나다] · [대통녕] · [종노] · [실라] · [일련] · [칼랄] · [해도지] · [부치다] · [조아요] · [마니]"
            />
          )}

          <WorksheetFooter pageNum={4} totalPages={totalPages} />
        </section>

        {/* PAGE 5: ULTIMATE 1-PAGE MASTER SHEET */}
        <section className="worksheet-page bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-5 sm:min-h-[278mm] print:min-h-0 flex flex-col gap-2 print:gap-1.5">
          <WorksheetMasterHeader
            badge="비음 · 유음 · 구개음 · ㅎ탈락"
            title="한 장으로 끝내는 음운변동 2단계 총정리 & 원어민 발음 비법!"
            gradientClass="from-teal-50 via-sky-50 to-purple-50"
          />

          {/* 10 Compact Cards + 2 Cheat Tiles = 4x3 Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 print:gap-1">
            {PHONOLOGY2_ITEMS.map((item) => {
              const extra = PHONOLOGY2_EXTRAS[item.key];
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
                      <span className="text-[7px] font-black text-slate-500">{extra.lawTag}</span>
                      <span className="font-game text-base print:text-sm leading-tight text-slate-900">
                        {item.skyLabel}
                      </span>
                      <span className="text-[9px] font-black leading-none mt-0.5" style={{ color: item.color }}>
                        [{item.pronunciation}]
                      </span>
                    </div>
                    <div className="col-span-7 flex flex-col justify-between">
                      <ComicConceptScene
                        seriesNum={9}
                        itemKey={item.key}
                        color={item.color}
                        pastelBg={extra.pastelBg}
                        sfx={extra.sfx}
                        ruleArrow={{ from: extra.fromParts, to: `[${item.pronunciation}]` }}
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

            {/* 2 Chant Summary Slots */}
            <button
              type="button"
              onClick={() => speakWord('궁물 단는다 임니다 강능 열락 설랄 가치 구지 조아 너어')}
              className="col-span-2 rounded-xl border-2 border-slate-900 bg-slate-900 text-white p-2 flex flex-col justify-between text-left cursor-pointer"
            >
              <div className="text-[9.5px] font-black text-amber-300">
                🎵 원어민 4대 법칙 마법 주문 (Tap to Hear All 10!)
              </div>
              <div className="font-game text-xs sm:text-sm text-white leading-snug">
                궁물 · 임니다 · 열락 · 설랄 · 가치 · 구지 · 조아!
              </div>
              <div className="text-[8px] font-bold text-slate-300">
                Notice: Korean changes hard stops into soft nose/liquid sounds so your tongue glides effortlessly!
              </div>
            </button>
          </div>

          {/* Expert Foreign-Learner Guide (2x2) */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
            <div className="rounded-xl border-2 border-slate-900 bg-teal-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                1️⃣ 왜 &ldquo;감사합니다&rdquo;가 [감사함니다]로 들릴까요? (비음화!)
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Nasal sounds <strong>ㄴ·ㅁ</strong> are magnets! When a stop (<strong>ㄱ·ㄷ·ㅂ</strong>) stands right before ㄴ/ㅁ,
                the stop softens at the <em>same spot in your mouth</em>:
                <strong> ㄱ→ㅇ</strong> (국물 [궁물]), <strong>ㄷ→ㄴ</strong> (닫는다 [단는다]), <strong>ㅂ→ㅁ</strong> (입니다 [임니다])!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-sky-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                2️⃣ ㄴ과 ㄹ이 만나면 무조건 [ㄹㄹ]! (강릉은 예외!)
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                • <strong>ㄴ+ㄹ</strong> OR <strong>ㄹ+ㄴ</strong> ➔ BOTH turn into double soft L <strong>[ㄹㄹ]</strong>: <strong>연락 [열락], 설날 [설랄], 신라 [실라]</strong>!<br />
                • Watch out for <strong>ㅇ/ㅁ + ㄹ</strong>: here ㅇ/ㅁ wins, turning ㄹ into <strong>[ㄴ]</strong>: <strong>강릉 [강능], 대통령 [대통녕]</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-rose-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                3️⃣ 절대 금지: &ldquo;가티(ga-ti)&rdquo; ❌ → 무조건 &ldquo;가치(ga-chi)&rdquo; ⭕!
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                When final <strong>ㄷ</strong> or <strong>ㅌ</strong> meets the vowel <strong>이</strong> (or 히),
                it NEVER sounds like <em>&ldquo;di / ti&rdquo;</em>! Always slide straight into <strong>[지 / 치]</strong>:
                <strong> 같이 = [가치]</strong>, <strong>굳이 = [구지]</strong>, <strong>해돋이 = [해도지]</strong>!
              </p>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-purple-50/70 p-2 print:p-1.5 flex flex-col justify-between gap-1">
              <span className="text-[10.5px] font-black text-slate-900">
                4️⃣ 모음 사이의 ㅎ은 100% 투명인간! (좋아→[조아])
              </span>
              <p className="text-[9px] font-bold text-slate-700 leading-snug">
                Never try to breathe an H sound in the middle of <strong>좋아, 좋아요, 많이, 넣어</strong>!
                Final <strong>ㅎ</strong> disappears completely before vowels → say <strong className="text-purple-800">[조아], [조아요], [마니], [너어]</strong> smoothly!
              </p>
            </div>
          </div>

          <WorksheetFooter pageNum={5} totalPages={totalPages} />
        </section>
      </div>
    </div>
  );
};
