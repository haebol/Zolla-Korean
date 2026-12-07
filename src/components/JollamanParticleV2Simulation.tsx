import React from 'react';
import {
  playCartoonImpact,
  playCartoonSplat,
  playParticleV2Sfx,
  playSuccessChime,
  speakKorean,
} from '../utils/audio';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { tWordMeaning } from '../utils/i18nSlot';
import {
  ComicImpactBurstSvg,
  DizzyStarOrbitSvg,
  JollamanCharacterSvg,
  SparkleBurstSvg,
} from './JollamanSprites';
import {
  JollamanThinkingFullShotSvg,
  ParticleEpisode,
  ParticleMonsterSvg,
} from './JollamanSprites13';
import {
  FloatingHeartsSvg,
  GirlfriendJollamanSvg,
  SwirlingTornadoSvg,
} from './JollamanSprites4';
import {
  ParticleTheaterEpisodeBase,
  useParticleTheaterEngine,
} from '../hooks/useParticleTheaterEngine';
import { ParticleTheaterShell } from './ParticleTheaterShell';
import { getSeriesCornerIcon } from './JollamanFlashcardIcons';
import { useI18n } from '../context/I18nContext';
import { UnifiedStageTipBox } from './UnifiedStageTipBox';
import { getParticleV2Tip } from '../utils/seriesGrammarTips';

interface ParticleV2TheaterEpisode
  extends ParticleEpisode,
    Omit<ParticleTheaterEpisodeBase, 'id'> {
  accentColor: string;
  englishMeaning: string;
}

const SERIES12_MEANINGS: Record<ParticleEpisode['id'], string> = {
  'eun-neun': 'J-man is a man.',
  'i-ga': 'The monster is sleeping.',
  'eul-reul': 'Kick the monster!',
  'wa-gwa': 'Dance with girlfriend!',
};

const SERIES12_COLORS: Record<ParticleEpisode['id'], string> = {
  'eun-neun': '#2563EB',
  'i-ga': '#0EA5E9',
  'eul-reul': '#7C3AED',
  'wa-gwa': '#EC4899',
};

export const PARTICLE_EPISODES: ParticleEpisode[] = [
  {
    id: 'eun-neun',
    epNum: 1,
    title: '은 / 는 (상남자 플렉스편)',
    promptBefore: 'J-man',
    promptAfter: '남자예요.',
    leftOption: '은',
    rightOption: '는',
    correctSide: 'left',
    completedSentence: 'J-man은 남자예요.',
    englishCue: 'J-man is a man.',
    wrongSentenceTag: 'J-man는?!',
    monsterLine1: 'J-man는?! ❌',
    monsterLine2: '받침(ㄴ)이 있어요!',
    wrongKoreanCue: '받침(ㄴ)이 있어요!',
    wrongEnglishCue: 'Has Batchim · NOT 는',
    wrongReasonTts: '땡! 제이맨는? 아니에요!',
    happyTag: 'J-man is a man!',
    monsterIdleHabit: 'sleep',
    kickStyle: 'flying',
    breakdown: {
      prefixChars: ['J', '-'],
      targetWord: '맨',
      topPart: '맨',
      batchimChar: 'ㄴ',
      badgeLabel: 'Has Batchim (ㄴ)',
      correctParticle: '은',
      wrongParticle: '는',
      wordAfter: '남자예요.',
      mergedWord: 'J-man은',
      combineStyle: 'standard',
    },
  },
  {
    id: 'i-ga',
    epNum: 2,
    title: '이 / 가 (괴물 메가폰편)',
    promptBefore: '괴물',
    promptAfter: '자요.',
    leftOption: '이',
    rightOption: '가',
    correctSide: 'left',
    completedSentence: '괴물이 자요.',
    englishCue: 'The monster is sleeping.',
    wrongSentenceTag: '괴물가?!',
    monsterLine1: '괴물가?! ❌',
    monsterLine2: '받침(ㄹ)이 있어요!',
    wrongKoreanCue: '받침(ㄹ)이 있어요!',
    wrongEnglishCue: 'Has Batchim · NOT 가',
    wrongReasonTts: '땡! 괴물가? 아니에요!',
    happyTag: 'The monster is sleeping!',
    tapFoot: true,
    monsterIdleHabit: 'sleep',
    kickStyle: 'double',
    breakdown: {
      prefixChars: ['괴'],
      targetWord: '물',
      topPart: '무',
      batchimChar: 'ㄹ',
      badgeLabel: 'Has Batchim (ㄹ)',
      correctParticle: '이',
      wrongParticle: '가',
      wordAfter: '자요.',
      mergedWord: '괴물이',
      combineStyle: 'magnet',
    },
  },
  {
    id: 'eul-reul',
    epNum: 3,
    title: '을 / 를 (배트램펄린편)',
    promptBefore: '괴물',
    promptAfter: '차요.',
    leftOption: '을',
    rightOption: '를',
    correctSide: 'left',
    completedSentence: '괴물을 차요.',
    englishCue: 'Kick the monster!',
    wrongSentenceTag: '괴물를?!',
    monsterLine1: '괴물를?! ❌',
    monsterLine2: '받침(ㄹ)이 있어요!',
    wrongKoreanCue: '받침(ㄹ)이 있어요!',
    wrongEnglishCue: 'Has Batchim · NOT 를',
    wrongReasonTts: '땡! 괴물를? 아니에요!',
    happyTag: 'Kick the monster!',
    tapFoot: true,
    monsterIdleHabit: 'nosePick',
    kickStyle: 'tornado',
    breakdown: {
      prefixChars: ['괴'],
      targetWord: '물',
      topPart: '무',
      batchimChar: 'ㄹ',
      badgeLabel: 'Has Batchim (ㄹ)',
      correctParticle: '을',
      wrongParticle: '를',
      wordAfter: '차요.',
      mergedWord: '괴물을',
      combineStyle: 'hammer',
    },
  },
  {
    id: 'wa-gwa',
    epNum: 4,
    title: '와 / 과 (왕파리채 & 막춤편)',
    promptBefore: '여자친구',
    promptAfter: '춤춰요.',
    leftOption: '과',
    rightOption: '와',
    correctSide: 'right',
    completedSentence: '여자친구와 춤춰요.',
    englishCue: 'Dance with girlfriend!',
    wrongSentenceTag: '여자친구과?!',
    monsterLine1: '여자친구과?! ❌',
    monsterLine2: '받침이 없어요!',
    wrongKoreanCue: '받침이 없어요!',
    wrongEnglishCue: 'No Batchim · NOT 과',
    wrongReasonTts: '땡! 여자친구과? 아니에요!',
    happyTag: 'Dance with girlfriend!',
    holdingBouquet: true,
    monsterIdleHabit: 'doze',
    kickStyle: 'fire',
    breakdown: {
      prefixChars: ['여', '자', '친'],
      targetWord: '구',
      topPart: '구',
      batchimChar: '',
      badgeLabel: 'No Batchim',
      correctParticle: '와',
      wrongParticle: '과',
      wordAfter: '춤춰요.',
      mergedWord: '여자친구와',
      combineStyle: 'gear',
    },
  },
];

const THEATER_EPISODES: ParticleV2TheaterEpisode[] = PARTICLE_EPISODES.map((ep) => ({
  ...ep,
  tabLabel: ep.title.split('(')[0].replace(/\s+/g, ''),
  badgeLabel: ep.breakdown.badgeLabel,
  wrongHookTag: '땡!',
  wrongHeadline: ep.monsterLine1,
  wrongCaption: ep.monsterLine2,
  rightHookTag: ep.happyTag,
  accentColor: SERIES12_COLORS[ep.id],
  englishMeaning: SERIES12_MEANINGS[ep.id],
}));

// ============================================================================
// MINIMAL J-MAN HANGUL HEADER & CHOICE STAGE (필수요소만 깔끔하게!)
// ============================================================================

const MinimalPromptPillSvg: React.FC<{
  before: string;
  slotText: string;
  after: string;
  mode: 'blank' | 'wrong' | 'right';
}> = ({ before, slotText, after, mode }) => {
  const beforeW = before.length * 26;
  const slotW = Math.max(54, slotText.length * 32 + 24);
  const afterW = after.length * 26;
  const totalW = Math.max(380, beforeW + slotW + afterW + 92);
  const slotFill = mode === 'right' ? '#D1FAE5' : mode === 'wrong' ? '#FFE4E6' : '#FEF08A';
  const slotStroke = mode === 'right' ? '#059669' : mode === 'wrong' ? '#DC2626' : '#EA580C';
  const slotColor = mode === 'right' ? '#047857' : mode === 'wrong' ? '#DC2626' : '#EA580C';

  const centerOffset = (beforeW - afterW) * 0.5;
  const slotX = centerOffset;

  return (
    <g transform="translate(500, 12)" className="pointer-events-none">
      <rect
        x={-totalW / 2}
        y="-34"
        width={totalW}
        height="68"
        rx="20"
        fill="#FFFFFF"
        stroke={mode === 'right' ? '#059669' : mode === 'wrong' ? '#DC2626' : '#0F172A'}
        strokeWidth="4"
      />
      <text
        x={slotX - slotW / 2 - 14}
        y="11"
        textAnchor="end"
        fontSize="32"
        fontWeight="900"
        fill="#0F172A"
      >
        {before}
      </text>
      <g transform={`translate(${slotX}, 0)`}>
        <rect
          x={-slotW / 2}
          y="-24"
          width={slotW}
          height="48"
          rx="12"
          fill={slotFill}
          stroke={slotStroke}
          strokeWidth="3.5"
        />
        <text x="0" y="11" textAnchor="middle" fontSize="31" fontWeight="900" fill={slotColor}>
          {slotText}
        </text>
      </g>
      <text
        x={slotX + slotW / 2 + 14}
        y="11"
        textAnchor="start"
        fontSize="32"
        fontWeight="900"
        fill="#0F172A"
      >
        {after}
      </text>
    </g>
  );
};

const MinimalDecisionStageSvg: React.FC<{
  episode: ParticleV2TheaterEpisode;
  time: number;
  hoverSide: 'left' | 'right' | null;
  selectedSide: 'left' | 'right' | null;
  onSelectSide: (side: 'left' | 'right') => void;
  onHoverSide: (side: 'left' | 'right' | null) => void;
}> = ({ episode, time, hoverSide, selectedSide, onSelectSide, onHoverSide }) => {
  const pulse = 1 + Math.sin(time * 3.6) * 0.02;
  const leftScale = hoverSide === 'left' || selectedSide === 'left' ? 1.07 : pulse;
  const rightScale = hoverSide === 'right' || selectedSide === 'right' ? 1.07 : pulse;

  return (
    <g>
      {/* Left Choice Half */}
      <g
        onClick={() => onSelectSide('left')}
        onMouseEnter={() => onHoverSide('left')}
        onMouseLeave={() => onHoverSide(null)}
        className="cursor-pointer"
      >
        <rect
          x="0"
          y="-65"
          width="500"
          height="645"
          fill={hoverSide === 'left' || selectedSide === 'left' ? '#DBEAFE' : '#EFF6FF'}
        />
        <g transform={`translate(200, 276) scale(${leftScale})`}>
          <rect
            x="-106"
            y="-92"
            width="212"
            height="184"
            rx="30"
            fill="#0F172A"
            fillOpacity="0.14"
            transform="translate(4, 6)"
          />
          <rect
            x="-106"
            y="-92"
            width="212"
            height="184"
            rx="30"
            fill={selectedSide === 'left' ? '#2563EB' : '#FFFFFF'}
            stroke="#2563EB"
            strokeWidth="7"
          />
          <text
            x="0"
            y="34"
            textAnchor="middle"
            fontSize="106"
            fontWeight="900"
            fill={selectedSide === 'left' ? '#FFFFFF' : '#1D4ED8'}
          >
            {episode.leftOption}
          </text>
        </g>
      </g>

      {/* Right Choice Half */}
      <g
        onClick={() => onSelectSide('right')}
        onMouseEnter={() => onHoverSide('right')}
        onMouseLeave={() => onHoverSide(null)}
        className="cursor-pointer"
      >
        <rect
          x="500"
          y="-65"
          width="500"
          height="645"
          fill={hoverSide === 'right' || selectedSide === 'right' ? '#FFE4E6' : '#FFF1F2'}
        />
        <g transform={`translate(800, 276) scale(${rightScale})`}>
          <rect
            x="-106"
            y="-92"
            width="212"
            height="184"
            rx="30"
            fill="#0F172A"
            fillOpacity="0.14"
            transform="translate(4, 6)"
          />
          <rect
            x="-106"
            y="-92"
            width="212"
            height="184"
            rx="30"
            fill={selectedSide === 'right' ? '#E11D48' : '#FFFFFF'}
            stroke="#E11D48"
            strokeWidth="7"
          />
          <text
            x="0"
            y="34"
            textAnchor="middle"
            fontSize="106"
            fontWeight="900"
            fill={selectedSide === 'right' ? '#FFFFFF' : '#BE123C'}
          >
            {episode.rightOption}
          </text>
        </g>
      </g>

      {/* Minimal Floor & Center Divider */}
      <rect x="0" y="446" width="1000" height="100" fill="#CBD5E1" fillOpacity="0.38" />
      <line x1="0" y1="446" x2="1000" y2="446" stroke="#0F172A" strokeWidth="3.5" strokeOpacity="0.22" />
      <line
        x1="500"
        y1="62"
        x2="500"
        y2="446"
        stroke="#0F172A"
        strokeWidth="4.5"
        strokeDasharray="14 10"
        strokeOpacity="0.26"
      />

      {/* Clean Thinking Jollaman Only (No Premature Speech Bubble!) */}
      <g transform="translate(500, 380) scale(1.24) translate(-500, -326)" className="pointer-events-none">
        <JollamanThinkingFullShotSvg
          time={time}
          hoverSide={hoverSide}
          holdingBouquet={episode.holdingBouquet}
          tapFoot={episode.tapFoot}
        />
      </g>
    </g>
  );
};

const MinimalResolveCutSvg: React.FC<{
  episode: ParticleV2TheaterEpisode;
  chosenSide: 'left' | 'right';
  progress: number;
  time: number;
}> = ({ episode, chosenSide, progress, time }) => {
  const chosenParticle = chosenSide === 'left' ? episode.leftOption : episode.rightOption;
  const isLeft = chosenSide === 'left';
  const color = isLeft ? '#2563EB' : '#E11D48';
  const jump = Math.sin(Math.min(1, progress / 0.45) * Math.PI) * 16;
  const ribbonWave = Math.sin(time * 22) * 6;
  const fistPump = Math.sin(time * 24) * 5;

  return (
    <g>
      <rect x="0" y="-65" width="500" height="645" fill={isLeft ? '#DBEAFE' : '#F8FAFC'} />
      <rect x="500" y="-65" width="500" height="645" fill={!isLeft ? '#FFE4E6' : '#F8FAFC'} />
      <rect x="0" y="440" width="1000" height="105" fill="#CBD5E1" fillOpacity="0.45" />
      <line x1="0" y1="440" x2="1000" y2="440" stroke="#0F172A" strokeWidth="3.5" strokeOpacity="0.25" />

      {/* Speed rays behind Jollaman */}
      <g transform="translate(500, 290)" opacity="0.28">
        {Array.from({ length: 10 }).map((_, idx) => (
          <polygon
            key={idx}
            points="0,0 -11,-240 11,-240"
            fill={idx % 2 === 0 ? '#FACC15' : color}
            transform={`rotate(${idx * 36 + ((time * 40) % 36)})`}
          />
        ))}
      </g>

      {/* Single clean shout line (no bloated double boxes) */}
      <text x="500" y="112" textAnchor="middle" fontSize="42" fontWeight="900" fill="#EA580C">
        그래, 결심했어! "{chosenParticle}"!
      </text>

      {/* Determined Jollaman with white headband */}
      <g transform={`translate(500, ${350 - jump}) scale(1.55)`}>
        <ellipse cx="0" cy={50 + jump * 0.4} rx="28" ry="6.5" fill="#0F172A" fillOpacity="0.2" />
        <line x1="-5" y1="14" x2="-15" y2="46" stroke="#0F172A" strokeWidth="5.4" strokeLinecap="round" />
        <ellipse cx="-18" cy="48" rx="9" ry="5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
        <line x1="5" y1="14" x2="15" y2="46" stroke="#0F172A" strokeWidth="5.4" strokeLinecap="round" />
        <ellipse cx="18" cy="48" rx="9" ry="5" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
        <line x1="0" y1="-19" x2="0" y2="15" stroke="#0F172A" strokeWidth="6.6" strokeLinecap="round" />

        <path d={`M0 -10 L-16 -2 L-24 ${-22 - fistPump}`} fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-24" cy={-23 - fistPump} r="6.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.6" />
        <path d={`M0 -10 L18 -4 L24 ${-24 + fistPump * 0.6}`} fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy={-25 + fistPump * 0.6} r="6.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.6" />

        <g transform="translate(0, -37)">
          <path d={`M15 -8 Q29 ${-13 + ribbonWave} 35 ${-5 + ribbonWave * 0.7} Q27 -2 15 -5 Z`} fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="0" cy="0" r="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
          <path d="M-16.5 -7 Q0 -11 16.5 -7 L17.5 -2 Q0 -5.5 -17.5 -2 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
          <circle cx="-6" cy="-1.5" r="3.6" fill="#0F172A" />
          <circle cx="6" cy="-1.5" r="3.6" fill="#0F172A" />
          <ellipse cx="0" cy="8.5" rx="4.5" ry="5.2" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />
        </g>
      </g>
    </g>
  );
};

// ============================================================================
// SHARED EPISODE PROPS (아령 / 메가폰 / 트램펄린 / 왕파리채)
// ============================================================================

const BarbellPropSvg: React.FC<{ angleDeg?: number }> = ({ angleDeg = 0 }) => (
  <g transform={`rotate(${angleDeg})`}>
    <line x1="-64" y1="0" x2="64" y2="0" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
    <rect x="-76" y="-22" width="16" height="44" rx="5" fill="#1E293B" stroke="#0F172A" strokeWidth="2.8" />
    <rect x="-60" y="-15" width="11" height="30" rx="3" fill="#EF4444" stroke="#0F172A" strokeWidth="2.4" />
    <rect x="60" y="-22" width="16" height="44" rx="5" fill="#1E293B" stroke="#0F172A" strokeWidth="2.8" />
    <rect x="49" y="-15" width="11" height="30" rx="3" fill="#EF4444" stroke="#0F172A" strokeWidth="2.4" />
  </g>
);

const MegaphonePropSvg: React.FC<{ pulse?: boolean }> = ({ pulse = false }) => (
  <g>
    <polygon points="0,-7 40,-22 40,22 0,7" fill="#EF4444" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
    <rect x="-12" y="-6" width="14" height="12" rx="3" fill="#FACC15" stroke="#0F172A" strokeWidth="2.4" />
    <line x1="-5" y1="6" x2="-8" y2="20" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
    {pulse && (
      <g stroke="#F97316" strokeWidth="3.5" fill="none" strokeLinecap="round">
        <path d="M48 -14 Q58 0 48 14" />
        <path d="M58 -24 Q74 0 58 24" />
      </g>
    )}
  </g>
);

const TrampolinePropSvg: React.FC<{ dip?: number }> = ({ dip = 0 }) => (
  <g>
    <line x1="-74" y1="0" x2="-74" y2="34" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" />
    <line x1="74" y1="0" x2="74" y2="34" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" />
    <line x1="0" y1="4" x2="0" y2="34" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
    <path
      d={`M-84 0 Q0 ${dip * 22} 84 0`}
      fill="none"
      stroke="#1E293B"
      strokeWidth="9"
      strokeLinecap="round"
    />
    <rect x="-90" y="-6" width="180" height="12" rx="6" fill="#EF4444" stroke="#0F172A" strokeWidth="3" />
  </g>
);

const GiantFlyswatterSvg: React.FC<{ angleDeg?: number }> = ({ angleDeg = 0 }) => (
  <g transform={`rotate(${angleDeg})`}>
    <line x1="0" y1="0" x2="0" y2="-92" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
    <rect x="-32" y="-148" width="64" height="58" rx="10" fill="#EF4444" stroke="#0F172A" strokeWidth="3.5" />
    <g stroke="#991B1B" strokeWidth="2">
      <line x1="-16" y1="-142" x2="-16" y2="-96" />
      <line x1="0" y1="-142" x2="0" y2="-96" />
      <line x1="16" y1="-142" x2="16" y2="-96" />
      <line x1="-26" y1="-128" x2="26" y2="-128" />
      <line x1="-26" y1="-112" x2="26" y2="-112" />
    </g>
  </g>
);

// ============================================================================
// EPISODE-SPECIFIC STORY SCENES (선택지 1개당 완전한 인생극장 영상 1개!)
// ============================================================================

const EpisodeWrongStorySvg: React.FC<{
  episode: ParticleV2TheaterEpisode;
  progress: number;
  time: number;
}> = ({ episode, progress, time }) => {
  const wrongP = episode.breakdown.wrongParticle;
  const p = Math.max(0, Math.min(1, progress));

  return (
    <g>
      <rect x="0" y="-65" width="1000" height="630" fill="#FFF1F2" />
      <rect x="0" y="425" width="1000" height="120" fill="#FECDD3" />
      <line x1="0" y1="425" x2="1000" y2="425" stroke="#0F172A" strokeWidth="4" />

      {/* EP 1: 상남자 플렉스 실패 (바벨 들다 꽈당!) */}
      {episode.id === 'eun-neun' && (() => {
        const lift = p < 0.38 ? p / 0.38 : Math.max(0, 1 - (p - 0.38) / 0.16);
        const bonk = p >= 0.52;
        const barbellY = bonk ? 358 : 374 - lift * 96;
        const wobble = !bonk && lift > 0.4 ? Math.sin(time * 38) * 7 : 0;

        return (
          <g>
            {/* Laughing monster watching from right */}
            <g transform="translate(765, 336) scale(1.05)">
              <ParticleMonsterSvg mode={bonk ? 'laugh' : 'smirk'} time={time} />
            </g>

            {/* Jollaman struggling & getting bonked */}
            <g
              transform={`translate(${330 + wobble}, ${bonk ? 388 : 350}) scale(${
                bonk ? 1.55 : 1.5
              }, ${bonk ? 0.95 : 1.5})`}
            >
              <JollamanCharacterSvg
                faceMode={bonk ? 'squashed' : 'panic'}
                isWalking={false}
                legSwing={0}
                armSwing={0}
                showHeadBump={bonk}
                walkTime={time}
                activeChar={wrongP}
              />
            </g>

            {/* Giant Heavy Barbell */}
            <g transform={`translate(330, ${barbellY})`}>
              <BarbellPropSvg angleDeg={bonk ? -12 : wobble * 1.4} />
            </g>

            {bonk && (
              <g transform="translate(330, 232)">
                <DizzyStarOrbitSvg walkTime={time} />
                <ComicImpactBurstSvg scale={0.6 + Math.min(1, (p - 0.52) / 0.3) * 0.55} />
              </g>
            )}
          </g>
        );
      })()}

      {/* EP 2: 괴물 메가폰편 오답 (잠든 괴물 귀에 "괴물가?!" 외쳐서 쫓겨남!) */}
      {episode.id === 'i-ga' && (() => {
        const wakeUp = p >= 0.38;
        const fling = p >= 0.48 ? (p - 0.48) / 0.52 : 0;
        const jollaX = wakeUp ? 310 - fling * 260 : 210 + (p / 0.38) * 100;
        const jollaY = wakeUp ? 350 - Math.sin(fling * Math.PI) * 140 : 350;
        const monsterX = wakeUp ? 690 - Math.min(1, (p - 0.38) / 0.2) * 150 : 690;

        return (
          <g>
            <g transform={`translate(${monsterX}, 328) scale(1.22)`}>
              <ParticleMonsterSvg mode={wakeUp ? 'angry' : 'sleeping'} time={time} />
            </g>

            <g transform={`translate(${jollaX}, ${jollaY}) rotate(${-fling * 420}) scale(1.48)`}>
              <JollamanCharacterSvg
                faceMode={wakeUp ? 'dizzy' : 'happy'}
                isWalking={!wakeUp}
                legSwing={!wakeUp ? Math.sin(time * 12) * 12 : 0}
                armSwing={0}
                walkTime={time}
                activeChar={wrongP}
              />
              {!wakeUp && (
                <g transform="translate(26, -12)">
                  <MegaphonePropSvg pulse={p > 0.18} />
                </g>
              )}
            </g>

            {wakeUp && p < 0.72 && (
              <g transform="translate(470, 275)">
                <ComicImpactBurstSvg scale={0.6 + Math.min(1, (p - 0.38) / 0.34) * 0.55} />
              </g>
            )}
          </g>
        );
      })()}

      {/* EP 3: 배트램펄린편 오답 (트램펄린에서 미끄러져 엉덩방아 쿵!) */}
      {episode.id === 'eul-reul' && (() => {
        const bouncePhase = p < 0.35 ? p / 0.35 : 1;
        const jumpP = p >= 0.35 ? (p - 0.35) / 0.65 : 0;
        const jollaX =
          p < 0.35
            ? 150 + bouncePhase * 180
            : jumpP < 0.55
            ? 330 + (jumpP / 0.55) * 150
            : 480;
        const jollaY =
          p < 0.35
            ? 352
            : jumpP < 0.55
            ? 340 - Math.sin((jumpP / 0.55) * Math.PI) * 170
            : 386;
        const crashed = jumpP >= 0.55;

        return (
          <g>
            <g transform="translate(770, 326) scale(1.15)">
              <ParticleMonsterSvg mode={crashed ? 'laugh' : 'nosePick'} time={time} />
            </g>

            <g transform="translate(330, 392)">
              <TrampolinePropSvg dip={p > 0.25 && p < 0.45 ? 1 : 0} />
            </g>

            <g
              transform={`translate(${jollaX}, ${jollaY}) rotate(${
                crashed ? 85 : jumpP > 0 ? jumpP * 320 : 0
              }) scale(1.48)`}
            >
              <JollamanCharacterSvg
                faceMode={crashed ? 'dizzy' : jumpP > 0 ? 'panic' : 'happy'}
                isWalking={p < 0.28}
                legSwing={p < 0.28 ? Math.sin(time * 18) * 16 : 0}
                armSwing={0}
                walkTime={time}
                activeChar={wrongP}
              />
            </g>

            {crashed && (
              <g transform="translate(480, 320)">
                <DizzyStarOrbitSvg walkTime={time} />
                <ComicImpactBurstSvg scale={0.6 + Math.min(1, (jumpP - 0.55) / 0.3) * 0.55} />
              </g>
            )}
          </g>
        );
      })()}

      {/* EP 4: 왕파리채 & 막춤편 오답 (왕파리채 반동에 본인이 맞고 핑글!) */}
      {episode.id === 'wa-gwa' && (() => {
        const whack = p >= 0.42;
        const spin = whack ? (p - 0.42) / 0.58 : 0;
        const swatterAngle = p < 0.3 ? -35 : p < 0.44 ? 42 : -55;

        return (
          <g>
            <g transform="translate(790, 354) scale(1.45)">
              <GirlfriendJollamanSvg walkTime={time} pose={whack ? 'shock' : 'dating'} facing={-1} />
            </g>
            <g transform="translate(590, 336) scale(0.98)">
              <ParticleMonsterSvg mode={whack ? 'laugh' : 'doze'} time={time} />
            </g>

            {/* Giant Flyswatter rebounding back on Jollaman */}
            <g transform="translate(340, 392)">
              <GiantFlyswatterSvg angleDeg={swatterAngle} />
            </g>

            <g
              transform={`translate(${245 - spin * 140}, ${352 - Math.sin(spin * Math.PI) * 90}) rotate(${
                -spin * 480
              }) scale(1.48)`}
            >
              <JollamanCharacterSvg
                faceMode={whack ? 'dizzy' : 'happy'}
                isWalking={!whack}
                legSwing={!whack ? Math.sin(time * 12) * 14 : 0}
                armSwing={0}
                walkTime={time}
                activeChar={wrongP}
              />
            </g>

            {whack && (
              <g transform="translate(265, 275)">
                <ComicImpactBurstSvg scale={0.6 + Math.min(1, (p - 0.42) / 0.3) * 0.55} />
              </g>
            )}
          </g>
        );
      })()}
    </g>
  );
};

const EpisodeRightStorySvg: React.FC<{
  episode: ParticleV2TheaterEpisode;
  progress: number;
  time: number;
}> = ({ episode, progress, time }) => {
  const correctP = episode.breakdown.correctParticle;
  const p = Math.max(0, Math.min(1, progress));

  return (
    <g>
      <rect x="0" y="-65" width="1000" height="630" fill="#ECFDF5" />
      <rect x="0" y="425" width="1000" height="120" fill="#A7F3D0" />
      <line x1="0" y1="425" x2="1000" y2="425" stroke="#0F172A" strokeWidth="4" />

      {/* EP 1: 상남자 플렉스편 (바벨 한 손 번쩍 + 선글라스 + 날라차기로 괴물 KO!) */}
      {episode.id === 'eun-neun' && (() => {
        const flexEnd = p < 0.52;
        const kickP = flexEnd ? 0 : (p - 0.52) / 0.48;
        const liftY = flexEnd ? 368 - Math.min(1, p / 0.3) * 145 : 220;
        const jollaX = flexEnd ? 320 : 320 + Math.min(1, kickP / 0.45) * 320;
        const jollaY = flexEnd ? 350 : 350 - Math.sin(Math.min(1, kickP / 0.45) * Math.PI) * 95;
        const monsterHit = kickP >= 0.42;
        const flyOff = monsterHit ? (kickP - 0.42) / 0.58 : 0;

        return (
          <g>
            {/* Startled / KO Monster */}
            <g
              transform={`translate(${760 + flyOff * 280}, ${336 - flyOff * 180}) rotate(${
                flyOff * 420
              }) scale(${1.05 * (1 - flyOff * 0.4)})`}
            >
              <ParticleMonsterSvg mode={monsterHit ? 'ko' : 'angry'} time={time} />
            </g>

            {/* Jollaman Flexing & Flying Kick */}
            <g transform={`translate(${jollaX}, ${jollaY}) scale(1.52)`}>
              <JollamanCharacterSvg
                faceMode="happy"
                isWalking={false}
                legSwing={flexEnd ? 0 : 18}
                armSwing={0}
                walkTime={time}
                activeChar={correctP}
              />
              {/* Cool Black Sunglasses */}
              <g transform="translate(0, -37)">
                <rect x="-13" y="-4" width="11" height="7" rx="2" fill="#0F172A" />
                <rect x="2" y="-4" width="11" height="7" rx="2" fill="#0F172A" />
                <line x1="-2" y1="-1" x2="2" y2="-1" stroke="#0F172A" strokeWidth="2.5" />
              </g>
            </g>

            {flexEnd && (
              <g transform={`translate(320, ${liftY})`}>
                <BarbellPropSvg angleDeg={Math.sin(time * 8) * 3} />
              </g>
            )}

            {monsterHit && (
              <g transform="translate(690, 300)">
                <SparkleBurstSvg color="#F59E0B" progress={Math.min(1, flyOff * 1.4)} />
              </g>
            )}
          </g>
        );
      })()}

      {/* EP 2: 괴물 메가폰편 정답 (잠든 괴물 옆에서 사뿐히 더블 킥 & 쉿!) */}
      {episode.id === 'i-ga' && (() => {
        const tiptoe = Math.min(1, p / 0.48);
        const pose = p >= 0.52;
        const bounce = pose ? Math.abs(Math.sin(time * 10)) * 18 : 0;

        return (
          <g>
            {/* Monster snoring peacefully the entire time */}
            <g transform="translate(690, 336) scale(1.22)">
              <ParticleMonsterSvg mode="sleeping" time={time} />
            </g>

            {/* Jollaman tiptoes up gently with megaphone -> happy bounce */}
            <g transform={`translate(${210 + tiptoe * 210}, ${350 - bounce}) scale(1.52)`}>
              <JollamanCharacterSvg
                faceMode="happy"
                isWalking={!pose}
                legSwing={!pose ? Math.sin(time * 8) * 10 : 0}
                armSwing={0}
                walkTime={time}
                activeChar={correctP}
              />
              <g transform="translate(26, -12) rotate(-18)">
                <MegaphonePropSvg pulse={false} />
              </g>
            </g>

            {pose && (
              <g transform="translate(420, 260)">
                <SparkleBurstSvg color="#0EA5E9" progress={Math.min(1, (p - 0.52) / 0.4)} />
              </g>
            )}
          </g>
        );
      })()}

      {/* EP 3: 배트램펄린편 정답 (트램펄린 점프 -> 회오리 킥으로 괴물 우주 발사!) */}
      {episode.id === 'eul-reul' && (() => {
        const runP = Math.min(1, p / 0.28);
        const airP = p >= 0.28 ? Math.min(1, (p - 0.28) / 0.34) : 0;
        const kickHit = p >= 0.58;
        const flyOff = kickHit ? (p - 0.58) / 0.42 : 0;
        const jollaX =
          p < 0.28
            ? 140 + runP * 190
            : p < 0.62
            ? 330 + airP * 330
            : 660;
        const jollaY =
          p < 0.28
            ? 350
            : p < 0.62
            ? 340 - Math.sin(airP * Math.PI) * 195
            : 350;

        return (
          <g>
            <g
              transform={`translate(${765 + flyOff * 300}, ${326 - flyOff * 280}) rotate(${
                flyOff * 720
              }) scale(${1.15 * Math.max(0.25, 1 - flyOff * 0.7)})`}
            >
              <ParticleMonsterSvg mode={kickHit ? 'ko' : 'nosePick'} time={time} />
            </g>

            <g transform="translate(330, 392)">
              <TrampolinePropSvg dip={p > 0.22 && p < 0.36 ? 1 : 0} />
            </g>

            {p >= 0.32 && p < 0.68 && (
              <g transform={`translate(${jollaX}, ${jollaY + 10})`}>
                <SwirlingTornadoSvg walkTime={time} scale={1.15} />
              </g>
            )}

            <g
              transform={`translate(${jollaX}, ${jollaY}) rotate(${
                p >= 0.28 && p < 0.62 ? airP * 720 : 0
              }) scale(1.5)`}
            >
              <JollamanCharacterSvg
                faceMode="happy"
                isWalking={p < 0.28}
                legSwing={p < 0.28 ? Math.sin(time * 16) * 16 : 0}
                armSwing={0}
                walkTime={time}
                activeChar={correctP}
              />
            </g>

            {kickHit && (
              <g transform="translate(720, 290)">
                <SparkleBurstSvg color="#7C3AED" progress={Math.min(1, flyOff * 1.4)} />
              </g>
            )}
          </g>
        );
      })()}

      {/* EP 4: 왕파리채 & 막춤편 정답 (왕파리채로 방해꾼 괴물 날리고 여자친구와 신나는 막춤!) */}
      {episode.id === 'wa-gwa' && (() => {
        const swatP = p >= 0.26 ? Math.min(1, (p - 0.26) / 0.18) : 0;
        const monsterGone = p >= 0.36;
        const flyOff = monsterGone ? (p - 0.36) / 0.64 : 0;
        const dance = p >= 0.45;
        const danceBob = dance ? Math.abs(Math.sin(time * 15)) * 18 : 0;
        const danceWiggle = dance ? Math.sin(time * 18) * 14 : 0;
        const swatterAngle = p < 0.26 ? -40 : p < 0.42 ? -40 + swatP * 115 : 35;

        return (
          <g>
            {/* Pesky Monster whacked clean away */}
            {flyOff < 0.95 && (
              <g
                transform={`translate(${540 - flyOff * 80}, ${336 - flyOff * 340}) rotate(${
                  flyOff * 600
                }) scale(${Math.max(0.2, 1 - flyOff * 0.75)})`}
              >
                <ParticleMonsterSvg mode={monsterGone ? 'ko' : 'doze'} time={time} />
              </g>
            )}

            {/* Giant Flyswatter smack! */}
            {!dance && (
              <g transform="translate(450, 372)">
                <GiantFlyswatterSvg angleDeg={swatterAngle} />
              </g>
            )}

            {/* Girlfriend joining the crazy happy dance */}
            <g transform={`translate(${730 - (dance ? 90 : 0)}, ${352 - danceBob * 0.8}) rotate(${-danceWiggle * 0.5}) scale(1.48)`}>
              <GirlfriendJollamanSvg walkTime={time} pose={dance ? 'happy' : 'dating'} facing={-1} />
            </g>

            {/* Jollaman dancing wildly with hearts! */}
            <g transform={`translate(${dance ? 430 : 280 + Math.min(1, p / 0.26) * 90}, ${350 - danceBob}) rotate(${danceWiggle}) scale(1.52)`}>
              <JollamanCharacterSvg
                faceMode="happy"
                isWalking={!dance}
                legSwing={!dance ? Math.sin(time * 14) * 14 : Math.sin(time * 22) * 18}
                armSwing={dance ? Math.sin(time * 22) * 24 : 0}
                walkTime={time}
                activeChar={correctP}
              />
            </g>

            {monsterGone && p < 0.65 && (
              <g transform="translate(530, 290)">
                <ComicImpactBurstSvg scale={0.6 + Math.min(1, (p - 0.36) / 0.29) * 0.55} />
              </g>
            )}

            {dance && (
              <g transform="translate(535, 225)">
                <FloatingHeartsSvg walkTime={time} big />
              </g>
            )}
          </g>
        );
      })()}
    </g>
  );
};

// ============================================================================
// MAIN SIMULATION COMPONENT
// ============================================================================

interface JollamanParticleV2SimulationProps {
  audioEnabled?: boolean;
}

export const JollamanParticleV2Simulation: React.FC<JollamanParticleV2SimulationProps> = ({
  audioEnabled = true,
}) => {
  const { lang } = useI18n();
  const {
    episode,
    episodeIdx,
    beat,
    beatProgress,
    walkTime,
    hoverSide,
    setHoverSide,
    selectedSide,
    chosenSideRef,
    clearedEpisodes,
    bgmEnabled,
    setBgmEnabled,
    handleSelectEpisode,
    handleSelectSide,
    handleCloseReveal,
    handleStartAutoplay,
    handleStopAutoplay,
    getCameraViewBox,
  } = useParticleTheaterEngine<ParticleV2TheaterEpisode>({
    seriesNum: 12,
    seriesTitle: '13. J-조사맨 (은·이·을·와)',
    episodes: THEATER_EPISODES,
    audioEnabled,
    bgmTrack: 'latin',
    cutSequence: ['decision', 'resolve', 'wrongAction', 'rightPrimary', 'reveal'],
    skipResolveBeat: false,
    suppressDefaultAudio: true,
    decisionAutoplayDuration: 1.5,
    resolveDuration: 0.72,
    getWrongDuration: () => 3.3,
    getRightPrimaryDuration: () => 3.5,
    revealAutoplayDuration: 2.2,
    getTotalCatalogSec: () => 11.2,
    onBeatEnter: (nextBeat, ep, _chosen, userInitiated) => {
      if (nextBeat === 'decision') {
        if (userInitiated) {
          playParticleV2Sfx('decisionSuspense');
          speakKorean(`${ep.promptBefore}, ${ep.promptAfter}`, 1.0);
        }
      } else if (nextBeat === 'resolve') {
        playParticleV2Sfx('decisionResolve');
        speakKorean('그래, 결심했어!', 1.08);
      } else if (nextBeat === 'wrongAction') {
        playParticleV2Sfx('monsterRoar');
        speakKorean(ep.wrongReasonTts ?? `땡! ${ep.wrongSentenceTag}`, 1.02);
      } else if (nextBeat === 'rightPrimary') {
        playSuccessChime();
        speakKorean(ep.completedSentence, 1.0);
      }
    },
    onBeatTick: (curBeat, prog, ep, sfxFlags, audioOn) => {
      if (!audioOn) return;
      if (curBeat === 'wrongAction' && prog > 0.42 && !sfxFlags.wrongHit) {
        sfxFlags.wrongHit = true;
        playParticleV2Sfx('wrongBuzzer');
        playCartoonSplat();
      }
      if (curBeat === 'rightPrimary' && prog > 0.48 && !sfxFlags.rightHit) {
        sfxFlags.rightHit = true;
        if (ep.id === 'wa-gwa') {
          playParticleV2Sfx('fireworksDance');
        } else {
          playCartoonImpact();
        }
      }
    },
  });

  const stageBgClass =
    beat === 'wrongAction'
      ? 'bg-rose-50'
      : beat === 'rightPrimary' || beat === 'reveal'
      ? 'bg-emerald-50'
      : 'bg-sky-50';

  const footerText =
    beat === 'wrongAction'
      ? `${episode.wrongSentenceTag} ❌ (${episode.wrongKoreanCue})`
      : beat === 'rightPrimary' || beat === 'reveal'
      ? `${episode.completedSentence} (${episode.englishMeaning})`
      : `${episode.promptBefore} [ ${episode.leftOption} / ${episode.rightOption} ] ${episode.promptAfter}`;

  return (
    <ParticleTheaterShell
      title="13. J-조사맨 (은·이·을·와)"
      ariaLabel={`J-조사맨 ${episode.title} 인생극장 무대`}
      stageBgClass={stageBgClass}
      cameraViewBox={getCameraViewBox(500)}
      episodes={THEATER_EPISODES}
      episode={episode}
      episodeIdx={episodeIdx}
      clearedEpisodes={clearedEpisodes}
      beat={beat}
      audioEnabled={audioEnabled}
      bgmTrack="latin"
      bgmEnabled={bgmEnabled}
      onToggleBgm={() => setBgmEnabled((prev) => !prev)}
      onSelectEpisode={handleSelectEpisode}
      onSelectSide={handleSelectSide}
      onStartAutoplay={handleStartAutoplay}
      onStopAutoplay={handleStopAutoplay}
      onCloseReveal={handleCloseReveal}
      footerText={footerText}
      flashcard={{
        glyph: episode.breakdown.correctParticle,
        subLabel: episode.completedSentence,
        accentColor: episode.accentColor,
        headlineNode: (
          <>
            <span style={{ color: episode.accentColor }}>{episode.breakdown.mergedWord}</span>{' '}
            <span>{episode.breakdown.wordAfter}</span>
          </>
        ),
        headlineCharLen: episode.completedSentence.length,
        meaning: tWordMeaning(12, episode.id, episode.englishMeaning),
        romanization: romanizeKorean(episode.completedSentence),
        cornerIcon: getSeriesCornerIcon(12, episode.id, walkTime),
      }}
      externalTipNode={
        <UnifiedStageTipBox
          {...getParticleV2Tip(lang, {
            batchimChar: episode.breakdown.batchimChar,
            correctParticle: episode.breakdown.correctParticle,
            wrongParticle: episode.breakdown.wrongParticle,
            targetWord: `${episode.breakdown.prefixChars.join('')}${episode.breakdown.targetWord}`,
            completedSentence: episode.completedSentence,
            englishCue: episode.englishMeaning,
            beat,
          })}
        />
      }
    >
      {/* 1. 선택 무대 (불필요한 말풍선/상자 없이 깔끔하게) */}
      {beat === 'decision' && (
        <MinimalDecisionStageSvg
          episode={episode}
          time={walkTime}
          hoverSide={hoverSide}
          selectedSide={selectedSide}
          onSelectSide={handleSelectSide}
          onHoverSide={setHoverSide}
        />
      )}

      {/* 2. 결심 순간 ("그래, 결심했어!") */}
      {beat === 'resolve' && (
        <MinimalResolveCutSvg
          episode={episode}
          chosenSide={chosenSideRef.current}
          progress={beatProgress}
          time={walkTime}
        />
      )}

      {/* 3A. 오답 선택 시: 해당 에피소드만의 코믹 스토리 영상 1개 */}
      {beat === 'wrongAction' && (
        <EpisodeWrongStorySvg episode={episode} progress={beatProgress} time={walkTime} />
      )}

      {/* 3B. 정답 선택 시: 해당 에피소드만의 통쾌한 스토리 영상 1개 */}
      {(beat === 'rightPrimary' || beat === 'reveal') && (
        <EpisodeRightStorySvg
          episode={episode}
          progress={beat === 'reveal' ? 1 : beatProgress}
          time={walkTime}
        />
      )}

      {/* 상단 최소 문장 배너 (중첩 박스 없이 딱 필수 문장만!) */}
      {(beat === 'decision' || beat === 'wrongAction' || beat === 'rightPrimary') && (
        <MinimalPromptPillSvg
          before={episode.promptBefore}
          slotText={
            beat === 'decision'
              ? '?'
              : beat === 'wrongAction'
              ? episode.breakdown.wrongParticle
              : episode.breakdown.correctParticle
          }
          after={episode.promptAfter}
          mode={beat === 'decision' ? 'blank' : beat === 'wrongAction' ? 'wrong' : 'right'}
        />
      )}
    </ParticleTheaterShell>
  );
};
