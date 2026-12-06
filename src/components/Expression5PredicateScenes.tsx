import React from 'react';
import {
  Expr5SlotId,
  Expression5Item,
  Expression5PredicateId,
  Expression5PredicateSpec,
} from '../constants/expressionPredicates5';
import type { JollamanCornerIcon } from './JollamanFlashcardCard';
import { JollamanCharacterSvg } from './JollamanSprites';
import { BuddyJollamanSvg } from './JollamanSprites3';
import { STAGE_GROUND_Y } from './ExpressionPredicateScenes';

/**
 * Concise bilingual English glosses shown inside left speech bubbles for all 9 Unit-20 predicates.
 */
export const PREDICATE5_SHORT_EN: Record<
  Expression5PredicateId,
  Partial<Record<Expr5SlotId, string>>
> = {
  alda: {
    seems: 'Think knows',
    evidence: 'Must know',
    might: 'Might know',
    when_time: 'When know',
    due_to: 'Cuz know',
    also_too: 'Also know',
    just_only: 'Only know',
    become: 'Get to know',
    the_more: 'More know',
    tend_to: 'Tend to know',
  },
  jjikda: {
    seems: 'Think shoots',
    evidence: 'Must shoot',
    might: 'Might shoot',
    when_time: 'When shoot',
    due_to: 'Cuz shoot',
    also_too: 'Also shoot',
    just_only: 'Only shoot',
    become: 'End up shoot',
    the_more: 'More shoot',
    tend_to: 'Often shoot',
  },
  jitda: {
    seems: 'Think builds',
    evidence: 'Must build',
    might: 'Might build',
    when_time: 'When build',
    due_to: 'Cuz build',
    also_too: 'Also build',
    just_only: 'Only build',
    become: 'Come to smile',
    the_more: 'More build',
    tend_to: 'Good at it',
  },
  ppareuda: {
    seems: 'Seems fast',
    evidence: 'Must be fast',
    might: 'Might be fast',
    when_time: 'When fast',
    due_to: 'Cuz fast',
    also_too: 'Fast too',
    just_only: 'Only fast',
    become: 'Gets faster',
    the_more: 'Faster better',
    tend_to: 'Quite fast',
  },
  swipda: {
    seems: 'Seems easy',
    evidence: 'Must be easy',
    might: 'Might be easy',
    when_time: 'When easy',
    due_to: 'Cuz easy',
    also_too: 'Easy too',
    just_only: 'Only easy',
    become: 'Gets easier',
    the_more: 'Easier better',
    tend_to: 'Quite easy',
  },
  mitda: {
    seems: 'Think trusts',
    evidence: 'Must trust',
    might: 'Might trust',
    when_time: 'When trust',
    due_to: 'Cuz trust',
    also_too: 'Also trust',
    just_only: 'Only trusts',
    become: 'Come to trust',
    the_more: 'More trust',
    tend_to: 'Trusts easily',
  },
  geurida: {
    seems: 'Think draws',
    evidence: 'Must draw',
    might: 'Might draw',
    when_time: 'When draw',
    due_to: 'Cuz draws',
    also_too: 'Also draws',
    just_only: 'Only draws',
    become: 'End up draw',
    the_more: 'More draw',
    tend_to: 'Often draws',
  },
  bonaeda: {
    seems: 'Think sends',
    evidence: 'Must send',
    might: 'Might send',
    when_time: 'When send',
    due_to: 'Cuz sends',
    also_too: 'Also sends',
    just_only: 'Only sends',
    become: 'End up send',
    the_more: 'More send',
    tend_to: 'Often spends',
  },
  meolda: {
    seems: 'Seems far',
    evidence: 'Must be far',
    might: 'Might be far',
    when_time: 'When far',
    due_to: 'Cuz far',
    also_too: 'Far too',
    just_only: 'Only far',
    become: 'Gets farther',
    the_more: 'Farther away',
    tend_to: 'Quite far',
  },
};

export function getPredicate5ShortEn(
  id: Expression5PredicateId,
  slotId: Expr5SlotId
): string | undefined {
  return PREDICATE5_SHORT_EN[id]?.[slotId];
}

/**
 * Character wearing holographic scanner visor for '-는/-(으)ㄴ 것 같아요' & '-나 봐요' guesses!
 */
export const GuessScannerJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
  accentColor: string;
  bgColor: string;
  icon: string;
}> = ({ walkTime, callout, accentColor, bgColor, icon }) => {
  const bob = Math.sin(walkTime * 6) * 2.5;
  const bubbleW = Math.max(106, Math.min(168, callout.length * 10.2 + 24));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#0F172A" opacity="0.25" />
      <line x1="-5" y1="14" x2="-9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-9" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="9" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <g transform={`translate(0, ${bob})`}>
        <line x1="0" y1="-18" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.2" strokeLinecap="round" />
        {/* Hand touching temple/chin thinking */}
        <path d="M-4 -10 L-16 0 L-7 10" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 -10 L17 -18 L9 -28" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9" cy="-28" r="4.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />

        <circle cx="0" cy="-35" r="15.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        {/* Cyber HUD visor */}
        <rect x="-12" y="-40" width="24" height="8" rx="3" fill="#38BDF8" fillOpacity="0.45" stroke={accentColor} strokeWidth="2" />
        <circle cx="-5" cy="-36" r="2" fill="#0F172A" />
        <circle cx="5" cy="-36" r="2" fill="#0F172A" />
        <path d="M-4 -27 Q1 -24 6 -27" fill="none" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" />
        <text x="20" y="-44" fontSize="16">{icon}</text>
      </g>

      <g transform="translate(0, -68)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill={bgColor} stroke={accentColor} strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.2" fontWeight="900" fill="#0F172A">
          {callout}
        </text>
      </g>
    </g>
  );
};

/**
 * Character pointing at giant glowing stopwatch for '-(으)ㄹ 때' & '-기 때문에' logic!
 */
export const LogicPointerJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
  accentColor: string;
  bgColor: string;
  badgeEmoji: string;
}> = ({ walkTime, callout, accentColor, bgColor, badgeEmoji }) => {
  const wave = Math.sin(walkTime * 8) * 4;
  const bubbleW = Math.max(106, Math.min(168, callout.length * 10.2 + 24));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="20" ry="5" fill="#0F172A" opacity="0.25" />
      <line x1="-5" y1="14" x2="-9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="-9" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="5" y1="14" x2="9" y2="46" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
      <ellipse cx="9" cy="48" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

      <line x1="0" y1="-18" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.2" strokeLinecap="round" />
      <path d="M-4 -10 L-15 6" fill="none" stroke="#0F172A" strokeWidth="4.4" strokeLinecap="round" />
      <path d={`M4 -10 L20 ${-16 + wave}`} fill="none" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="22" cy={-17 + wave} r="4.8" fill={bgColor} stroke={accentColor} strokeWidth="2.2" />

      <circle cx="0" cy="-35" r="15.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
      <circle cx="-5" cy="-37" r="2.2" fill="#0F172A" />
      <circle cx="5" cy="-37" r="2.2" fill="#0F172A" />
      <path d="M-5 -28 Q0 -23 5 -28" fill="none" stroke="#0F172A" strokeWidth="2.3" strokeLinecap="round" />
      <text x="26" y="-26" fontSize="16">{badgeEmoji}</text>

      <g transform="translate(0, -68)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill={bgColor} stroke={accentColor} strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.2" fontWeight="900" fill="#0F172A">
          {callout}
        </text>
      </g>
    </g>
  );
};

/**
 * Character powering up / zooming upward for '-게 돼요/-아/어져요' & '-(으)ㄹ수록'!
 */
export const PowerUpDashJollamanSvg: React.FC<{
  walkTime: number;
  callout: string;
  accentColor: string;
  bgColor: string;
  badgeEmoji: string;
}> = ({ walkTime, callout, accentColor, bgColor, badgeEmoji }) => {
  const pulse = 1 + Math.sin(walkTime * 16) * 0.08;
  const lift = Math.abs(Math.sin(walkTime * 7)) * 6;
  const bubbleW = Math.max(106, Math.min(168, callout.length * 10.2 + 24));
  return (
    <g>
      <ellipse cx="0" cy="50" rx="22" ry="5" fill="#0F172A" opacity="0.24" />
      <g transform={`translate(0, ${-lift}) scale(${pulse})`}>
        <ellipse cx="0" cy="6" rx="26" ry="36" fill={accentColor} fillOpacity="0.16" stroke={accentColor} strokeWidth="1.8" strokeDasharray="5 4" />
        <line x1="-5" y1="14" x2="-9" y2="45" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
        <ellipse cx="-9" cy="47" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
        <line x1="5" y1="14" x2="9" y2="45" stroke="#0F172A" strokeWidth="5.2" strokeLinecap="round" />
        <ellipse cx="9" cy="47" rx="8" ry="4.5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />

        <line x1="0" y1="-18" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.2" strokeLinecap="round" />
        <path d="M-4 -10 L-18 -20" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />
        <path d="M4 -10 L18 -20" fill="none" stroke="#0F172A" strokeWidth="4.6" strokeLinecap="round" />

        <circle cx="0" cy="-35" r="15.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4.2" />
        <circle cx="-5" cy="-37" r="2.2" fill="#0F172A" />
        <circle cx="5" cy="-37" r="2.2" fill="#0F172A" />
        <path d="M-6 -28 Q0 -21 6 -28" fill="none" stroke="#0F172A" strokeWidth="2.3" strokeLinecap="round" />
        <text x="-22" y="-30" fontSize="15">{badgeEmoji}</text>
      </g>

      <g transform="translate(0, -72)">
        <rect x={-bubbleW / 2} y="-13" width={bubbleW} height="24" rx="12" fill={bgColor} stroke={accentColor} strokeWidth="2.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="11.2" fontWeight="900" fill="#0F172A">
          {callout}
        </text>
      </g>
    </g>
  );
};

interface Pred5SceneMeta {
  guessThought: string;
  evidenceClue: string;
  mightLine: string;
  timeMoment: string;
  reasonCause: string;
  alsoExtra: string;
  justOnly: string;
  becomeResult: string;
  moreScale: string;
  tendNote: string;
  sceneEmoji: string;
}

const PRED5_SCENE_META: Record<Expression5PredicateId, Pred5SceneMeta> = {
  alda: {
    guessThought: '아마 아는 듯! 🧠',
    evidenceClue: '비밀을 아나 봐!',
    mightLine: '내일 알지 몰라요',
    timeMoment: '정답을 알 때 ⚡',
    reasonCause: '잘 알기 때문에!',
    alsoExtra: '가끔 알기도 해요',
    justOnly: '이름만 알기만!',
    becomeResult: '결국 알게 돼요 💡',
    moreScale: '알수록 꿀잼 📈',
    tendNote: '노래를 아는 편',
    sceneEmoji: '🧠',
  },
  jjikda: {
    guessThought: '사진 찍는 듯! 📸',
    evidenceClue: '찰칵! 찍나 봐!',
    mightLine: '영상 찍을지 몰라',
    timeMoment: '찍을 때 스마일!',
    reasonCause: '찍기 때문에 조용!',
    alsoExtra: '셀카 찍기도 해요',
    justOnly: '사진만 찰칵찰칵!',
    becomeResult: '자꾸 찍게 돼요 📷',
    moreScale: '찍을수록 고수 📈',
    tendNote: '자주 찍는 편',
    sceneEmoji: '📸',
  },
  jitda: {
    guessThought: '새집 짓는 듯! 🏗️',
    evidenceClue: '밥을 짓나 봐요!',
    mightLine: '새집 지을지 몰라',
    timeMoment: '지을 때 튼튼히!',
    reasonCause: '잘 짓기 때문에!',
    alsoExtra: '시도 짓기도 해요',
    justOnly: '표정만 짓기만!',
    becomeResult: '미소 짓게 돼요 😊',
    moreScale: '지을수록 명작 📈',
    tendNote: '이름 잘 짓는 편',
    sceneEmoji: '🏗️',
  },
  ppareuda: {
    guessThought: '엄청 빠른 듯! ⚡',
    evidenceClue: '벌써! 빠른가 봐!',
    mightLine: '전철 빠를지 몰라',
    timeMoment: '빠를 때 조심해요',
    reasonCause: '빠르기 때문에 편해',
    alsoExtra: '손도 빠르기도 해',
    justOnly: '속도만 빠르기만!',
    becomeResult: '점점 빨라져요 🚀',
    moreScale: '빠를수록 최고 📈',
    tendNote: '걸음이 빠른 편',
    sceneEmoji: '⚡',
  },
  swipda: {
    guessThought: '꽤 쉬운 듯! 🧩',
    evidenceClue: '금방! 쉬운가 봐!',
    mightLine: '의외로 쉬울지 몰라',
    timeMoment: '쉬울 때 빨리 끝!',
    reasonCause: '쉽기 때문에 꿀잼!',
    alsoExtra: '재밌고 쉽기도 해',
    justOnly: '너무 쉽기만 해!',
    becomeResult: '갈수록 쉬워져요 ✨',
    moreScale: '쉬울수록 인기 📈',
    tendNote: '시험이 쉬운 편',
    sceneEmoji: '🧩',
  },
  mitda: {
    guessThought: '진짜 믿는 듯! 🤝',
    evidenceClue: '깜짝! 믿나 봐!',
    mightLine: '모두 믿을지 몰라',
    timeMoment: '믿을 때 힘이 나!',
    reasonCause: '널 믿기 때문에!',
    alsoExtra: '행운 믿기도 해요',
    justOnly: '무조건 믿기만!',
    becomeResult: '결국 믿게 돼요 💖',
    moreScale: '믿을수록 원팀 📈',
    tendNote: '남을 잘 믿는 편',
    sceneEmoji: '🤝',
  },
  geurida: {
    guessThought: '꽃 그리는 듯! 🎨',
    evidenceClue: '쓱쓱! 그리나 봐!',
    mightLine: '로봇 그릴지 몰라',
    timeMoment: '그릴 때 행복해!',
    reasonCause: '잘 그리기 때문에!',
    alsoExtra: '만화 그리기도 해',
    justOnly: '선만 그리기만!',
    becomeResult: '자꾸 그리게 돼요 🖌️',
    moreScale: '그릴수록 화가 📈',
    tendNote: '자주 그리는 편',
    sceneEmoji: '🎨',
  },
  bonaeda: {
    guessThought: '문자 보내는 듯! 📩',
    evidenceClue: '소포 보내나 봐!',
    mightLine: '밤에 보낼지 몰라',
    timeMoment: '보낼 때 주소 봐!',
    reasonCause: '보내기 때문에 반가워',
    alsoExtra: '손편지 보내기도!',
    justOnly: '문자만 보내기만!',
    becomeResult: '선물 보내게 돼요 🎁',
    moreScale: '보낼수록 힘 쑥 📈',
    tendNote: '집에서 보내는 편',
    sceneEmoji: '📩',
  },
  meolda: {
    guessThought: '좀 먼 듯해요! 🔭',
    evidenceClue: '오래! 먼가 봐요!',
    mightLine: '걸으면 멀지 몰라',
    timeMoment: '멀 때 버스 타요!',
    reasonCause: '멀기 때문에 출발!',
    alsoExtra: '살짝 멀기도 해요',
    justOnly: '길만 멀기만 해!',
    becomeResult: '점점 멀어져요 🛸',
    moreScale: '멀수록 설레요 📈',
    tendNote: '집이 먼 편이에요',
    sceneEmoji: '🔭',
  },
};

export const Predicate5SituationPropSvg: React.FC<{
  item: Expression5Item;
  predicate: Expression5PredicateSpec;
  walkTime: number;
  actionT: number;
  aftermathT: number;
  isComplete: boolean;
}> = ({ item, predicate, walkTime, actionT, isComplete }) => {
  const id = predicate.id;
  const meta = PRED5_SCENE_META[id];
  const pulse = 1 + Math.sin(walkTime * 6) * 0.04;
  const badgeText = isComplete ? `✔ ${item.key}!` : item.propBadge;
  const badgeW = Math.max(154, Math.min(240, badgeText.length * 11.2 + 24));

  switch (item.slotId) {
    case 'seems': {
      return (
        <g transform="translate(830, 298)">
          <g transform={`scale(${pulse})`}>
            <rect x="-82" y="-40" width="164" height="100" rx="18" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3.8" />
            <text x="0" y="-4" textAnchor="middle" fontSize="34">💭{meta.sceneEmoji}</text>
            <text x="0" y="26" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0369A1">
              {meta.guessThought}
            </text>
            <text x="0" y="45" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#0284C7">
              부드러운 추측 ({item.endingText})
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0284C7">{badgeText}</text>
        </g>
      );
    }

    case 'evidence': {
      return (
        <g transform="translate(830, 298)">
          <g transform={`scale(${pulse})`}>
            <rect x="-82" y="-40" width="164" height="100" rx="18" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3.8" />
            <text x="0" y="-4" textAnchor="middle" fontSize="34">🔎{meta.sceneEmoji}</text>
            <text x="0" y="26" textAnchor="middle" fontSize="12" fontWeight="900" fill="#5B21B6">
              {meta.evidenceClue}
            </text>
            <text x="0" y="45" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#7C3AED">
              근거 보고 짐작 ({item.endingText})
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#7C3AED">{badgeText}</text>
        </g>
      );
    }

    case 'might': {
      const wobble = Math.sin(walkTime * 7) * 8;
      return (
        <g transform="translate(830, 298)">
          <g transform={`rotate(${wobble})`}>
            <rect x="-80" y="-38" width="160" height="98" rx="18" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3.8" />
            <text x="0" y="-2" textAnchor="middle" fontSize="34">🎲</text>
            <text x="0" y="26" textAnchor="middle" fontSize="12" fontWeight="900" fill="#9D174D">
              {meta.mightLine}
            </text>
            <text x="0" y="45" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#EC4899">
              가능성 추측 (-ㄹ지 몰라요)
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#DB2777">{badgeText}</text>
        </g>
      );
    }

    case 'when_time': {
      const clockTick = Math.sin(walkTime * 10) * 18;
      return (
        <g transform="translate(830, 298)">
          <rect x="-80" y="-40" width="160" height="100" rx="18" fill="#FFFBEB" stroke="#D97706" strokeWidth="3.8" />
          <circle cx="0" cy="-6" r="22" fill="#FFFFFF" stroke="#D97706" strokeWidth="3" />
          <line x1="0" y1="-6" x2="0" y2="-20" stroke="#92400E" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="0" y1="-6" x2={Math.sin((clockTick * Math.PI) / 180) * 14} y2={-6 - Math.cos((clockTick * Math.PI) / 180) * 14} stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
          <text x="0" y="28" textAnchor="middle" fontSize="12" fontWeight="900" fill="#92400E">
            {meta.timeMoment}
          </text>
          <text x="0" y="46" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#D97706">
            시간·순간 (-(으)ㄹ 때)
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#B45309">{badgeText}</text>
        </g>
      );
    }

    case 'due_to': {
      return (
        <g transform="translate(830, 298)">
          <g transform={`scale(${pulse})`}>
            <rect x="-82" y="-40" width="164" height="100" rx="16" fill="#FEF2F2" stroke="#DC2626" strokeWidth="3.8" />
            <text x="0" y="-2" textAnchor="middle" fontSize="34">📌</text>
            <text x="0" y="26" textAnchor="middle" fontSize="12" fontWeight="900" fill="#991B1B">
              {meta.reasonCause}
            </text>
            <text x="0" y="45" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#DC2626">
              명확한 이유 (-기 때문에)
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#DC2626">{badgeText}</text>
        </g>
      );
    }

    case 'also_too': {
      const bob = Math.abs(Math.sin(walkTime * 6)) * 6;
      const showBuddy = actionT >= 0.25;
      return (
        <g>
          {showBuddy && (
            <g transform={`translate(778, ${STAGE_GROUND_Y - 52 - bob})`}>
              <ellipse cx="0" cy={52 + bob} rx="17" ry="4.5" fill="#0F172A" opacity="0.22" />
              <g transform="scale(-1, 1)">
                <BuddyJollamanSvg walkTime={walkTime} isWalking={false} hugging={false} />
              </g>
              <g transform="translate(0, -66)">
                <rect x="-56" y="-13" width="112" height="24" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
                <text x="0" y="3" textAnchor="middle" fontSize="11.2" fontWeight="900" fill="#065F46">
                  이것도 해요! ➕
                </text>
              </g>
            </g>
          )}
          <g transform="translate(894, 294)">
            <rect x="-56" y="-26" width="112" height="58" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="3" />
            <text x="0" y="-2" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#065F46">
              {meta.alsoExtra}
            </text>
            <text x="0" y="20" textAnchor="middle" fontSize="10.8" fontWeight="900" fill="#059669">
              추가 (-기도 해요)
            </text>
          </g>
          <g transform="translate(830, 182)">
            <rect x={-badgeW / 2} y="-14" width={badgeW} height="28" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="3" />
            <text x="0" y="4" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#047857">{badgeText}</text>
          </g>
        </g>
      );
    }

    case 'just_only': {
      return (
        <g transform="translate(830, 298)">
          <g transform={`scale(${pulse})`}>
            <rect x="-80" y="-38" width="160" height="98" rx="16" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3.8" />
            <text x="0" y="-2" textAnchor="middle" fontSize="34">🎯</text>
            <text x="0" y="26" textAnchor="middle" fontSize="12" fontWeight="900" fill="#9A3412">
              {meta.justOnly}
            </text>
            <text x="0" y="45" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#EA580C">
              오직 하나만 (-기만 해요)
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#EA580C">{badgeText}</text>
        </g>
      );
    }

    case 'become': {
      const morphLabel = predicate.partOfSpeech === '형용사' ? '-아/어져요' : '-게 돼요';
      return (
        <g transform="translate(830, 298)">
          <g transform={`scale(${pulse})`}>
            <rect x="-82" y="-40" width="164" height="100" rx="16" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3.8" />
            <text x="0" y="-2" textAnchor="middle" fontSize="34">🦋{meta.sceneEmoji}</text>
            <text x="0" y="26" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1E40AF">
              {meta.becomeResult}
            </text>
            <text x="0" y="45" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#2563EB">
              상태 변화 ({morphLabel})
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#2563EB">{badgeText}</text>
        </g>
      );
    }

    case 'the_more': {
      return (
        <g transform="translate(830, 298)">
          <g transform={`scale(${pulse})`}>
            <rect x="-82" y="-40" width="164" height="100" rx="16" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3.8" />
            {/* Ascending steps bar */}
            <rect x="-46" y="-4" width="16" height="16" rx="3" fill="#99F6E4" stroke="#0D9488" strokeWidth="1.8" />
            <rect x="-24" y="-14" width="16" height="26" rx="3" fill="#5EEAD4" stroke="#0D9488" strokeWidth="1.8" />
            <rect x="-2" y="-24" width="16" height="36" rx="3" fill="#2DD4BF" stroke="#0D9488" strokeWidth="1.8" />
            <rect x="20" y="-32" width="16" height="44" rx="3" fill="#0D9488" stroke="#0F172A" strokeWidth="1.8" />
            <text x="0" y="28" textAnchor="middle" fontSize="12" fontWeight="900" fill="#115E59">
              {meta.moreScale}
            </text>
            <text x="0" y="46" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#0D9488">
              비례 상승 (-(으)ㄹ수록)
            </text>
          </g>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0F766E">{badgeText}</text>
        </g>
      );
    }

    case 'tend_to': {
      const tilt = Math.sin(walkTime * 4) * 6;
      return (
        <g transform="translate(830, 298)">
          <rect x="-82" y="-40" width="164" height="100" rx="16" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3.8" />
          <g transform={`translate(0, -10) rotate(${tilt})`}>
            <line x1="-34" y1="0" x2="34" y2="0" stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
            <circle cx="0" cy="0" r="6" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
            <circle cx="-30" cy="-6" r="8" fill="#818CF8" stroke="#0F172A" strokeWidth="1.8" />
            <circle cx="30" cy="6" r="10" fill="#4F46E5" stroke="#0F172A" strokeWidth="1.8" />
          </g>
          <text x="0" y="26" textAnchor="middle" fontSize="12" fontWeight="900" fill="#312E81">
            {meta.tendNote}
          </text>
          <text x="0" y="45" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#4F46E5">
            대체적 경향 ({item.endingText})
          </text>
          <rect x={-badgeW / 2} y="-118" width={badgeW} height="28" rx="8" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3" />
          <text x="0" y="-100" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#4338CA">{badgeText}</text>
        </g>
      );
    }
  }
};

export function getPredicate5CornerIcon(
  predicate: Expression5PredicateSpec,
  slotId: Expr5SlotId,
  walkTime: number
): JollamanCornerIcon | null {
  const meta = PRED5_SCENE_META[predicate.id];
  switch (slotId) {
    case 'seems':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">💭</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0369A1">-는/ㄴ 것 같아요</text>
          </g>
        ),
      };
    case 'evidence':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">🔎</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11" fontWeight="900" fill="#5B21B6">-나/ㄴ가 봐요</text>
          </g>
        ),
      };
    case 'might':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">🎲</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11" fontWeight="900" fill="#9D174D">-ㄹ지 몰라요</text>
          </g>
        ),
      };
    case 'when_time':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#FFFBEB" stroke="#D97706" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">⏰</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11.2" fontWeight="900" fill="#92400E">{meta.timeMoment}</text>
          </g>
        ),
      };
    case 'due_to':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#FEF2F2" stroke="#DC2626" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">📌</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11" fontWeight="900" fill="#991B1B">-기 때문에</text>
          </g>
        ),
      };
    case 'also_too':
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
    case 'just_only':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">🎯</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11" fontWeight="900" fill="#9A3412">-기만 해요</text>
          </g>
        ),
      };
    case 'become':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">🦋</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1E40AF">{meta.becomeResult}</text>
          </g>
        ),
      };
    case 'the_more':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">📈</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11" fontWeight="900" fill="#115E59">-(으)ㄹ수록</text>
          </g>
        ),
      };
    case 'tend_to':
      return {
        viewBox: '-56 -56 112 108',
        svg: (
          <g>
            <rect x="-48" y="-36" width="96" height="72" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="24">⚖️</text>
            <text x="0" y="22" textAnchor="middle" fontSize="11" fontWeight="900" fill="#312E81">{meta.tendNote}</text>
          </g>
        ),
      };
  }
}
