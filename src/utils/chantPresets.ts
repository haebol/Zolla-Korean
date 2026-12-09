// Chant Song Presets:
//   [PART 1: 100% 1:1 Matched with Existing Jollaman Simulations Series 1 ~ 12]
//   - Series 1 (Sim 1~4): 한글 40자 · 2단 세트 / 이름편 / 단어편 (40)
//   - Series 2 (Sim 5~7): 받침1(7) + 받침2(9) + 겹앞(8) + 겹뒤(7) = 받침·겹받침 31종 1:1 완벽 대응
//   - Series 3 (Sim 8~11): 변동1(10) + 변동2(8) + 불규칙(8) + 첨가(8) = 음운변동·불규칙·첨가 34종 1:1 완벽 대응
//   - Series 4 (Sim 12): J-조사맨 4부작 (은/는·이/가·을/를·와/과) 1:1 완벽 대응
//
//   [PART 2: NEW Next Chant Song Series (시뮬 이후 다음 커리큘럼)]
//   - Series 5 (신작): 확장 조사 짝꿍 (에·에서·에게·로·으로·부터·까지·도·만 8종)
//   - Series 6 (신작): 왕초보 필수 동사·형용사 활용 & 생존 회화 (16종)
//   - Series 7 (신작): 실전 K-패턴 & 시제·존댓말 챈트 (-고 싶어요·-지 마세요·숫자·요일 12종)
//
// Fixed 4-Beat Chant Formula: Beat 1 (Sound) -> Beat 2 (Sound) -> Beat 3 (Word/Pronunciation) -> Beat 4 (Rest + Clap 👏!)

import { romanizeKorean } from './koreanRomanizer';

export type ChantHangulGroup =
  // Sim 1~4 groups
  | 'consonant'
  | 'double'
  | 'vowel'
  | 'compound'
  // Sim 5~7 groups
  | 'batchim1'
  | 'batchim2'
  | 'double_front'
  | 'double_back'
  // Sim 8~12, 17 groups
  | 'phonology1'
  | 'phonology2'
  | 'addition'
  | 'regular'
  | 'irregular'
  // Sim 12 group
  | 'particle_v2'
  // New Series 5~7 groups
  | 'particle_ext'
  | 'particle_tier3'
  | 'daily_verb'
  | 'daily_phrase'
  | 'pattern_honorific'
  | 'pattern_count_day'
  | 'ga_expression'
  | 'meok_expression'
  | 'ha_expression'
  | 'bo_expression'
  | 'jo_expression'
  | 'manna_expr2'
  | 'sa_expr2'
  | 'ilk_expr2'
  | 'mandeul_expr2'
  | 'geot_expr2'
  | 'ju_expr3'
  | 'bat_expr3'
  | 'yeol_expr3'
  | 'deut_expr3'
  | 'dop_expr3'
  | 'ut_expr4'
  | 'ul_expr4'
  | 'gochi_expr4'
  | 'keu_expr4'
  | 'chup_expr4'
  | 'al_expr5'
  | 'jjik_expr5'
  | 'jit_expr5'
  | 'ppareu_expr5'
  | 'swip_expr5'
  | 'custom';

export type ChantPresetId =
  | 'hangul40_combo'
  | 'hangul40_names'
  | 'hangul40_words'
  | 'batchim_chant'
  | 'phonology_chant'
  | 'particles_chant'
  | 'particles_next_chant'
  | 'particles_tier3_chant'
  | 'daily_verbs_phrases'
  | 'tense_honorific_chant'
  | 'ga_expression_chant'
  | 'expr2_chant'
  | 'expr3_chant'
  | 'expr4_chant'
  | 'expr5_chant';

export interface ChantPresetOption {
  id: ChantPresetId;
  tier: 'sim_match' | 'next_series';
  seriesBadge: string;
  label: string;
  titleForExport: string;
  groups: { id: ChantHangulGroup | 'all'; label: string }[];
}

export const CHANT_PRESET_OPTIONS: ChantPresetOption[] = [
  // === PART 1: Existing Jollaman Sim 1~12 (1:1 Match) ===
  {
    id: 'hangul40_combo',
    tier: 'sim_match',
    seriesBadge: '시뮬 1~4',
    label: '1탄 · 한글 40자 2단세트',
    titleForExport: '1탄 · 한글 40자 리듬 챈트송 (시뮬 1~4 1:1)',
    groups: [
      { id: 'all', label: '전체 40' },
      { id: 'consonant', label: '자음 14' },
      { id: 'double', label: '쌍자음 5' },
      { id: 'vowel', label: '모음 10' },
      { id: 'compound', label: '복합모음 11' },
    ],
  },
  {
    id: 'hangul40_names',
    tier: 'sim_match',
    seriesBadge: '시뮬 1~4',
    label: '1탄 · 이름편 (40)',
    titleForExport: '1탄 · 한글 40자 이름 챈트송',
    groups: [
      { id: 'all', label: '전체 40' },
      { id: 'consonant', label: '자음 14' },
      { id: 'double', label: '쌍자음 5' },
      { id: 'vowel', label: '모음 10' },
      { id: 'compound', label: '복합모음 11' },
    ],
  },
  {
    id: 'hangul40_words',
    tier: 'sim_match',
    seriesBadge: '시뮬 1~4',
    label: '1탄 · 단어편 (40)',
    titleForExport: '1탄 · 한글 40자 단어 챈트송',
    groups: [
      { id: 'all', label: '전체 40' },
      { id: 'consonant', label: '자음 14' },
      { id: 'double', label: '쌍자음 5' },
      { id: 'vowel', label: '모음 10' },
      { id: 'compound', label: '복합모음 11' },
    ],
  },
  {
    id: 'batchim_chant',
    tier: 'sim_match',
    seriesBadge: '시뮬 5~7',
    label: '🎯 2탄 · 받침·겹받침 (33)',
    titleForExport: '2탄 · 받침·겹받침 33종 챈트송 (시뮬 5~7 1:1)',
    groups: [
      { id: 'all', label: '전체 33' },
      { id: 'batchim1', label: '대표받침 7종 (7)' },
      { id: 'batchim2', label: '끝소리 변신 (8)' },
      { id: 'double_front', label: '겹받침 11종 (11)' },
      { id: 'double_back', label: 'ㅎ·ㄶ·ㅀ 받침 (7)' },
    ],
  },
  {
    id: 'phonology_chant',
    tier: 'sim_match',
    seriesBadge: '시뮬 8~12',
    label: '🪄 3탄 · 발음·활용 완성 (45)',
    titleForExport: '3탄 · 발음변동·용언활용 45종 챈트송 (시뮬 8~12 1:1)',
    groups: [
      { id: 'all', label: '전체 45' },
      { id: 'phonology1', label: '연음·거센·된소리 (12)' },
      { id: 'phonology2', label: '비음·유음·구개음 (10)' },
      { id: 'addition', label: '사잇소리·ㄴ첨가 (6)' },
      { id: 'regular', label: '규칙활용 (10)' },
      { id: 'irregular', label: '불규칙 (7)' },
    ],
  },
  {
    id: 'particles_chant',
    tier: 'sim_match',
    seriesBadge: '시뮬 13',
    label: '⚔️ 기본조사 · 은·이·을·와 (4부작)',
    titleForExport: '은·이·을·와 기본조사 4부작 챈트송 (1:1)',
    groups: [
      { id: 'all', label: '전체 4부작' },
    ],
  },

  // === PART 2: Matched 1:1 with Jollaman Sim 14~19 ===
  {
    id: 'particles_next_chant',
    tier: 'next_series',
    seriesBadge: '시뮬 14',
    label: '🧭 장소방향 · 에·에서·로 (8)',
    titleForExport: '에·에서·로 장소·방향·시간 조사 리듬 챈트송 (1:1)',
    groups: [
      { id: 'all', label: '전체 8' },
    ],
  },
  {
    id: 'particles_tier3_chant',
    tier: 'next_series',
    seriesBadge: '시뮬 15',
    label: '🔥 비교범위 · 의·랑·보다 (8)',
    titleForExport: '의·랑·보다 소유·비교·비유 조사 리듬 챈트송 (1:1)',
    groups: [
      { id: 'all', label: '전체 8' },
    ],
  },
  {
    id: 'daily_verbs_phrases',
    tier: 'next_series',
    seriesBadge: '시뮬 14 (6탄)',
    label: '🗣️ 6탄 · 필수동사·회화 (16)',
    titleForExport: '6탄 · 왕초보 필수 동사·생존 회화 챈트송 (시뮬 14 1:1)',
    groups: [
      { id: 'all', label: '전체 16' },
      { id: 'daily_verb', label: '필수 동사 8' },
      { id: 'daily_phrase', label: '생존 회화 8' },
    ],
  },
  {
    id: 'tense_honorific_chant',
    tier: 'next_series',
    seriesBadge: '시뮬 15 (7탄)',
    label: '🚀 7탄 · K-패턴·숫자·요일 (12)',
    titleForExport: '7탄 · K-패턴 문형·고유어 숫자·요일 리듬 챈트송 (시뮬 15 1:1)',
    groups: [
      { id: 'all', label: '전체 12' },
      { id: 'pattern_honorific', label: '만능 문형 6' },
      { id: 'pattern_count_day', label: '숫자·요일 6' },
    ],
  },
  {
    id: 'ga_expression_chant',
    tier: 'next_series',
    seriesBadge: '시뮬 16',
    label: '🎬 시제·의향 표현 (50)',
    titleForExport: '시제·의향 표현 · 가다·먹다·하다·보다·좋다 10종 리듬 챈트송',
    groups: [
      { id: 'all', label: '전체 50' },
      { id: 'ga_expression', label: '가다 (10)' },
      { id: 'meok_expression', label: '먹다 (10)' },
      { id: 'ha_expression', label: '하다 (10)' },
      { id: 'bo_expression', label: '보다 (10)' },
      { id: 'jo_expression', label: '좋다 (10)' },
    ],
  },
  {
    id: 'expr2_chant',
    tier: 'next_series',
    seriesBadge: '시뮬 17',
    label: '🎬 부정·가능 표현 (50)',
    titleForExport: '부정·가능 표현 · 만나다·사다·읽다·만들다·걷다 10종 리듬 챈트송',
    groups: [
      { id: 'all', label: '전체 50' },
      { id: 'manna_expr2', label: '만나다 (10)' },
      { id: 'sa_expr2', label: '사다 (10)' },
      { id: 'ilk_expr2', label: '읽다 (10)' },
      { id: 'mandeul_expr2', label: '만들다 (10)' },
      { id: 'geot_expr2', label: '걷다 (10)' },
    ],
  },
  {
    id: 'expr3_chant',
    tier: 'next_series',
    seriesBadge: '시뮬 18',
    label: '🎬 요청·감정 표현 (50)',
    titleForExport: '요청·감정 표현 · 주다·받다·열다·듣다·돕다 10종 리듬 챈트송',
    groups: [
      { id: 'all', label: '전체 50' },
      { id: 'ju_expr3', label: '주다 (10)' },
      { id: 'bat_expr3', label: '받다 (10)' },
      { id: 'yeol_expr3', label: '열다 (10)' },
      { id: 'deut_expr3', label: '듣다 (10)' },
      { id: 'dop_expr3', label: '돕다 (10)' },
    ],
  },
  {
    id: 'expr4_chant',
    tier: 'next_series',
    seriesBadge: '시뮬 19',
    label: '🔗 연결표현 · 문장 잇기 (50)',
    titleForExport: '연결표현 · 웃다·울다·고치다·크다·춥다 새 어미 10종 챈트송',
    groups: [
      { id: 'all', label: '전체 50' },
      { id: 'ut_expr4', label: '웃다 (10)' },
      { id: 'ul_expr4', label: '울다 (10)' },
      { id: 'gochi_expr4', label: '고치다 (10)' },
      { id: 'keu_expr4', label: '크다 (10)' },
      { id: 'chup_expr4', label: '춥다 (10)' },
    ],
  },
  {
    id: 'expr5_chant',
    tier: 'next_series',
    seriesBadge: '시뮬 20',
    label: '🤖 추측·변화·비교 표현 (50)',
    titleForExport: '추측·변화·비교 · 알다·찍다·짓다·빠르다·쉽다 10종 챈트송',
    groups: [
      { id: 'all', label: '전체 50' },
      { id: 'al_expr5', label: '알다 (10)' },
      { id: 'jjik_expr5', label: '찍다 (10)' },
      { id: 'jit_expr5', label: '짓다 (10)' },
      { id: 'ppareu_expr5', label: '빠르다 (10)' },
      { id: 'swip_expr5', label: '쉽다 (10)' },
    ],
  },
];

export interface ChantPhrase {
  beats: [string, string, string];
  rawText: string;
}

export interface ChantItem {
  id: string;
  mainChar: string;
  phrases: ChantPhrase[]; // 1 phrase (normal) or 2 phrases ('/' 2단 세트)
  meaning: string;
  group: ChantHangulGroup;
  color: string;
  /** Mapped Jollaman scene visual key or 'prop:EMOJI|LABEL' */
  sceneKey: string;
}

interface Hangul40Seed {
  char: string;
  name: string;
  sound: string;
  word: string;
  meaningWord: string;
  meaningName: string;
  group: ChantHangulGroup;
  color: string;
}

interface ExtraChantSeed {
  char: string;
  line: string;
  meaning: string;
  group: ChantHangulGroup;
  color: string;
  sceneKey: string;
}

// Sim 1~4 Exact 1:1 Data (Consonants 14 + Double 5 + Vowels 10 + Compound 11)
export const HANGUL_40_SEEDS: Hangul40Seed[] = [
  // Sim 1: Consonants (14)
  { char: 'ㄱ', name: '기역', sound: '그', word: '기차', meaningWord: 'train', meaningName: 'giyeok', group: 'consonant', color: '#EF4444' },
  { char: 'ㄴ', name: '니은', sound: '느', word: '나무', meaningWord: 'tree', meaningName: 'nieun', group: 'consonant', color: '#F97316' },
  { char: 'ㄷ', name: '디귿', sound: '드', word: '다리', meaningWord: 'bridge', meaningName: 'digeut', group: 'consonant', color: '#EAB308' },
  { char: 'ㄹ', name: '리을', sound: '르', word: '로켓', meaningWord: 'rocket', meaningName: 'rieul', group: 'consonant', color: '#22C55E' },
  { char: 'ㅁ', name: '미음', sound: '므', word: '모기', meaningWord: 'mosquito', meaningName: 'mieum', group: 'consonant', color: '#10B981' },
  { char: 'ㅂ', name: '비읍', sound: '브', word: '번개', meaningWord: 'lightning', meaningName: 'bieup', group: 'consonant', color: '#06B6D4' },
  { char: 'ㅅ', name: '시옷', sound: '스', word: '사자', meaningWord: 'lion', meaningName: 'siot', group: 'consonant', color: '#0EA5E9' },
  { char: 'ㅇ', name: '이응', sound: '으', word: '오리', meaningWord: 'duck', meaningName: 'ieung', group: 'consonant', color: '#3B82F6' },
  { char: 'ㅈ', name: '지읒', sound: '즈', word: '자동차', meaningWord: 'car', meaningName: 'jieut', group: 'consonant', color: '#6366F1' },
  { char: 'ㅊ', name: '치읓', sound: '츠', word: '춤', meaningWord: 'dance', meaningName: 'chieut', group: 'consonant', color: '#8B5CF6' },
  { char: 'ㅋ', name: '키읔', sound: '크', word: '코끼리', meaningWord: 'elephant', meaningName: 'kieuk', group: 'consonant', color: '#A855F7' },
  { char: 'ㅌ', name: '티읕', sound: '트', word: '토끼', meaningWord: 'rabbit', meaningName: 'tieut', group: 'consonant', color: '#EC4899' },
  { char: 'ㅍ', name: '피읖', sound: '프', word: '풍선', meaningWord: 'balloon', meaningName: 'pieup', group: 'consonant', color: '#F43F5E' },
  { char: 'ㅎ', name: '히읗', sound: '흐', word: '호랑이', meaningWord: 'tiger', meaningName: 'hieut', group: 'consonant', color: '#E11D48' },

  // Sim 3: Double Consonants (5)
  { char: 'ㄲ', name: '쌍기역', sound: '끄', word: '까마귀', meaningWord: 'crow', meaningName: 'ssang-giyeok', group: 'double', color: '#DC2626' },
  { char: 'ㄸ', name: '쌍디귿', sound: '뜨', word: '똥', meaningWord: 'poop', meaningName: 'ssang-digeut', group: 'double', color: '#92400E' },
  { char: 'ㅃ', name: '쌍비읍', sound: '쁘', word: '뽀뽀', meaningWord: 'kiss', meaningName: 'ssang-bieup', group: 'double', color: '#EC4899' },
  { char: 'ㅆ', name: '쌍시옷', sound: '쓰', word: '쓰레기차', meaningWord: 'garbage truck', meaningName: 'ssang-siot', group: 'double', color: '#16A34A' },
  { char: 'ㅉ', name: '쌍지읒', sound: '쯔', word: '짝꿍', meaningWord: 'best buddy', meaningName: 'ssang-jieut', group: 'double', color: '#0D9488' },

  // Sim 2: Basic Vowels (10) — 1:1 with JollamanVowelSimulation (으스스, 이빨괴물!)
  { char: 'ㅏ', name: '아', sound: '아', word: '아기', meaningWord: 'baby', meaningName: 'a', group: 'vowel', color: '#EC4899' },
  { char: 'ㅑ', name: '야', sound: '야', word: '야구공', meaningWord: 'baseball', meaningName: 'ya', group: 'vowel', color: '#F97316' },
  { char: 'ㅓ', name: '어', sound: '어', word: '어항', meaningWord: 'fishbowl', meaningName: 'eo', group: 'vowel', color: '#0EA5E9' },
  { char: 'ㅕ', name: '여', sound: '여', word: '여우', meaningWord: 'fox', meaningName: 'yeo', group: 'vowel', color: '#EA580C' },
  { char: 'ㅗ', name: '오', sound: '오', word: '오징어', meaningWord: 'squid', meaningName: 'o', group: 'vowel', color: '#9333EA' },
  { char: 'ㅛ', name: '요', sound: '요', word: '요요', meaningWord: 'yo-yo', meaningName: 'yo', group: 'vowel', color: '#E11D48' },
  { char: 'ㅜ', name: '우', sound: '우', word: '우주선', meaningWord: 'spaceship', meaningName: 'u', group: 'vowel', color: '#10B981' },
  { char: 'ㅠ', name: '유', sound: '유', word: '유령', meaningWord: 'ghost', meaningName: 'yu', group: 'vowel', color: '#0284C7' },
  { char: 'ㅡ', name: '으', sound: '으', word: '으스스', meaningWord: 'spooky', meaningName: 'eu', group: 'vowel', color: '#475569' },
  { char: 'ㅣ', name: '이', sound: '이', word: '이빨괴물', meaningWord: 'teeth monster', meaningName: 'i', group: 'vowel', color: '#16A34A' },

  // Sim 4: Compound Vowels (11) — 1:1 with JollamanCompoundVowelSimulation (왜, 원!)
  { char: 'ㅐ', name: '애', sound: '애', word: '개구리', meaningWord: 'frog', meaningName: 'ae', group: 'compound', color: '#16A34A' },
  { char: 'ㅒ', name: '얘', sound: '얘', word: '얘기', meaningWord: 'story / talk', meaningName: 'yae', group: 'compound', color: '#EC4899' },
  { char: 'ㅔ', name: '에', sound: '에', word: '게', meaningWord: 'crab', meaningName: 'e', group: 'compound', color: '#EF4444' },
  { char: 'ㅖ', name: '예', sound: '예', word: '계란', meaningWord: 'egg', meaningName: 'ye', group: 'compound', color: '#F59E0B' },
  { char: 'ㅘ', name: '와', sound: '와', word: '사과', meaningWord: 'apple', meaningName: 'wa', group: 'compound', color: '#DC2626' },
  { char: 'ㅙ', name: '왜', sound: '왜', word: '왜', meaningWord: 'why?', meaningName: 'wae', group: 'compound', color: '#DB2777' },
  { char: 'ㅚ', name: '외', sound: '외', word: '회오리', meaningWord: 'tornado', meaningName: 'oe', group: 'compound', color: '#0EA5E9' },
  { char: 'ㅝ', name: '워', sound: '워', word: '원숭이', meaningWord: 'monkey', meaningName: 'wo', group: 'compound', color: '#0284C7' },
  { char: 'ㅞ', name: '웨', sound: '웨', word: '웨딩', meaningWord: 'wedding', meaningName: 'we', group: 'compound', color: '#E11D48' },
  { char: 'ㅟ', name: '위', sound: '위', word: '위', meaningWord: 'up', meaningName: 'wi', group: 'compound', color: '#0EA5E9' },
  { char: 'ㅢ', name: '의', sound: '의', word: '의자', meaningWord: 'chair', meaningName: 'ui', group: 'compound', color: '#059669' },
];

// Series 2 (Sim 5 + Sim 6 + Sim 7-1 + Sim 7-2 = 31 Exact 1:1 Items!)
export const BATCHIM_SEEDS: ExtraChantSeed[] = [
  // Sim 5: 받침1 (7대 대표음 — 기역·윽·윽 / 바·윽·수박 2단 리듬)
  { char: '받침 ㄱ', line: '받침 ㄱ | 기역, 윽, 윽 / 바, 윽, 수박 | final [k] · watermelon', meaning: 'final [k] · watermelon', group: 'batchim1', color: '#16A34A', sceneKey: 'prop:🍉|수박' },
  { char: '받침 ㄴ', line: '받침 ㄴ | 니은, 은, 은 / 누, 은, 눈 | final [n] · snow', meaning: 'final [n] · snow', group: 'batchim1', color: '#0284C7', sceneKey: 'prop:⛄|눈' },
  { char: '받침 ㄷ', line: '받침 ㄷ | 디귿, 읃, 읃 / 수, 읃, 숟가락 | final [t] · spoon', meaning: 'final [t] · spoon', group: 'batchim1', color: '#6366F1', sceneKey: 'prop:🥄|숟가락' },
  { char: '받침 ㄹ', line: '받침 ㄹ | 리을, 을, 을 / 카, 을, 칼 | final [l] · sword', meaning: 'final [l] · sword', group: 'batchim1', color: '#EAB308', sceneKey: '칼' },
  { char: '받침 ㅁ', line: '받침 ㅁ | 미음, 음, 음 / 고, 음, 곰 | final [m] · bear', meaning: 'final [m] · bear', group: 'batchim1', color: '#B45309', sceneKey: 'prop:🐻|곰' },
  { char: '받침 ㅂ', line: '받침 ㅂ | 비읍, 읍, 읍 / 사, 읍, 삽 | final [p] · shovel', meaning: 'final [p] · shovel', group: 'batchim1', color: '#EC4899', sceneKey: '삽' },
  { char: '받침 ㅇ', line: '받침 ㅇ | 이응, 응, 응 / 고, 응, 공 | final [ng] · bowling ball', meaning: 'final [ng] · bowling ball', group: 'batchim1', color: '#EF4444', sceneKey: 'prop:🎳|공' },

  // Sim 6: 받침2 (끝소리 3대장 변신 8종 — ㄱ: 부엌·밖 / ㄷ: 밭·꽃·옷·빚다·있다 / ㅂ: 높다)
  { char: '부엌', line: '부엌 | 부, 억, [부억] | ㅋ→[k] · kitchen', meaning: 'ㅋ→[k] · kitchen', group: 'batchim2', color: '#0284C7', sceneKey: 'prop:🍳|[부억]' },
  { char: '밖', line: '밖 | 밖, 밖, [박] | ㄲ→[k] · outside', meaning: 'ㄲ→[k] · outside', group: 'batchim2', color: '#2563EB', sceneKey: 'prop:❄️|[박]' },
  { char: '밭', line: '밭 | 밭, 밭, [받] | ㅌ→[t] · field', meaning: 'ㅌ→[t] · field', group: 'batchim2', color: '#D97706', sceneKey: 'prop:🥬|[받]' },
  { char: '꽃', line: '꽃 | 꽃, 꽃, [꼳] | ㅊ→[t] · flower', meaning: 'ㅊ→[t] · flower', group: 'batchim2', color: '#DB2777', sceneKey: 'prop:🌸|[꼳]' },
  { char: '옷', line: '옷 | 옷, 옷, [옫] | ㅅ→[t] · chef coat', meaning: 'ㅅ→[t] · chef coat', group: 'batchim2', color: '#E11D48', sceneKey: 'prop:👨‍🍳|[옫]' },
  { char: '빚다', line: '빚다 | 빚, 다, [빋따] | ㅈ→[t] · shape dumplings', meaning: 'ㅈ→[t] · shape dumplings', group: 'batchim2', color: '#EA580C', sceneKey: 'prop:🥟|[빋따]' },
  { char: '있다', line: '있다 | 있, 다, [읻따] | ㅆ→[t] · exist', meaning: 'ㅆ→[t] · exist', group: 'batchim2', color: '#DC2626', sceneKey: 'prop:🍲|[읻따]' },
  { char: '높다', line: '높다 | 높, 다, [놉따] | ㅍ→[p] · high', meaning: 'ㅍ→[p] · high', group: 'batchim2', color: '#059669', sceneKey: 'prop:👑|[놉따]' },

  // Sim 7-1: 겹받침 11종 (앞6: 몫, 앉다, 짧다, 외곬, 핥다, 없다 · 뒤3: 닭, 굶다, 읊다 · 예외2: 밟다, 읽고)
  { char: '몫', line: '몫 | 몫, 몫, [목] | ㄳ→ㄱ · share', meaning: 'ㄳ→ㄱ · share', group: 'double_front', color: '#EA580C', sceneKey: 'prop:🍕|[목]' },
  { char: '앉다', line: '앉다 | 앉, 다, [안따] | ㄵ→ㄴ · sit', meaning: 'ㄵ→ㄴ · sit', group: 'double_front', color: '#0EA5E9', sceneKey: 'prop:🪑|[안따]' },
  { char: '짧다', line: '짧다 | 짧, 다, [짤따] | ㄼ→ㄹ · short', meaning: 'ㄼ→ㄹ · short', group: 'double_front', color: '#EC4899', sceneKey: 'prop:🎢|[짤따]' },
  { char: '외곬', line: '외곬 | 외, 골, [외골] | ㄽ→ㄹ · one-way', meaning: 'ㄽ→ㄹ · one-way', group: 'double_front', color: '#B91C1C', sceneKey: 'prop:🧱|[외골]' },
  { char: '핥다', line: '핥다 | 핥, 다, [할따] | ㄾ→ㄹ · lick', meaning: 'ㄾ→ㄹ · lick', group: 'double_front', color: '#D97706', sceneKey: 'prop:🐶|[할따]' },
  { char: '없다', line: '없다 | 없, 다, [업따] | ㅄ→ㅂ · none', meaning: 'ㅄ→ㅂ · none', group: 'double_front', color: '#4F46E5', sceneKey: 'prop:🕸️|[업따]' },
  { char: '닭', line: '닭 | 닭, 닭, [닥] | ㄺ→ㄱ · chicken', meaning: 'ㄺ→ㄱ · chicken', group: 'double_front', color: '#DC2626', sceneKey: 'prop:🐓|[닥]' },
  { char: '굶다', line: '굶다 | 굶, 다, [굼따] | ㄻ→ㅁ · starve', meaning: 'ㄻ→ㅁ · starve', group: 'double_front', color: '#0284C7', sceneKey: 'prop:🌀|[굼따]' },
  { char: '읊다', line: '읊다 | 읊, 다, [읍따] | ㄿ→ㅂ · recite', meaning: 'ㄿ→ㅂ · recite', group: 'double_front', color: '#EA580C', sceneKey: 'prop:🎤|[읍따]' },
  { char: '밟다', line: '밟다 | 밟, 다, [밥따] | EXCEPTION ㄼ→ㅂ · step', meaning: 'EXCEPTION ㄼ→ㅂ · step', group: 'double_front', color: '#DB2777', sceneKey: 'ㄸ' },
  { char: '읽고', line: '읽고 | 읽, 고, [일꼬] | EXCEPTION ㄺ+ㄱ→ㄹ · read', meaning: 'EXCEPTION ㄺ+ㄱ→ㄹ · read', group: 'double_front', color: '#059669', sceneKey: 'prop:📖|[일꼬]' },

  // Sim 7-2: ㅎ·ㄶ·ㅀ 받침 특별편 7종 (놓아, 놓는, 많네, 많아, 많고, 싫어, 싫다)
  { char: '놓아', line: '놓아 | 놓, 아, [노아] | ㅎ+vowel drop · let go', meaning: 'ㅎ+vowel drop · let go', group: 'double_back', color: '#0284C7', sceneKey: 'prop:🎈|[노아]' },
  { char: '놓는', line: '놓는 | 놓, 는, [논는] | ㅎ+ㄴ→ㄴ · put down', meaning: 'ㅎ+ㄴ→ㄴ · put down', group: 'double_back', color: '#0D9488', sceneKey: 'prop:🧲|[논는]' },
  { char: '많네', line: '많네 | 많, 네, [만네] | ㄶ→ㄴ · so many', meaning: 'ㄶ→ㄴ · so many', group: 'double_back', color: '#2563EB', sceneKey: 'prop:🟡|[만네]' },
  { char: '많아', line: '많아 | 많, 아, [마나] | ㄶ+vowel drop · many', meaning: 'ㄶ+vowel drop · many', group: 'double_back', color: '#0EA5E9', sceneKey: 'prop:👻|[마나]' },
  { char: '많고', line: '많고 | 많, 고, [만코] | ㄶ+ㄱ→ㅋ · many+and', meaning: 'ㄶ+ㄱ→ㅋ · many+and', group: 'double_back', color: '#B91C1C', sceneKey: 'prop:💣|[만코]' },
  { char: '싫어', line: '싫어 | 싫, 어, [시러] | ㅀ+vowel drop · dislike', meaning: 'ㅀ+vowel drop · dislike', group: 'double_back', color: '#16A34A', sceneKey: 'prop:👻|[시러]' },
  { char: '싫다', line: '싫다 | 싫, 다, [실타] | ㅀ+ㄷ→ㅌ · dislike', meaning: 'ㅀ+ㄷ→ㅌ · dislike', group: 'double_back', color: '#EA580C', sceneKey: 'prop:🥦|[실타]' },
];

// Series 3 (Sim 8 + Sim 9 + Sim 11 + Sim 17 + Sim 10 = 45 Exact 1:1 Items!)
export const PHONOLOGY_SEEDS: ExtraChantSeed[] = [
  // Sim 8: 발음1 (12종 — 먹어, 앉아, 축하, 좋다, 입학, 잊히다, 학교, 국밥, 잡자, 신고, 갈등, 할 수)
  { char: '먹어', line: '먹어 | 먹, 어, [머거] | liaison · eat', meaning: 'liaison · eat', group: 'phonology1', color: '#0284C7', sceneKey: 'prop:😋|[머거]' },
  { char: '앉아', line: '앉아 | 앉, 아, [안자] | liaison · sit', meaning: 'liaison · sit', group: 'phonology1', color: '#0EA5E9', sceneKey: 'prop:🪑|[안자]' },
  { char: '축하', line: '축하 | 축, 하, [추카] | aspiration · congrats', meaning: 'aspiration · congrats', group: 'phonology1', color: '#EA580C', sceneKey: 'prop:🎉|[추카]' },
  { char: '좋다', line: '좋다 | 좋, 다, [조타] | aspiration · good', meaning: 'aspiration · good', group: 'phonology1', color: '#D97706', sceneKey: 'prop:👍|[조타]' },
  { char: '입학', line: '입학 | 입, 학, [이팍] | aspiration · admission', meaning: 'aspiration · admission', group: 'phonology1', color: '#F97316', sceneKey: 'prop:🎒|[이팍]' },
  { char: '잊히다', line: '잊히다 | 잊, 히, [이치다] | aspiration · forgotten', meaning: 'aspiration · forgotten', group: 'phonology1', color: '#F59E0B', sceneKey: 'prop:😶|[이치다]' },
  { char: '학교', line: '학교 | 학, 교, [학꾜] | tensing · school', meaning: 'tensing · school', group: 'phonology1', color: '#6366F1', sceneKey: 'prop:🏫|[학꾜]' },
  { char: '국밥', line: '국밥 | 국, 밥, [국빱] | tensing · rice soup', meaning: 'tensing · rice soup', group: 'phonology1', color: '#7C3AED', sceneKey: 'prop:🍲|[국빱]' },
  { char: '잡자', line: '잡자 | 잡, 자, [잡짜] | tensing(ㅂ+ㅈ) · let\'s catch', meaning: 'tensing · let\'s catch', group: 'phonology1', color: '#9333EA', sceneKey: 'ㅉ' },
  { char: '신고', line: '신고 | 신, 고, [신꼬] | tensing(ㄴ+ㄱ) · put on', meaning: 'tensing · put on shoes', group: 'phonology1', color: '#8B5CF6', sceneKey: 'prop:👟|[신꼬]' },
  { char: '갈등', line: '갈등 | 갈, 등, [갈뜽] | tensing(ㄹ+ㄷ) · conflict', meaning: 'tensing · conflict', group: 'phonology1', color: '#4F46E5', sceneKey: 'prop:⚡|[갈뜽]' },
  { char: '할 수', line: '할 수 | 할, 수, [할쑤] | tensing(관형사형) · can do', meaning: 'tensing · can do', group: 'phonology1', color: '#4338CA', sceneKey: 'prop:💪|[할쑤]' },

  // Sim 9: 발음2 (10종 — 국물, 닫는다, 입니다, 강릉, 연락, 설날, 같이, 굳이, 좋아, 넣어)
  { char: '국물', line: '국물 | 국, 물, [궁물] | nasal · broth', meaning: 'nasal · broth', group: 'phonology2', color: '#0D9488', sceneKey: 'prop:👃|[궁물]' },
  { char: '닫는다', line: '닫는다 | 닫, 는, [단는다] | nasal · close', meaning: 'nasal · close', group: 'phonology2', color: '#14B8A6', sceneKey: 'prop:🚪|[단는다]' },
  { char: '입니다', line: '입니다 | 입, 니, [임니다] | nasal · is/am/are', meaning: 'nasal · is/am/are', group: 'phonology2', color: '#0F766E', sceneKey: 'prop:📦|[임니다]' },
  { char: '강릉', line: '강릉 | 강, 릉, [강능] | ㄹ-nasal · Gangneung', meaning: 'ㄹ-nasal · Gangneung', group: 'phonology2', color: '#059669', sceneKey: 'prop:🌊|[강능]' },
  { char: '연락', line: '연락 | 연, 락, [열락] | liquid · contact', meaning: 'liquid · contact', group: 'phonology2', color: '#0284C7', sceneKey: 'prop:📞|[열락]' },
  { char: '설날', line: '설날 | 설, 날, [설랄] | liquid · Lunar New Year', meaning: 'liquid · Lunar New Year', group: 'phonology2', color: '#0EA5E9', sceneKey: 'prop:🧧|[설랄]' },
  { char: '같이', line: '같이 | 같, 이, [가치] | palatal · together', meaning: 'palatal · together', group: 'phonology2', color: '#E11D48', sceneKey: 'ㅉ' },
  { char: '굳이', line: '굳이 | 굳, 이, [구지] | palatal · insistently', meaning: 'palatal · insistently', group: 'phonology2', color: '#F43F5E', sceneKey: 'prop:📸|[구지]' },
  { char: '좋아', line: '좋아 | 좋, 아, [조아] | ㅎ-drop · like/good', meaning: 'ㅎ-drop · like/good', group: 'phonology2', color: '#7C3AED', sceneKey: 'prop:🫧|[조아]' },
  { char: '넣어', line: '넣어 | 넣, 어, [너어] | ㅎ-drop · put in', meaning: 'ㅎ-drop · put in', group: 'phonology2', color: '#9333EA', sceneKey: 'prop:📥|[너어]' },

  // Sim 11: 발음3·첨가 (6종 — 콧물, 촛불, 깻잎, 한여름, 색연필, 서울역)
  { char: '콧물', line: '콧물 | 콧, 물, [콘물] | saitsori nasal · runny nose', meaning: 'saitsori nasal · runny nose', group: 'addition', color: '#E11D48', sceneKey: 'prop:🤧|[콘물]' },
  { char: '촛불', line: '촛불 | 촛, 불, [초뿔] | saitsori tense · candlelight', meaning: 'saitsori tense · candlelight', group: 'addition', color: '#EA580C', sceneKey: 'prop:🕯️|[초뿔]' },
  { char: '깻잎', line: '깻잎 | 깻, 잎, [깬닙] | ㄴ-insert · perilla leaf', meaning: 'ㄴ-insert · perilla leaf', group: 'addition', color: '#16A34A', sceneKey: 'prop:🌿|[깬닙]' },
  { char: '한여름', line: '한여름 | 한, 여, [한녀름] | ㄴ-insert · midsummer', meaning: 'ㄴ-insert · midsummer', group: 'addition', color: '#D97706', sceneKey: 'prop:☀️|[한녀름]' },
  { char: '색연필', line: '색연필 | 색, 연, [생년필] | ㄴ-insert+nasal · colored pencil', meaning: 'ㄴ-insert+nasal · colored pencil', group: 'addition', color: '#7C3AED', sceneKey: 'prop:🖍️|[생년필]' },
  { char: '서울역', line: '서울역 | 서, 울, [서울력] | ㄴ-insert+liquid · Seoul Station', meaning: 'ㄴ-insert+liquid · Seoul Station', group: 'addition', color: '#0284C7', sceneKey: 'prop:🚉|[서울력]' },

  // Sim 17: 규칙활용 (10종 — 잡다, 먹다, 가다, 서다, 아프다, 쓰다, 오다, 주다, 만들다, 하다)
  { char: '잡다', line: '잡다 | 잡, 아, 잡아요 | vowel harmony · catch', meaning: 'vowel harmony · catch', group: 'regular', color: '#E11D48', sceneKey: 'prop:🤲|잡아요' },
  { char: '먹다', line: '먹다 | 먹, 어, 먹어요 | vowel harmony · eat', meaning: 'vowel harmony · eat', group: 'regular', color: '#D97706', sceneKey: 'prop:🍜|먹어요' },
  { char: '가다', line: '가다 | 가, 아, 가요 | ㅏ-drop · go', meaning: 'ㅏ-drop · go', group: 'regular', color: '#059669', sceneKey: 'ㄱ' },
  { char: '서다', line: '서다 | 서, 어, 서요 | ㅓ-drop · stand', meaning: 'ㅓ-drop · stand', group: 'regular', color: '#0D9488', sceneKey: 'prop:🧍|서요' },
  { char: '아프다', line: '아프다 | 아, 프, 아파요 | ㅡ-drop · hurt/sick', meaning: 'ㅡ-drop · hurt/sick', group: 'regular', color: '#DC2626', sceneKey: 'prop:🩹|아파요' },
  { char: '쓰다', line: '쓰다 | 쓰, 어, 써요 | ㅡ-drop · write/use', meaning: 'ㅡ-drop · write/use', group: 'regular', color: '#2563EB', sceneKey: 'prop:✍️|써요' },
  { char: '오다', line: '오다 | 오, 아, 와요 | vowel merge · come', meaning: 'vowel merge · come', group: 'regular', color: '#DB2777', sceneKey: 'ㅘ' },
  { char: '주다', line: '주다 | 주, 어, 줘요 | vowel merge · give', meaning: 'vowel merge · give', group: 'regular', color: '#9333EA', sceneKey: 'prop:🎁|줘요' },
  { char: '만들다', line: '만들다 | 만, 들, 만드세요 | ㄹ-drop · make', meaning: 'ㄹ-drop · make', group: 'regular', color: '#7C3AED', sceneKey: 'prop:🛠️|만드세요' },
  { char: '하다', line: '하다 | 하, 다, 해요 | 하다→해요 · do', meaning: '하다→해요 · do', group: 'regular', color: '#EA580C', sceneKey: 'prop:⚡|해요' },

  // Sim 10: 불규칙 (7종 — 춥다, 듣다, 짓다, 부르다, 파랗다, 푸르다, 푸다)
  { char: '춥다', line: '춥다 | 춥, 다, 추워요 | ㅂ-irreg · cold', meaning: 'ㅂ-irreg · cold', group: 'irregular', color: '#0284C7', sceneKey: 'prop:🥶|추워요' },
  { char: '듣다', line: '듣다 | 듣, 다, 들어요 | ㄷ-irreg · listen', meaning: 'ㄷ-irreg · listen', group: 'irregular', color: '#D97706', sceneKey: 'prop:🎧|들어요' },
  { char: '짓다', line: '짓다 | 짓, 다, 지어요 | ㅅ-irreg · build', meaning: 'ㅅ-irreg · build', group: 'irregular', color: '#059669', sceneKey: 'prop:🔨|지어요' },
  { char: '부르다', line: '부르다 | 부, 르, 불러요 | 르-irreg · call/sing', meaning: '르-irreg · call/sing', group: 'irregular', color: '#E11D48', sceneKey: 'prop:📢|불러요' },
  { char: '파랗다', line: '파랗다 | 파, 랗, 파래요 | ㅎ-irreg · blue', meaning: 'ㅎ-irreg · blue', group: 'irregular', color: '#2563EB', sceneKey: 'prop:🎨|파래요' },
  { char: '푸르다', line: '푸르다 | 푸, 르, 푸르러 | 러-irreg · lush blue', meaning: '러-irreg · lush blue', group: 'irregular', color: '#0D9488', sceneKey: 'prop:🌿|푸르러' },
  { char: '푸다', line: '푸다 | 푸, 다, 퍼 | 우-irreg · scoop', meaning: '우-irreg · scoop', group: 'irregular', color: '#0EA5E9', sceneKey: 'prop:🥣|퍼' },
];

// Series 4 (Sim 12: J-조사맨 4부작 1:1 — 은/는, 이/가, 을/를, 와/과)
export const PARTICLE_V2_SEEDS: ExtraChantSeed[] = [
  { char: '은 / 는', line: '은 / 는 | 받침, 있네, J-man은 / 남자, 예요, 남자예요 | EP.1 J-man은 남자예요', meaning: 'EP.1 J-man은 남자예요 (은/는)', group: 'particle_v2', color: '#2563EB', sceneKey: 'prop:💪|J-man은' },
  { char: '이 / 가', line: '이 / 가 | 괴물, 이, 괴물이 / 괴물, 이, 자요 | EP.2 괴물이 자요', meaning: 'EP.2 괴물이 자요 (이/가)', group: 'particle_v2', color: '#E11D48', sceneKey: 'prop:👾|괴물이' },
  { char: '을 / 를', line: '을 / 를 | 괴물, 을, 괴물을 / 괴물, 을, 차요 | EP.3 괴물을 차요', meaning: 'EP.3 괴물을 차요 (을/를)', group: 'particle_v2', color: '#059669', sceneKey: 'ㅌ' },
  { char: '와 / 과', line: '와 / 과 | 여자, 친구, 여자친구와 / 우리, 같이, 춤춰요 | EP.4 여자친구와 춤춰요', meaning: 'EP.4 여자친구와 춤춰요 (와/과)', group: 'particle_v2', color: '#7C3AED', sceneKey: 'ㅞ' },
];

// === PART 2: NEW Next Chant Series (Beyond Sim 1~12) ===

// Series 5 (NEW): 확장 조사 짝꿍 (장소·방향·시간·수단 8종)
export const PARTICLE_NEXT_SEEDS: ExtraChantSeed[] = [
  { char: '에 (도착)', line: '에 (도착) | 집, 에, 집에 가요 | to / at (에)', meaning: 'to / at (destination)', group: 'particle_ext', color: '#0EA5E9', sceneKey: 'prop:🏠|집에' },
  { char: '에서', line: '에서 | 공원, 에서, 뛰어요 | action at (에서)', meaning: 'action place (에서)', group: 'particle_ext', color: '#F97316', sceneKey: 'prop:🏞️|에서' },
  { char: '에게·한테', line: '에게·한테 | 친구, 한테, 줘요 | to someone (에게/한테)', meaning: 'to a person (한테)', group: 'particle_ext', color: '#EC4899', sceneKey: 'ㅉ' },
  { char: '로 (모음)', line: '로 (모음) | 버스, 로, 버스로 | by (no batchim → 로)', meaning: 'by (vowel → 로)', group: 'particle_ext', color: '#16A34A', sceneKey: 'prop:🚌|버스로' },
  { char: '으로', line: '으로 | 집, 으로, 집으로 | toward (batchim → 으로)', meaning: 'toward (batchim → 으로)', group: 'particle_ext', color: '#0284C7', sceneKey: 'prop:🧭|집으로' },
  { char: 'ㄹ + 로', line: 'ㄹ + 로 | 서울, 로, 서울로 | ㄹ-trap! takes 로', meaning: 'ㄹ-batchim trap → 로!', group: 'particle_ext', color: '#DC2626', sceneKey: 'prop:🚄|서울로' },
  { char: '부터~까지', line: '부터~까지 | 오늘, 부터, 내일까지 | from ~ until', meaning: 'from ~ until', group: 'particle_ext', color: '#7C3AED', sceneKey: 'prop:⏰|까지' },
  { char: '도 · 만', line: '도 · 만 | 나도, 너도, 우리만 | also(도) · only(만)', meaning: 'too(도) / only(만)', group: 'particle_ext', color: '#DB2777', sceneKey: 'ㅃ' },
];

// Series 8 (시뮬 16 · 조사 3): 심화 필수 조사 8종 (의·이랑·랑·아/야·한테서·보다·처럼·마다)
export const PARTICLE_TIER3_SEEDS: ExtraChantSeed[] = [
  { char: '의 (소유)', line: '의 (소유) | J-man, 의, J-man의 모자 | possessive (의)', meaning: "possessive ('s / of)", group: 'particle_tier3', color: '#2563EB', sceneKey: 'prop:🧢|모자' },
  { char: '이랑', line: '이랑 | 수박, 이랑, 수박이랑 우유 | batchim + 이랑 (and)', meaning: 'and/with (batchim → 이랑)', group: 'particle_tier3', color: '#059669', sceneKey: 'prop:🍉|수박' },
  { char: '랑', line: '랑 | 커피, 랑, 커피랑 케이크 | vowel + 랑 (and)', meaning: 'and/with (vowel → 랑)', group: 'particle_tier3', color: '#D97706', sceneKey: 'prop:☕|커피' },
  { char: '아 · 야', line: '아 · 야 | 괴물, 아, 괴물아 안녕 | hey! (아 / 야)', meaning: 'calling name (아 / 야)', group: 'particle_tier3', color: '#9333EA', sceneKey: 'prop:👾|괴물아' },
  { char: '한테서', line: '한테서 | 친구, 한테서, 받았어요 | from a person (한테서)', meaning: 'from someone (한테서)', group: 'particle_tier3', color: '#EC4899', sceneKey: 'prop:🎁|선물' },
  { char: '보다', line: '보다 | 거북이, 보다, 빨라요 | faster than (보다)', meaning: 'comparison (than · 보다)', group: 'particle_tier3', color: '#16A34A', sceneKey: 'prop:🐢|거북이' },
  { char: '처럼', line: '처럼 | 번개, 처럼, 빨라요 | like lightning (처럼)', meaning: 'simile (like · 처럼)', group: 'particle_tier3', color: '#EAB308', sceneKey: 'ㅂ' },
  { char: '마다', line: '마다 | 아침, 마다, 운동해요 | every morning (마다)', meaning: 'every / each (마다)', group: 'particle_tier3', color: '#DC2626', sceneKey: 'prop:☀️|아침마다' },
];

// Series 6 (NEW): 왕초보 필수 동사 + 생존 회화 (16종)
export const DAILY_VERB_PHRASE_SEEDS: ExtraChantSeed[] = [
  // Essential Verbs (8)
  { char: '가다', line: '가다 | 가다, 가다, 가요 | go', meaning: 'go', group: 'daily_verb', color: '#EF4444', sceneKey: 'ㄱ' },
  { char: '오다', line: '오다 | 오다, 오다, 와요 | come', meaning: 'come', group: 'daily_verb', color: '#F97316', sceneKey: 'prop:👋|와요' },
  { char: '먹다', line: '먹다 | 먹다, 먹다, 먹어요 | eat', meaning: 'eat', group: 'daily_verb', color: '#EAB308', sceneKey: 'prop:🍜|먹어요' },
  { char: '마시다', line: '마시다 | 마시, 다, 마셔요 | drink', meaning: 'drink', group: 'daily_verb', color: '#06B6D4', sceneKey: 'prop:🥤|마셔요' },
  { char: '자다', line: '자다 | 자다, 자다, 자요 | sleep', meaning: 'sleep', group: 'daily_verb', color: '#6366F1', sceneKey: 'prop:😴|자요' },
  { char: '보다', line: '보다 | 보다, 보다, 봐요 | watch / see', meaning: 'watch / see', group: 'daily_verb', color: '#8B5CF6', sceneKey: 'prop:👀|봐요' },
  { char: '주다', line: '주다 | 주다, 주다, 주세요 | please give', meaning: 'please give me', group: 'daily_verb', color: '#10B981', sceneKey: 'prop:🎁|주세요' },
  { char: '좋아하다', line: '좋아하다 | 좋아, 해, 좋아해요 | like', meaning: 'like', group: 'daily_verb', color: '#EC4899', sceneKey: 'ㅃ' },

  // Survival Phrases (8)
  { char: '안녕', line: '안녕 | 안, 녕, 안녕하세요 | hello (polite)', meaning: 'hello (polite)', group: 'daily_phrase', color: '#0EA5E9', sceneKey: 'prop:👋|안녕' },
  { char: '감사', line: '감사 | 감, 사, 감사합니다 | thank you', meaning: 'thank you', group: 'daily_phrase', color: '#22C55E', sceneKey: 'prop:🙇|감사!' },
  { char: '죄송', line: '죄송 | 죄, 송, 죄송해요 | sorry', meaning: 'I am sorry', group: 'daily_phrase', color: '#64748B', sceneKey: 'prop:🙏|죄송해요' },
  { char: '괜찮아', line: '괜찮아 | 괜, 찮, 괜찮아요 | it is okay', meaning: "it's okay / fine", group: 'daily_phrase', color: '#059669', sceneKey: 'prop:👌|괜찮아요' },
  { char: '얼마', line: '얼마 | 얼, 마, 얼마예요? | how much?', meaning: 'how much is it?', group: 'daily_phrase', color: '#D97706', sceneKey: 'prop:💰|얼마예요?' },
  { char: '맛있어', line: '맛있어 | 맛, 있, 맛있어요 | delicious!', meaning: 'delicious!', group: 'daily_phrase', color: '#E11D48', sceneKey: 'prop:😋|맛있어요' },
  { char: '배고파', line: '배고파 | 배, 고, 배고파요 | hungry!', meaning: "I'm hungry!", group: 'daily_phrase', color: '#EA580C', sceneKey: 'prop:🍔|배고파요' },
  { char: '사랑해', line: '사랑해 | 사, 랑, 사랑해요 | I love you', meaning: 'I love you ❤️', group: 'daily_phrase', color: '#F43F5E', sceneKey: 'prop:❤️|사랑해요' },
];

// Series 7 (NEW): 실전 K-패턴 · 시제·존댓말 · 숫자·요일 (12종)
export const TENSE_HONORIFIC_SEEDS: ExtraChantSeed[] = [
  // Essential K-Patterns (6)
  { char: '과거 았/었', line: '과거 았/었 | 먹, 었, 먹었어요 / 갔, 어, 갔어요 | past tense (ate / went)', meaning: 'past tense (ate / went)', group: 'pattern_honorific', color: '#2563EB', sceneKey: 'prop:⏮️|갔어요' },
  { char: '미래 ㄹ래요', line: '미래 ㄹ래요 | 갈, 래, 갈래요 / 먹, 을, 먹을래요 | will / wanna', meaning: 'want to / will', group: 'pattern_honorific', color: '#0EA5E9', sceneKey: 'ㄹ' },
  { char: '-고 싶다', line: '-고 싶다 | 가, 고, 가고 싶어요 / 보, 고, 보고 싶어요 | want to / miss you', meaning: 'want to / miss you', group: 'pattern_honorific', color: '#EC4899', sceneKey: 'prop:💭|싶어요' },
  { char: '-지 마', line: '-지 마 | 울, 지, 울지 마요 / 가, 지, 가지 마요 | please don’t!', meaning: "please don't!", group: 'pattern_honorific', color: '#DC2626', sceneKey: 'prop:🙅|가지 마' },
  { char: '안 (부정)', line: '안 (부정) | 안, 가, 안 가요 / 안, 먹, 안 먹어요 | not (negation)', meaning: "don't (안 + verb)", group: 'pattern_honorific', color: '#7C3AED', sceneKey: 'prop:🚫|안 가요' },
  { char: '-(으)세요', line: '-(으)세요 | 오, 세, 오세요 / 앉, 으, 앉으세요 | polite please!', meaning: 'polite honorific', group: 'pattern_honorific', color: '#059669', sceneKey: 'prop:🙇|오세요' },

  // Numbers & Days (6)
  { char: '하나·둘·셋', line: '하나·둘·셋 | 하, 나, 하나! / 둘, 셋, 둘! 셋! | native 1-2-3', meaning: '1 하나 · 2 둘 · 3 셋', group: 'pattern_count_day', color: '#F97316', sceneKey: 'prop:✌️|하나둘셋' },
  { char: '넷·다섯·여섯', line: '넷·다섯·여섯 | 넷, 다, 다섯! / 여, 섯, 여섯! | native 4-5-6', meaning: '4 넷 · 5 다섯 · 6 여섯', group: 'pattern_count_day', color: '#EAB308', sceneKey: 'prop:🖐️|넷다섯여섯' },
  { char: '일·이·삼', line: '일·이·삼 | 일, 이, 삼! / 사, 오, 육! | sino 1~6 (date/money)', meaning: '1 일 · 2 이 · 3 삼', group: 'pattern_count_day', color: '#16A34A', sceneKey: 'prop:🔢|일이삼' },
  { char: '월·화·수', line: '월·화·수 | 월, 화, 수요일! | Mon · Tue · Wed', meaning: '월(Mon)·화(Tue)·수(Wed)', group: 'pattern_count_day', color: '#0284C7', sceneKey: 'prop:📅|월화수' },
  { char: '목·금·토·일', line: '목·금·토·일 | 목, 금, 토요일! / 일, 요, 일요일! | Thu · Fri · Sat · Sun', meaning: '목·금·토·일요일', group: 'pattern_count_day', color: '#DB2777', sceneKey: 'prop:🗓️|불금주말' },
  { char: '어제·오늘', line: '어제·오늘 | 어, 제, 어제 / 오, 늘, 내일 | yesterday·today·tomorrow', meaning: '어제·오늘·내일', group: 'pattern_count_day', color: '#9333EA', sceneKey: 'prop:⏳|오늘내일' },
];

// Series 16 (NEW): 핵심 용언 5종 × 10 표현 (가다·먹다·하다·보다·좋다 = 50)
export const GA_EXPRESSION_SEEDS: ExtraChantSeed[] = [
  // 1. 가다 (10)
  { char: '가요', line: '가요 | 가, 다, 가요! | Go (Present)', meaning: 'Go (Present)', group: 'ga_expression', color: '#059669', sceneKey: 'prop:🏫|가요' },
  { char: '갔어요', line: '갔어요 | 갔, 어, 갔어요! | Went (Past)', meaning: 'Went (Past)', group: 'ga_expression', color: '#2563EB', sceneKey: '과거 았/었' },
  { char: '갈 거예요', line: '갈 거예요 | 갈, 거, 갈 거예요! | Will go (Future)', meaning: 'Will go (Future)', group: 'ga_expression', color: '#7C3AED', sceneKey: '미래 ㄹ래요' },
  { char: '가자', line: '가자 | 가, 자, 가자! | Let’s go!', meaning: "Let's go!", group: 'ga_expression', color: '#DC2626', sceneKey: 'prop:🚩|가자!' },
  { char: '가세요', line: '가세요 | 가, 세, 가세요! | Please go', meaning: 'Please go (Polite)', group: 'ga_expression', color: '#0D9488', sceneKey: '-(으)세요' },
  { char: '가고 싶어요', line: '가고 싶어요 | 가, 고, 가고 싶어요! | Want to go', meaning: 'Want to go', group: 'ga_expression', color: '#EC4899', sceneKey: '-고 싶다' },
  { char: '가고 있어요', line: '가고 있어요 | 가, 고, 가고 있어요! | Am going now', meaning: 'Am going now', group: 'ga_expression', color: '#F97316', sceneKey: 'prop:🏃|가는중' },
  { char: '가면', line: '가면 | 가, 면, 서울 가면! | If you go', meaning: 'If (you) go', group: 'ga_expression', color: '#D97706', sceneKey: 'prop:🔀|가면' },
  { char: '가서', line: '가서 | 가, 서, 카페 가서! | Go and there', meaning: 'Go & do there', group: 'ga_expression', color: '#16A34A', sceneKey: '마시다' },
  { char: '가니까', line: '가니까 | 가, 니, 가니까! | Because I go', meaning: 'Because / When going', group: 'ga_expression', color: '#9333EA', sceneKey: 'prop:💡|가니까' },

  // 2. 먹다 (10)
  { char: '먹어요', line: '먹어요 | 먹, 어, 먹어요! | Eat (Present)', meaning: 'Eat (Present)', group: 'meok_expression', color: '#059669', sceneKey: 'prop:🍚|먹어요' },
  { char: '먹었어요', line: '먹었어요 | 먹, 었, 먹었어요! | Ate (Past)', meaning: 'Ate (Past)', group: 'meok_expression', color: '#2563EB', sceneKey: 'prop:🍕|먹었어요' },
  { char: '먹을 거예요', line: '먹을 거예요 | 먹, 을, 먹을 거예요! | Will eat (Future)', meaning: 'Will eat (Future)', group: 'meok_expression', color: '#7C3AED', sceneKey: 'prop:🍗|먹을거예요' },
  { char: '먹자', line: '먹자 | 먹, 자, 먹자! | Let’s eat!', meaning: "Let's eat!", group: 'meok_expression', color: '#DC2626', sceneKey: 'prop:🍜|먹자!' },
  { char: '드세요', line: '드세요 | 드, 세, 드세요! | Please eat (Polite)', meaning: 'Please eat (Honorific)', group: 'meok_expression', color: '#0D9488', sceneKey: 'prop:🙇|드세요' },
  { char: '먹고 싶어요', line: '먹고 싶어요 | 먹, 고, 먹고 싶어요! | Want to eat', meaning: 'Want to eat', group: 'meok_expression', color: '#EC4899', sceneKey: 'prop:💭|먹고파' },
  { char: '먹고 있어요', line: '먹고 있어요 | 먹, 고, 먹고 있어요! | Am eating now', meaning: 'Am eating now', group: 'meok_expression', color: '#F97316', sceneKey: 'prop:🍰|먹는중' },
  { char: '먹으면', line: '먹으면 | 먹, 으, 먹으면! | If you eat', meaning: 'If (you) eat', group: 'meok_expression', color: '#D97706', sceneKey: 'prop:🔀|먹으면' },
  { char: '먹어서', line: '먹어서 | 먹, 어, 먹어서! | Ate & so', meaning: 'Ate and so', group: 'meok_expression', color: '#16A34A', sceneKey: 'prop:➡️|먹어서' },
  { char: '먹으니까', line: '먹으니까 | 먹, 으, 먹으니까! | Because I eat', meaning: 'Because / Since eating', group: 'meok_expression', color: '#9333EA', sceneKey: 'prop:💡|먹으니까' },

  // 3. 하다 (10)
  { char: '해요', line: '해요 | 하, 여, 해요! | Do (Present)', meaning: 'Do (Present)', group: 'ha_expression', color: '#059669', sceneKey: 'prop:📚|해요' },
  { char: '했어요', line: '했어요 | 했, 어, 했어요! | Did (Past)', meaning: 'Did (Past)', group: 'ha_expression', color: '#2563EB', sceneKey: 'prop:🏅|했어요' },
  { char: '할 거예요', line: '할 거예요 | 할, 거, 할 거예요! | Will do (Future)', meaning: 'Will do (Future)', group: 'ha_expression', color: '#7C3AED', sceneKey: 'prop:🚀|할거예요' },
  { char: '하자', line: '하자 | 하, 자, 하자! | Let’s do!', meaning: "Let's do it!", group: 'ha_expression', color: '#DC2626', sceneKey: 'prop:🚩|하자!' },
  { char: '하세요', line: '하세요 | 하, 세, 하세요! | Please do', meaning: 'Please do / Be well', group: 'ha_expression', color: '#0D9488', sceneKey: 'prop:🙇|하세요' },
  { char: '하고 싶어요', line: '하고 싶어요 | 하, 고, 하고 싶어요! | Want to do', meaning: 'Want to do', group: 'ha_expression', color: '#EC4899', sceneKey: 'prop:💭|하고파' },
  { char: '하고 있어요', line: '하고 있어요 | 하, 고, 하고 있어요! | Am doing now', meaning: 'Am doing now', group: 'ha_expression', color: '#F97316', sceneKey: 'prop:⚡|하는중' },
  { char: '하면', line: '하면 | 하, 면, 연습 하면! | If you do', meaning: 'If (you) do', group: 'ha_expression', color: '#D97706', sceneKey: 'prop:🔀|하면' },
  { char: '해서', line: '해서 | 해, 서, 연습 해서! | Did & so', meaning: 'Did and so', group: 'ha_expression', color: '#16A34A', sceneKey: 'prop:➡️|해서' },
  { char: '하니까', line: '하니까 | 하, 니, 하니까! | Because I do', meaning: 'Because / Doing it', group: 'ha_expression', color: '#9333EA', sceneKey: 'prop:💡|하니까' },

  // 4. 보다 (10)
  { char: '봐요', line: '봐요 | 보, 아, 봐요! | Watch (Present)', meaning: 'See / Watch (Present)', group: 'bo_expression', color: '#059669', sceneKey: 'prop:📺|봐요' },
  { char: '봤어요', line: '봤어요 | 봤, 어, 봤어요! | Saw (Past)', meaning: 'Saw / Watched (Past)', group: 'bo_expression', color: '#2563EB', sceneKey: 'prop:🎇|봤어요' },
  { char: '볼 거예요', line: '볼 거예요 | 볼, 거, 볼 거예요! | Will watch (Future)', meaning: 'Will watch (Future)', group: 'bo_expression', color: '#7C3AED', sceneKey: 'prop:🚀|볼거예요' },
  { char: '보자', line: '보자 | 보, 자, 보자! | Let’s watch!', meaning: "Let's watch / See you!", group: 'bo_expression', color: '#DC2626', sceneKey: 'prop:🚩|보자!' },
  { char: '보세요', line: '보세요 | 보, 세, 보세요! | Please look', meaning: 'Please look', group: 'bo_expression', color: '#0D9488', sceneKey: 'prop:🙇|보세요' },
  { char: '보고 싶어요', line: '보고 싶어요 | 보, 고, 보고 싶어요! | Miss you / Want to see', meaning: 'Miss you / Want to see', group: 'bo_expression', color: '#EC4899', sceneKey: 'prop:💭|보고파' },
  { char: '보고 있어요', line: '보고 있어요 | 보, 고, 보고 있어요! | Am watching now', meaning: 'Am watching now', group: 'bo_expression', color: '#F97316', sceneKey: 'prop:🎬|보는중' },
  { char: '보면', line: '보면 | 보, 면, 그림 보면! | If you see', meaning: 'If (you) see', group: 'bo_expression', color: '#D97706', sceneKey: 'prop:🔀|보면' },
  { char: '봐서', line: '봐서 | 봐, 서, 반가 와요! | Glad to see', meaning: 'Saw and so', group: 'bo_expression', color: '#16A34A', sceneKey: 'prop:➡️|봐서' },
  { char: '보니까', line: '보니까 | 보, 니, 보니까! | When I see', meaning: 'When I see in person', group: 'bo_expression', color: '#9333EA', sceneKey: 'prop:💡|보니까' },

  // 5. 좋다 (10 - 형용사)
  { char: '좋아요', line: '좋아요 | 조, 아, 좋아요! | Good (Present)', meaning: 'Good (Present)', group: 'jo_expression', color: '#059669', sceneKey: 'prop:👍|좋아요' },
  { char: '좋았어요', line: '좋았어요 | 조, 아, 좋았어요! | Was good (Past)', meaning: 'Was good (Past)', group: 'jo_expression', color: '#2563EB', sceneKey: 'prop:⏮️|좋았어요' },
  { char: '좋을 거예요', line: '좋을 거예요 | 조, 을, 좋을 거예요! | Will be good', meaning: 'Will be good (Guess)', group: 'jo_expression', color: '#7C3AED', sceneKey: 'prop:🚀|좋을거예요' },
  { char: '좋은가요?', line: '좋은가요? | 조, 은, 좋은가요?! | Is it good?', meaning: 'Is it good? (Soft Q)', group: 'jo_expression', color: '#DC2626', sceneKey: 'prop:🌟|좋은가요?' },
  { char: '좋으세요?', line: '좋으세요? | 조, 으, 좋으세요?! | Are you well?', meaning: 'Is it good? (Polite)', group: 'jo_expression', color: '#0D9488', sceneKey: 'prop:🙇|좋으세요' },
  { char: '좋아지고 싶어요', line: '좋아지고 싶어요 | 좋, 아, 좋아지고 싶어요! | Want to get better', meaning: 'Want to get better', group: 'jo_expression', color: '#EC4899', sceneKey: 'prop:💭|좋아지고파' },
  { char: '좋아지고 있어요', line: '좋아지고 있어요 | 좋, 아, 좋아지고 있어요! | Getting better', meaning: 'Is getting better', group: 'jo_expression', color: '#F97316', sceneKey: 'prop:📈|좋아지는중' },
  { char: '좋으면', line: '좋으면 | 조, 으, 좋으면! | If good', meaning: 'If (it is) good', group: 'jo_expression', color: '#D97706', sceneKey: 'prop:🔀|좋으면' },
  { char: '좋아서', line: '좋아서 | 조, 아, 좋아서! | Because it is good', meaning: 'Because (it is) good', group: 'jo_expression', color: '#16A34A', sceneKey: 'prop:➡️|좋아서' },
  { char: '좋으니까', line: '좋으니까 | 조, 으, 좋으니까! | Since it is good', meaning: 'Since it is good', group: 'jo_expression', color: '#9333EA', sceneKey: 'prop:💡|좋으니까' },
];

// Series 17 (NEW): 생활 표현 5대 대표 용언 × 10종 (만나다·사다·읽다·만들다·걷다 = 50)
export const EXPR2_SEEDS: ExtraChantSeed[] = [
  // 1. 만나다 (10)
  { char: '안 만나요', line: '안 만나요 | 안, 만, 안 만나요! | Don’t meet', meaning: "Don't meet", group: 'manna_expr2', color: '#E11D48', sceneKey: 'prop:🙅|안만나' },
  { char: '못 만나요', line: '못 만나요 | 몬, 만, 못 만나요! | Can’t meet', meaning: "Can't meet", group: 'manna_expr2', color: '#EA580C', sceneKey: 'prop:🚫|몬만나' },
  { char: '만나지 마세요', line: '만나지 마세요 | 만, 나, 만나지 마! | Please don’t meet', meaning: "Please don't meet", group: 'manna_expr2', color: '#DC2626', sceneKey: '-지 마' },
  { char: '만날 수 있어요', line: '만날 수 있어요 | 만, 날, 만날 수 있어! | Can meet', meaning: 'Can meet', group: 'manna_expr2', color: '#059669', sceneKey: '할 수' },
  { char: '만날 수 없어요', line: '만날 수 없어요 | 만, 날, 만날 수 없어! | Cannot meet', meaning: 'Cannot meet', group: 'manna_expr2', color: '#64748B', sceneKey: 'prop:🔒|불가' },
  { char: '만나 보세요', line: '만나 보세요 | 만, 나, 만나 보세요! | Try meeting', meaning: 'Try meeting', group: 'manna_expr2', color: '#0284C7', sceneKey: 'prop:👀|만나봐' },
  { char: '만나야 해요', line: '만나야 해요 | 만, 나, 만나야 해요! | Must meet', meaning: 'Must meet', group: 'manna_expr2', color: '#7C3AED', sceneKey: 'prop:📌|필수' },
  { char: '만나도 돼요', line: '만나도 돼요 | 만, 나, 만나도 돼요! | May meet', meaning: 'May meet', group: 'manna_expr2', color: '#16A34A', sceneKey: 'prop:🙆|오케이' },
  { char: '만날까요?', line: '만날까요? | 만, 날, 만날까요?! | Shall we meet?', meaning: 'Shall we meet?', group: 'manna_expr2', color: '#D97706', sceneKey: 'prop:❓|만날까?' },
  { char: '만나는데', line: '만나는데 | 만, 나, 만나는데! | Meeting (Context)', meaning: "I'm meeting (so...)", group: 'manna_expr2', color: '#4F46E5', sceneKey: 'prop:💬|만나는데' },

  // 2. 사다 (10)
  { char: '안 사요', line: '안 사요 | 안, 사, 안 사요! | Don’t buy', meaning: "Don't buy", group: 'sa_expr2', color: '#E11D48', sceneKey: 'prop:🙅|안사요' },
  { char: '못 사요', line: '못 사요 | 몯, 싸, 못 사요! | Can’t buy', meaning: "Can't buy", group: 'sa_expr2', color: '#EA580C', sceneKey: 'prop:🚫|품절' },
  { char: '사지 마세요', line: '사지 마세요 | 사, 지, 사지 마세요! | Please don’t buy', meaning: "Please don't buy", group: 'sa_expr2', color: '#DC2626', sceneKey: 'prop:🛑|금지' },
  { char: '살 수 있어요', line: '살 수 있어요 | 살, 수, 살 수 있어요! | Can buy', meaning: 'Can buy', group: 'sa_expr2', color: '#059669', sceneKey: 'prop:💪|살수있어' },
  { char: '살 수 없어요', line: '살 수 없어요 | 살, 수, 살 수 없어요! | Cannot buy', meaning: 'Cannot buy', group: 'sa_expr2', color: '#64748B', sceneKey: 'prop:🔒|매진' },
  { char: '사 보세요', line: '사 보세요 | 사, 보, 사 보세요! | Try buying', meaning: 'Try buying', group: 'sa_expr2', color: '#0284C7', sceneKey: 'prop:🛍️|사봐요' },
  { char: '사야 해요', line: '사야 해요 | 사, 야, 사야 해요! | Must buy', meaning: 'Must buy', group: 'sa_expr2', color: '#7C3AED', sceneKey: 'prop:📌|사야해' },
  { char: '사도 돼요', line: '사도 돼요 | 사, 도, 사도 돼요! | May buy', meaning: 'May buy', group: 'sa_expr2', color: '#16A34A', sceneKey: 'prop:🙆|사도돼' },
  { char: '살까요?', line: '살까요? | 살, 까, 살까요?! | Shall we buy?', meaning: 'Shall we buy?', group: 'sa_expr2', color: '#D97706', sceneKey: 'prop:❓|살까?' },
  { char: '사는데', line: '사는데 | 사, 는, 사는데! | Buying (Context)', meaning: "I'm buying (so...)", group: 'sa_expr2', color: '#4F46E5', sceneKey: 'prop:💬|사는데' },

  // 3. 읽다 (10 · 겹받침 ㄺ)
  { char: '안 읽어요', line: '안 읽어요 | 안, 일, 안 읽어요! | Don’t read', meaning: "Don't read [아닐거요]", group: 'ilk_expr2', color: '#E11D48', sceneKey: 'prop:🙅|아닐거요' },
  { char: '못 읽어요', line: '못 읽어요 | 몬, 닐, 못 읽어요! | Can’t read', meaning: "Can't read [몬닐거요]", group: 'ilk_expr2', color: '#EA580C', sceneKey: 'prop:🚫|몬닐거요' },
  { char: '읽지 마세요', line: '읽지 마세요 | 익, 찌, 읽지 마세요! | Please don’t read', meaning: "Don't read [익찌]", group: 'ilk_expr2', color: '#DC2626', sceneKey: 'prop:🛑|익찌마' },
  { char: '읽을 수 있어요', line: '읽을 수 있어요 | 일, 글, 읽을 수 있어! | Can read', meaning: 'Can read [일글]', group: 'ilk_expr2', color: '#059669', sceneKey: 'prop:📖|한글술술' },
  { char: '읽을 수 없어요', line: '읽을 수 없어요 | 일, 글, 읽을 수 없어! | Cannot read', meaning: 'Cannot read', group: 'ilk_expr2', color: '#64748B', sceneKey: 'prop:🔒|불가' },
  { char: '읽어 보세요', line: '읽어 보세요 | 일, 거, 읽어 보세요! | Try reading', meaning: 'Try reading', group: 'ilk_expr2', color: '#0284C7', sceneKey: 'prop:👀|일거봐' },
  { char: '읽어야 해요', line: '읽어야 해요 | 일, 거, 읽어야 해요! | Must read', meaning: 'Must read', group: 'ilk_expr2', color: '#7C3AED', sceneKey: 'prop:📌|필독' },
  { char: '읽어도 돼요', line: '읽어도 돼요 | 일, 거, 읽어도 돼요! | May read', meaning: 'May read', group: 'ilk_expr2', color: '#16A34A', sceneKey: 'prop:🙆|읽어도돼' },
  { char: '읽을까요?', line: '읽을까요? | 일, 글, 읽을까요?! | Shall we read?', meaning: 'Shall we read?', group: 'ilk_expr2', color: '#D97706', sceneKey: 'prop:❓|읽을까?' },
  { char: '읽는데', line: '읽는데 | 잉, 는, 읽는데! | Reading [잉는데]', meaning: 'Reading [잉는데]', group: 'ilk_expr2', color: '#4F46E5', sceneKey: 'prop:💬|잉는데' },

  // 4. 만들다 (10 · ㄹ탈락)
  { char: '안 만들어요', line: '안 만들어요 | 안, 만, 안 만들어요! | Don’t make', meaning: "Don't make", group: 'mandeul_expr2', color: '#E11D48', sceneKey: 'prop:🙅|안만들어' },
  { char: '못 만들어요', line: '못 만들어요 | 몬, 만, 못 만들어요! | Can’t make', meaning: "Can't make", group: 'mandeul_expr2', color: '#EA580C', sceneKey: 'prop:🚫|몬만들어' },
  { char: '만들지 마세요', line: '만들지 마세요 | 만, 들, 만들지 마! | Please don’t make', meaning: "Please don't make", group: 'mandeul_expr2', color: '#DC2626', sceneKey: 'prop:🛑|금지' },
  { char: '만들 수 있어요', line: '만들 수 있어요 | 만, 들, 만들 수 있어! | Can make', meaning: 'Can make (*을❌)', group: 'mandeul_expr2', color: '#059669', sceneKey: 'prop:🧁|만들수있어' },
  { char: '만들 수 없어요', line: '만들 수 없어요 | 만, 들, 만들 수 없어! | Cannot make', meaning: 'Cannot make', group: 'mandeul_expr2', color: '#64748B', sceneKey: 'prop:🔒|불가' },
  { char: '만들어 보세요', line: '만들어 보세요 | 만, 드, 만들어 봐! | Try making', meaning: 'Try making', group: 'mandeul_expr2', color: '#0284C7', sceneKey: 'prop:👀|만들어봐' },
  { char: '만들어야 해요', line: '만들어야 해요 | 만, 드, 만들어야 해! | Must make', meaning: 'Must make', group: 'mandeul_expr2', color: '#7C3AED', sceneKey: 'prop:📌|만들어야' },
  { char: '만들어도 돼요', line: '만들어도 돼요 | 만, 드, 만들어도 돼! | May make', meaning: 'May make', group: 'mandeul_expr2', color: '#16A34A', sceneKey: 'prop:🙆|만들어도' },
  { char: '만들까요?', line: '만들까요? | 만, 들, 만들까요?! | Shall we make?', meaning: 'Shall we make?', group: 'mandeul_expr2', color: '#D97706', sceneKey: 'prop:❓|만들까?' },
  { char: '만드는데', line: '만드는데 | 만, 드, 만드는데! | Making (ㄹ-drop!)', meaning: 'Making (ㄹ-drop!)', group: 'mandeul_expr2', color: '#4F46E5', sceneKey: 'prop:💬|만드는데' },

  // 5. 걷다 (10 · ㄷ불규칙)
  { char: '안 걸어요', line: '안 걸어요 | 안, 거, 안 걸어요! | Don’t walk (ㄷ→ㄹ)', meaning: "Don't walk (ㄷ→ㄹ)", group: 'geot_expr2', color: '#E11D48', sceneKey: 'prop:🙅|안걸어요' },
  { char: '못 걸어요', line: '못 걸어요 | 몬, 꺼, 못 걸어요! | Can’t walk', meaning: "Can't walk", group: 'geot_expr2', color: '#EA580C', sceneKey: 'prop:🚫|몬꺼러요' },
  { char: '걷지 마세요', line: '걷지 마세요 | 걷, 찌, 걷지 마세요! | Keep ㄷ! Don’t walk', meaning: "Keep ㄷ! Don't walk", group: 'geot_expr2', color: '#DC2626', sceneKey: 'prop:🛑|걷찌마' },
  { char: '걸을 수 있어요', line: '걸을 수 있어요 | 거, 를, 걸을 수 있어! | Can walk (ㄷ→ㄹ)', meaning: 'Can walk (ㄷ→ㄹ)', group: 'geot_expr2', color: '#059669', sceneKey: 'prop:🥾|걸을수있어' },
  { char: '걸을 수 없어요', line: '걸을 수 없어요 | 거, 를, 걸을 수 없어! | Cannot walk', meaning: 'Cannot walk', group: 'geot_expr2', color: '#64748B', sceneKey: 'prop:🔒|불가' },
  { char: '걸어 보세요', line: '걸어 보세요 | 거, 러, 걸어 보세요! | Try walking', meaning: 'Try walking (ㄷ→ㄹ)', group: 'geot_expr2', color: '#0284C7', sceneKey: 'prop:👀|걸어봐' },
  { char: '걸어야 해요', line: '걸어야 해요 | 거, 러, 걸어야 해요! | Must walk', meaning: 'Must walk', group: 'geot_expr2', color: '#7C3AED', sceneKey: 'prop:📌|걸어야' },
  { char: '걸어도 돼요', line: '걸어도 돼요 | 거, 러, 걸어도 돼요! | May walk', meaning: 'May walk', group: 'geot_expr2', color: '#16A34A', sceneKey: 'prop:🙆|걸어도돼' },
  { char: '걸을까요?', line: '걸을까요? | 거, 를, 걸을까요?! | Shall we walk?', meaning: 'Shall we walk?', group: 'geot_expr2', color: '#D97706', sceneKey: 'prop:❓|걸을까?' },
  { char: '걷는데', line: '걷는데 | 건, 는, 걷는데! | Keep ㄷ [건는데]', meaning: 'Walking [건는데]', group: 'geot_expr2', color: '#4F46E5', sceneKey: 'prop:💬|건는데' },
];

// Series 18 (NEW): 회화·감정 5대 대표 동사 × 10종 (주다·받다·열다·듣다·돕다 = 50)
export const EXPR3_SEEDS: ExtraChantSeed[] = [
  // 1. 주다 (10)
  { char: '주세요', line: '주세요 | 물, 좀, 주세요! | Please give', meaning: 'Please give me', group: 'ju_expr3', color: '#E11D48', sceneKey: 'prop:🙏|주세요' },
  { char: '줄게요', line: '줄게요 | 내, 일, 줄게요! | I’ll give', meaning: "I'll give [줄께요]", group: 'ju_expr3', color: '#059669', sceneKey: 'prop:🤙|줄께요' },
  { char: '주려고 해요', line: '주려고 해요 | 선, 물, 주려고 해! | Plan to give', meaning: 'Plan to give', group: 'ju_expr3', color: '#0284C7', sceneKey: 'prop:🎯|주려고' },
  { char: '주기 전에', line: '주기 전에 | 주, 기, 주기 전에! | Before giving', meaning: 'Before giving', group: 'ju_expr3', color: '#D97706', sceneKey: 'prop:⏪|주기전에' },
  { char: '준 후에', line: '준 후에 | 준, 후, 준 후에! | After giving', meaning: 'After giving', group: 'ju_expr3', color: '#7C3AED', sceneKey: 'prop:⏩|준후에' },
  { char: '준 적 있어요', line: '준 적 있어요 | 준, 적, 준 적 있어! | Have given', meaning: 'Have given before', group: 'ju_expr3', color: '#0D9488', sceneKey: 'prop:🏆|준적있어' },
  { char: '주면서', line: '주면서 | 주, 면, 주면서! | While giving', meaning: 'While giving', group: 'ju_expr3', color: '#2563EB', sceneKey: 'prop:🔄|주면서' },
  { char: '줘 버렸어요', line: '줘 버렸어요 | 다, 줘, 줘 버렸어! | Gave away!', meaning: 'Gave it away!', group: 'ju_expr3', color: '#EA580C', sceneKey: 'prop:💥|줘버렸어' },
  { char: '주네요!', line: '주네요! | 많, 이, 주네요! | Wow, gives!', meaning: 'Oh, they give!', group: 'ju_expr3', color: '#EC4899', sceneKey: 'prop:😲|주네요!' },
  { char: '주기로 했어요', line: '주기로 했어요 | 주, 기, 주기로 했어! | Decided to give', meaning: 'Decided to give', group: 'ju_expr3', color: '#16A34A', sceneKey: 'prop:📅|주기로!' },

  // 2. 받다 (10 · 규칙 ㄷ)
  { char: '받아 주세요', line: '받아 주세요 | 선, 물, 받아 주세요! | Please accept', meaning: 'Please accept [바다]', group: 'bat_expr3', color: '#E11D48', sceneKey: 'prop:🙏|바다주세요' },
  { char: '받을게요', line: '받을게요 | 제, 가, 받을게요! | I’ll get (ㄷ규칙)', meaning: "I'll receive [바들께요]", group: 'bat_expr3', color: '#059669', sceneKey: 'prop:🤙|바들께요' },
  { char: '받으려고 해요', line: '받으려고 해요 | 상, 을, 받으려고 해! | Plan to get', meaning: 'Plan to receive', group: 'bat_expr3', color: '#0284C7', sceneKey: 'prop:🎯|받으려고' },
  { char: '받기 전에', line: '받기 전에 | 받, 끼, 받기 전에! | Before getting', meaning: 'Before receiving', group: 'bat_expr3', color: '#D97706', sceneKey: 'prop:⏪|받끼저네' },
  { char: '받은 후에', line: '받은 후에 | 바, 든, 받은 후에! | After getting', meaning: 'After receiving', group: 'bat_expr3', color: '#7C3AED', sceneKey: 'prop:⏩|바든후에' },
  { char: '받은 적 있어요', line: '받은 적 있어요 | 바, 든, 받은 적 있어! | Have received', meaning: 'Have received before', group: 'bat_expr3', color: '#0D9488', sceneKey: 'prop:🏆|받은적' },
  { char: '받으면서', line: '받으면서 | 바, 드, 받으면서! | While getting', meaning: 'While receiving', group: 'bat_expr3', color: '#2563EB', sceneKey: 'prop:🔄|받으면서' },
  { char: '받아 버렸어요', line: '받아 버렸어요 | 그, 냥, 받아 버렸어! | Ended up taking!', meaning: 'Ended up accepting!', group: 'bat_expr3', color: '#EA580C', sceneKey: 'prop:💥|받아버림' },
  { char: '받네요!', line: '받네요! | 반, 네, 받네요! | Wow [반네요]', meaning: 'Receiving [반네요]!', group: 'bat_expr3', color: '#EC4899', sceneKey: 'prop:😲|반네요!' },
  { char: '받기로 했어요', line: '받기로 했어요 | 받, 기, 받기로 했어! | Scheduled to get', meaning: 'Decided to receive', group: 'bat_expr3', color: '#16A34A', sceneKey: 'prop:📅|받기로!' },

  // 3. 열다 (10 · ㄹ탈락)
  { char: '열어 주세요', line: '열어 주세요 | 창, 문, 열어 주세요! | Please open', meaning: 'Please open [여러]', group: 'yeol_expr3', color: '#E11D48', sceneKey: 'prop:🙏|열어주세요' },
  { char: '열게요', line: '열게요 | 제, 가, 문 열게요! | *열을❌ 열게요⭕', meaning: "I'll open (*열을❌)", group: 'yeol_expr3', color: '#059669', sceneKey: 'prop:🤙|열께요' },
  { char: '열려고 해요', line: '열려고 해요 | 카, 페, 열려고 해! | Plan to open', meaning: 'Plan to open', group: 'yeol_expr3', color: '#0284C7', sceneKey: 'prop:🎯|열려고' },
  { char: '열기 전에', line: '열기 전에 | 열, 기, 열기 전에! | Before opening', meaning: 'Before opening', group: 'yeol_expr3', color: '#D97706', sceneKey: 'prop:⏪|열기전에' },
  { char: '연 후에', line: '연 후에 | 연, 후, 연 후에! | ㄹ-drop! After open', meaning: 'After opening (ㄹ-drop!)', group: 'yeol_expr3', color: '#7C3AED', sceneKey: 'prop:⏩|연후에' },
  { char: '연 적 있어요', line: '연 적 있어요 | 파, 티, 연 적 있어! | Have hosted', meaning: 'Have opened/hosted', group: 'yeol_expr3', color: '#0D9488', sceneKey: 'prop:🏆|연적있어' },
  { char: '열면서', line: '열면서 | 열, 면, 열면서! | While opening', meaning: 'While opening', group: 'yeol_expr3', color: '#2563EB', sceneKey: 'prop:🔄|열면서' },
  { char: '열어 버렸어요', line: '열어 버렸어요 | 몰, 래, 열어 버렸어! | Opened it!', meaning: 'Ended up opening!', group: 'yeol_expr3', color: '#EA580C', sceneKey: 'prop:💥|열어버림' },
  { char: '여네요!', line: '여네요! | 여, 네, 여네요! | ㄹ-drop! Opens!', meaning: 'Oh, it opens (ㄹ-drop)!', group: 'yeol_expr3', color: '#EC4899', sceneKey: 'prop:😲|여네요!' },
  { char: '열기로 했어요', line: '열기로 했어요 | 축, 제, 열기로 했어! | Decided to hold', meaning: 'Decided to open', group: 'yeol_expr3', color: '#16A34A', sceneKey: 'prop:📅|열기로!' },

  // 4. 듣다 (10 · ㄷ불규칙)
  { char: '들어 주세요', line: '들어 주세요 | 드, 러, 들어 주세요! | ㄷ→ㄹ! Please listen', meaning: 'Please listen (ㄷ→ㄹ)', group: 'deut_expr3', color: '#E11D48', sceneKey: 'prop:🙏|들어주세요' },
  { char: '들을게요', line: '들을게요 | 꼭, 들, 들을게요! | ㄷ→ㄹ! I’ll listen', meaning: "I'll listen (ㄷ→ㄹ)", group: 'deut_expr3', color: '#059669', sceneKey: 'prop:🤙|들을께요' },
  { char: '들으려고 해요', line: '들으려고 해요 | 수, 업, 들으려고 해! | Plan to take class', meaning: 'Plan to listen (ㄷ→ㄹ)', group: 'deut_expr3', color: '#0284C7', sceneKey: 'prop:🎯|들으려고' },
  { char: '듣기 전에', line: '듣기 전에 | 듣, 끼, 듣기 전에! | Keep ㄷ! Before', meaning: 'Before listening (Keep ㄷ)', group: 'deut_expr3', color: '#D97706', sceneKey: 'prop:⏪|듣끼저네' },
  { char: '들은 후에', line: '들은 후에 | 드, 른, 들은 후에! | ㄷ→ㄹ! After', meaning: 'After listening (ㄷ→ㄹ)', group: 'deut_expr3', color: '#7C3AED', sceneKey: 'prop:⏩|들은후에' },
  { char: '들은 적 있어요', line: '들은 적 있어요 | 드, 른, 들은 적 있어! | Have heard (ㄷ→ㄹ)', meaning: 'Have heard before', group: 'deut_expr3', color: '#0D9488', sceneKey: 'prop:🏆|들은적' },
  { char: '들으면서', line: '들으면서 | 음, 악, 들으면서! | While listening', meaning: 'While listening (ㄷ→ㄹ)', group: 'deut_expr3', color: '#2563EB', sceneKey: 'prop:🔄|들으면서' },
  { char: '들어 버렸어요', line: '들어 버렸어요 | 스, 포, 들어 버렸어! | Heard spoiler!', meaning: 'Accidentally heard!', group: 'deut_expr3', color: '#EA580C', sceneKey: 'prop:💥|들어버림' },
  { char: '듣네요!', line: '듣네요! | 든, 네, 듣네요! | Keep ㄷ [든네요]!', meaning: 'Listens well [든네요]', group: 'deut_expr3', color: '#EC4899', sceneKey: 'prop:😲|든네요!' },
  { char: '듣기로 했어요', line: '듣기로 했어요 | 강, 의, 듣기로 했어! | Keep ㄷ! Decided', meaning: 'Decided to take class', group: 'deut_expr3', color: '#16A34A', sceneKey: 'prop:📅|듣기로!' },

  // 5. 돕다 (10 · ㅂ불규칙 오/우)
  { char: '도와주세요', line: '도와주세요 | 도, 와, 도와주세요! | ㅂ→오! Please help!', meaning: 'Please help! (*도워❌)', group: 'dop_expr3', color: '#E11D48', sceneKey: 'prop:🆘|도와주세요' },
  { char: '도울게요', line: '도울게요 | 제, 가, 도울게요! | ㅂ→우! I’ll help', meaning: "I'll help (ㅂ→우)", group: 'dop_expr3', color: '#059669', sceneKey: 'prop:🤙|도울께요' },
  { char: '도우려고 해요', line: '도우려고 해요 | 친, 구, 도우려고 해! | Plan to help', meaning: 'Plan to help (ㅂ→우)', group: 'dop_expr3', color: '#0284C7', sceneKey: 'prop:🎯|도우려고' },
  { char: '돕기 전에', line: '돕기 전에 | 돕, 끼, 돕기 전에! | Keep ㅂ! Before', meaning: 'Before helping', group: 'dop_expr3', color: '#D97706', sceneKey: 'prop:⏪|돕끼저네' },
  { char: '도운 후에', line: '도운 후에 | 도, 운, 도운 후에! | ㅂ→우! After', meaning: 'After helping (ㅂ→우)', group: 'dop_expr3', color: '#7C3AED', sceneKey: 'prop:⏩|도운후에' },
  { char: '도운 적 있어요', line: '도운 적 있어요 | 도, 운, 도운 적 있어! | Have helped', meaning: 'Have helped before', group: 'dop_expr3', color: '#0D9488', sceneKey: 'prop:🏆|도운적' },
  { char: '도우면서', line: '도우면서 | 서, 로, 도우면서! | While helping', meaning: 'While helping (ㅂ→우)', group: 'dop_expr3', color: '#2563EB', sceneKey: 'prop:🔄|도우면서' },
  { char: '도와 버렸어요', line: '도와 버렸어요 | 결, 국, 도와 버렸어! | Ended up helping!', meaning: 'Ended up helping!', group: 'dop_expr3', color: '#EA580C', sceneKey: 'prop:💥|도와버림' },
  { char: '돕네요!', line: '돕네요! | 돔, 네, 돕네요! | Keep ㅂ [돔네요]!', meaning: 'Helps well [돔네요]', group: 'dop_expr3', color: '#EC4899', sceneKey: 'prop:😲|돔네요!' },
  { char: '돕기로 했어요', line: '돕기로 했어요 | 봉, 사, 돕기로 했어! | Keep ㅂ! Decided', meaning: 'Decided to help', group: 'dop_expr3', color: '#16A34A', sceneKey: 'prop:📅|돕기로!' },
];

// Series 19 (NEW): 연결어미·종결어미·전성어미 5대 대표 용언 × 10종 (웃다·울다·고치다·크다·춥다 = 50)
export const EXPR4_SEEDS: ExtraChantSeed[] = [
  // 1. 웃다 (10 · 규칙 ㅅ받침)
  { char: '웃지만', line: '웃지만 | 속, 은, 떨, 웃지만! | Laughs, but', meaning: 'Laughs, but [욷찌만]', group: 'ut_expr4', color: '#E11D48', sceneKey: 'prop:⚖️|욷찌만' },
  { char: '웃거나', line: '웃거나 | 기, 쁘, 면, 웃거나! | Laugh or', meaning: 'Laugh or [욷꺼나]', group: 'ut_expr4', color: '#0284C7', sceneKey: 'prop:🔀|욷꺼나' },
  { char: '웃다가', line: '웃다가 | 배, 아, 파, 웃다가! | Laughed, then', meaning: 'Was laughing, then', group: 'ut_expr4', color: '#D97706', sceneKey: 'prop:🔄|욷따가' },
  { char: '웃습니다', line: '웃습니다 | 환, 하, 게, 웃습니다! | Smiles (formal)', meaning: 'Smiles politely [욷씀니다]', group: 'ut_expr4', color: '#4F46E5', sceneKey: 'prop:🎙️|욷씀니다' },
  { char: '웃거든요', line: '웃거든요 | 귀, 여, 워, 웃거든요! | Cuz they laugh', meaning: 'Because they smile', group: 'ut_expr4', color: '#7C3AED', sceneKey: 'prop:💡|욷꺼든뇨' },
  { char: '웃잖아요', line: '웃잖아요 | 저, 친, 구, 웃잖아요! | Look, smiling!', meaning: 'Look, smiling! [욷짜나요]', group: 'ut_expr4', color: '#EC4899', sceneKey: 'prop:🤝|욷짜나요' },
  { char: '웃겠어요', line: '웃겠어요 | 선, 물, 보, 웃겠어요! | Will surely smile', meaning: 'Will surely smile', group: 'ut_expr4', color: '#0D9488', sceneKey: 'prop:🔮|욷께써요' },
  { char: '웃기', line: '웃기 | 거, 울, 보, 웃기 연습! | Smiling (noun)', meaning: 'Smiling (noun form)', group: 'ut_expr4', color: '#EA580C', sceneKey: 'prop:📦|웃끼연습' },
  { char: '웃는', line: '웃는 | 귀, 여, 운, 웃는 인형! | Smiling doll', meaning: 'Smiling (doll)', group: 'ut_expr4', color: '#2563EB', sceneKey: 'prop:🧸|웃는인형' },
  { char: '웃게', line: '웃게 | 모, 두, 를, 웃게 해요! | Make laugh', meaning: 'Make someone laugh', group: 'ut_expr4', color: '#16A34A', sceneKey: 'prop:✨|모두웃게' },

  // 2. 울다 (10 · ㄹ탈락)
  { char: '울지만', line: '울지만 | 지, 금, 은, 울지만! | Cries, but', meaning: 'Cries, but', group: 'ul_expr4', color: '#E11D48', sceneKey: 'prop:⚖️|울지만!' },
  { char: '울거나', line: '울거나 | 보, 채, 거, 울거나! | Cry or', meaning: 'Cry or', group: 'ul_expr4', color: '#0284C7', sceneKey: 'prop:🔀|울거나!' },
  { char: '울다가', line: '울다가 | 사, 탕, 받, 울다가! | Cried, then', meaning: 'Was crying, then', group: 'ul_expr4', color: '#D97706', sceneKey: 'prop:🔄|울다가!' },
  { char: '웁니다', line: '웁니다 | ㄹ, 탈, 락, 웁니다! | Cries (*울습니다❌)', meaning: 'Cries (ㄹ-drop formal)', group: 'ul_expr4', color: '#4F46E5', sceneKey: 'prop:🎙️|웁니다!' },
  { char: '울거든요', line: '울거든요 | 양, 파, 매, 울거든요! | Cuz it makes cry', meaning: 'Because eyes sting', group: 'ul_expr4', color: '#7C3AED', sceneKey: 'prop:💡|울꺼든뇨' },
  { char: '울잖아요', line: '울잖아요 | 동, 생, 이, 울잖아요! | Look, crying!', meaning: 'Look, crying!', group: 'ul_expr4', color: '#EC4899', sceneKey: 'prop:🤝|울짜나요' },
  { char: '울겠어요', line: '울겠어요 | 감, 동, 이, 울겠어요! | Everyone might cry', meaning: 'Will likely cry', group: 'ul_expr4', color: '#0D9488', sceneKey: 'prop:🔮|울게써요' },
  { char: '울기', line: '울기 | 영, 화, 보, 울기 쉬움! | Crying (noun)', meaning: 'Crying (noun form)', group: 'ul_expr4', color: '#EA580C', sceneKey: 'prop:📦|울기쉬움' },
  { char: '우는', line: '우는 | 배, 고, 파, 우는 아기! | Crying baby (ㄹ-drop)', meaning: 'Crying (baby, ㄹ-drop)', group: 'ul_expr4', color: '#2563EB', sceneKey: 'prop:👶|우는아기' },
  { char: '울게', line: '울게 | 편, 지, 가, 울게 했어! | Make someone cry', meaning: 'Make someone cry', group: 'ul_expr4', color: '#16A34A', sceneKey: 'prop:✨|감동울게' },

  // 3. 고치다 (10 · 모음 어간)
  { char: '고치지만', line: '고치지만 | 부, 품, 없, 고치지만! | Fixes, but', meaning: 'Fixes it, but...', group: 'gochi_expr4', color: '#E11D48', sceneKey: 'prop:⚖️|고치지만' },
  { char: '고치거나', line: '고치거나 | 자, 전, 거, 고치거나! | Fix or', meaning: 'Fix or...', group: 'gochi_expr4', color: '#0284C7', sceneKey: 'prop:🔀|고치거나' },
  { char: '고치다가', line: '고치다가 | 나, 사, 찾, 고치다가! | While fixing, then', meaning: 'While fixing, then', group: 'gochi_expr4', color: '#D97706', sceneKey: 'prop:🔄|고치다가' },
  { char: '고칩니다', line: '고칩니다 | 척, 척, 척, 고칩니다! | Repairs (formal)', meaning: 'Repairs [고침니다]', group: 'gochi_expr4', color: '#4F46E5', sceneKey: 'prop:🎙️|고침니다' },
  { char: '고치거든요', line: '고치거든요 | 의, 자, 도, 고치거든요! | Cuz he fixes well', meaning: 'Because he fixes it', group: 'gochi_expr4', color: '#7C3AED', sceneKey: 'prop:💡|고치거든요' },
  { char: '고치잖아요', line: '고치잖아요 | 우, 산, 도, 고치잖아요! | You know he fixes!', meaning: 'You know they fix!', group: 'gochi_expr4', color: '#EC4899', sceneKey: 'prop:🤝|고치잖아요' },
  { char: '고치겠어요', line: '고치겠어요 | 습, 관, 꼭, 고치겠어요! | Will fix habit', meaning: 'Will fix / break habit', group: 'gochi_expr4', color: '#0D9488', sceneKey: 'prop:🔮|고치게써요' },
  { char: '고치기', line: '고치기 | 설, 명, 서, 고치기 쉬워! | Fixing (noun)', meaning: 'Fixing (noun form)', group: 'gochi_expr4', color: '#EA580C', sceneKey: 'prop:📦|고치기쉬워' },
  { char: '고치는', line: '고치는 | 로, 봇, 척, 고치는 박사! | Who fixes', meaning: 'Fixing (doctor/pro)', group: 'gochi_expr4', color: '#2563EB', sceneKey: 'prop:🔧|고치는박사' },
  { char: '고치게', line: '고치게 | 스, 스, 로, 고치게 해! | Let them fix', meaning: 'So they fix it', group: 'gochi_expr4', color: '#16A34A', sceneKey: 'prop:✨|고치게해' },

  // 4. 크다 (10 · 형용사 ㅡ어간)
  { char: '크지만', line: '크지만 | 덩, 치, 는, 크지만! | Big, but', meaning: 'Big, but...', group: 'keu_expr4', color: '#E11D48', sceneKey: 'prop:⚖️|크지만!' },
  { char: '크거나', line: '크거나 | 너, 무, 확, 크거나! | Big or', meaning: 'Big or...', group: 'keu_expr4', color: '#0284C7', sceneKey: 'prop:🔀|크거나!' },
  { char: '크다가', line: '크다가 | 소, 리, 가, 크다가! | Was big, then', meaning: 'Was big, then...', group: 'keu_expr4', color: '#D97706', sceneKey: 'prop:🔄|크다가!' },
  { char: '큽니다', line: '큽니다 | 수, 박, 이, 큽니다! | Is big (formal)', meaning: 'Is big [큼니다]', group: 'keu_expr4', color: '#4F46E5', sceneKey: 'prop:🎙️|큼니다!' },
  { char: '크거든요', line: '크거든요 | 상, 자, 가, 크거든요! | Cuz it is big', meaning: 'Because it is big', group: 'keu_expr4', color: '#7C3AED', sceneKey: 'prop:💡|크거든요' },
  { char: '크잖아요', line: '크잖아요 | 운, 동, 장, 크잖아요! | So big, see!', meaning: "It's huge, isn't it!", group: 'keu_expr4', color: '#EC4899', sceneKey: 'prop:🤝|크잖아요' },
  { char: '크겠어요', line: '크겠어요 | 내, 발, 엔, 크겠어요! | Must be too big', meaning: 'Must be too big', group: 'keu_expr4', color: '#0D9488', sceneKey: 'prop:🔮|크게써요' },
  { char: '크기', line: '크기 | 모, 자, 와, 옷 크기! | Size (noun)', meaning: 'Size (noun form)', group: 'keu_expr4', color: '#EA580C', sceneKey: 'prop:📦|사이즈크기' },
  { char: '큰', line: '큰 | 코, 가, 긴, 큰 코끼리! | Big elephant', meaning: 'Big (elephant)', group: 'keu_expr4', color: '#2563EB', sceneKey: 'prop:🐘|큰코끼리' },
  { char: '크게', line: '크게 | 목, 소, 리, 크게 웃자! | Loudly / big (adv)', meaning: 'Loudly / in a big way', group: 'keu_expr4', color: '#16A34A', sceneKey: 'prop:✨|크게웃자' },

  // 5. 춥다 (10 · 형용사 ㅂ불규칙)
  { char: '춥지만', line: '춥지만 | 밖, 은, 춥, 춥지만! | Cold, but (Keep ㅂ)', meaning: 'Cold, but [춥찌만]', group: 'chup_expr4', color: '#E11D48', sceneKey: 'prop:⚖️|춥찌만!' },
  { char: '춥거나', line: '춥거나 | 바, 람, 불, 춥거나! | Cold or (Keep ㅂ)', meaning: 'Cold or [춥꺼나]', group: 'chup_expr4', color: '#0284C7', sceneKey: 'prop:🔀|춥꺼나!' },
  { char: '춥다가', line: '춥다가 | 아, 침, 엔, 춥다가! | Was cold, then', meaning: 'Was cold, then', group: 'chup_expr4', color: '#D97706', sceneKey: 'prop:🔄|춥따가!' },
  { char: '춥습니다', line: '춥습니다 | 영, 하, 로, 춥습니다! | Is cold (formal)', meaning: 'Is cold [춥씀니다]', group: 'chup_expr4', color: '#4F46E5', sceneKey: 'prop:🎙️|춥씀니다' },
  { char: '춥거든요', line: '춥거든요 | 밤, 바, 람, 춥거든요! | Cuz it gets cold', meaning: 'Because it gets cold', group: 'chup_expr4', color: '#7C3AED', sceneKey: 'prop:💡|춥꺼든뇨' },
  { char: '춥잖아요', line: '춥잖아요 | 문, 닫, 아, 춥잖아요! | It is cold, see!', meaning: "It's cold, you know!", group: 'chup_expr4', color: '#EC4899', sceneKey: 'prop:🤝|춥짜나요' },
  { char: '춥겠어요', line: '춥겠어요 | 반, 팔, 은, 춥겠어요! | Must be freezing!', meaning: 'Must be freezing!', group: 'chup_expr4', color: '#0D9488', sceneKey: 'prop:🔮|춥께써요' },
  { char: '춥기', line: '춥기 | 산, 정, 상, 춥기 쉬워! | Being cold (noun)', meaning: 'Being cold (noun)', group: 'chup_expr4', color: '#EA580C', sceneKey: 'prop:📦|춥끼쉬워' },
  { char: '추운', line: '추운 | ㅂ, →, 우, 추운 겨울! | Cold winter (ㅂ→우)', meaning: 'Cold (winter, ㅂ→우)', group: 'chup_expr4', color: '#2563EB', sceneKey: 'prop:❄️|추운겨울' },
  { char: '춥게', line: '춥게 | 얇, 은, 옷, 춥게 입지 마! | Coldly (adverb)', meaning: 'Coldly / lightly dressed', group: 'chup_expr4', color: '#16A34A', sceneKey: 'prop:✨|춥께입지마' },
];

// Series 20 (NEW): 추측·시간이유·변화비교 5대 대표 용언 × 10종 (알다·찍다·짓다·빠르다·쉽다 = 50)
export const EXPR5_SEEDS: ExtraChantSeed[] = [
  // 1. 알다 (10 · ㄹ탈락)
  { char: '아는 것 같아요', line: '아는 것 같아요 | 친, 구, 가, 아는 것 같아요! | Think (they) know', meaning: 'I think (they) know', group: 'al_expr5', color: '#0284C7', sceneKey: 'prop:💭|아는것같아' },
  { char: '아나 봐요', line: '아나 봐요 | 비, 밀, 을, 아나 봐요! | Looks like knows', meaning: 'Looks like (they) know', group: 'al_expr5', color: '#7C3AED', sceneKey: 'prop:🔎|아나봐요!' },
  { char: '알지 몰라요', line: '알지 몰라요 | 내, 일, 은, 알지 몰라요! | Might know', meaning: 'Might know [알찌]', group: 'al_expr5', color: '#EC4899', sceneKey: 'prop:🎲|알찌몰라요' },
  { char: '알 때', line: '알 때 | 정, 답, 을, 알 때 짜릿해! | When knowing', meaning: 'When (you) know', group: 'al_expr5', color: '#D97706', sceneKey: 'prop:⏰|답을알때!' },
  { char: '알기 때문에', line: '알기 때문에 | 잘, 알, 기, 때문에 쉬워요! | Because I know', meaning: 'Because (I) know', group: 'al_expr5', color: '#DC2626', sceneKey: 'prop:📌|알기때무네' },
  { char: '알기도 해요', line: '알기도 해요 | 가, 끔, 은, 알기도 해요! | Also know', meaning: 'Also know sometimes', group: 'al_expr5', color: '#059669', sceneKey: 'prop:➕|알기도해요' },
  { char: '알기만 해요', line: '알기만 해요 | 이, 름, 만, 알기만 해요! | Only know', meaning: 'Only know (name)', group: 'al_expr5', color: '#EA580C', sceneKey: 'prop:🎯|알기만해요' },
  { char: '알게 돼요', line: '알게 돼요 | 자, 주, 보, 알게 돼요! | Come to know', meaning: 'Come to know', group: 'al_expr5', color: '#2563EB', sceneKey: 'prop:🦋|알게돼요!' },
  { char: '알수록', line: '알수록 | 한, 글, 은, 알수록 재밌어! | The more know', meaning: 'The more (you) know', group: 'al_expr5', color: '#0D9488', sceneKey: 'prop:📈|알쑤록꿀잼' },
  { char: '아는 편이에요', line: '아는 편이에요 | 노, 래, 를, 아는 편이에요! | Tend to know', meaning: 'Pretty knowledgeable', group: 'al_expr5', color: '#4F46E5', sceneKey: 'prop:⚖️|아는펴니에요' },

  // 2. 찍다 (10 · 규칙 ㄱ받침)
  { char: '찍는 것 같아요', line: '찍는 것 같아요 | 사, 진, 을, 찍는 것 같아요! | Think shoots', meaning: 'I think (they) shoot', group: 'jjik_expr5', color: '#0284C7', sceneKey: 'prop:💭|찡는걷까타' },
  { char: '찍나 봐요', line: '찍나 봐요 | 찰, 칵, 찰, 찍나 봐요! | Must be shooting', meaning: 'Looks like shooting', group: 'jjik_expr5', color: '#7C3AED', sceneKey: 'prop:🔎|찡나봐요!' },
  { char: '찍을지 몰라요', line: '찍을지 몰라요 | 영, 상, 도, 찍을지 몰라요! | Might shoot', meaning: 'Might take a photo', group: 'jjik_expr5', color: '#EC4899', sceneKey: 'prop:🎲|찌글찌몰라' },
  { char: '찍을 때', line: '찍을 때 | 사, 진, 찍, 을 때 웃어요! | When shooting', meaning: 'When taking a photo', group: 'jjik_expr5', color: '#D97706', sceneKey: 'prop:⏰|찌글때스마일' },
  { char: '찍기 때문에', line: '찍기 때문에 | 찍, 기, 때, 문에 조용해! | Because filming', meaning: 'Because (we) film', group: 'jjik_expr5', color: '#DC2626', sceneKey: 'prop:📌|찍끼때무네' },
  { char: '찍기도 해요', line: '찍기도 해요 | 가, 끔, 셀, 카 찍기도 해요! | Also shoot', meaning: 'Also take selfies', group: 'jjik_expr5', color: '#059669', sceneKey: 'prop:➕|찍끼도해요' },
  { char: '찍기만 해요', line: '찍기만 해요 | 먹, 지, 않, 고 찍기만 해! | Only shoots', meaning: 'Only keeps shooting', group: 'jjik_expr5', color: '#EA580C', sceneKey: 'prop:🎯|찍끼만해요' },
  { char: '찍게 돼요', line: '찍게 돼요 | 예, 쁘, 면, 계속 찍게 돼! | End up shooting', meaning: 'End up taking photos', group: 'jjik_expr5', color: '#2563EB', sceneKey: 'prop:🦋|찍께돼요!' },
  { char: '찍을수록', line: '찍을수록 | 사, 진, 은, 찍을수록 늘어! | The more shoot', meaning: 'The more (you) shoot', group: 'jjik_expr5', color: '#0D9488', sceneKey: 'prop:📈|찌글쑤록!' },
  { char: '찍는 편이에요', line: '찍는 편이에요 | 자, 주, 찍, 는 편이에요! | Often shoot', meaning: 'Tend to shoot often', group: 'jjik_expr5', color: '#4F46E5', sceneKey: 'prop:⚖️|찡는펴니에요' },

  // 3. 짓다 (10 · ㅅ불규칙)
  { char: '짓는 것 같아요', line: '짓는 것 같아요 | 새, 집, 을, 짓는 것 같아요! | Think builds', meaning: 'I think (they) build', group: 'jit_expr5', color: '#0284C7', sceneKey: 'prop:💭|진는걷까타' },
  { char: '짓나 봐요', line: '짓나 봐요 | 구, 수, 해, 밥을 짓나 봐! | Must cook rice', meaning: 'Looks like cooking', group: 'jit_expr5', color: '#7C3AED', sceneKey: 'prop:🔎|진나봐요!' },
  { char: '지을지 몰라요', line: '지을지 몰라요 | ㅅ, 탈, 락, 지을지 몰라요! | Might build', meaning: 'Might build (ㅅ-drop)', group: 'jit_expr5', color: '#EC4899', sceneKey: 'prop:🎲|지을찌몰라' },
  { char: '지을 때', line: '지을 때 | 집, 지, 을, 때 튼튼히! | When building', meaning: 'When building (ㅅ-drop)', group: 'jit_expr5', color: '#D97706', sceneKey: 'prop:⏰|지을때튼튼' },
  { char: '짓기 때문에', line: '짓기 때문에 | 잘, 짓, 기, 때문에 좋아! | Cuz we make', meaning: 'Because (we) build', group: 'jit_expr5', color: '#DC2626', sceneKey: 'prop:📌|짇끼때무네' },
  { char: '짓기도 해요', line: '짓기도 해요 | 가, 끔, 시, 를 짓기도 해! | Also compose', meaning: 'Also compose poems', group: 'jit_expr5', color: '#059669', sceneKey: 'prop:➕|짇끼도해요' },
  { char: '짓기만 해요', line: '짓기만 해요 | 표, 정, 만, 짓기만 해요! | Only makes face', meaning: 'Only makes faces', group: 'jit_expr5', color: '#EA580C', sceneKey: 'prop:🎯|짇끼만해요' },
  { char: '짓게 돼요', line: '짓게 돼요 | 기, 쁘, 면, 미소 짓게 돼! | Come to smile', meaning: 'Come to smile', group: 'jit_expr5', color: '#2563EB', sceneKey: 'prop:🦋|짇께돼요!' },
  { char: '지을수록', line: '지을수록 | 별, 명, 은, 지을수록 재밌어! | More build', meaning: 'The more (you) name', group: 'jit_expr5', color: '#0D9488', sceneKey: 'prop:📈|지을쑤록!' },
  { char: '짓는 편이에요', line: '짓는 편이에요 | 이, 름, 을, 잘 짓는 편! | Good at naming', meaning: 'Good at naming', group: 'jit_expr5', color: '#4F46E5', sceneKey: 'prop:⚖️|진는펴니에요' },

  // 4. 빠르다 (10 · 르불규칙)
  { char: '빠른 것 같아요', line: '빠른 것 같아요 | 기, 차, 가, 빠른 것 같아요! | Seems fast', meaning: 'Seems fast / early', group: 'ppareu_expr5', color: '#0284C7', sceneKey: 'prop:💭|빠른걷까타' },
  { char: '빠른가 봐요', line: '빠른가 봐요 | 벌, 써, 오, 니 빠른가 봐! | Must be fast', meaning: 'Must be fast', group: 'ppareu_expr5', color: '#7C3AED', sceneKey: 'prop:🔎|빠른가봐요' },
  { char: '빠를지 몰라요', line: '빠를지 몰라요 | 전, 철, 이, 빠를지 몰라! | Might be fast', meaning: 'Might be faster', group: 'ppareu_expr5', color: '#EC4899', sceneKey: 'prop:🎲|빠를찌몰라' },
  { char: '빠를 때', line: '빠를 때 | 속, 도, 가, 빠를 때 조심! | When fast', meaning: 'When (it is) fast', group: 'ppareu_expr5', color: '#D97706', sceneKey: 'prop:⏰|빠를때조심' },
  { char: '빠르기 때문에', line: '빠르기 때문에 | 빠, 르, 기, 때문에 편해! | Because fast', meaning: 'Because (it is) fast', group: 'ppareu_expr5', color: '#DC2626', sceneKey: 'prop:📌|빠르기때문' },
  { char: '빠르기도 해요', line: '빠르기도 해요 | 친, 절, 하고 빠르기도 해! | Also fast', meaning: 'Is also fast', group: 'ppareu_expr5', color: '#059669', sceneKey: 'prop:➕|빠르기도해' },
  { char: '빠르기만 해요', line: '빠르기만 해요 | 내, 용, 없, 이 빠르기만! | Only fast', meaning: 'Is only fast', group: 'ppareu_expr5', color: '#EA580C', sceneKey: 'prop:🎯|빠르기만해' },
  { char: '빨라져요', line: '빨라져요 | 르, →, ㄹㄹ, 빨라져요! | Gets faster', meaning: 'Becomes faster (르-irreg)', group: 'ppareu_expr5', color: '#2563EB', sceneKey: 'prop:⚡|빨라져요!' },
  { char: '빠를수록', line: '빠를수록 | 답, 장, 은, 빠를수록 좋아! | Faster better', meaning: 'The faster, the better', group: 'ppareu_expr5', color: '#0D9488', sceneKey: 'prop:📈|빠를쑤록!' },
  { char: '빠른 편이에요', line: '빠른 편이에요 | 걸, 음, 이, 빠른 편이에요! | Quite fast', meaning: 'On the fast side', group: 'ppareu_expr5', color: '#4F46E5', sceneKey: 'prop:⚖️|빠른펴니에요' },

  // 5. 쉽다 (10 · ㅂ불규칙)
  { char: '쉬운 것 같아요', line: '쉬운 것 같아요 | ㅂ, →, 우, 쉬운 것 같아! | Seems easy', meaning: 'Seems easy (ㅂ→우)', group: 'swip_expr5', color: '#0284C7', sceneKey: 'prop:💭|쉬운걷까타' },
  { char: '쉬운가 봐요', line: '쉬운가 봐요 | 퍼, 즐, 이, 쉬운가 봐요! | Must be easy', meaning: 'Must be easy (ㅂ→우)', group: 'swip_expr5', color: '#7C3AED', sceneKey: 'prop:🔎|쉬운가봐요' },
  { char: '쉬울지 몰라요', line: '쉬울지 몰라요 | 의, 외, 로, 쉬울지 몰라! | Might be easy', meaning: 'Might be easy (ㅂ→우)', group: 'swip_expr5', color: '#EC4899', sceneKey: 'prop:🎲|쉬울찌몰라' },
  { char: '쉬울 때', line: '쉬울 때 | 쉬, 울, 때, 빨리 끝내요! | When easy', meaning: 'When easy (ㅂ→우)', group: 'swip_expr5', color: '#D97706', sceneKey: 'prop:⏰|쉬울때빨리' },
  { char: '쉽기 때문에', line: '쉽기 때문에 | 쉽, 기, 때, 문에 재밌어! | Because easy', meaning: 'Because easy (keep ㅂ)', group: 'swip_expr5', color: '#DC2626', sceneKey: 'prop:📌|쉽끼때무네' },
  { char: '쉽기도 해요', line: '쉽기도 해요 | 한, 글, 은, 꽤 쉽기도 해! | Also easy', meaning: 'Is also easy', group: 'swip_expr5', color: '#059669', sceneKey: 'prop:➕|쉽끼도해요' },
  { char: '쉽기만 해요', line: '쉽기만 해요 | 내, 용, 이, 너무 쉽기만! | Only easy', meaning: 'Is just plain easy', group: 'swip_expr5', color: '#EA580C', sceneKey: 'prop:🎯|쉽끼만해요' },
  { char: '쉬워져요', line: '쉬워져요 | 자, 주, 쓰, 면 쉬워져요! | Gets easier', meaning: 'Becomes easier (ㅂ→워)', group: 'swip_expr5', color: '#2563EB', sceneKey: 'prop:🦋|쉬워져요!' },
  { char: '쉬울수록', line: '쉬울수록 | 규, 칙, 은, 쉬울수록 좋아! | Easier better', meaning: 'The easier, the better', group: 'swip_expr5', color: '#0D9488', sceneKey: 'prop:📈|쉬울쑤록!' },
  { char: '쉬운 편이에요', line: '쉬운 편이에요 | 시, 험, 이, 쉬운 편이에요! | Quite easy', meaning: 'On the easy side', group: 'swip_expr5', color: '#4F46E5', sceneKey: 'prop:⚖️|쉬운펴니에요' },
];

const HANGUL_SEED_BY_CHAR = new Map(HANGUL_40_SEEDS.map((s) => [s.char, s]));

const SEEDS_BY_PRESET: Partial<Record<ChantPresetId, Map<string, ExtraChantSeed>>> = {
  batchim_chant: new Map(BATCHIM_SEEDS.map((s) => [s.char, s])),
  phonology_chant: new Map(PHONOLOGY_SEEDS.map((s) => [s.char, s])),
  particles_chant: new Map(PARTICLE_V2_SEEDS.map((s) => [s.char, s])),
  particles_next_chant: new Map(PARTICLE_NEXT_SEEDS.map((s) => [s.char, s])),
  particles_tier3_chant: new Map(PARTICLE_TIER3_SEEDS.map((s) => [s.char, s])),
  daily_verbs_phrases: new Map(DAILY_VERB_PHRASE_SEEDS.map((s) => [s.char, s])),
  tense_honorific_chant: new Map(TENSE_HONORIFIC_SEEDS.map((s) => [s.char, s])),
  ga_expression_chant: new Map(GA_EXPRESSION_SEEDS.map((s) => [s.char, s])),
  expr2_chant: new Map(EXPR2_SEEDS.map((s) => [s.char, s])),
  expr3_chant: new Map(EXPR3_SEEDS.map((s) => [s.char, s])),
  expr4_chant: new Map(EXPR4_SEEDS.map((s) => [s.char, s])),
  expr5_chant: new Map(EXPR5_SEEDS.map((s) => [s.char, s])),
};

const ALL_EXTRA_SEED_BY_CHAR = new Map<string, ExtraChantSeed>(
  [
    ...BATCHIM_SEEDS,
    ...PHONOLOGY_SEEDS,
    ...PARTICLE_V2_SEEDS,
    ...PARTICLE_NEXT_SEEDS,
    ...PARTICLE_TIER3_SEEDS,
    ...DAILY_VERB_PHRASE_SEEDS,
    ...TENSE_HONORIFIC_SEEDS,
    ...GA_EXPRESSION_SEEDS,
    ...EXPR2_SEEDS,
    ...EXPR3_SEEDS,
    ...EXPR4_SEEDS,
    ...EXPR5_SEEDS,
  ].map((s) => [s.char, s])
);

const CUSTOM_PALETTE = ['#E11D48', '#2563EB', '#059669', '#D97706', '#7C3AED', '#0891B2'];

export function buildPresetText(presetId: ChantPresetId): string {
  if (presetId === 'batchim_chant') return BATCHIM_SEEDS.map((s) => s.line).join('\n');
  if (presetId === 'phonology_chant') return PHONOLOGY_SEEDS.map((s) => s.line).join('\n');
  if (presetId === 'particles_chant') return PARTICLE_V2_SEEDS.map((s) => s.line).join('\n');
  if (presetId === 'particles_next_chant') return PARTICLE_NEXT_SEEDS.map((s) => s.line).join('\n');
  if (presetId === 'particles_tier3_chant') return PARTICLE_TIER3_SEEDS.map((s) => s.line).join('\n');
  if (presetId === 'daily_verbs_phrases') return DAILY_VERB_PHRASE_SEEDS.map((s) => s.line).join('\n');
  if (presetId === 'tense_honorific_chant') return TENSE_HONORIFIC_SEEDS.map((s) => s.line).join('\n');
  if (presetId === 'ga_expression_chant') return GA_EXPRESSION_SEEDS.map((s) => s.line).join('\n');
  if (presetId === 'expr2_chant') return EXPR2_SEEDS.map((s) => s.line).join('\n');
  if (presetId === 'expr3_chant') return EXPR3_SEEDS.map((s) => s.line).join('\n');
  if (presetId === 'expr4_chant') return EXPR4_SEEDS.map((s) => s.line).join('\n');
  if (presetId === 'expr5_chant') return EXPR5_SEEDS.map((s) => s.line).join('\n');

  return HANGUL_40_SEEDS.map((s) => {
    if (presetId === 'hangul40_names') {
      return `${s.char} | ${s.sound}, ${s.sound}, ${s.name} | ${s.meaningName}`;
    }
    if (presetId === 'hangul40_words') {
      return `${s.char} | ${s.sound}, ${s.sound}, ${s.word} | ${s.meaningWord}`;
    }
    if (s.group === 'vowel' || s.group === 'compound') {
      return `${s.char} | ${s.sound}, ${s.sound}, ${s.word} | ${s.meaningWord}`;
    }
    return `${s.char} | ${s.sound}, ${s.sound}, ${s.name} / ${s.sound}, ${s.sound}, ${s.word} | ${s.meaningWord}`;
  }).join('\n');
}

function parseSinglePhrase(raw: string, fallbackMain: string): ChantPhrase {
  const parts = raw
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    return {
      beats: [fallbackMain, fallbackMain, fallbackMain],
      rawText: `${fallbackMain}, ${fallbackMain}, ${fallbackMain}`,
    };
  }
  if (parts.length === 1) {
    return {
      beats: [parts[0], parts[0], parts[0]],
      rawText: `${parts[0]}, ${parts[0]}, ${parts[0]}`,
    };
  }
  if (parts.length === 2) {
    return {
      beats: [parts[0], parts[0], parts[1]],
      rawText: `${parts[0]}, ${parts[0]}, ${parts[1]}`,
    };
  }
  return {
    beats: [parts[0], parts[1], parts[2]],
    rawText: `${parts[0]}, ${parts[1]}, ${parts[2]}`,
  };
}

/**
 * Parses lines with simplified 3-column syntax:
 *   글자 | 1박, 2박, 3박 | 뜻
 * or 2-stage:
 *   글자 | 1박, 2박, 3박 / 1박, 2박, 3박 | 뜻
 */
export function parseChantLines(rawText: string, presetId?: ChantPresetId): ChantItem[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('#'));

  const seenIds = new Map<string, number>();
  const scopedMap = presetId ? SEEDS_BY_PRESET[presetId] : undefined;

  return lines.map((line, idx) => {
    const cols = line.split('|').map((c) => c.trim());
    const mainChar = cols[0] || `항목${idx + 1}`;
    const bodyCol = cols[1] || `${mainChar}, ${mainChar}, ${mainChar}`;
    const meaning = cols[2] ?? '';

    const rawPhrases = bodyCol
      .split('/')
      .map((s) => s.trim())
      .filter(Boolean);

    const phrases = (rawPhrases.length > 0 ? rawPhrases : [bodyCol])
      .slice(0, 2)
      .map((p) => parseSinglePhrase(p, mainChar));

    const hangulSeed = HANGUL_SEED_BY_CHAR.get(mainChar);
    const extraSeed = scopedMap?.get(mainChar) ?? ALL_EXTRA_SEED_BY_CHAR.get(mainChar);

    const count = (seenIds.get(mainChar) ?? 0) + 1;
    seenIds.set(mainChar, count);
    const id = count === 1 ? mainChar : `${mainChar}_${count}`;

    // Prefer exact preset match first so shared chars (e.g. '가다') stay scoped to their series
    const resolvedSeed =
      presetId && (presetId === 'hangul40_combo' || presetId === 'hangul40_names' || presetId === 'hangul40_words')
        ? hangulSeed
        : extraSeed ?? hangulSeed;

    const meaningFallback =
      hangulSeed && resolvedSeed === hangulSeed
        ? hangulSeed.meaningWord
        : (extraSeed?.meaning ?? romanizeKorean(mainChar));

    const sceneFallback =
      hangulSeed && resolvedSeed === hangulSeed
        ? hangulSeed.char
        : (extraSeed?.sceneKey ?? mainChar);

    return {
      id,
      mainChar,
      phrases,
      meaning: meaning || meaningFallback,
      group: resolvedSeed?.group ?? 'custom',
      color: resolvedSeed?.color ?? CUSTOM_PALETTE[idx % CUSTOM_PALETTE.length],
      sceneKey: sceneFallback,
    };
  });
}
