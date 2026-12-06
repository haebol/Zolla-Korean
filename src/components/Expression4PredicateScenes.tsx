import React from 'react';
import {
  Expr4SlotId,
  Expression4Item,
  Expression4PredicateId,
  Expression4PredicateSpec,
} from '../constants/expressionPredicates4';
import type { JollamanCornerIcon } from './JollamanFlashcardCard';
import { JollamanCharacterSvg } from './JollamanSprites';
import { BuddyJollamanSvg } from './JollamanSprites3';
import { STAGE_GROUND_Y } from './ExpressionPredicateScenes';

/**
 * Concise bilingual English glosses shown inside left speech bubbles for all 9 Series-19 predicates.
 */
export const PREDICATE4_SHORT_EN: Record<
  Expression4PredicateId,
  Partial<Record<Expr4SlotId, string>>
> = {
  utda: {
    but: 'Laugh, but',
    or: 'Laugh or',
    then: 'Laugh, then',
    formal: 'Laughs (frm)',
    reason_fin: 'Cuz laughs',
    confirm_fin: 'Laughs, see!',
    guess_fin: 'Will laugh',
    noun_tr: 'Smiling (n.)',
    adj_tr: 'Smiling (adj)',
    adv_tr: 'Make laugh',
  },
  ulda: {
    but: 'Cries, but',
    or: 'Cry or',
    then: 'Cried, then',
    formal: 'Cries (frm)',
    reason_fin: 'Cuz cries',
    confirm_fin: 'Crying, see!',
    guess_fin: 'Might cry',
    noun_tr: 'Crying (n.)',
    adj_tr: 'Crying (adj)',
    adv_tr: 'Make cry',
  },
  chatda: {
    but: 'Seek, but',
    or: 'Find or',
    then: 'Found, then',
    formal: 'Finds (frm)',
    reason_fin: 'Cuz seeking',
    confirm_fin: 'Seeking, see!',
    guess_fin: 'Will find',
    noun_tr: 'Finding (n.)',
    adj_tr: 'Seeking (adj)',
    adv_tr: 'Help find',
  },
  ssitda: {
    but: 'Wash, but',
    or: 'Wash or',
    then: 'Washed, then',
    formal: 'Washes (frm)',
    reason_fin: 'Cuz washing',
    confirm_fin: 'Washes, see!',
    guess_fin: 'Will wash',
    noun_tr: 'Washing (n.)',
    adj_tr: 'Washing (adj)',
    adv_tr: 'Let wash',
  },
  gochida: {
    but: 'Fixes, but',
    or: 'Fix or',
    then: 'Fixed, then',
    formal: 'Fixes (frm)',
    reason_fin: 'Cuz fixes',
    confirm_fin: 'Fixes, see!',
    guess_fin: 'Will fix',
    noun_tr: 'Fixing (n.)',
    adj_tr: 'Fixing (adj)',
    adv_tr: 'Help fix',
  },
  swida: {
    but: 'Rests, but',
    or: 'Rest or',
    then: 'Rested, then',
    formal: 'Rests (frm)',
    reason_fin: 'Cuz resting',
    confirm_fin: 'Off today!',
    guess_fin: 'Will rest',
    noun_tr: 'Resting (n.)',
    adj_tr: 'Break / off',
    adv_tr: 'Let rest',
  },
  keuda: {
    but: 'Big, but',
    or: 'Big or',
    then: 'Big, then',
    formal: 'Is big (frm)',
    reason_fin: 'Cuz it’s big',
    confirm_fin: 'So big, see!',
    guess_fin: 'Must be big',
    noun_tr: 'Size (n.)',
    adj_tr: 'Big (adj)',
    adv_tr: 'Loudly / Big',
  },
  bappeuda: {
    but: 'Busy, but',
    or: 'Busy or',
    then: 'Busy, then',
    formal: 'Busy (frm)',
    reason_fin: 'Cuz busy',
    confirm_fin: 'Busy, right!',
    guess_fin: 'Must be busy',
    noun_tr: 'Being busy',
    adj_tr: 'Busy (adj)',
    adv_tr: 'Busily (adv.)',
  },
  chupda: {
    but: 'Cold, but',
    or: 'Cold or',
    then: 'Cold, then',
    formal: 'Is cold (frm)',
    reason_fin: 'Cuz cold',
    confirm_fin: 'Cold, right!',
    guess_fin: 'Must be cold',
    noun_tr: 'Being cold',
    adj_tr: 'Cold (adj)',
    adv_tr: 'Coldly (adv.)',
  },
};

export function getPredicate4ShortEn(
  id: Expression4PredicateId,
  slotId: Expr4SlotId
): string | undefined {
  return PREDICATE4_SHORT_EN[id]?.[slotId];
}

/**
 * Character acting as a balancing scale for '-지만' ('but' contrast)!
 */
export const ContrastBalanceJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
}> = ({ walkTime, callout }) => {
  const tilt = Math.sin(walkTime * 5.5) * 8;
  const bubbleW = Math.max(96, Math.min(152, callout.length * 10 + 22));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-5" y1="14" x2="-9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-8" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />

      {/* Arms stretched out tilting like a balance scale */}
      <g transform={`rotate(${tilt}, 0, -10)`}>
        <line x1="0" y1="-10" x2="-28" y2="-10" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
        <circle cx="-30" cy="-10" r="6" fill="#FEE2E2" stroke="#E11D48" strokeWidth="2.2" />
        <text x="-30" y="-6.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#BE123C">A</text>

        <line x1="0" y1="-10" x2="28" y2="-10" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
        <circle cx="30" cy="-10" r="6" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <text x="30" y="-6.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#1D4ED8">B</text>
      </g>

      <g transform="translate(0, -35)">
        <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        <path d="M-2 -16 Q3 -23 7 -17" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="-5" cy="-1" r="2.5" fill="#0F172A" />
        <path d="M3 -2 Q6 -5 9 -2" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M-4 6 Q0 4 5 7" fill="none" stroke="#E11D48" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      <g transform="translate(0, -68)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#BE123C">
          {callout}
        </text>
      </g>
    </g>
  );
};

/**
 * Character pointing left and right for '-거나' ('or' choice)!
 */
export const ChoiceForkJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
}> = ({ walkTime, callout }) => {
  const lean = Math.sin(walkTime * 6) * 5;
  const bubbleW = Math.max(96, Math.min(150, callout.length * 10 + 22));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-5" y1="14" x2="-9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-8" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <g transform={`rotate(${lean}, 0, 14)`}>
        <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
        <path d="M-2 -10 L-24 -18" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
        <circle cx="-26" cy="-19" r="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
        <path d="M2 -10 L24 -18" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
        <circle cx="26" cy="-19" r="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />

        <g transform="translate(0, -35)">
          <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
          <path d="M-2 -16 Q3 -23 7 -17" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-5" cy="-1" r="2.5" fill="#0F172A" />
          <circle cx="5" cy="-1" r="2.5" fill="#0F172A" />
          <ellipse cx="0" cy="6.5" rx="3.2" ry="3.2" fill="#0284C7" />
        </g>
      </g>

      <g transform="translate(0, -68)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#0369A1">
          {callout}
        </text>
      </g>
    </g>
  );
};

/**
 * News-anchor microphone pose for '-습니다 / -ㅂ니다' ('formal' sentence-final ending)!
 */
export const FormalSaluteMicJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
}> = ({ walkTime, callout }) => {
  const nod = Math.sin(walkTime * 6.5) * 2.5;
  const bubbleW = Math.max(98, Math.min(156, callout.length * 10 + 22));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-5" y1="14" x2="-7" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-7" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="8" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="9" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
      {/* Tiny formal bow-tie */}
      <polygon points="-8,-13 0,-10 -8,-7" fill="#4F46E5" />
      <polygon points="8,-13 0,-10 8,-7" fill="#4F46E5" />

      <path d="M-2 -10 L-14 4 L-6 12" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="-6" cy="12" r="3.6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

      {/* Right hand holding a broadcast microphone */}
      <path d="M2 -10 L18 -4 L22 -18" fill="none" stroke="#0F172A" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="22" y1="-16" x2="22" y2="-28" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="22" cy="-31" r="6" fill="#4F46E5" stroke="#0F172A" strokeWidth="2" />

      <g transform={`translate(0, ${-35 + nod * 0.4})`}>
        <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        <path d="M-2 -16 Q3 -23 7 -17" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="-5" cy="-1" r="2.4" fill="#0F172A" />
        <circle cx="5" cy="-1" r="2.4" fill="#0F172A" />
        <path d="M-5 5 Q0 10 5 5" fill="none" stroke="#4F46E5" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      <g transform="translate(0, -68)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#3730A3">
          {callout}
        </text>
      </g>
    </g>
  );
};

/**
 * Lightbulb / reasoning pose for '-거든요' ('reason_fin') & '-겠어요' ('guess_fin')!
 */
export const ThinkReasonJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
  accentColor: string;
  bgColor: string;
  icon: string;
}> = ({ walkTime, callout, accentColor, bgColor, icon }) => {
  const bob = Math.sin(walkTime * 5.2) * 3;
  const bubbleW = Math.max(96, Math.min(152, callout.length * 10 + 22));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-5" y1="14" x2="-9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-8" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
      {/* Left arm on hip, right finger raised with an insight icon */}
      <path d="M-2 -10 L-16 2 L-8 10" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="-8" cy="10" r="3.6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <path d="M2 -10 L18 -14 L22 -28" fill="none" stroke="#0F172A" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22" cy="-30" r="4" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.2" />
      <text x="34" y={-36 + bob} textAnchor="middle" fontSize="18">{icon}</text>

      <g transform="translate(0, -35)">
        <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        <path d="M-2 -16 Q3 -23 7 -17" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="-5" cy="-1" r="2.5" fill="#0F172A" />
        <circle cx="5" cy="-1" r="2.5" fill="#0F172A" />
        <path d="M-4 6 Q0 10 5 5" fill="none" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" />
      </g>

      <g transform="translate(0, -68)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill={bgColor} stroke={accentColor} strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill={accentColor}>
          {callout}
        </text>
      </g>
    </g>
  );
};

/**
 * Magic-wand transforming pose for 문장 변형 ('-기' 명사형 · '-는/-ㄴ' 명사 꾸미기 · '-게' 부사형)!
 */
export const TransformWizardJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
  accentColor: string;
  bgColor: string;
  wandEmoji: string;
}> = ({ walkTime, callout, accentColor, bgColor, wandEmoji }) => {
  const wave = Math.sin(walkTime * 7.5) * 6;
  const bubbleW = Math.max(96, Math.min(156, callout.length * 10 + 22));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-5" y1="14" x2="-9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-8" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
      <path d="M-2 -10 L-18 -2" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
      <circle cx="-19" cy="-1" r="3.6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

      {/* Magic transforming wand */}
      <line x1="2" y1="-10" x2="26" y2={-22 + wave * 0.5} stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
      <line x1="26" y1={-22 + wave * 0.5} x2="42" y2={-36 + wave} stroke={accentColor} strokeWidth="3.5" strokeLinecap="round" />
      <text x="46" y={-34 + wave} textAnchor="middle" fontSize="18">{wandEmoji}</text>

      <g transform="translate(0, -35)">
        <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        {/* Star wizard headband */}
        <rect x="-14" y="-11" width="28" height="5" rx="2" fill={accentColor} />
        <circle cx="-5" cy="-1" r="2.5" fill="#0F172A" />
        <circle cx="5" cy="-1" r="2.5" fill="#0F172A" />
        <path d="M-5 5 Q0 10 5 5" fill="none" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" />
      </g>

      <g transform="translate(0, -68)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill={bgColor} stroke={accentColor} strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill={accentColor}>
          {callout}
        </text>
      </g>
    </g>
  );
};

interface Pred4SceneMeta {
  butA: string;
  butB: string;
  orA: string;
  orB: string;
  thenA: string;
  thenB: string;
  formalHeadline: string;
  reasonBecause: string;
  confirmFact: string;
  guessOutcome: string;
  nounLabel: string;
  adjPhrase: string;
  adjEmoji: string;
  advPhrase: string;
}

const PRED4_SCENE_META: Record<Expression4PredicateId, Pred4SceneMeta> = {
  utda: {
    butA: '겉은 웃음 😊',
    butB: '속은 떨림 💓',
    orA: '하하 웃거나 😊',
    orB: '노래하거나 🎵',
    thenA: '실컷 웃다가 😂',
    thenB: '배가 아픔 🤭',
    formalHeadline: '활짝 웃습니다 🎙️',
    reasonBecause: '강아지가 귀여워서!',
    confirmFact: '같이 웃고 있잖아요!',
    guessOutcome: '엄마가 웃겠어요!',
    nounLabel: '매일 웃기 연습! 📦',
    adjPhrase: '웃는 인형 🧸',
    adjEmoji: '🧸',
    advPhrase: '모두를 웃게! ✨',
  },
  ulda: {
    butA: '지금 울지만 😭',
    butB: '금방 웃음 🌈',
    orA: '엉엉 울거나 😭',
    orB: '보채거나 🍼',
    thenA: '슬퍼 울다가 😢',
    thenB: '사탕에 방긋 🍭',
    formalHeadline: '꼬끼오 웁니다 🐓',
    reasonBecause: '양파가 매워서!',
    confirmFact: '동생이 울잖아요!',
    guessOutcome: '다들 울겠어요!',
    nounLabel: '영화 보면 울기 쉬움 📦',
    adjPhrase: '우는 아기 👶',
    adjEmoji: '👶',
    advPhrase: '친구를 울게! ✨',
  },
  chatda: {
    butA: '열쇠 찾지만 🔍',
    butB: '아직 안 보임 ❓',
    orA: '사전 찾거나 📖',
    orB: '선생님 질문 🙋',
    thenA: '안경 찾다가 👓',
    thenB: '내 머리 위에! 💡',
    formalHeadline: '단서를 찾습니다 🕵️',
    reasonBecause: '소풍 가방 찾아서!',
    confirmFact: '장난감 찾잖아요!',
    guessOutcome: '금방 찾겠어요!',
    nounLabel: '공원 보물 찾기! 📦',
    adjPhrase: '찾는 열쇠 🔑',
    adjEmoji: '🔑',
    advPhrase: '쉽게 찾게! ✨',
  },
  ssitda: {
    butA: '찬물 씻지만 💧',
    butB: '정신 번쩍! ✨',
    orA: '손 씻거나 🧼',
    orB: '소독제 쓱쓱 🧴',
    thenA: '접시 씻다가 🍽️',
    thenB: '코에 거품 톡 🫧',
    formalHeadline: '손을 씻습니다 🧼',
    reasonBecause: '땀이 많이 나서!',
    confirmFact: '고양이도 씻잖아요!',
    guessOutcome: '바로 씻겠어요!',
    nounLabel: '30초 손 씻기! 📦',
    adjPhrase: '손 씻는 습관 🧼',
    adjEmoji: '🧼',
    advPhrase: '스스로 씻게! ✨',
  },
  gochida: {
    butA: '로봇 고치지만 🤖',
    butB: '부품 부족! 🔩',
    orA: '직접 고치거나 🔧',
    orB: '새로 바꾸거나 🆕',
    thenA: '시계 고치다가 ⌚',
    thenB: '작은 나사 발견 🔍',
    formalHeadline: '척척 고칩니다 🛠️',
    reasonBecause: '할아버지 금손!',
    confirmFact: '우산도 고치잖아요!',
    guessOutcome: '습관 고치겠어요!',
    nounLabel: '설명서로 고치기! 📦',
    adjPhrase: '고치는 박사 🤖',
    adjEmoji: '🤖',
    advPhrase: '스스로 고치게! ✨',
  },
  swida: {
    butA: '몸은 쉬지만 🛋️',
    butB: '마음은 여행 ✈️',
    orA: '집에서 쉬거나 🏠',
    orB: '영화 보거나 🎬',
    thenA: '잠깐 쉬다가 ☕',
    thenB: '다시 정상 출발 ⛰️',
    formalHeadline: '오늘 쉽니다 🪧',
    reasonBecause: '어제 야근해서!',
    confirmFact: '내일 공휴일 쉬잖아요!',
    guessOutcome: '다리 아파 쉬겠어요!',
    nounLabel: '숲속에서 쉬기! 📦',
    adjPhrase: '쉬는 시간 ☕',
    adjEmoji: '☕',
    advPhrase: '편하게 쉬게! ✨',
  },
  keuda: {
    butA: '덩치는 크지만 🐘',
    butB: '마음은 순함 💛',
    orA: '너무 크거나 📏',
    orB: '너무 작거나 🤏',
    thenA: '소리가 크다가 📢',
    thenB: '점점 작아짐 🤫',
    formalHeadline: '엄청 큽니다 🍉',
    reasonBecause: '상자가 아주 커서!',
    confirmFact: '운동장 크잖아요!',
    guessOutcome: '아빠 신발 크겠어요!',
    nounLabel: '옷·모자 크기(Size)! 📦',
    adjPhrase: '큰 코끼리 🐘',
    adjEmoji: '🐘',
    advPhrase: '목소리 크게! ✨',
  },
  bappeuda: {
    butA: '평일 바쁘지만 ⏰',
    butB: '가족과 식사 🍚',
    orA: '많이 바쁘거나 📋',
    orB: '피곤하거나 🥱',
    thenA: '오전 바쁘다가 🏃',
    thenB: '오후 한가함 ☕',
    formalHeadline: '요즘 바쁩니다 📊',
    reasonBecause: '발표 준비 때문에!',
    confirmFact: '아침엔 바쁘잖아요!',
    guessOutcome: '오늘 바쁘겠어요!',
    nounLabel: '연말엔 바쁘기 마련 📦',
    adjPhrase: '바쁜 아침 🏃',
    adjEmoji: '🏃',
    advPhrase: '바쁘게 움직여요! ✨',
  },
  chupda: {
    butA: '밖은 춥지만 🥶',
    butB: '햇빛 따뜻 ☀️',
    orA: '많이 춥거나 🌬️',
    orB: '눈이 오면 ❄️',
    thenA: '아침 춥다가 🧊',
    thenB: '낮엔 봄날씨 🌸',
    formalHeadline: '영하로 춥습니다 🌡️',
    reasonBecause: '밤바람이 차서!',
    confirmFact: '바람 들어와 춥잖아요!',
    guessOutcome: '반팔이라 춥겠어요!',
    nounLabel: '산 정상은 춥기 쉬움 📦',
    adjPhrase: '추운 겨울 ❄️',
    adjEmoji: '❄️',
    advPhrase: '춥게 입지 마요! ✨',
  },
};

export function getPred4BuddyCallout(predId: Expression4PredicateId): string {
  switch (predId) {
    case 'utda':
      return '활짝 웃잖아요! 😊';
    case 'ulda':
      return '지금 울잖아요! 😭';
    case 'chatda':
      return '열심히 찾잖아요! 🔍';
    case 'ssitda':
      return '깨끗이 씻잖아요! 🧼';
    case 'gochida':
      return '아주 잘 고치잖아요! 🔧';
    case 'swida':
      return '공휴일 쉬잖아요! 🛋️';
    case 'keuda':
      return '정말 크잖아요! 🐘';
    case 'bappeuda':
      return '다들 바쁘잖아요! ⏰';
    case 'chupda':
      return '진짜 춥잖아요! 🥶';
  }
}

/**
 * Meaning-matched situational illustrations for Series 19 ('표현 4') across all 9 predicates × 10 slots.
 */
export const Predicate4SituationPropSvg: React.FC<{
  item: Expression4Item;
  predicate: Expression4PredicateSpec;
  walkTime: number;
  actionT: number;
  aftermathT: number;
  isComplete: boolean;
}> = ({ item, predicate, walkTime, actionT, aftermathT, isComplete }) => {
  const id = predicate.id;
  const meta = PRED4_SCENE_META[id];
  const pulse = 1 + Math.sin(walkTime * 5.2) * 0.05;
  const badgeText = item.propBadge;
  const badgeW = Math.max(134, Math.min(218, badgeText.length * 10.5 + 24));

  switch (item.slotId) {
    case 'but': {
      return (
        <g transform="translate(830, 298)">
          <rect x="-82" y="-40" width="164" height="100" rx="14" fill="#FFF1F2" stroke="#E11D48" strokeWidth="3.8" />
          <rect x="-70" y="-26" width="140" height="26" rx="8" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="2" />
          <text x="0" y="-8" textAnchor="middle" fontSize="12" fontWeight="900" fill="#BE123C">
            {meta.butA}
          </text>
          <text x="0" y="13" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#E11D48">
            ⚖️ 하지만 (-지만)
          </text>
          <rect x="-70" y="22" width="140" height="26" rx="8" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2.2" />
          <text x="0" y="40" textAnchor="middle" fontSize="12" fontWeight="900" fill="#881337">
            {meta.butB}
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FFF1F2" stroke="#E11D48" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#E11D48">{badgeText}</text>
        </g>
      );
    }

    case 'or': {
      return (
        <g transform="translate(830, 298)">
          <rect x="-82" y="-40" width="164" height="100" rx="14" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3.8" />
          <rect x="-70" y="-26" width="140" height="26" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="0" y="-8" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0369A1">
            A: {meta.orA}
          </text>
          <text x="0" y="13" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0284C7">
            🔀 OR (-거나)
          </text>
          <rect x="-70" y="22" width="140" height="26" rx="8" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
          <text x="0" y="40" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0C4A6E">
            B: {meta.orB}
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0284C7">{badgeText}</text>
        </g>
      );
    }

    case 'then': {
      return (
        <g transform="translate(830, 298)">
          <rect x="-82" y="-40" width="164" height="100" rx="14" fill="#FFFBEB" stroke="#D97706" strokeWidth="3.8" />
          <rect x="-70" y="-26" width="140" height="26" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="0" y="-8" textAnchor="middle" fontSize="12" fontWeight="900" fill="#92400E">
            {meta.thenA}
          </text>
          <text x="0" y="13" textAnchor="middle" fontSize="13" fontWeight="900" fill="#D97706">
            🔄 전환! (-다가)
          </text>
          <rect x="-70" y="22" width="140" height="26" rx="8" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2.2" />
          <text x="0" y="40" textAnchor="middle" fontSize="12" fontWeight="900" fill="#78350F">
            {meta.thenB}
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#D97706">{badgeText}</text>
        </g>
      );
    }

    case 'formal': {
      const broadcastRing = isComplete || actionT >= 0.7 || aftermathT > 0.1;
      return (
        <g transform="translate(830, 298)">
          <rect x="-80" y="-40" width="160" height="102" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3.8" />
          <rect x="-66" y="-28" width="132" height="22" rx="6" fill="#4F46E5" />
          <text x="0" y="-13" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#FFFFFF">
            📺 J-NEWS LIVE
          </text>
          <text x="0" y="16" textAnchor="middle" fontSize="13" fontWeight="900" fill="#312E81">
            {meta.formalHeadline}
          </text>
          <text x="0" y="42" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#4338CA">
            {broadcastRing ? '격식 종결 (-습니다/-ㅂ니다) ✔' : '정중한 공식 발표체'}
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#4F46E5">{badgeText}</text>
        </g>
      );
    }

    case 'reason_fin': {
      return (
        <g transform="translate(830, 298)">
          <g transform={`scale(${pulse})`}>
            <rect x="-80" y="-38" width="160" height="98" rx="16" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3.8" />
            <text x="0" y="-2" textAnchor="middle" fontSize="34">💡</text>
            <text x="0" y="26" textAnchor="middle" fontSize="12" fontWeight="900" fill="#5B21B6">
              {meta.reasonBecause}
            </text>
            <text x="0" y="45" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#7C3AED">
              이유·설명 (-거든요)
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#7C3AED">{badgeText}</text>
        </g>
      );
    }

    case 'confirm_fin': {
      const bob = Math.abs(Math.sin(walkTime * 6)) * 8;
      const showBuddy = actionT >= 0.25;
      return (
        <g>
          {showBuddy && (
            <g transform={`translate(778, ${STAGE_GROUND_Y - 52 - bob})`}>
              <ellipse cx="0" cy={52 + bob} rx="17" ry="4.5" fill="#1E293B" opacity="0.2" />
              <g transform="scale(-1, 1)">
                <BuddyJollamanSvg walkTime={walkTime} isWalking={false} hugging={false} />
              </g>
              <g transform="translate(0, -66)">
                <rect x="-56" y="-13" width="112" height="24" rx="12" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2.2" />
                <text x="0" y="3" textAnchor="middle" fontSize="11.2" fontWeight="900" fill="#9D174D">
                  {getPred4BuddyCallout(id)}
                </text>
              </g>
            </g>
          )}
          <g transform="translate(894, 294)">
            <rect x="-56" y="-26" width="112" height="58" rx="14" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3" />
            <text x="0" y="-2" textAnchor="middle" fontSize="11.8" fontWeight="900" fill="#831843">
              {meta.confirmFact}
            </text>
            <text x="0" y="20" textAnchor="middle" fontSize="11" fontWeight="900" fill="#EC4899">
              공감 (-잖아요!)
            </text>
          </g>
          <g transform="translate(830, 182)">
            <rect x={-badgeW / 2} y="-14" width={badgeW} height="28" rx="8" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3" />
            <text x="0" y="4" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#DB2777">{badgeText}</text>
          </g>
        </g>
      );
    }

    case 'guess_fin': {
      return (
        <g transform="translate(830, 298)">
          <g transform={`scale(${pulse})`}>
            <rect x="-80" y="-38" width="160" height="98" rx="16" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3.8" />
            <text x="0" y="-2" textAnchor="middle" fontSize="34">🔮</text>
            <text x="0" y="26" textAnchor="middle" fontSize="12" fontWeight="900" fill="#115E59">
              {meta.guessOutcome}
            </text>
            <text x="0" y="45" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0D9488">
              추측·의지 (-겠어요)
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0D9488">{badgeText}</text>
        </g>
      );
    }

    case 'noun_tr': {
      return (
        <g transform="translate(830, 298)">
          <rect x="-80" y="-40" width="160" height="100" rx="14" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3.8" />
          <rect x="-62" y="-26" width="124" height="24" rx="8" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2" />
          <text x="0" y="-10" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#9A3412">
            📦 명사 변신! (-기)
          </text>
          <text x="0" y="18" textAnchor="middle" fontSize="13" fontWeight="900" fill="#7C2D12">
            {meta.nounLabel}
          </text>
          <text x="0" y="44" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#EA580C">
            명사 변신 (-기)
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#EA580C">{badgeText}</text>
        </g>
      );
    }

    case 'adj_tr': {
      const modEndLabel = predicate.partOfSpeech === '형용사' ? '-ㄴ' : '-는';
      return (
        <g transform="translate(830, 298)">
          <g transform={`scale(${pulse})`}>
            <rect x="-80" y="-40" width="160" height="100" rx="16" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3.8" />
            <text x="0" y="-2" textAnchor="middle" fontSize="34">{meta.adjEmoji}</text>
            <text x="0" y="26" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E40AF">
              {meta.adjPhrase}
            </text>
            <text x="0" y="45" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#2563EB">
              명사 꾸미기 ({modEndLabel})
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#2563EB">{badgeText}</text>
        </g>
      );
    }

    case 'adv_tr': {
      return (
        <g transform="translate(830, 298)">
          <g transform={`scale(${pulse})`}>
            <rect x="-80" y="-38" width="160" height="98" rx="16" fill="#F0FDF4" stroke="#16A34A" strokeWidth="3.8" />
            <text x="0" y="-2" textAnchor="middle" fontSize="32">✨🦋</text>
            <text x="0" y="26" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#14532D">
              {meta.advPhrase}
            </text>
            <text x="0" y="45" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#16A34A">
              부사 변신 (-게)
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F0FDF4" stroke="#16A34A" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#15803D">{badgeText}</text>
        </g>
      );
    }
  }
};

export function getPredicate4CornerIcon(
  predicate: Expression4PredicateSpec,
  slotId: Expr4SlotId,
  walkTime: number
): JollamanCornerIcon | null {
  const meta = PRED4_SCENE_META[predicate.id];
  switch (slotId) {
    case 'but':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#FFF1F2" stroke="#E11D48" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">⚖️</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#BE123C">대조 (-지만)</text>
          </g>
        ),
      };
    case 'or':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">🔀</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#0369A1">선택 (-거나)</text>
          </g>
        ),
      };
    case 'then':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#FFFBEB" stroke="#D97706" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">🔄</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#92400E">전환 (-다가)</text>
          </g>
        ),
      };
    case 'formal':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">🎙️</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11.2" fontWeight="900" fill="#3730A3">{meta.formalHeadline}</text>
          </g>
        ),
      };
    case 'reason_fin':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">💡</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#5B21B6">이유 (-거든요)</text>
          </g>
        ),
      };
    case 'confirm_fin':
      return {
        viewBox: '-58 -62 116 118',
        svg: (
          <g>
            <g transform="translate(-18, 0) scale(0.75)">
              <JollamanCharacterSvg
                faceMode="happy"
                isWalking={false}
                legSwing={0}
                armSwing={0}
                walkTime={walkTime}
                activeChar={predicate.stem.slice(0, 1)}
              />
            </g>
            <g transform="translate(20, 0) scale(0.75)">
              <BuddyJollamanSvg walkTime={walkTime} isWalking={false} hugging={false} />
            </g>
          </g>
        ),
      };
    case 'guess_fin':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">🔮</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#115E59">추측 (-겠어요)</text>
          </g>
        ),
      };
    case 'noun_tr':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">📦</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#9A3412">명사형 (-기)</text>
          </g>
        ),
      };
    case 'adj_tr':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">{meta.adjEmoji}</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1E40AF">{meta.adjPhrase}</text>
          </g>
        ),
      };
    case 'adv_tr':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#F0FDF4" stroke="#16A34A" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">✨</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#15803D">부사형 (-게)</text>
          </g>
        ),
      };
  }
}
