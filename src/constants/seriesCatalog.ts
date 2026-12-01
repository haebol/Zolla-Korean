import { ChantHangulGroup, ChantPresetId } from '../utils/chantPresets';

export type MainCategory =
  | 'all'
  | 'jamo'
  | 'batchim'
  | 'phonology'
  | 'morphology'
  | 'particles';
export type AppMode = 'theater' | 'chant' | 'teacher';
export type TeacherSubTab = 'admin' | 'shorts' | 'chantStudio';

export type SeriesId =
  | 'consonants'
  | 'vowels'
  | 'advanced'
  | 'compound'
  | 'batchim'
  | 'batchim2'
  | 'doubleBatchim1'
  | 'doubleBatchim2'
  | 'phonology'
  | 'phonology2'
  | 'addition'
  | 'regular'
  | 'irregular'
  | 'particleV2'
  | 'particleExt'
  | 'particle3'
  | 'expressions'
  | 'expressions2';

export interface SeriesMeta {
  id: SeriesId;
  category: Exclude<MainCategory, 'all'>;
  label: string;
  mobileLabel: string;
  theaterTitle: string;
  chantTitle: string;
  chantPresetId: ChantPresetId;
  chantGroup: ChantHangulGroup | 'all';
}

export const SERIES_CATALOG: SeriesMeta[] = [
  {
    id: 'consonants',
    category: 'jamo',
    label: '기본자음',
    mobileLabel: '자음',
    theaterTitle: '1. J-자음맨',
    chantTitle: '1. 기본자음 챈트송',
    chantPresetId: 'hangul40_combo',
    chantGroup: 'consonant',
  },
  {
    id: 'vowels',
    category: 'jamo',
    label: '기본모음',
    mobileLabel: '모음',
    theaterTitle: '2. J-모음맨',
    chantTitle: '2. 기본모음 챈트송',
    chantPresetId: 'hangul40_combo',
    chantGroup: 'vowel',
  },
  {
    id: 'advanced',
    category: 'jamo',
    label: '쌍자음',
    mobileLabel: '쌍자음',
    theaterTitle: '3. J-쌍자음맨',
    chantTitle: '3. 쌍자음 챈트송',
    chantPresetId: 'hangul40_combo',
    chantGroup: 'double',
  },
  {
    id: 'compound',
    category: 'jamo',
    label: '복합모음',
    mobileLabel: '복합',
    theaterTitle: '4. J-복합모음맨',
    chantTitle: '4. 복합모음 챈트송',
    chantPresetId: 'hangul40_combo',
    chantGroup: 'compound',
  },
  {
    id: 'batchim',
    category: 'batchim',
    label: '받침 1',
    mobileLabel: '받침1',
    theaterTitle: '5. J-받침맨 1',
    chantTitle: '5. 받침 1 챈트송',
    chantPresetId: 'batchim_chant',
    chantGroup: 'batchim1',
  },
  {
    id: 'batchim2',
    category: 'batchim',
    label: '받침 2',
    mobileLabel: '받침2',
    theaterTitle: '6. J-받침맨 2',
    chantTitle: '6. 받침 2 챈트송',
    chantPresetId: 'batchim_chant',
    chantGroup: 'batchim2',
  },
  {
    id: 'doubleBatchim1',
    category: 'batchim',
    label: '겹자음 1',
    mobileLabel: '겹자음1',
    theaterTitle: '7-1. J-겹자음맨 1',
    chantTitle: '7-1. 겹자음 1 챈트송',
    chantPresetId: 'batchim_chant',
    chantGroup: 'double_front',
  },
  {
    id: 'doubleBatchim2',
    category: 'batchim',
    label: '겹자음 2',
    mobileLabel: '겹자음2',
    theaterTitle: '7-2. J-겹자음맨 2',
    chantTitle: '7-2. 겹자음 2 챈트송',
    chantPresetId: 'batchim_chant',
    chantGroup: 'double_back',
  },
  {
    id: 'phonology',
    category: 'phonology',
    label: '발음 1',
    mobileLabel: '발음1',
    theaterTitle: '8. J-발음맨 1 (연음·거센·된)',
    chantTitle: '8. 음운변동 1 챈트송',
    chantPresetId: 'phonology_chant',
    chantGroup: 'phonology1',
  },
  {
    id: 'phonology2',
    category: 'phonology',
    label: '발음 2',
    mobileLabel: '발음2',
    theaterTitle: '9. J-발음맨 2 (비음·유음·구개·ㅎ)',
    chantTitle: '9. 음운변동 2 챈트송',
    chantPresetId: 'phonology_chant',
    chantGroup: 'phonology2',
  },
  {
    id: 'addition',
    category: 'phonology',
    label: '발음 3 (첨가)',
    mobileLabel: '첨가',
    theaterTitle: '10. J-발음맨 3 (사잇소리·ㄴ첨가)',
    chantTitle: '10. 첨가·사잇소리 챈트송',
    chantPresetId: 'phonology_chant',
    chantGroup: 'addition',
  },
  {
    id: 'regular',
    category: 'morphology',
    label: '규칙활용',
    mobileLabel: '규칙',
    theaterTitle: '11. J-활용맨 1 (규칙 활용)',
    chantTitle: '11. 규칙 활용 챈트송',
    chantPresetId: 'phonology_chant',
    chantGroup: 'regular',
  },
  {
    id: 'irregular',
    category: 'morphology',
    label: '불규칙',
    mobileLabel: '불규칙',
    theaterTitle: '12. J-활용맨 2 (불규칙 활용)',
    chantTitle: '12. 불규칙 활용 챈트송',
    chantPresetId: 'phonology_chant',
    chantGroup: 'irregular',
  },
  {
    id: 'particleV2',
    category: 'particles',
    label: '조사 1',
    mobileLabel: '조사1',
    theaterTitle: '13. J-조사맨 1 (은·이·을·와)',
    chantTitle: '13. 조사 1 챈트송',
    chantPresetId: 'particles_chant',
    chantGroup: 'all',
  },
  {
    id: 'particleExt',
    category: 'particles',
    label: '조사 2',
    mobileLabel: '조사2',
    theaterTitle: '14. J-조사맨 2 (에·에서·로)',
    chantTitle: '14. 조사 2 챈트송',
    chantPresetId: 'particles_next_chant',
    chantGroup: 'all',
  },
  {
    id: 'particle3',
    category: 'particles',
    label: '조사 3',
    mobileLabel: '조사3',
    theaterTitle: '15. J-조사맨 3 (의·랑·보다)',
    chantTitle: '15. 조사 3 챈트송',
    chantPresetId: 'particles_tier3_chant',
    chantGroup: 'all',
  },
  {
    id: 'expressions',
    category: 'morphology',
    label: '표현 (용언 9종)',
    mobileLabel: '표현',
    theaterTitle: '16. J-표현맨 (용언 9종)',
    chantTitle: '16. 용언 표현 11종 챈트송',
    chantPresetId: 'ga_expression_chant',
    chantGroup: 'ga_expression',
  },
  {
    id: 'expressions2',
    category: 'morphology',
    label: '표현 2 (생활 9종)',
    mobileLabel: '표현2',
    theaterTitle: '17. J-표현맨 2 (생활 표현 9종)',
    chantTitle: '17. 생활 표현 11종 챈트송',
    chantPresetId: 'expr2_chant',
    chantGroup: 'manna_expr2',
  },
];

export const PUBLIC_CATEGORIES: ReadonlySet<MainCategory> = new Set<MainCategory>([
  'all',
  'jamo',
]);

export const PUBLIC_SERIES_IDS: ReadonlySet<SeriesId> = new Set<SeriesId>([
  'consonants',
  'vowels',
  'advanced',
  'compound',
]);

export function isCategoryPublic(category: MainCategory): boolean {
  return PUBLIC_CATEGORIES.has(category);
}

export function isSeriesPublic(id: SeriesId): boolean {
  return PUBLIC_SERIES_IDS.has(id);
}

export function getSeriesById(id: SeriesId): SeriesMeta {
  return SERIES_CATALOG.find((s) => s.id === id) ?? SERIES_CATALOG[0];
}

export function getSeriesByCategory(category: MainCategory): SeriesMeta[] {
  if (category === 'all') return SERIES_CATALOG;
  return SERIES_CATALOG.filter((s) => s.category === category);
}

