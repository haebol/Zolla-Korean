import React from 'react';
import {
  Expr3SlotId,
  Expression3Item,
  Expression3PredicateId,
  Expression3PredicateSpec,
} from '../constants/expressionPredicates3';
import type { JollamanCornerIcon } from './JollamanFlashcardCard';
import { SpringGiftBoxSvg } from './JollamanSprites14';
import { FlippingCalendarPagesSvg } from './JollamanSprites15';

/**
 * Concise bilingual English glosses shown inside left speech bubbles for all 9 Series-18 predicates.
 */
export const PREDICATE3_SHORT_EN: Record<
  Expression3PredicateId,
  Partial<Record<Expr3SlotId, string>>
> = {
  juda: {
    please: 'Please give',
    promise: "I'll give",
    plan: 'Plan to',
    before: 'Before',
    after: 'After',
    ever: 'Have given',
    while: 'While...',
    oops: 'Gave away!',
    wow: 'Wow, gives!',
    decide: 'Decided',
  },
  batda: {
    please: 'Please take',
    promise: "I'll get",
    plan: 'Plan to',
    before: 'Before',
    after: 'After',
    ever: 'Have got',
    while: 'While...',
    oops: 'Accepted!',
    wow: 'Wow, gets!',
    decide: 'Decided',
  },
  tada: {
    please: 'Get on',
    promise: "I'll ride",
    plan: 'Plan to',
    before: 'Before',
    after: 'After',
    ever: 'Have ridden',
    while: 'While...',
    oops: 'Wrong ride!',
    wow: 'Rides well!',
    decide: 'Decided',
  },
  yeolda: {
    please: 'Open, pls',
    promise: "I'll open",
    plan: 'Plan to',
    before: 'Before',
    after: 'After',
    ever: 'Have opened',
    while: 'While...',
    oops: 'Opened it!',
    wow: 'Oh, opens!',
    decide: 'Decided',
  },
  ipda: {
    please: 'Wear, pls',
    promise: "I'll wear",
    plan: 'Plan to',
    before: 'Before',
    after: 'After',
    ever: 'Have worn',
    while: 'While...',
    oops: 'Wore it!',
    wow: 'Oh, wears!',
    decide: 'Decided',
  },
  gidarida: {
    please: 'Wait, pls',
    promise: "I'll wait",
    plan: 'Plan to',
    before: 'Before',
    after: 'After',
    ever: 'Have waited',
    while: 'While...',
    oops: 'Waited all!',
    wow: 'So patient!',
    decide: 'Decided',
  },
  deutda: {
    please: 'Listen, pls',
    promise: "I'll listen",
    plan: 'Plan to',
    before: 'Before',
    after: 'After',
    ever: 'Have heard',
    while: 'While...',
    oops: 'Heard it!',
    wow: 'Listens!',
    decide: 'Decided',
  },
  dopda: {
    please: 'Help, pls!',
    promise: "I'll help",
    plan: 'Plan to',
    before: 'Before',
    after: 'After',
    ever: 'Have helped',
    while: 'While...',
    oops: 'Helped all!',
    wow: 'Helps well!',
    decide: 'Decided',
  },
  bureuda: {
    please: 'Call/Sing!',
    promise: "I'll sing",
    plan: 'Plan to',
    before: 'Before',
    after: 'After',
    ever: 'Have sung',
    while: 'While...',
    oops: 'Called out!',
    wow: 'Sings well!',
    decide: 'Decided',
  },
};

export function getPredicate3ShortEn(
  id: Expression3PredicateId,
  slotId: Expr3SlotId
): string | undefined {
  return PREDICATE3_SHORT_EN[id]?.[slotId];
}

/**
 * Character politely offering / pleading with both hands ('-아/어 주세요')!
 */
export const PleaseBegTrayJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
  emoji: string;
}> = ({ walkTime, callout, emoji }) => {
  const bow = Math.sin(walkTime * 7) * 4;
  const bubbleW = Math.max(96, Math.min(148, callout.length * 10 + 22));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-5" y1="14" x2="-9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-8" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <g transform={`rotate(${6 + bow * 0.6}, 0, 14)`}>
        <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
        {/* Hands clasped together pleading politely */}
        <path d="M-2 -10 L18 -4 L22 -14" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 -12 L20 -6 L24 -16" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="24" cy="-16" rx="5.5" ry="7" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.3" />
        <text x="38" y="-14" textAnchor="middle" fontSize="20">{emoji}</text>

        <g transform="translate(0, -35)">
          <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
          <path d="M-2 -16 Q3 -23 7 -17" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-5" cy="-1" r="2.7" fill="#0F172A" />
          <circle cx="5" cy="-1" r="2.7" fill="#0F172A" />
          <circle cx="-6" cy="-2" r="1" fill="#FFFFFF" />
          <circle cx="4" cy="-2" r="1" fill="#FFFFFF" />
          <ellipse cx="-8.5" cy="4" rx="3" ry="1.8" fill="#FDA4AF" opacity="0.78" />
          <ellipse cx="8.5" cy="4" rx="3" ry="1.8" fill="#FDA4AF" opacity="0.78" />
          <path d="M-4 6 Q0 10 4 6" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>

      <g transform="translate(4, -70)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.8" fontWeight="900" fill="#BE123C">
          {callout}
        </text>
      </g>
    </g>
  );
};

/**
 * Character raising pinky finger for '-(으)ㄹ게요' promise!
 */
export const PinkyPromiseJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
}> = ({ walkTime, callout }) => {
  const wave = Math.sin(walkTime * 8) * 3.5;
  const bubbleW = Math.max(92, Math.min(144, callout.length * 10 + 22));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-5" y1="14" x2="-9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-8" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
      <path d="M-2 -10 L-16 2 L-8 10" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="-8" cy="10" r="3.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

      {/* Extended right hand with hooked pinky */}
      <line x1="2" y1="-10" x2="26" y2={-18 + wave} stroke="#0F172A" strokeWidth="4.8" strokeLinecap="round" />
      <g transform={`translate(28, ${-20 + wave})`}>
        <circle cx="0" cy="0" r="5" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
        <path d="M3 -2 Q10 -12 5 -16" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
      </g>

      <g transform="translate(0, -35)">
        <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        <path d="M-2 -16 Q3 -23 7 -17" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="-5" cy="-1" r="2.3" fill="#0F172A" />
        <path d="M2 -2 Q5 -6 8 -2" fill="none" stroke="#0F172A" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M-5 5 Q0 11 6 5" fill="none" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      <g transform="translate(0, -68)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.8" fontWeight="900" fill="#047857">
          {callout}
        </text>
      </g>
    </g>
  );
};

/**
 * Startled hands-on-head oops shock pose ('-아/어 버렸어요')!
 */
export const OopsShockJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
}> = ({ walkTime, callout }) => {
  const shiver = Math.sin(walkTime * 22) * 2.5;
  const bubbleW = Math.max(96, Math.min(148, callout.length * 10 + 22));
  return (
    <g transform={`translate(${shiver}, 0)`}>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-6" y1="14" x2="-12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-12" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="6" y1="14" x2="12" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="13" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
      {/* Both hands gripping head in comical panic! */}
      <path d="M-2 -11 L-20 -24 L-16 -37" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="-16" cy="-38" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <path d="M2 -11 L20 -24 L16 -37" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="-38" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

      <g transform="translate(0, -35)">
        <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        {/* Sweat drop */}
        <path d="M13 -14 Q18 -8 14 -3 Q10 -8 13 -14 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.4" />
        <circle cx="-5.5" cy="-2" r="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <circle cx="-5.5" cy="-2" r="1.2" fill="#0F172A" />
        <circle cx="5.5" cy="-2" r="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <circle cx="5.5" cy="-2" r="1.2" fill="#0F172A" />
        <ellipse cx="0" cy="8" rx="4.2" ry="5" fill="#EA580C" stroke="#0F172A" strokeWidth="1.8" />
      </g>

      <g transform="translate(0, -70)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.8" fontWeight="900" fill="#C2410C">
          {callout}
        </text>
      </g>
    </g>
  );
};

/**
 * Sparkle-eyed amazed pose ('-네요!')!
 */
export const WowAmazedJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
}> = ({ walkTime, callout }) => {
  const hop = Math.abs(Math.sin(walkTime * 8)) * 5;
  const bubbleW = Math.max(92, Math.min(144, callout.length * 10 + 22));
  return (
    <g transform={`translate(0, ${-hop})`}>
      <ellipse cx="0" cy={50 + hop} rx="20" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-5" y1="14" x2="-9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-8" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
      <path d="M-2 -11 L-17 -22 L-13 -32" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="-13" cy="-34" r="4" fill="#FFFFFF" stroke="#EC4899" strokeWidth="2" />
      <path d="M2 -11 L17 -22 L13 -32" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="13" cy="-34" r="4" fill="#FFFFFF" stroke="#EC4899" strokeWidth="2" />

      <g transform="translate(0, -35)">
        <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        <path d="M-2 -16 Q3 -23 7 -17" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
        <text x="-5.5" y="1" textAnchor="middle" fontSize="10">✨</text>
        <text x="5.5" y="1" textAnchor="middle" fontSize="10">✨</text>
        <ellipse cx="0" cy="7.5" rx="4.5" ry="4" fill="#EC4899" stroke="#0F172A" strokeWidth="1.7" />
      </g>

      <g transform="translate(0, -70)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.8" fontWeight="900" fill="#BE185D">
          {callout}
        </text>
      </g>
    </g>
  );
};

/**
 * Determined headband & flag salute for '-기로 했어요' ('decide')!
 */
export const DecideFlagJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
}> = ({ walkTime, callout }) => {
  const flutter = Math.sin(walkTime * 9) * 3;
  const bubbleW = Math.max(94, Math.min(146, callout.length * 10 + 22));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#1E293B" opacity="0.22" />
      <line x1="-5" y1="14" x2="-9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-8" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="10" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <line x1="0" y1="-18" x2="0" y2="14" stroke="#0F172A" strokeWidth="6.4" strokeLinecap="round" />
      {/* Left fist pumped at hip */}
      <path d="M-2 -10 L-16 0 L-8 10" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="-8" cy="10" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

      {/* Right hand planting determination flag */}
      <line x1="2" y1="-10" x2="20" y2="-24" stroke="#0F172A" strokeWidth="4.8" strokeLinecap="round" />
      <line x1="20" y1="46" x2="20" y2="-48" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d={`M20 -46 L48 ${-38 + flutter} L20 -26 Z`}
        fill="#16A34A"
        stroke="#14532D"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="-24" r="4.2" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2" />

      <g transform="translate(0, -35)">
        <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        {/* Headband of determination */}
        <rect x="-15" y="-11" width="30" height="5" rx="2" fill="#16A34A" />
        <path d="M-15 -9 L-24 -13 M-15 -7 L-23 -6" stroke="#16A34A" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="-5" cy="-1" r="2.2" fill="#0F172A" />
        <circle cx="5" cy="-1" r="2.2" fill="#0F172A" />
        <path d="M-5 6 Q0 10 5 6" fill="none" stroke="#0F172A" strokeWidth="2.3" strokeLinecap="round" />
      </g>

      <g transform="translate(-4, -70)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.8" fontWeight="900" fill="#15803D">
          {callout}
        </text>
      </g>
    </g>
  );
};

interface Pred3SceneMeta {
  pleaseEmoji: string;
  pleaseLabel: string;
  promiseTarget: string;
  planGoal: string;
  beforeStep1: string;
  beforeStep2: string;
  afterStep1: string;
  afterStep2: string;
  everTrophy: string;
  whileA: string;
  whileB: string;
  oopsDisaster: string;
  wowSurprise: string;
  decidePlan: string;
}

const PRED3_SCENE_META: Record<Expression3PredicateId, Pred3SceneMeta> = {
  juda: {
    pleaseEmoji: '🥤',
    pleaseLabel: '시원한 물 주세요!',
    promiseTarget: '사탕 꼭 챙겨 줄게!',
    planGoal: '생일 선물 준비 🎁',
    beforeStep1: '예쁘게 포장',
    beforeStep2: '선물 주기',
    afterStep1: '선물 줌',
    afterStep2: '마음 뿌듯 💖',
    everTrophy: '용돈 베푼 추억 🏆',
    whileA: '꽃 주면서 💐',
    whileB: '활짝 미소 😊',
    oopsDisaster: '마지막 쿠키 다 줌 🍪',
    wowSurprise: '덤을 산더미처럼! 🥟',
    decidePlan: '책 나눠 주기 📖',
  },
  batda: {
    pleaseEmoji: '🎁',
    pleaseLabel: '제 마음 받아 주세요!',
    promiseTarget: '택배 대신 받을게!',
    planGoal: '한국어 자격증 상 🏅',
    beforeStep1: '지출 계획',
    beforeStep2: '월급 받기',
    afterStep1: '편지 받음',
    afterStep2: '바로 답장 ✉️',
    everTrophy: '깜짝 꽃다발 💐',
    whileA: '상 받으면서 🏆',
    whileB: '감동 눈물 😭',
    oopsDisaster: '엉겁결에 수락 🎁',
    wowSurprise: '선물 폭탄 당첨! 🎉',
    decidePlan: '월요일 검진 🩺',
  },
  tada: {
    pleaseEmoji: '🚌',
    pleaseLabel: '어서 버스에 타세요!',
    promiseTarget: '다음 2호선 탈게!',
    planGoal: '제주행 비행기 ✈️',
    beforeStep1: '교통카드 띡',
    beforeStep2: '버스 타기',
    afterStep1: '비행기 탐',
    afterStep2: '안전벨트 찰칵!',
    everTrophy: 'KTX 고속열차 🚄',
    whileA: '자전거 타면서 🚲',
    whileB: '시원한 바람 🍃',
    oopsDisaster: '반대 방향 버스 탑승 🚌💨',
    wowSurprise: '보드 묘기 대박! 🛹',
    decidePlan: '오늘은 지하철 🚇',
  },
  yeolda: {
    pleaseEmoji: '🪟',
    pleaseLabel: '창문 좀 열어 주세요!',
    promiseTarget: '제가 문 열게요!',
    planGoal: '한국어 카페 오픈 ☕',
    beforeStep1: '메뉴 생각',
    beforeStep2: '냉장고 열기',
    afterStep1: '창문 연 후',
    afterStep2: '상쾌한 바람 🍃',
    everTrophy: '집들이 파티 오픈 🎉',
    whileA: '현관문 열면서 🚪',
    whileB: '다녀왔습니다! 👋',
    oopsDisaster: '비밀 상자 오픈 📦💥',
    wowSurprise: '강아지가 문 열기! 🐶',
    decidePlan: '금요일 벼룩시장 🛍️',
  },
  ipda: {
    pleaseEmoji: '🧥',
    pleaseLabel: '따뜻한 코트 입어요!',
    promiseTarget: '멋진 정장 입을게!',
    planGoal: '예쁜 한복 코디 🌸',
    beforeStep1: '새 옷 세탁',
    beforeStep2: '새 옷 입기',
    afterStep1: '수영복 입음',
    afterStep2: '준비운동 🤸',
    everTrophy: '경복궁 한복 체험 🏯',
    whileA: '외투 입으면서 🧥',
    whileB: '현관으로 출발 🏃',
    oopsDisaster: '아끼던 새옷 바로 입음 👕',
    wowSurprise: '추운데 반팔?! ❄️',
    decidePlan: '모두 흰 셔츠 👔',
  },
  gidarida: {
    pleaseEmoji: '⏳',
    pleaseLabel: '조금만 기다려 주세요!',
    promiseTarget: '카페 앞에서 기다릴게!',
    planGoal: '비 그칠 때까지 ☔',
    beforeStep1: '번호표 뽑기',
    beforeStep2: '줄 기다리기',
    afterStep1: '1시간 대기',
    afterStep2: '드디어 입장! 🍽️',
    everTrophy: '맛집 2시간 오픈런 ⏰',
    whileA: '버스 기다리며 🚏',
    whileB: '신나는 음악 🎧',
    oopsDisaster: '안 오는데 밤샘 대기 🌙',
    wowSurprise: '강아지 얌전 대기 🐕',
    decidePlan: '30분 더 의리 🤝',
  },
  deutda: {
    pleaseEmoji: '👂',
    pleaseLabel: '내 얘기 들어 주세요!',
    promiseTarget: '추천곡 꼭 들을게!',
    planGoal: '한국사 명강의 🎓',
    beforeStep1: '교재 예습',
    beforeStep2: '수업 듣기',
    afterStep1: '설명 들은 후',
    afterStep2: '바로 이해! 💡',
    everTrophy: '전설 이야기 청취 📖',
    whileA: '음악 들으면서 🎧',
    whileB: '기분 최고 산책 🚶',
    oopsDisaster: '영화 스포 들어 버림 🎬💥',
    wowSurprise: '말을 너무 잘 듣네! 🐶',
    decidePlan: '발음 강의 수강 🗣️',
  },
  dopda: {
    pleaseEmoji: '🆘',
    pleaseLabel: '짐 좀 도와주세요!',
    promiseTarget: '옆에서 든든히 도울게!',
    planGoal: '친구 이사 돕기 📦',
    beforeStep1: '내 숙제 끝',
    beforeStep2: '친구 돕기',
    afterStep1: '할머니 도운 후',
    afterStep2: '마음 따뜻 💛',
    everTrophy: '길 잃은 외국인 안내 🗺️',
    whileA: '서로 도우면서 🤝',
    whileB: '즐겁게 일해요 ✨',
    oopsDisaster: '결국 내가 다 해 줌 😅',
    wowSurprise: '어린 동생이 설거지! 🍽️',
    decidePlan: '동네 봉사활동 🌿',
  },
  bureuda: {
    pleaseEmoji: '🎤',
    pleaseLabel: '제 이름 불러 주세요!',
    promiseTarget: '신나는 노래 부를게!',
    planGoal: '결혼식 축가 준비 💒',
    beforeStep1: '목 풀기 아~',
    beforeStep2: '노래 부르기',
    afterStep1: '다 부른 후',
    afterStep2: '우레와 같은 박수 👏',
    everTrophy: '축제 무대 K-POP 열창 🏆',
    whileA: '콧노래 부르며 🎵',
    whileB: '즐겁게 청소 🧹',
    oopsDisaster: '조용한데 이름 크게 부름 📢',
    wowSurprise: '가수급 고음 폭발! 🎤',
    decidePlan: '함께 동요 합창 🎶',
  },
};

/**
 * Meaning-matched situational illustrations for Series 18 ('표현 3') across all 9 predicates × 10 slots.
 */
export const Predicate3SituationPropSvg: React.FC<{
  item: Expression3Item;
  predicate: Expression3PredicateSpec;
  walkTime: number;
  actionT: number;
  aftermathT: number;
  isComplete: boolean;
}> = ({ item, predicate, walkTime, actionT, aftermathT, isComplete }) => {
  const id = predicate.id;
  const meta = PRED3_SCENE_META[id];
  const pulse = 1 + Math.sin(walkTime * 5.2) * 0.05;
  const badgeText = item.propBadge;
  const badgeW = Math.max(132, Math.min(212, badgeText.length * 10.5 + 24));

  switch (item.slotId) {
    case 'please': {
      return (
        <g transform="translate(830, 300)">
          <g transform={`scale(${pulse})`}>
            <rect x="-78" y="-40" width="156" height="100" rx="16" fill="#FFF1F2" stroke="#E11D48" strokeWidth="3.8" />
            <text x="0" y="2" textAnchor="middle" fontSize="42">{meta.pleaseEmoji}</text>
            <text x="0" y="34" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#BE123C">
              {meta.pleaseLabel}
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FFF1F2" stroke="#E11D48" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#E11D48">{badgeText}</text>
        </g>
      );
    }

    case 'promise': {
      const stamped = isComplete || actionT >= 0.7 || aftermathT > 0.1;
      return (
        <g transform="translate(830, 298)">
          <rect x="-76" y="-40" width="152" height="102" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="3.8" />
          <text x="0" y="-2" textAnchor="middle" fontSize="34">🤙✨</text>
          <text x="0" y="26" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#047857">
            {meta.promiseTarget}
          </text>
          {stamped && (
            <g transform="translate(42, 42) rotate(-10)">
              <rect x="-32" y="-12" width="64" height="22" rx="6" fill="#D1FAE5" stroke="#059669" strokeWidth="2.2" />
              <text x="0" y="3" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#065F46">약속! ✔</text>
            </g>
          )}
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#059669">{badgeText}</text>
        </g>
      );
    }

    case 'plan': {
      return (
        <g transform="translate(830, 298)">
          <g transform={`scale(${pulse})`}>
            <rect x="-78" y="-38" width="156" height="98" rx="16" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3.6" />
            <text x="0" y="-4" textAnchor="middle" fontSize="32">🎯🗓️</text>
            <text x="0" y="26" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#0369A1">
              {meta.planGoal}
            </text>
            <text x="0" y="45" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0284C7">
              -(으)려고 해요!
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0284C7">{badgeText}</text>
        </g>
      );
    }

    case 'before': {
      return (
        <g transform="translate(830, 298)">
          <rect x="-82" y="-40" width="164" height="100" rx="14" fill="#FFFBEB" stroke="#D97706" strokeWidth="3.6" />
          <rect x="-70" y="-26" width="140" height="28" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.2" />
          <text x="0" y="-7" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#92400E">
            1️⃣ 먼저: {meta.beforeStep1}
          </text>
          <text x="0" y="16" textAnchor="middle" fontSize="14" fontWeight="900" fill="#D97706">
            ⬆️ 먼저 해야 해요!
          </text>
          <rect x="-66" y="24" width="132" height="24" rx="7" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.8" opacity="0.82" />
          <text x="0" y="40" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#78350F">
            2️⃣ 나중: {meta.beforeStep2}
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#D97706">{badgeText}</text>
        </g>
      );
    }

    case 'after': {
      return (
        <g transform="translate(830, 298)">
          <rect x="-82" y="-40" width="164" height="100" rx="14" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3.6" />
          <rect x="-66" y="-26" width="132" height="24" rx="7" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="1.8" opacity="0.85" />
          <text x="0" y="-10" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#5B21B6">
            1️⃣ 완료: {meta.afterStep1}
          </text>
          <text x="0" y="14" textAnchor="middle" fontSize="14" fontWeight="900" fill="#7C3AED">
            ⬇️ 그 다음에!
          </text>
          <rect x="-70" y="22" width="140" height="28" rx="8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.4" />
          <text x="0" y="41" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#4C1D95">
            2️⃣ {meta.afterStep2}
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#7C3AED">{badgeText}</text>
        </g>
      );
    }

    case 'ever': {
      return (
        <g transform="translate(830, 298)">
          <g transform={`scale(${pulse})`}>
            <rect x="-78" y="-38" width="156" height="98" rx="16" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3.8" />
            <text x="0" y="0" textAnchor="middle" fontSize="36">🏆✨</text>
            <text x="0" y="28" textAnchor="middle" fontSize="12" fontWeight="900" fill="#115E59">
              {meta.everTrophy}
            </text>
            <text x="0" y="46" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0D9488">
              해 본 적 있어요! ✔
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0D9488">{badgeText}</text>
        </g>
      );
    }

    case 'while': {
      const spin = (walkTime * 60) % 360;
      return (
        <g transform="translate(830, 298)">
          <rect x="-82" y="-40" width="164" height="100" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3.6" />
          <rect x="-70" y="-28" width="140" height="28" rx="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <text x="0" y="-9" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1E40AF">
            {meta.whileA}
          </text>
          <g transform={`translate(0, 12) rotate(${spin})`}>
            <text x="0" y="5" textAnchor="middle" fontSize="16">🔄</text>
          </g>
          <rect x="-70" y="22" width="140" height="28" rx="8" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="2" />
          <text x="0" y="40" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1D4ED8">
            {meta.whileB}
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#2563EB">{badgeText}</text>
        </g>
      );
    }

    case 'oops': {
      const shake = isComplete || actionT >= 0.56 ? Math.sin(walkTime * 18) * 2.5 : 0;
      return (
        <g transform={`translate(${830 + shake}, 298)`}>
          <rect x="-80" y="-38" width="160" height="98" rx="16" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3.8" />
          <text x="0" y="0" textAnchor="middle" fontSize="34">💥😱</text>
          <text x="0" y="28" textAnchor="middle" fontSize="11.8" fontWeight="900" fill="#9A3412">
            {meta.oopsDisaster}
          </text>
          <text x="0" y="46" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#EA580C">
            이미 완료 · 아쉬움!
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#EA580C">{badgeText}</text>
        </g>
      );
    }

    case 'wow': {
      return (
        <g transform="translate(830, 298)">
          <g transform={`scale(${pulse})`}>
            <rect x="-80" y="-38" width="160" height="98" rx="16" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3.8" />
            <text x="0" y="0" textAnchor="middle" fontSize="34">😲✨</text>
            <text x="0" y="28" textAnchor="middle" fontSize="12" fontWeight="900" fill="#9D174D">
              {meta.wowSurprise}
            </text>
            <text x="0" y="46" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#DB2777">
              보고 놀란 감탄 (-네요!)
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#DB2777">{badgeText}</text>
        </g>
      );
    }

    case 'decide': {
      return (
        <g transform="translate(830, 298)">
          <rect x="-78" y="-38" width="156" height="98" rx="16" fill="#F0FDF4" stroke="#16A34A" strokeWidth="3.8" />
          <g transform="translate(0, -10) scale(0.45)">
            <FlippingCalendarPagesSvg t={0.35} />
          </g>
          <text x="0" y="28" textAnchor="middle" fontSize="12" fontWeight="900" fill="#14532D">
            {meta.decidePlan}
          </text>
          <text x="0" y="46" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#16A34A">
            딱 정했어요! 📅
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F0FDF4" stroke="#16A34A" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#15803D">{badgeText}</text>
        </g>
      );
    }
  }
};

export function getPredicate3CornerIcon(
  predicate: Expression3PredicateSpec,
  slotId: Expr3SlotId,
  walkTime: number
): JollamanCornerIcon | null {
  const meta = PRED3_SCENE_META[predicate.id];
  switch (slotId) {
    case 'please':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#FFF1F2" stroke="#E11D48" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="30">{meta.pleaseEmoji}</text>
            <text x="0" y="24" textAnchor="middle" fontSize="12" fontWeight="900" fill="#BE123C">주세요! 🙏</text>
          </g>
        ),
      };
    case 'promise':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="28">🤙</text>
            <text x="0" y="24" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#047857">약속! -(으)ㄹ게요</text>
          </g>
        ),
      };
    case 'plan':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="28">🎯</text>
            <text x="0" y="24" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0369A1">{meta.planGoal}</text>
          </g>
        ),
      };
    case 'before':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#FFFBEB" stroke="#D97706" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="28">⏪</text>
            <text x="0" y="24" textAnchor="middle" fontSize="12" fontWeight="900" fill="#92400E">{meta.beforeStep1}</text>
          </g>
        ),
      };
    case 'after':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="28">⏩</text>
            <text x="0" y="24" textAnchor="middle" fontSize="12" fontWeight="900" fill="#5B21B6">{meta.afterStep2}</text>
          </g>
        ),
      };
    case 'ever':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="28">🏆</text>
            <text x="0" y="24" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#115E59">해 본 적 있어요!</text>
          </g>
        ),
      };
    case 'while':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#1E40AF">{meta.whileA}</text>
            <text x="0" y="22" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#1D4ED8">{meta.whileB}</text>
          </g>
        ),
      };
    case 'oops':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="28">💥</text>
            <text x="0" y="24" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#9A3412">어머, 버렸어요!</text>
          </g>
        ),
      };
    case 'wow':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-46" y="-36" width="92" height="72" rx="14" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3.5" />
            <text x="0" y="-2" textAnchor="middle" fontSize="28">😲</text>
            <text x="0" y="24" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#9D174D">-네요! ✨</text>
          </g>
        ),
      };
    case 'decide':
      return {
        viewBox: '-54 -52 108 108',
        svg: <FlippingCalendarPagesSvg t={0.35} />,
      };
  }
}

export { SpringGiftBoxSvg };
