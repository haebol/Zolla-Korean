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
  | 'expr2_chant';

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
    label: '🎯 2탄 · 받침·겹받침 (31)',
    titleForExport: '2탄 · 받침·겹받침 31종 챈트송 (시뮬 5~7 1:1)',
    groups: [
      { id: 'all', label: '전체 31' },
      { id: 'batchim1', label: '받침1 (7)' },
      { id: 'batchim2', label: '받침2 (9)' },
      { id: 'double_front', label: '겹자음1 (8)' },
      { id: 'double_back', label: '겹자음2 (7)' },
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
      { id: 'phonology1', label: '발음1 (12)' },
      { id: 'phonology2', label: '발음2 (10)' },
      { id: 'addition', label: '발음3·첨가 (6)' },
      { id: 'regular', label: '규칙활용 (10)' },
      { id: 'irregular', label: '불규칙 (7)' },
    ],
  },
  {
    id: 'particles_chant',
    tier: 'sim_match',
    seriesBadge: '시뮬 12',
    label: '⚔️ 4탄 · J-조사맨 (4부작)',
    titleForExport: '4탄 · J-조사맨 4부작 챈트송 (은·이·을·와 1:1)',
    groups: [
      { id: 'all', label: '전체 4부작' },
    ],
  },

  // === PART 2: Matched 1:1 with Jollaman Sim 13~15 ===
  {
    id: 'particles_next_chant',
    tier: 'next_series',
    seriesBadge: '시뮬 13 (5탄)',
    label: '🧭 5탄 · 확장 조사 (8)',
    titleForExport: '5탄 · 장소·방향·시간 확장 조사 리듬 챈트송 (시뮬 13 1:1)',
    groups: [
      { id: 'all', label: '전체 8' },
    ],
  },
  {
    id: 'particles_tier3_chant',
    tier: 'next_series',
    seriesBadge: '시뮬 16 (조사3)',
    label: '🔥 조사 3 · 심화 필수 (8)',
    titleForExport: '조사 3 · 소유·비교·비유·호격 필수 조사 리듬 챈트송 (시뮬 16 1:1)',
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
    seriesBadge: '시뮬 16 (표현)',
    label: '🎬 표현 · 용언별 11종 변신 (55)',
    titleForExport: '표현 · 가다·먹다·하다·보다·좋다 11종 리듬 챈트송 (시뮬 16)',
    groups: [
      { id: 'all', label: '전체 55' },
      { id: 'ga_expression', label: '가다 (11)' },
      { id: 'meok_expression', label: '먹다 (11)' },
      { id: 'ha_expression', label: '하다 (11)' },
      { id: 'bo_expression', label: '보다 (11)' },
      { id: 'jo_expression', label: '좋다 (11)' },
    ],
  },
  {
    id: 'expr2_chant',
    tier: 'next_series',
    seriesBadge: '시뮬 17 (표현2)',
    label: '🎬 표현 2 · 부정·가능·의무 (55)',
    titleForExport: '표현 2 · 만나다·사다·읽다·만들다·걷다 11종 리듬 챈트송 (시뮬 17)',
    groups: [
      { id: 'all', label: '전체 55' },
      { id: 'manna_expr2', label: '만나다 (11)' },
      { id: 'sa_expr2', label: '사다 (11)' },
      { id: 'ilk_expr2', label: '읽다 (11)' },
      { id: 'mandeul_expr2', label: '만들다 (11)' },
      { id: 'geot_expr2', label: '걷다 (11)' },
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
  // Sim 5: 받침1 (7대 대표음 — 수박, 눈, 숟가락, 칼, 곰, 삽, 공)
  { char: '받침 ㄱ', line: '받침 ㄱ | 악, 박, 수박 | final [k] · watermelon', meaning: 'final [k] · watermelon', group: 'batchim1', color: '#16A34A', sceneKey: 'prop:🍉|수박' },
  { char: '받침 ㄴ', line: '받침 ㄴ | 안, 눈, 눈 | final [n] · snow', meaning: 'final [n] · snow', group: 'batchim1', color: '#0284C7', sceneKey: 'prop:⛄|눈' },
  { char: '받침 ㄷ', line: '받침 ㄷ | 앋, 숟, 숟가락 | final [t] · spoon', meaning: 'final [t] · spoon', group: 'batchim1', color: '#6366F1', sceneKey: 'prop:🥄|숟가락' },
  { char: '받침 ㄹ', line: '받침 ㄹ | 알, 칼, 칼 | final [l] · sword', meaning: 'final [l] · sword', group: 'batchim1', color: '#EAB308', sceneKey: '칼' },
  { char: '받침 ㅁ', line: '받침 ㅁ | 암, 곰, 곰 | final [m] · bear', meaning: 'final [m] · bear', group: 'batchim1', color: '#B45309', sceneKey: 'prop:🐻|곰' },
  { char: '받침 ㅂ', line: '받침 ㅂ | 압, 삽, 삽 | final [p] · shovel', meaning: 'final [p] · shovel', group: 'batchim1', color: '#EC4899', sceneKey: '삽' },
  { char: '받침 ㅇ', line: '받침 ㅇ | 앙, 공, 공 | final [ng] · bowling ball', meaning: 'final [ng] · bowling ball', group: 'batchim1', color: '#EF4444', sceneKey: 'prop:🎳|공' },

  // Sim 6: 받침2 (끝소리 3대장 변신 9종 — ㄱ: 부엌·밖 / ㄷ: 밭·옷·있다·낮·꽃·히읗 / ㅂ: 숲)
  { char: '부엌', line: '부엌 | 부, 억, [부억] | ㅋ→[k] · kitchen', meaning: 'ㅋ→[k] · kitchen', group: 'batchim2', color: '#0284C7', sceneKey: 'prop:🍳|[부억]' },
  { char: '밖', line: '밖 | 밖, 밖, [박] | ㄲ→[k] · outside', meaning: 'ㄲ→[k] · outside', group: 'batchim2', color: '#2563EB', sceneKey: 'prop:❄️|[박]' },
  { char: '밭', line: '밭 | 밭, 밭, [받] | ㅌ→[t] · field', meaning: 'ㅌ→[t] · field', group: 'batchim2', color: '#D97706', sceneKey: 'prop:🥬|[받]' },
  { char: '옷', line: '옷 | 옷, 옷, [옫] | ㅅ→[t] · clothes', meaning: 'ㅅ→[t] · clothes', group: 'batchim2', color: '#E11D48', sceneKey: 'prop:👕|[옫]' },
  { char: '있다', line: '있다 | 있, 다, [읻따] | ㅆ→[t] · exist', meaning: 'ㅆ→[t] · exist', group: 'batchim2', color: '#DC2626', sceneKey: 'prop:📦|[읻따]' },
  { char: '낮', line: '낮 | 낮, 낮, [낟] | ㅈ→[t] · daytime', meaning: 'ㅈ→[t] · daytime', group: 'batchim2', color: '#EA580C', sceneKey: 'prop:☀️|[낟]' },
  { char: '꽃', line: '꽃 | 꽃, 꽃, [꼳] | ㅊ→[t] · flower', meaning: 'ㅊ→[t] · flower', group: 'batchim2', color: '#DB2777', sceneKey: 'prop:🌸|[꼳]' },
  { char: '히읗', line: '히읗 | 히, 읃, [히읃] | ㅎ→[t] · hieut', meaning: 'ㅎ→[t] · hieut', group: 'batchim2', color: '#B91C1C', sceneKey: 'prop:🪞|[히읃]' },
  { char: '숲', line: '숲 | 숲, 숲, [숩] | ㅍ→[p] · forest', meaning: 'ㅍ→[p] · forest', group: 'batchim2', color: '#059669', sceneKey: 'prop:⛺|[숩]' },

  // Sim 7-1: 겹받침 앞자음 8종 (몫, 앉다, 많다, 여덟, 외곬, 핥다, 싫다, 없다)
  { char: '몫', line: '몫 | 몫, 몫, [목] | ㄳ→ㄱ · share', meaning: 'ㄳ→ㄱ · share', group: 'double_front', color: '#EA580C', sceneKey: 'prop:🍕|[목]' },
  { char: '앉다', line: '앉다 | 앉, 다, [안따] | ㄵ→ㄴ · sit', meaning: 'ㄵ→ㄴ · sit', group: 'double_front', color: '#D97706', sceneKey: 'prop:🪑|[안따]' },
  { char: '많다', line: '많다 | 많, 다, [만타] | ㄶ→ㄴ · many', meaning: 'ㄶ→ㄴ · many', group: 'double_front', color: '#2563EB', sceneKey: 'prop:🍦|[만타]' },
  { char: '여덟', line: '여덟 | 여, 덜, [여덜] | ㄼ→ㄹ · eight', meaning: 'ㄼ→ㄹ · eight', group: 'double_front', color: '#EC4899', sceneKey: 'prop:🥧|[여덜]' },
  { char: '외곬', line: '외곬 | 외, 골, [외골] | ㄽ→ㄹ · one-way', meaning: 'ㄽ→ㄹ · one-way', group: 'double_front', color: '#B91C1C', sceneKey: 'prop:🧱|[외골]' },
  { char: '핥다', line: '핥다 | 핥, 다, [할따] | ㄾ→ㄹ · lick', meaning: 'ㄾ→ㄹ · lick', group: 'double_front', color: '#D97706', sceneKey: 'prop:🐶|[할따]' },
  { char: '싫다', line: '싫다 | 싫, 다, [실타] | ㅀ→ㄹ · dislike', meaning: 'ㅀ→ㄹ · dislike', group: 'double_front', color: '#16A34A', sceneKey: 'prop:🥦|[실타]' },
  { char: '없다', line: '없다 | 없, 다, [업따] | ㅄ→ㅂ · none', meaning: 'ㅄ→ㅂ · none', group: 'double_front', color: '#4F46E5', sceneKey: 'prop:🕸️|[업따]' },

  // Sim 7-2: 겹받침 뒷자음 3종 + 예외 2종 + ㅎ규칙 2종 = 7종 (닭, 굶다, 읊다, 밟다, 읽고, 많아, 많고)
  { char: '닭', line: '닭 | 닭, 닭, [닥] | ㄺ→ㄱ · chicken', meaning: 'ㄺ→ㄱ · chicken', group: 'double_back', color: '#DC2626', sceneKey: 'prop:🐓|[닥]' },
  { char: '굶다', line: '굶다 | 굶, 다, [굼따] | ㄻ→ㅁ · starve', meaning: 'ㄻ→ㅁ · starve', group: 'double_back', color: '#0284C7', sceneKey: 'prop:🌀|[굼따]' },
  { char: '읊다', line: '읊다 | 읊, 다, [읍따] | ㄿ→ㅂ · recite', meaning: 'ㄿ→ㅂ · recite', group: 'double_back', color: '#EA580C', sceneKey: 'prop:🎤|[읍따]' },
  { char: '밟다', line: '밟다 | 밟, 다, [밥따] | EXCEPTION ㄼ→ㅂ · step', meaning: 'EXCEPTION ㄼ→ㅂ · step', group: 'double_back', color: '#DB2777', sceneKey: 'ㄸ' },
  { char: '읽고', line: '읽고 | 읽, 고, [일꼬] | EXCEPTION ㄺ+ㄱ→ㄹ · read', meaning: 'EXCEPTION ㄺ+ㄱ→ㄹ · read', group: 'double_back', color: '#059669', sceneKey: 'prop:📖|[일꼬]' },
  { char: '많아', line: '많아 | 많, 아, [마나] | ㅎ+vowel drop · many', meaning: 'ㅎ+vowel drop · many', group: 'double_back', color: '#0284C7', sceneKey: 'prop:👻|[마나]' },
  { char: '많고', line: '많고 | 많, 고, [만코] | ㅎ+ㄱ→ㅋ · many+and', meaning: 'ㅎ+ㄱ→ㅋ · many+and', group: 'double_back', color: '#B91C1C', sceneKey: 'prop:💣|[만코]' },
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

// Series 16 (NEW): 핵심 용언 5종 × 11 표현 (가다·먹다·하다·보다·좋다 = 55)
export const GA_EXPRESSION_SEEDS: ExtraChantSeed[] = [
  // 1. 가다 (11)
  { char: '가요', line: '가요 | 가, 다, 가요! | Go (Present)', meaning: 'Go (Present)', group: 'ga_expression', color: '#059669', sceneKey: 'prop:🏫|가요' },
  { char: '갔어요', line: '갔어요 | 갔, 어, 갔어요! | Went (Past)', meaning: 'Went (Past)', group: 'ga_expression', color: '#2563EB', sceneKey: '과거 았/었' },
  { char: '갈 거예요', line: '갈 거예요 | 갈, 거, 갈 거예요! | Will go (Future)', meaning: 'Will go (Future)', group: 'ga_expression', color: '#7C3AED', sceneKey: '미래 ㄹ래요' },
  { char: '가자', line: '가자 | 가, 자, 가자! | Let’s go!', meaning: "Let's go!", group: 'ga_expression', color: '#DC2626', sceneKey: 'prop:🚩|가자!' },
  { char: '가세요', line: '가세요 | 가, 세, 가세요! | Please go', meaning: 'Please go (Polite)', group: 'ga_expression', color: '#0D9488', sceneKey: '-(으)세요' },
  { char: '가고 싶어요', line: '가고 싶어요 | 가, 고, 가고 싶어요! | Want to go', meaning: 'Want to go', group: 'ga_expression', color: '#EC4899', sceneKey: '-고 싶다' },
  { char: '가고 있어요', line: '가고 있어요 | 가, 고, 가고 있어요! | Am going now', meaning: 'Am going now', group: 'ga_expression', color: '#F97316', sceneKey: 'prop:🏃|가는중' },
  { char: '가고', line: '가고 | 가, 고, 마트 가고! | Go and also', meaning: 'Go and also...', group: 'ga_expression', color: '#0284C7', sceneKey: 'prop:➕|가고' },
  { char: '가면', line: '가면 | 가, 면, 서울 가면! | If you go', meaning: 'If (you) go', group: 'ga_expression', color: '#D97706', sceneKey: 'prop:🔀|가면' },
  { char: '가서', line: '가서 | 가, 서, 카페 가서! | Go and there', meaning: 'Go & do there', group: 'ga_expression', color: '#16A34A', sceneKey: '마시다' },
  { char: '가니까', line: '가니까 | 가, 니, 가니까! | Because I go', meaning: 'Because / When going', group: 'ga_expression', color: '#9333EA', sceneKey: 'prop:💡|가니까' },

  // 2. 먹다 (11)
  { char: '먹어요', line: '먹어요 | 먹, 어, 먹어요! | Eat (Present)', meaning: 'Eat (Present)', group: 'meok_expression', color: '#059669', sceneKey: 'prop:🍚|먹어요' },
  { char: '먹었어요', line: '먹었어요 | 먹, 었, 먹었어요! | Ate (Past)', meaning: 'Ate (Past)', group: 'meok_expression', color: '#2563EB', sceneKey: 'prop:🍕|먹었어요' },
  { char: '먹을 거예요', line: '먹을 거예요 | 먹, 을, 먹을 거예요! | Will eat (Future)', meaning: 'Will eat (Future)', group: 'meok_expression', color: '#7C3AED', sceneKey: 'prop:🍗|먹을거예요' },
  { char: '먹자', line: '먹자 | 먹, 자, 먹자! | Let’s eat!', meaning: "Let's eat!", group: 'meok_expression', color: '#DC2626', sceneKey: 'prop:🍜|먹자!' },
  { char: '드세요', line: '드세요 | 드, 세, 드세요! | Please eat (Polite)', meaning: 'Please eat (Honorific)', group: 'meok_expression', color: '#0D9488', sceneKey: 'prop:🙇|드세요' },
  { char: '먹고 싶어요', line: '먹고 싶어요 | 먹, 고, 먹고 싶어요! | Want to eat', meaning: 'Want to eat', group: 'meok_expression', color: '#EC4899', sceneKey: 'prop:💭|먹고파' },
  { char: '먹고 있어요', line: '먹고 있어요 | 먹, 고, 먹고 있어요! | Am eating now', meaning: 'Am eating now', group: 'meok_expression', color: '#F97316', sceneKey: 'prop:🍰|먹는중' },
  { char: '먹고', line: '먹고 | 먹, 고, 피자 먹고! | Eat and also', meaning: 'Eat and also...', group: 'meok_expression', color: '#0284C7', sceneKey: 'prop:➕|먹고' },
  { char: '먹으면', line: '먹으면 | 먹, 으, 먹으면! | If you eat', meaning: 'If (you) eat', group: 'meok_expression', color: '#D97706', sceneKey: 'prop:🔀|먹으면' },
  { char: '먹어서', line: '먹어서 | 먹, 어, 먹어서! | Ate & so', meaning: 'Ate and so', group: 'meok_expression', color: '#16A34A', sceneKey: 'prop:➡️|먹어서' },
  { char: '먹으니까', line: '먹으니까 | 먹, 으, 먹으니까! | Because I eat', meaning: 'Because / Since eating', group: 'meok_expression', color: '#9333EA', sceneKey: 'prop:💡|먹으니까' },

  // 3. 하다 (11)
  { char: '해요', line: '해요 | 하, 여, 해요! | Do (Present)', meaning: 'Do (Present)', group: 'ha_expression', color: '#059669', sceneKey: 'prop:📚|해요' },
  { char: '했어요', line: '했어요 | 했, 어, 했어요! | Did (Past)', meaning: 'Did (Past)', group: 'ha_expression', color: '#2563EB', sceneKey: 'prop:🏅|했어요' },
  { char: '할 거예요', line: '할 거예요 | 할, 거, 할 거예요! | Will do (Future)', meaning: 'Will do (Future)', group: 'ha_expression', color: '#7C3AED', sceneKey: 'prop:🚀|할거예요' },
  { char: '하자', line: '하자 | 하, 자, 하자! | Let’s do!', meaning: "Let's do it!", group: 'ha_expression', color: '#DC2626', sceneKey: 'prop:🚩|하자!' },
  { char: '하세요', line: '하세요 | 하, 세, 하세요! | Please do', meaning: 'Please do / Be well', group: 'ha_expression', color: '#0D9488', sceneKey: 'prop:🙇|하세요' },
  { char: '하고 싶어요', line: '하고 싶어요 | 하, 고, 하고 싶어요! | Want to do', meaning: 'Want to do', group: 'ha_expression', color: '#EC4899', sceneKey: 'prop:💭|하고파' },
  { char: '하고 있어요', line: '하고 있어요 | 하, 고, 하고 있어요! | Am doing now', meaning: 'Am doing now', group: 'ha_expression', color: '#F97316', sceneKey: 'prop:⚡|하는중' },
  { char: '하고', line: '하고 | 하, 고, 공부 하고! | Do and also', meaning: 'Do and also...', group: 'ha_expression', color: '#0284C7', sceneKey: 'prop:➕|하고' },
  { char: '하면', line: '하면 | 하, 면, 연습 하면! | If you do', meaning: 'If (you) do', group: 'ha_expression', color: '#D97706', sceneKey: 'prop:🔀|하면' },
  { char: '해서', line: '해서 | 해, 서, 연습 해서! | Did & so', meaning: 'Did and so', group: 'ha_expression', color: '#16A34A', sceneKey: 'prop:➡️|해서' },
  { char: '하니까', line: '하니까 | 하, 니, 하니까! | Because I do', meaning: 'Because / Doing it', group: 'ha_expression', color: '#9333EA', sceneKey: 'prop:💡|하니까' },

  // 4. 보다 (11)
  { char: '봐요', line: '봐요 | 보, 아, 봐요! | Watch (Present)', meaning: 'See / Watch (Present)', group: 'bo_expression', color: '#059669', sceneKey: 'prop:📺|봐요' },
  { char: '봤어요', line: '봤어요 | 봤, 어, 봤어요! | Saw (Past)', meaning: 'Saw / Watched (Past)', group: 'bo_expression', color: '#2563EB', sceneKey: 'prop:🎇|봤어요' },
  { char: '볼 거예요', line: '볼 거예요 | 볼, 거, 볼 거예요! | Will watch (Future)', meaning: 'Will watch (Future)', group: 'bo_expression', color: '#7C3AED', sceneKey: 'prop:🚀|볼거예요' },
  { char: '보자', line: '보자 | 보, 자, 보자! | Let’s watch!', meaning: "Let's watch / See you!", group: 'bo_expression', color: '#DC2626', sceneKey: 'prop:🚩|보자!' },
  { char: '보세요', line: '보세요 | 보, 세, 보세요! | Please look', meaning: 'Please look', group: 'bo_expression', color: '#0D9488', sceneKey: 'prop:🙇|보세요' },
  { char: '보고 싶어요', line: '보고 싶어요 | 보, 고, 보고 싶어요! | Miss you / Want to see', meaning: 'Miss you / Want to see', group: 'bo_expression', color: '#EC4899', sceneKey: 'prop:💭|보고파' },
  { char: '보고 있어요', line: '보고 있어요 | 보, 고, 보고 있어요! | Am watching now', meaning: 'Am watching now', group: 'bo_expression', color: '#F97316', sceneKey: 'prop:🎬|보는중' },
  { char: '보고', line: '보고 | 보, 고, 영화 보고! | Watch and also', meaning: 'Watch and also...', group: 'bo_expression', color: '#0284C7', sceneKey: 'prop:➕|보고' },
  { char: '보면', line: '보면 | 보, 면, 그림 보면! | If you see', meaning: 'If (you) see', group: 'bo_expression', color: '#D97706', sceneKey: 'prop:🔀|보면' },
  { char: '봐서', line: '봐서 | 봐, 서, 반가 와요! | Glad to see', meaning: 'Saw and so', group: 'bo_expression', color: '#16A34A', sceneKey: 'prop:➡️|봐서' },
  { char: '보니까', line: '보니까 | 보, 니, 보니까! | When I see', meaning: 'When I see in person', group: 'bo_expression', color: '#9333EA', sceneKey: 'prop:💡|보니까' },

  // 5. 좋다 (11 - 형용사)
  { char: '좋아요', line: '좋아요 | 조, 아, 좋아요! | Good (Present)', meaning: 'Good (Present)', group: 'jo_expression', color: '#059669', sceneKey: 'prop:👍|좋아요' },
  { char: '좋았어요', line: '좋았어요 | 조, 아, 좋았어요! | Was good (Past)', meaning: 'Was good (Past)', group: 'jo_expression', color: '#2563EB', sceneKey: 'prop:⏮️|좋았어요' },
  { char: '좋을 거예요', line: '좋을 거예요 | 조, 을, 좋을 거예요! | Will be good', meaning: 'Will be good (Guess)', group: 'jo_expression', color: '#7C3AED', sceneKey: 'prop:🚀|좋을거예요' },
  { char: '좋네요', line: '좋네요 | 존, 네, 좋네요! | How nice!', meaning: 'Wow, how nice!', group: 'jo_expression', color: '#DC2626', sceneKey: 'prop:🌟|좋네요!' },
  { char: '좋으세요?', line: '좋으세요? | 조, 으, 좋으세요?! | Are you well?', meaning: 'Is it good? (Polite)', group: 'jo_expression', color: '#0D9488', sceneKey: 'prop:🙇|좋으세요' },
  { char: '좋아지고 싶어요', line: '좋아지고 싶어요 | 좋, 아, 좋아지고 싶어요! | Want to get better', meaning: 'Want to get better', group: 'jo_expression', color: '#EC4899', sceneKey: 'prop:💭|좋아지고파' },
  { char: '좋아지고 있어요', line: '좋아지고 있어요 | 좋, 아, 좋아지고 있어요! | Getting better', meaning: 'Is getting better', group: 'jo_expression', color: '#F97316', sceneKey: 'prop:📈|좋아지는중' },
  { char: '좋고', line: '좋고 | 조, 코, 좋고! | Good and also', meaning: 'Good and also...', group: 'jo_expression', color: '#0284C7', sceneKey: 'prop:➕|좋고[조코]' },
  { char: '좋으면', line: '좋으면 | 조, 으, 좋으면! | If good', meaning: 'If (it is) good', group: 'jo_expression', color: '#D97706', sceneKey: 'prop:🔀|좋으면' },
  { char: '좋아서', line: '좋아서 | 조, 아, 좋아서! | Because it is good', meaning: 'Because (it is) good', group: 'jo_expression', color: '#16A34A', sceneKey: 'prop:➡️|좋아서' },
  { char: '좋으니까', line: '좋으니까 | 조, 으, 좋으니까! | Since it is good', meaning: 'Since it is good', group: 'jo_expression', color: '#9333EA', sceneKey: 'prop:💡|좋으니까' },
];

// Series 17 (NEW): 생활 표현 5대 대표 용언 × 11종 (만나다·사다·읽다·만들다·걷다 = 55)
export const EXPR2_SEEDS: ExtraChantSeed[] = [
  // 1. 만나다 (11)
  { char: '안 만나요', line: '안 만나요 | 안, 만, 안 만나요! | Don’t meet', meaning: "Don't meet", group: 'manna_expr2', color: '#E11D48', sceneKey: 'prop:🙅|안만나' },
  { char: '못 만나요', line: '못 만나요 | 몬, 만, 못 만나요! | Can’t meet', meaning: "Can't meet", group: 'manna_expr2', color: '#EA580C', sceneKey: 'prop:🚫|몬만나' },
  { char: '만나지 마세요', line: '만나지 마세요 | 만, 나, 만나지 마! | Please don’t meet', meaning: "Please don't meet", group: 'manna_expr2', color: '#DC2626', sceneKey: '-지 마' },
  { char: '만날 수 있어요', line: '만날 수 있어요 | 만, 날, 만날 수 있어! | Can meet', meaning: 'Can meet', group: 'manna_expr2', color: '#059669', sceneKey: '할 수' },
  { char: '만날 수 없어요', line: '만날 수 없어요 | 만, 날, 만날 수 없어! | Cannot meet', meaning: 'Cannot meet', group: 'manna_expr2', color: '#64748B', sceneKey: 'prop:🔒|불가' },
  { char: '만나 보세요', line: '만나 보세요 | 만, 나, 만나 보세요! | Try meeting', meaning: 'Try meeting', group: 'manna_expr2', color: '#0284C7', sceneKey: 'prop:👀|만나봐' },
  { char: '만나야 해요', line: '만나야 해요 | 만, 나, 만나야 해요! | Must meet', meaning: 'Must meet', group: 'manna_expr2', color: '#7C3AED', sceneKey: 'prop:📌|필수' },
  { char: '만나도 돼요', line: '만나도 돼요 | 만, 나, 만나도 돼요! | May meet', meaning: 'May meet', group: 'manna_expr2', color: '#16A34A', sceneKey: 'prop:🙆|오케이' },
  { char: '만날까요?', line: '만날까요? | 만, 날, 만날까요?! | Shall we meet?', meaning: 'Shall we meet?', group: 'manna_expr2', color: '#D97706', sceneKey: 'prop:❓|만날까?' },
  { char: '만날래요', line: '만날래요 | 만, 날, 만날래요! | Wanna meet', meaning: 'Wanna meet', group: 'manna_expr2', color: '#EC4899', sceneKey: 'prop:🙋|만날래' },
  { char: '만나는데', line: '만나는데 | 만, 나, 만나는데! | Meeting (Context)', meaning: "I'm meeting (so...)", group: 'manna_expr2', color: '#4F46E5', sceneKey: 'prop:💬|만나는데' },

  // 2. 사다 (11)
  { char: '안 사요', line: '안 사요 | 안, 사, 안 사요! | Don’t buy', meaning: "Don't buy", group: 'sa_expr2', color: '#E11D48', sceneKey: 'prop:🙅|안사요' },
  { char: '못 사요', line: '못 사요 | 몯, 싸, 못 사요! | Can’t buy', meaning: "Can't buy", group: 'sa_expr2', color: '#EA580C', sceneKey: 'prop:🚫|품절' },
  { char: '사지 마세요', line: '사지 마세요 | 사, 지, 사지 마세요! | Please don’t buy', meaning: "Please don't buy", group: 'sa_expr2', color: '#DC2626', sceneKey: 'prop:🛑|금지' },
  { char: '살 수 있어요', line: '살 수 있어요 | 살, 수, 살 수 있어요! | Can buy', meaning: 'Can buy', group: 'sa_expr2', color: '#059669', sceneKey: 'prop:💪|살수있어' },
  { char: '살 수 없어요', line: '살 수 없어요 | 살, 수, 살 수 없어요! | Cannot buy', meaning: 'Cannot buy', group: 'sa_expr2', color: '#64748B', sceneKey: 'prop:🔒|매진' },
  { char: '사 보세요', line: '사 보세요 | 사, 보, 사 보세요! | Try buying', meaning: 'Try buying', group: 'sa_expr2', color: '#0284C7', sceneKey: 'prop:🛍️|사봐요' },
  { char: '사야 해요', line: '사야 해요 | 사, 야, 사야 해요! | Must buy', meaning: 'Must buy', group: 'sa_expr2', color: '#7C3AED', sceneKey: 'prop:📌|사야해' },
  { char: '사도 돼요', line: '사도 돼요 | 사, 도, 사도 돼요! | May buy', meaning: 'May buy', group: 'sa_expr2', color: '#16A34A', sceneKey: 'prop:🙆|사도돼' },
  { char: '살까요?', line: '살까요? | 살, 까, 살까요?! | Shall we buy?', meaning: 'Shall we buy?', group: 'sa_expr2', color: '#D97706', sceneKey: 'prop:❓|살까?' },
  { char: '살래요', line: '살래요 | 살, 래, 살래요! | Wanna buy', meaning: 'Wanna buy', group: 'sa_expr2', color: '#EC4899', sceneKey: 'prop:🙋|살래요' },
  { char: '사는데', line: '사는데 | 사, 는, 사는데! | Buying (Context)', meaning: "I'm buying (so...)", group: 'sa_expr2', color: '#4F46E5', sceneKey: 'prop:💬|사는데' },

  // 3. 읽다 (11 · 겹받침 ㄺ)
  { char: '안 읽어요', line: '안 읽어요 | 안, 일, 안 읽어요! | Don’t read', meaning: "Don't read [아닐거요]", group: 'ilk_expr2', color: '#E11D48', sceneKey: 'prop:🙅|아닐거요' },
  { char: '못 읽어요', line: '못 읽어요 | 몬, 닐, 못 읽어요! | Can’t read', meaning: "Can't read [몬닐거요]", group: 'ilk_expr2', color: '#EA580C', sceneKey: 'prop:🚫|몬닐거요' },
  { char: '읽지 마세요', line: '읽지 마세요 | 익, 찌, 읽지 마세요! | Please don’t read', meaning: "Don't read [익찌]", group: 'ilk_expr2', color: '#DC2626', sceneKey: 'prop:🛑|익찌마' },
  { char: '읽을 수 있어요', line: '읽을 수 있어요 | 일, 글, 읽을 수 있어! | Can read', meaning: 'Can read [일글]', group: 'ilk_expr2', color: '#059669', sceneKey: 'prop:📖|한글술술' },
  { char: '읽을 수 없어요', line: '읽을 수 없어요 | 일, 글, 읽을 수 없어! | Cannot read', meaning: 'Cannot read', group: 'ilk_expr2', color: '#64748B', sceneKey: 'prop:🔒|불가' },
  { char: '읽어 보세요', line: '읽어 보세요 | 일, 거, 읽어 보세요! | Try reading', meaning: 'Try reading', group: 'ilk_expr2', color: '#0284C7', sceneKey: 'prop:👀|일거봐' },
  { char: '읽어야 해요', line: '읽어야 해요 | 일, 거, 읽어야 해요! | Must read', meaning: 'Must read', group: 'ilk_expr2', color: '#7C3AED', sceneKey: 'prop:📌|필독' },
  { char: '읽어도 돼요', line: '읽어도 돼요 | 일, 거, 읽어도 돼요! | May read', meaning: 'May read', group: 'ilk_expr2', color: '#16A34A', sceneKey: 'prop:🙆|읽어도돼' },
  { char: '읽을까요?', line: '읽을까요? | 일, 글, 읽을까요?! | Shall we read?', meaning: 'Shall we read?', group: 'ilk_expr2', color: '#D97706', sceneKey: 'prop:❓|읽을까?' },
  { char: '읽을래요', line: '읽을래요 | 일, 글, 읽을래요! | Wanna read', meaning: 'Wanna read', group: 'ilk_expr2', color: '#EC4899', sceneKey: 'prop:🙋|읽을래' },
  { char: '읽는데', line: '읽는데 | 잉, 는, 읽는데! | Reading [잉는데]', meaning: 'Reading [잉는데]', group: 'ilk_expr2', color: '#4F46E5', sceneKey: 'prop:💬|잉는데' },

  // 4. 만들다 (11 · ㄹ탈락)
  { char: '안 만들어요', line: '안 만들어요 | 안, 만, 안 만들어요! | Don’t make', meaning: "Don't make", group: 'mandeul_expr2', color: '#E11D48', sceneKey: 'prop:🙅|안만들어' },
  { char: '못 만들어요', line: '못 만들어요 | 몬, 만, 못 만들어요! | Can’t make', meaning: "Can't make", group: 'mandeul_expr2', color: '#EA580C', sceneKey: 'prop:🚫|몬만들어' },
  { char: '만들지 마세요', line: '만들지 마세요 | 만, 들, 만들지 마! | Please don’t make', meaning: "Please don't make", group: 'mandeul_expr2', color: '#DC2626', sceneKey: 'prop:🛑|금지' },
  { char: '만들 수 있어요', line: '만들 수 있어요 | 만, 들, 만들 수 있어! | Can make', meaning: 'Can make (*을❌)', group: 'mandeul_expr2', color: '#059669', sceneKey: 'prop:🧁|만들수있어' },
  { char: '만들 수 없어요', line: '만들 수 없어요 | 만, 들, 만들 수 없어! | Cannot make', meaning: 'Cannot make', group: 'mandeul_expr2', color: '#64748B', sceneKey: 'prop:🔒|불가' },
  { char: '만들어 보세요', line: '만들어 보세요 | 만, 드, 만들어 봐! | Try making', meaning: 'Try making', group: 'mandeul_expr2', color: '#0284C7', sceneKey: 'prop:👀|만들어봐' },
  { char: '만들어야 해요', line: '만들어야 해요 | 만, 드, 만들어야 해! | Must make', meaning: 'Must make', group: 'mandeul_expr2', color: '#7C3AED', sceneKey: 'prop:📌|만들어야' },
  { char: '만들어도 돼요', line: '만들어도 돼요 | 만, 드, 만들어도 돼! | May make', meaning: 'May make', group: 'mandeul_expr2', color: '#16A34A', sceneKey: 'prop:🙆|만들어도' },
  { char: '만들까요?', line: '만들까요? | 만, 들, 만들까요?! | Shall we make?', meaning: 'Shall we make?', group: 'mandeul_expr2', color: '#D97706', sceneKey: 'prop:❓|만들까?' },
  { char: '만들래요', line: '만들래요 | 만, 들, 만들래요! | Wanna make', meaning: 'Wanna make', group: 'mandeul_expr2', color: '#EC4899', sceneKey: 'prop:🙋|만들래' },
  { char: '만드는데', line: '만드는데 | 만, 드, 만드는데! | Making (ㄹ-drop!)', meaning: 'Making (ㄹ-drop!)', group: 'mandeul_expr2', color: '#4F46E5', sceneKey: 'prop:💬|만드는데' },

  // 5. 걷다 (11 · ㄷ불규칙)
  { char: '안 걸어요', line: '안 걸어요 | 안, 거, 안 걸어요! | Don’t walk (ㄷ→ㄹ)', meaning: "Don't walk (ㄷ→ㄹ)", group: 'geot_expr2', color: '#E11D48', sceneKey: 'prop:🙅|안걸어요' },
  { char: '못 걸어요', line: '못 걸어요 | 몬, 꺼, 못 걸어요! | Can’t walk', meaning: "Can't walk", group: 'geot_expr2', color: '#EA580C', sceneKey: 'prop:🚫|몬꺼러요' },
  { char: '걷지 마세요', line: '걷지 마세요 | 걷, 찌, 걷지 마세요! | Keep ㄷ! Don’t walk', meaning: "Keep ㄷ! Don't walk", group: 'geot_expr2', color: '#DC2626', sceneKey: 'prop:🛑|걷찌마' },
  { char: '걸을 수 있어요', line: '걸을 수 있어요 | 거, 를, 걸을 수 있어! | Can walk (ㄷ→ㄹ)', meaning: 'Can walk (ㄷ→ㄹ)', group: 'geot_expr2', color: '#059669', sceneKey: 'prop:🥾|걸을수있어' },
  { char: '걸을 수 없어요', line: '걸을 수 없어요 | 거, 를, 걸을 수 없어! | Cannot walk', meaning: 'Cannot walk', group: 'geot_expr2', color: '#64748B', sceneKey: 'prop:🔒|불가' },
  { char: '걸어 보세요', line: '걸어 보세요 | 거, 러, 걸어 보세요! | Try walking', meaning: 'Try walking (ㄷ→ㄹ)', group: 'geot_expr2', color: '#0284C7', sceneKey: 'prop:👀|걸어봐' },
  { char: '걸어야 해요', line: '걸어야 해요 | 거, 러, 걸어야 해요! | Must walk', meaning: 'Must walk', group: 'geot_expr2', color: '#7C3AED', sceneKey: 'prop:📌|걸어야' },
  { char: '걸어도 돼요', line: '걸어도 돼요 | 거, 러, 걸어도 돼요! | May walk', meaning: 'May walk', group: 'geot_expr2', color: '#16A34A', sceneKey: 'prop:🙆|걸어도돼' },
  { char: '걸을까요?', line: '걸을까요? | 거, 를, 걸을까요?! | Shall we walk?', meaning: 'Shall we walk?', group: 'geot_expr2', color: '#D97706', sceneKey: 'prop:❓|걸을까?' },
  { char: '걸을래요', line: '걸을래요 | 거, 를, 걸을래요! | Wanna walk', meaning: 'Wanna walk', group: 'geot_expr2', color: '#EC4899', sceneKey: 'prop:🙋|걸을래' },
  { char: '걷는데', line: '걷는데 | 건, 는, 걷는데! | Keep ㄷ [건는데]', meaning: 'Walking [건는데]', group: 'geot_expr2', color: '#4F46E5', sceneKey: 'prop:💬|건는데' },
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

  return HANGUL_40_SEEDS.map((s) => {
    if (presetId === 'hangul40_names') {
      return `${s.char} | ${s.sound}, ${s.sound}, ${s.name} | ${s.meaningName}`;
    }
    if (presetId === 'hangul40_words') {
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
