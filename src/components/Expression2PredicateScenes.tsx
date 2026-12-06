import React from 'react';
import {
  Expr2SlotId,
  Expression2Item,
  Expression2PredicateId,
  Expression2PredicateSpec,
} from '../constants/expressionPredicates2';
import type { JollamanCornerIcon } from './JollamanFlashcardCard';
import { CartoonHeartSvg, JollamanCharacterSvg } from './JollamanSprites';
import { BuddyJollamanSvg } from './JollamanSprites3';
import {
  GiantStopHandStampSvg,
  RoyalCrownAndCarpetSvg,
} from './JollamanSprites15';
import { STAGE_GROUND_Y } from './ExpressionPredicateScenes';

/**
 * Concise bilingual English glosses shown inside left speech bubbles for all 9 Series-17 predicates.
 */
export const PREDICATE2_SHORT_EN: Record<
  Expression2PredicateId,
  Partial<Record<Expr2SlotId, string>>
> = {
  mannada: {
    neg_an: "Don't",
    neg_mot: "Can't",
    dont: "Don't!",
    can: 'Can meet',
    cant: 'Cannot',
    try: 'Try',
    must: 'Must',
    may: 'May',
    shall: 'Shall we?',
    context: 'While...',
  },
  sada: {
    neg_an: "Don't",
    neg_mot: "Can't",
    dont: "Don't!",
    can: 'Can buy',
    cant: 'Cannot',
    try: 'Try',
    must: 'Must',
    may: 'May',
    shall: 'Shall we?',
    context: 'While...',
  },
  baeuda: {
    neg_an: "Don't",
    neg_mot: "Can't",
    dont: "Don't!",
    can: 'Can learn',
    cant: 'Cannot',
    try: 'Try',
    must: 'Must',
    may: 'May',
    shall: 'Shall we?',
    context: 'While...',
  },
  ikda: {
    neg_an: "Don't",
    neg_mot: "Can't",
    dont: "Don't!",
    can: 'Can read',
    cant: 'Cannot',
    try: 'Try',
    must: 'Must',
    may: 'May',
    shall: 'Shall we?',
    context: 'While...',
  },
  sseuda: {
    neg_an: "Don't",
    neg_mot: "Can't",
    dont: "Don't!",
    can: 'Can use',
    cant: 'Cannot',
    try: 'Try',
    must: 'Must',
    may: 'May',
    shall: 'Shall we?',
    context: 'While...',
  },
  mandeulda: {
    neg_an: "Don't",
    neg_mot: "Can't",
    dont: "Don't!",
    can: 'Can make',
    cant: 'Cannot',
    try: 'Try',
    must: 'Must',
    may: 'May',
    shall: 'Shall we?',
    context: 'Making...',
  },
  geotda: {
    neg_an: "Don't",
    neg_mot: "Can't",
    dont: "Don't!",
    can: 'Can walk',
    cant: 'Cannot',
    try: 'Try',
    must: 'Must',
    may: 'May',
    shall: 'Shall we?',
    context: 'Walking...',
  },
  nolda: {
    neg_an: "Don't",
    neg_mot: "Can't",
    dont: "Don't!",
    can: 'Can play',
    cant: 'Cannot',
    try: 'Try',
    must: 'Must',
    may: 'May',
    shall: 'Shall we?',
    context: 'Playing...',
  },
  apeuda: {
    neg_an: 'Not sick',
    neg_mot: 'No pain',
    dont: 'Stay well',
    can: 'May hurt',
    cant: 'No way',
    try: 'Looks ill',
    must: 'Must not',
    may: 'Okay if',
    shall: 'Hurt?',
    context: 'Hurts...',
  },
};

export function getPredicate2ShortEn(
  id: Expression2PredicateId,
  slotId: Expr2SlotId
): string | undefined {
  return PREDICATE2_SHORT_EN[id]?.[slotId];
}

/**
 * Character rejecting by choice ('안 ~요'): crossed arms X pose + head shake!
 */
export const RefuseCrossArmsJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
}> = ({ walkTime, callout }) => {
  const shake = Math.sin(walkTime * 15) * 4.5;
  const bubbleW = Math.max(88, Math.min(136, callout.length * 10 + 22));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-6" y1="14" x2="-9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-8" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="6" y1="14" x2="9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <line x1="0" y1="-17" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
      {/* Crossed X arms */}
      <line x1="-15" y1="-12" x2="15" y2="6" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
      <line x1="15" y1="-12" x2="-15" y2="6" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
      <circle cx="-15" cy="6" r="3.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <circle cx="15" cy="6" r="3.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

      {/* Head shaking firmly */}
      <g transform={`translate(${shake}, -35) rotate(${shake * 1.4})`}>
        <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        <path d="M-9 -5 L-3 -2 M9 -5 L3 -2" stroke="#0F172A" strokeWidth="2.3" strokeLinecap="round" />
        <circle cx="-5" cy="0" r="2.1" fill="#0F172A" />
        <circle cx="5" cy="0" r="2.1" fill="#0F172A" />
        <path d="M-6 7 Q0 3 6 7" fill="none" stroke="#E11D48" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      <g transform="translate(0, -68)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="12" fontWeight="900" fill="#BE123C">
          {callout}
        </text>
      </g>
    </g>
  );
};

/**
 * Character warning someone with urgent stop hand ('-지 마세요')!
 */
export const WarningGuardJollamanSvg: React.FC<{
  walkTime: number;
  phrase: string;
  isCareMode?: boolean;
}> = ({ walkTime, phrase, isCareMode = false }) => {
  const pulse = Math.sin(walkTime * 9) * 3;
  const bubbleW = Math.max(96, Math.min(144, phrase.length * 10 + 22));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-5" y1="14" x2="-9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-9" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="11" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
      {/* Left arm on waist */}
      <path d="M-2 -10 L-16 0 L-5 9" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="-5" cy="9" r="3.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

      {/* Right arm thrust forward in STOP palm (or holding heart in care mode) */}
      <line x1="2" y1="-10" x2={26 + pulse} y2="-16" stroke="#0F172A" strokeWidth="4.8" strokeLinecap="round" />
      {isCareMode ? (
        <g transform={`translate(${32 + pulse}, -18) scale(0.72)`}>
          <CartoonHeartSvg size={0.95} color="#EC4899" stroke="#831843" />
        </g>
      ) : (
        <g transform={`translate(${31 + pulse}, -18)`}>
          <rect x="-5" y="-11" width="10" height="19" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.5" />
          <line x1="-1" y1="-7" x2="-1" y2="-1" stroke="#DC2626" strokeWidth="1.6" />
          <line x1="2" y1="-8" x2="2" y2="-1" stroke="#DC2626" strokeWidth="1.6" />
        </g>
      )}

      <g transform="translate(0, -35)">
        <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        <path d="M-2 -16 Q3 -23 7 -17" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
        {isCareMode ? (
          <>
            <path d="M-8 -3 Q-5 -7 -2 -3 M2 -3 Q5 -7 8 -3" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
            <path d="M-5 5 Q0 10 5 5" fill="none" stroke="#EC4899" strokeWidth="2.2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M-8 -5 L-3 -2 M8 -5 L3 -2" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="-4.5" cy="0" r="2.2" fill="#0F172A" />
            <circle cx="4.5" cy="0" r="2.2" fill="#0F172A" />
            <circle cx="0" cy="7.5" r="3.4" fill="#DC2626" stroke="#0F172A" strokeWidth="1.6" />
          </>
        )}
      </g>

      <g transform="translate(8, -68)">
        <rect
          x={-bubbleW / 2}
          y="-13"
          width={bubbleW}
          height="24"
          rx="12"
          fill={isCareMode ? '#FDF2F8' : '#FEF2F2'}
          stroke={isCareMode ? '#EC4899' : '#DC2626'}
          strokeWidth="2.4"
        />
        <text x="0" y="3" textAnchor="middle" fontSize="11.8" fontWeight="900" fill={isCareMode ? '#BE185D' : '#B91C1C'}>
          {phrase}
        </text>
      </g>
    </g>
  );
};

/**
 * Confident superhero flex / cape pose for '-(으)ㄹ 수 있어요' ('can')!
 */
export const PowerFlexJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
  cautious?: boolean;
}> = ({ walkTime, callout, cautious = false }) => {
  const aura = 1 + Math.sin(walkTime * 8) * 0.08;
  const bubbleW = Math.max(92, Math.min(144, callout.length * 10 + 22));
  return (
    <g>
      {/* Power aura */}
      {!cautious && (
        <ellipse
          cx="0"
          cy="-4"
          rx={32 * aura}
          ry={48 * aura}
          fill="#FEF08A"
          opacity="0.32"
        />
      )}
      <ellipse cx="0" cy="50" rx="22" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-6" y1="14" x2="-12" y2="46" stroke="#0F172A" strokeWidth="5.4" strokeLinecap="round" />
      <ellipse cx="-13" cy="48" rx="8.5" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="6" y1="14" x2="12" y2="46" stroke="#0F172A" strokeWidth="5.4" strokeLinecap="round" />
      <ellipse cx="14" cy="48" rx="8.5" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      {/* Fluttering cape for capability */}
      {!cautious && (
        <path
          d={`M-4 -14 Q-28 ${-4 + Math.sin(walkTime * 10) * 5} -34 22 L-6 14 Z`}
          fill="#10B981"
          stroke="#065F46"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}

      <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.6" strokeLinecap="round" />
      {/* Double bicep flex arms! */}
      <path d="M-2 -11 L-18 -14 L-16 -28" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="-16" cy="-30" r="4.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
      <path d="M2 -11 L18 -14 L16 -28" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="-30" r="4.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />

      <g transform="translate(0, -35)">
        <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        <path d="M-2 -16 Q3 -23 7 -17" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
        {cautious ? (
          <>
            <path d="M-8 -4 L-3 -2 M8 -4 L3 -2" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
            <circle cx="-5" cy="0" r="2" fill="#0F172A" />
            <circle cx="5" cy="0" r="2" fill="#0F172A" />
            <path d="M-5 7 Q0 4 5 7" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="-5.5" cy="-1" r="2.4" fill="#0F172A" />
            <circle cx="5.5" cy="-1" r="2.4" fill="#0F172A" />
            <path d="M-6 5 Q0 12 6 5 Z" fill="#EF4444" stroke="#0F172A" strokeWidth="1.7" />
          </>
        )}
      </g>

      <g transform="translate(0, -68)">
        <rect
          x={-bubbleW / 2}
          y="-13"
          width={bubbleW}
          height="24"
          rx="12"
          fill={cautious ? '#FFFBEB' : '#ECFDF5'}
          stroke={cautious ? '#D97706' : '#059669'}
          strokeWidth="2.4"
        />
        <text x="0" y="3" textAnchor="middle" fontSize="11.8" fontWeight="900" fill={cautious ? '#B45309' : '#047857'}>
          {callout}
        </text>
      </g>
    </g>
  );
};

interface Pred2SceneMeta {
  negAnEmoji: string;
  negAnLabel: string;
  negMotEmoji: string;
  negMotReason: string;
  dontTarget: string;
  dontWarn: string;
  canTitle: string;
  canSub: string;
  cantSign: string;
  cantReason: string;
  tryItem: string;
  tryLabel: string;
  mustGoal: string;
  mustCheck: string;
  mayLabel: string;
  shallChoiceA: string;
  shallChoiceB: string;
  contextSetup: string;
  contextTwist: string;
}

const PRED2_SCENE_META: Record<Expression2PredicateId, Pred2SceneMeta> = {
  mannada: {
    negAnEmoji: '☕',
    negAnLabel: '친구 약속 패스!',
    negMotEmoji: '🌧️',
    negMotReason: '폭우 때문에 못 가!',
    dontTarget: '🕶️',
    dontWarn: '위험한 사람 조심!',
    canTitle: '내일 오후 OK!',
    canSub: '다 같이 만나요 📅',
    cantSign: '✈️🌍',
    cantReason: '외국에 있어 불가!',
    tryItem: '🤝',
    tryLabel: '한국인 친구 소개!',
    mustGoal: '선생님 면담',
    mustCheck: '오늘 꼭 만나야 해!',
    mayLabel: '잠깐 만나도 OK!',
    shallChoiceA: '3시?',
    shallChoiceB: '5시?',
    contextSetup: '친구 만나는데',
    contextTwist: '갑자기 소나기! ☔',
  },
  sada: {
    negAnEmoji: '👜',
    negAnLabel: '비싸서 안 사!',
    negMotEmoji: '🏷️',
    negMotReason: '품절이라 못 사!',
    dontTarget: '💸',
    dontWarn: '충동구매 STOP!',
    canTitle: '여기서 득템!',
    canSub: '할인 중 구매 OK 💰',
    cantSign: '🔴 SOLD',
    cantReason: '매진되어 불가!',
    tryItem: '🕶️',
    tryLabel: '한번 써 볼까?',
    mustGoal: '생일 선물 🎁',
    mustCheck: '오늘 꼭 사야 해!',
    mayLabel: '하나 더 사도 OK!',
    shallChoiceA: '빨강?',
    shallChoiceB: '파랑?',
    contextSetup: '선물 사는데',
    contextTwist: '50% 깜짝 할인! 🏷️',
  },
  baeuda: {
    negAnEmoji: '📚',
    negAnLabel: '방학엔 휴식!',
    negMotEmoji: '⏳',
    negMotReason: '시간이 부족해!',
    dontTarget: '🤬',
    dontWarn: '나쁜 말 배우기 금지!',
    canTitle: '한글 마스터!',
    canSub: '쉽게 배울 수 있어 💡',
    cantSign: '🔒 FULL',
    cantReason: '수업 마감 불가!',
    tryItem: '🥋',
    tryLabel: '태권도 체험!',
    mustGoal: '한글 발음 🗣️',
    mustCheck: '매일 배워야 해!',
    mayLabel: '천천히 배워도 OK!',
    shallChoiceA: '한글?',
    shallChoiceB: '요리?',
    contextSetup: '열심히 배우는데',
    contextTwist: '너무 재밌어요! 🤩',
  },
  ikda: {
    negAnEmoji: '📕',
    negAnLabel: '졸릴 땐 안 읽어!',
    negMotEmoji: '🔍',
    negMotReason: '글씨가 너무 작아!',
    dontTarget: '📔',
    dontWarn: '남의 일기 훔쳐보기 금지!',
    canTitle: '술술 읽기 성공!',
    canSub: '한글 책 완독 📖',
    cantSign: '🌑 DARK',
    cantReason: '깜깜해서 불가!',
    tryItem: '📖',
    tryLabel: '베스트셀러 추천!',
    mustGoal: '필독서 과제 📝',
    mustCheck: '오늘 다 읽어야 해!',
    mayLabel: '만화책 읽어도 OK!',
    shallChoiceA: '동화?',
    shallChoiceB: '만화?',
    contextSetup: '소설 읽는데',
    contextTwist: '감동 눈물 주르륵 😢',
  },
  sseuda: {
    negAnEmoji: '🥤',
    negAnLabel: '일회용컵 안 써!',
    negMotEmoji: '🖋️',
    negMotReason: '잉크가 다 떨어졌어!',
    dontTarget: '🧱',
    dontWarn: '벽 낙서 금지!',
    canTitle: '한글 편지 ✍️',
    canSub: '또박또박 쓰기 OK!',
    cantSign: '🔧 ERROR',
    cantReason: '고장나서 불가!',
    tryItem: '✒️',
    tryLabel: '새 노트 첫 필기!',
    mustGoal: '안전모 착용 ⛑️',
    mustCheck: '현장엔 꼭 써야 해!',
    mayLabel: '제 볼펜 써도 OK!',
    shallChoiceA: '검정펜?',
    shallChoiceB: '파랑펜?',
    contextSetup: '보고서 쓰는데',
    contextTwist: '단어 스펠링 헷갈림 ❓',
  },
  mandeulda: {
    negAnEmoji: '🍳',
    negAnLabel: '오늘은 배달! 안 만들어!',
    negMotEmoji: '🥣',
    negMotReason: '재료가 텅 비었어!',
    dontTarget: '🔥',
    dontWarn: '뜨거운 불 혼자 금지!',
    canTitle: '특제 볶음밥! 👨‍🍳',
    canSub: '뚝딱 만들 수 있어!',
    cantSign: '🚫 OVEN',
    cantReason: '오븐 없어 불가!',
    tryItem: '🥣',
    tryLabel: '초간단 김밥 도전!',
    mustGoal: '축하 케이크 🎂',
    mustCheck: '파티용 꼭 만들어야 해!',
    mayLabel: '내 마음대로 만들어도 OK!',
    shallChoiceA: '떡볶이?',
    shallChoiceB: '김밥?',
    contextSetup: '빵을 만드는데',
    contextTwist: '고소한 냄새 진동! 🥐',
  },
  geotda: {
    negAnEmoji: '🚌',
    negAnLabel: '오늘은 버스 타!',
    negMotEmoji: '🩹',
    negMotReason: '발목 삐끗해 못 걸어!',
    dontTarget: '🧊',
    dontWarn: '빙판길 걷기 금지!',
    canTitle: '1시간 완주! 🏃',
    canSub: '씩씩하게 걸을 수 있어!',
    cantSign: '🚧 STOP',
    cantReason: '출입 통제 불가!',
    tryItem: '🌸',
    tryLabel: '한강 꽃길 산책!',
    mustGoal: '매일 만보 👟',
    mustCheck: '건강 위해 30분 걷기!',
    mayLabel: '여기 산책해도 OK!',
    shallChoiceA: '걸을까?',
    shallChoiceB: '버스?',
    contextSetup: '숲길 걷는데',
    contextTwist: '귀여운 다람쥐 등장! 🐿️',
  },
  nolda: {
    negAnEmoji: '🎮',
    negAnLabel: '시험 전날 열공!',
    negMotEmoji: '📝',
    negMotReason: '숙제 산더미라 못 놀아!',
    dontTarget: '🚧',
    dontWarn: '공사장 근처 금지!',
    canTitle: '숙제 끝! 🎡',
    canSub: '신나게 놀 수 있어!',
    cantSign: '🔒 CLOSED',
    cantReason: '문 닫아 불가!',
    tryItem: '🎲',
    tryLabel: '새 보드게임 개시!',
    mustGoal: '야외 활동 ☀️',
    mustCheck: '햇빛 아래 놀아야 해!',
    mayLabel: '장난감 놀아도 OK!',
    shallChoiceA: '보드게임?',
    shallChoiceB: '술래?',
    contextSetup: '신나게 노는데',
    contextTwist: '엄마가 저녁 부름! 📣',
  },
  apeuda: {
    negAnEmoji: '💊',
    negAnLabel: '약 먹고 싹 나음!',
    negMotEmoji: '🩹',
    negMotReason: '안 아파요 (*못❌)',
    dontTarget: '🧣',
    dontWarn: '감기 조심 건강 인사!',
    canTitle: '무리 주의 ⚠️',
    canSub: '피곤하면 아플 수도!',
    cantSign: '🛡️ 100%',
    cantReason: '방패 튼튼! 아플 리 없어!',
    tryItem: '🩺',
    tryLabel: '어디 아파 보여요!',
    mustGoal: '여행 컨디션 ✈️',
    mustCheck: '절대 안 아파야 해!',
    mayLabel: '근육통 금방 풀려 OK!',
    shallChoiceA: '조금?',
    shallChoiceB: '안 아파?',
    contextSetup: '목이 아픈데요',
    contextTwist: '약국에서 약 주세요 💊',
  },
};

export function getPred2BuddyCallout(predId: Expression2PredicateId): string {
  switch (predId) {
    case 'mannada':
      return '몇 시 좋을까? ⏰';
    case 'sada':
      return '이거 어때? 🛍️';
    case 'baeuda':
      return '같이 배울래? 📚';
    case 'ikda':
      return '이 책 볼까? 📖';
    case 'sseuda':
      return '이걸로 쓸까? 🖊️';
    case 'mandeulda':
      return '떡볶이 콜? 🍢';
    case 'geotda':
      return '같이 걸을까? 🚶';
    case 'nolda':
      return '게임 한 판? 🎲';
    case 'apeuda':
      return '괜찮을 거예요! 🩺';
  }
}

/**
 * Meaning-matched situational illustrations for Series 17 ('표현 2') across all 9 predicates × 10 slots.
 */
export const Predicate2SituationPropSvg: React.FC<{
  item: Expression2Item;
  predicate: Expression2PredicateSpec;
  walkTime: number;
  actionT: number;
  aftermathT: number;
  isComplete: boolean;
}> = ({ item, predicate, walkTime, actionT, aftermathT, isComplete }) => {
  const id = predicate.id;
  const meta = PRED2_SCENE_META[id];
  const pulse = 1 + Math.sin(walkTime * 5.2) * 0.05;
  const badgeText = item.propBadge;
  const badgeW = Math.max(128, Math.min(204, badgeText.length * 10.5 + 24));
  const isSickCare = id === 'apeuda';

  switch (item.slotId) {
    case 'neg_an': {
      if (isSickCare) {
        return (
          <g transform="translate(830, 300)">
            <g transform={`scale(${pulse})`}>
              <circle cx="0" cy="-6" r="54" fill="#ECFDF5" stroke="#10B981" strokeWidth="4" />
              <text x="0" y="6" textAnchor="middle" fontSize="38">💊✨</text>
              <text x="0" y="34" textAnchor="middle" fontSize="13" fontWeight="900" fill="#047857">
                {meta.negAnLabel}
              </text>
            </g>
            <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="3" />
            <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#047857">{badgeText}</text>
          </g>
        );
      }
      return (
        <g transform="translate(830, 302)">
          <rect x="-72" y="-38" width="144" height="98" rx="14" fill="#FFF1F2" stroke="#E11D48" strokeWidth="3.5" />
          <text x="0" y="8" textAnchor="middle" fontSize="42">{meta.negAnEmoji}</text>
          <text x="0" y="42" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#BE123C">{meta.negAnLabel}</text>
          {/* Crisp red X slash over temptation */}
          {(isComplete || actionT >= 0.56) && (
            <g stroke="#E11D48" strokeWidth="6" strokeLinecap="round" opacity="0.9">
              <line x1="-28" y1="-26" x2="28" y2="20" />
              <line x1="28" y1="-26" x2="-28" y2="20" />
            </g>
          )}
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FFF1F2" stroke="#E11D48" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#E11D48">{badgeText}</text>
        </g>
      );
    }

    case 'neg_mot': {
      if (isSickCare) {
        return (
          <g transform="translate(830, 300)">
            <rect x="-76" y="-42" width="152" height="102" rx="16" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3.5" />
            <text x="0" y="4" textAnchor="middle" fontSize="40">💉😌</text>
            <text x="0" y="38" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#C2410C">
              {meta.negMotReason}
            </text>
            <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3" />
            <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#EA580C">{badgeText}</text>
          </g>
        );
      }
      return (
        <g transform="translate(830, 300)">
          {/* Concrete barrier wall blocking action */}
          <rect x="-76" y="-36" width="152" height="96" rx="14" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3.5" />
          <rect x="-76" y="42" width="152" height="18" rx="4" fill="#FB923C" stroke="#9A3412" strokeWidth="2.4" />
          <text x="0" y="4" textAnchor="middle" fontSize="40">{meta.negMotEmoji}</text>
          <text x="0" y="31" textAnchor="middle" fontSize="12" fontWeight="900" fill="#9A3412">
            {meta.negMotReason}
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#EA580C">{badgeText}</text>
        </g>
      );
    }

    case 'dont': {
      const targetBob = actionT >= 0.45 ? 0 : Math.sin(walkTime * 9) * 4;
      if (isSickCare) {
        return (
          <g transform="translate(830, 300)">
            <g transform={`scale(${pulse})`}>
              <circle cx="0" cy="-2" r="56" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3.8" />
              <text x="0" y="4" textAnchor="middle" fontSize="42">🧣💝</text>
              <text x="0" y="34" textAnchor="middle" fontSize="12" fontWeight="900" fill="#BE185D">
                {meta.dontWarn}
              </text>
            </g>
            <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3" />
            <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#BE185D">{badgeText}</text>
          </g>
        );
      }
      return (
        <g transform="translate(830, 300)">
          {/* Hazard box + slammed stop hand */}
          <rect x="-74" y="-34" width="148" height="94" rx="14" fill="#FEF2F2" stroke="#DC2626" strokeWidth="3.5" />
          <text x="-24" y={10 + targetBob} textAnchor="middle" fontSize="36">{meta.dontTarget}</text>
          <g transform="translate(32, -4) scale(0.7)">
            <GiantStopHandStampSvg slammed={isComplete || actionT >= 0.42} />
          </g>
          <text x="0" y="46" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#991B1B">
            {meta.dontWarn}
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#DC2626">{badgeText}</text>
        </g>
      );
    }

    case 'can': {
      return (
        <g transform="translate(830, 300)">
          <rect
            x="-78"
            y="-38"
            width="156"
            height="98"
            rx="16"
            fill={isSickCare ? '#FFFBEB' : '#ECFDF5'}
            stroke={isSickCare ? '#D97706' : '#059669'}
            strokeWidth="3.8"
          />
          <text x="0" y="2" textAnchor="middle" fontSize="34">
            {isSickCare ? '⚠️' : `${item.emoji} ✨`}
          </text>
          <text
            x="0"
            y="28"
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="900"
            fill={isSickCare ? '#B45309' : '#047857'}
          >
            {meta.canTitle}
          </text>
          <text x="0" y="46" textAnchor="middle" fontSize="11" fontWeight="800" fill="#475569">
            {meta.canSub}
          </text>
          <rect
            x={-badgeW / 2}
            y="-118"
            width={badgeW}
            height="28"
            rx="8"
            fill="#ECFDF5"
            stroke="#059669"
            strokeWidth="3"
          />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#059669">
            {badgeText}
          </text>
        </g>
      );
    }

    case 'cant': {
      return (
        <g transform="translate(830, 300)">
          <rect
            x="-76"
            y="-36"
            width="152"
            height="96"
            rx="14"
            fill={isSickCare ? '#EEF2FF' : '#F8FAFC'}
            stroke={isSickCare ? '#4F46E5' : '#475569'}
            strokeWidth="3.8"
          />
          {!isSickCare && (
            <g stroke="#94A3B8" strokeWidth="3.5" opacity="0.55">
              <line x1="-42" y1="-36" x2="-42" y2="60" />
              <line x1="0" y1="-36" x2="0" y2="60" />
              <line x1="42" y1="-36" x2="42" y2="60" />
            </g>
          )}
          <rect x="-54" y="-18" width="108" height="36" rx="10" fill="#FFFFFF" stroke={isSickCare ? '#4F46E5' : '#334155'} strokeWidth="2.5" />
          <text x="0" y="6" textAnchor="middle" fontSize="16" fontWeight="900" fill={isSickCare ? '#4338CA' : '#1E293B'}>
            {meta.cantSign}
          </text>
          <text x="0" y="42" textAnchor="middle" fontSize="12" fontWeight="900" fill={isSickCare ? '#4338CA' : '#334155'}>
            {meta.cantReason}
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F8FAFC" stroke="#475569" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#334155">{badgeText}</text>
        </g>
      );
    }

    case 'try': {
      return (
        <g transform="translate(830, 300)">
          <g transform={`scale(${pulse})`}>
            <rect x="-74" y="-36" width="148" height="96" rx="16" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3.5" />
            <text x="0" y="6" textAnchor="middle" fontSize="42">{meta.tryItem}</text>
            <text x="0" y="40" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#0369A1">
              {meta.tryLabel}
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0284C7">{badgeText}</text>
        </g>
      );
    }

    case 'must': {
      const stamped = isComplete || aftermathT > 0.1 || actionT >= 0.72;
      return (
        <g transform="translate(830, 298)">
          <rect x="-70" y="-44" width="140" height="106" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3.8" />
          <rect x="-28" y="-54" width="56" height="18" rx="6" fill="#7C3AED" stroke="#0F172A" strokeWidth="2.2" />
          <text x="0" y="-41" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#FFFFFF">
            MUST ✔
          </text>
          <text x="0" y="-6" textAnchor="middle" fontSize="16" fontWeight="900" fill="#5B21B6">
            {meta.mustGoal}
          </text>
          <text x="0" y="18" textAnchor="middle" fontSize="12" fontWeight="900" fill="#6D28D9">
            {meta.mustCheck}
          </text>
          {stamped && (
            <g transform="translate(36, 40) rotate(-10)">
              <rect x="-30" y="-12" width="60" height="22" rx="6" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.4" />
              <text x="0" y="3" textAnchor="middle" fontSize="12" fontWeight="900" fill="#5B21B6">필수! 📌</text>
            </g>
          )}
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#7C3AED">{badgeText}</text>
        </g>
      );
    }

    case 'may': {
      return (
        <g transform="translate(830, 304)">
          <g transform="translate(0, -14) scale(1.12)">
            <RoyalCrownAndCarpetSvg />
          </g>
          <rect x="-74" y="14" width="148" height="36" rx="12" fill="#F0FDF4" stroke="#16A34A" strokeWidth="3" />
          <text x="0" y="37" textAnchor="middle" fontSize="13" fontWeight="900" fill="#15803D">
            ⭕ {meta.mayLabel}
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F0FDF4" stroke="#16A34A" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#15803D">{badgeText}</text>
        </g>
      );
    }

    case 'shall': {
      const bob = Math.abs(Math.sin(walkTime * 6)) * 10;
      const showBuddy = actionT >= 0.25;
      return (
        <g>
          {showBuddy && (
            <g transform={`translate(780, ${STAGE_GROUND_Y - 52 - bob})`}>
              <ellipse cx="0" cy={52 + bob} rx="17" ry="4.5" fill="#1E293B" opacity="0.2" />
              <g transform="scale(-1, 1)">
                <BuddyJollamanSvg walkTime={walkTime} isWalking={true} hugging={isComplete} />
              </g>
              <g transform="translate(0, -66)">
                <rect x="-52" y="-13" width="104" height="24" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.2" />
                <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#B45309">
                  {getPred2BuddyCallout(id)}
                </text>
              </g>
            </g>
          )}
          <g transform="translate(895, 294)">
            <rect x="-48" y="-32" width="96" height="34" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
            <text x="0" y="-10" textAnchor="middle" fontSize="13" fontWeight="900" fill="#92400E">
              A: {meta.shallChoiceA}
            </text>
            <rect x="-48" y="10" width="96" height="34" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5" />
            <text x="0" y="32" textAnchor="middle" fontSize="13" fontWeight="900" fill="#B45309">
              B: {meta.shallChoiceB}
            </text>
          </g>
          <g transform="translate(830, 182)">
            <rect x={-badgeW / 2} y="-14" width={badgeW} height="28" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
            <text x="0" y="4" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#B45309">{badgeText}</text>
          </g>
        </g>
      );
    }

    case 'context': {
      const showTwist = isComplete || actionT >= 0.62;
      return (
        <g transform="translate(830, 298)">
          <rect x="-82" y="-38" width="164" height="98" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3.5" />
          <rect x="-68" y="-24" width="136" height="28" rx="8" fill="#FFFFFF" stroke="#818CF8" strokeWidth="2" />
          <text x="0" y="-5" textAnchor="middle" fontSize="13" fontWeight="900" fill="#4338CA">
            {meta.contextSetup}...
          </text>
          <text x="0" y="18" textAnchor="middle" fontSize="14" fontWeight="900" fill="#4F46E5">
            ⬇️
          </text>
          <rect
            x="-70"
            y="24"
            width="140"
            height="28"
            rx="8"
            fill={showTwist ? '#FEF08A' : '#E0E7FF'}
            stroke="#4F46E5"
            strokeWidth="2"
          />
          <text x="0" y="42" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#1E1B4B">
            {meta.contextTwist}
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#4338CA">{badgeText}</text>
        </g>
      );
    }
  }
};

export function getPredicate2CornerIcon(
  predicate: Expression2PredicateSpec,
  slotId: Expr2SlotId,
  walkTime: number
): JollamanCornerIcon | null {
  const meta = PRED2_SCENE_META[predicate.id];
  const item = predicate.items.find((i) => i.slotId === slotId);
  switch (slotId) {
    case 'neg_an':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#FFF1F2" stroke="#E11D48" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="28">{meta.negAnEmoji}</text>
            <text x="0" y="24" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#BE123C">
              {predicate.id === 'apeuda' ? '안 아파!' : '안 해요 ❌'}
            </text>
          </g>
        ),
      };
    case 'neg_mot':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="28">{meta.negMotEmoji}</text>
            <text x="0" y="24" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#C2410C">
              {predicate.id === 'apeuda' ? '안 아파요!' : '불가! 🚫'}
            </text>
          </g>
        ),
      };
    case 'dont':
      return {
        viewBox: '-64 -44 128 96',
        svg: <GiantStopHandStampSvg slammed={true} />,
      };
    case 'can':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="28">{item?.emoji ?? '💪'}</text>
            <text x="0" y="24" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#047857">{meta.canTitle}</text>
          </g>
        ),
      };
    case 'cant':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#F8FAFC" stroke="#475569" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="26">{meta.cantSign.split(' ')[0]}</text>
            <text x="0" y="24" textAnchor="middle" fontSize="12" fontWeight="900" fill="#334155">
              {predicate.id === 'apeuda' ? '아플 리 없어' : '수 없어요 🔒'}
            </text>
          </g>
        ),
      };
    case 'try':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="30">{meta.tryItem}</text>
            <text x="0" y="24" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#0369A1">
              {predicate.id === 'apeuda' ? '아파 보여요' : '한번 해봐! 👀'}
            </text>
          </g>
        ),
      };
    case 'must':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-38" width="92" height="76" rx="14" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3.5" />
            <text x="0" y="-6" textAnchor="middle" fontSize="14" fontWeight="900" fill="#5B21B6">{meta.mustGoal}</text>
            <text x="0" y="22" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#7C3AED">필수! 📌</text>
          </g>
        ),
      };
    case 'may':
      return {
        viewBox: '-42 -48 84 62',
        svg: <RoyalCrownAndCarpetSvg />,
      };
    case 'shall':
      return {
        viewBox: '-58 -62 116 118',
        svg: (
          <g>
            <g transform="translate(-18, 0) scale(0.75)">
              <JollamanCharacterSvg
                faceMode="happy"
                isWalking={true}
                legSwing={Math.sin(walkTime * 8) * 12}
                armSwing={-Math.sin(walkTime * 8) * 12}
                walkTime={walkTime}
                activeChar={predicate.stem.slice(0, 1)}
              />
            </g>
            <g transform="translate(20, 0) scale(0.75)">
              <BuddyJollamanSvg walkTime={walkTime} isWalking={true} hugging={false} />
            </g>
          </g>
        ),
      };
    case 'context':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#4338CA">{meta.contextSetup}</text>
            <text x="0" y="22" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#1E1B4B">{meta.contextTwist}</text>
          </g>
        ),
      };
  }
}
