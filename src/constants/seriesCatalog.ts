import { ChantHangulGroup, ChantPresetId } from '../utils/chantPresets';
import { BgmTrackId, getRotatedBgmTrack } from '../utils/audio';

export type MainCategory =
  | 'all'
  | 'jamo'
  | 'batchim'
  | 'phonology'
  | 'morphology'
  | 'particles'
  | 'expressions';
export type AppMode = 'theater' | 'chant' | 'teacher';
export type TeacherSubTab = 'admin' | 'shorts' | 'chantStudio' | 'blog';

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
  | 'expressions2'
  | 'expressions3'
  | 'expressions4'
  | 'expressions5';

export interface SeriesMeta {
  id: SeriesId;
  category: Exclude<MainCategory, 'all'>;
  label: string;
  mobileLabel: string;
  theaterTitle: string;
  chantTitle: string;
  chantPresetId: ChantPresetId;
  chantGroup: ChantHangulGroup | 'all';
  bgmTrack: BgmTrackId;
}

type SeriesCatalogInput = Omit<SeriesMeta, 'bgmTrack'> & {
  bgmTrack?: BgmTrackId;
};

const SERIES_CATALOG_BASE: SeriesCatalogInput[] = [
  {
    id: 'consonants',
    category: 'jamo',
    label: '기본자음',
    mobileLabel: '자음',
    theaterTitle: '1. J-자음맨 (기본자음)',
    chantTitle: '1. 기본자음 챈트송',
    chantPresetId: 'hangul40_combo',
    chantGroup: 'consonant',
  },
  {
    id: 'vowels',
    category: 'jamo',
    label: '기본모음',
    mobileLabel: '모음',
    theaterTitle: '2. J-모음맨 (기본모음)',
    chantTitle: '2. 기본모음 챈트송',
    chantPresetId: 'hangul40_combo',
    chantGroup: 'vowel',
  },
  {
    id: 'advanced',
    category: 'jamo',
    label: '쌍자음',
    mobileLabel: '쌍자음',
    theaterTitle: '3. J-쌍자음맨 (된소리)',
    chantTitle: '3. 쌍자음 챈트송',
    chantPresetId: 'hangul40_combo',
    chantGroup: 'double',
  },
  {
    id: 'compound',
    category: 'jamo',
    label: '복합모음',
    mobileLabel: '복합',
    theaterTitle: '4. J-복합모음맨 (이중모음)',
    chantTitle: '4. 복합모음 챈트송',
    chantPresetId: 'hangul40_combo',
    chantGroup: 'compound',
  },
  {
    id: 'batchim',
    category: 'batchim',
    label: '대표받침 7종',
    mobileLabel: '대표7종',
    theaterTitle: '5. J-받침맨 (대표받침 7종)',
    chantTitle: '5. 대표받침 7종 챈트송',
    chantPresetId: 'batchim_chant',
    chantGroup: 'batchim1',
  },
  {
    id: 'batchim2',
    category: 'batchim',
    label: '끝소리 변신',
    mobileLabel: '끝소리',
    theaterTitle: '6. J-받침맨 (끝소리 3대장 변신)',
    chantTitle: '6. 끝소리 변신 챈트송',
    chantPresetId: 'batchim_chant',
    chantGroup: 'batchim2',
  },
  {
    id: 'doubleBatchim1',
    category: 'batchim',
    label: '겹받침 (앞6·뒤3·예외2)',
    mobileLabel: '겹받침 11',
    theaterTitle: '7-1. J-겹자음맨 (겹받침 11종)',
    chantTitle: '7-1. 겹받침 11종 챈트송',
    chantPresetId: 'batchim_chant',
    chantGroup: 'double_front',
  },
  {
    id: 'doubleBatchim2',
    category: 'batchim',
    label: 'ㅎ·ㄶ·ㅀ 받침',
    mobileLabel: 'ㅎ 받침',
    theaterTitle: '7-2. J-ㅎ받침맨 (ㅎ·ㄶ·ㅀ 특별편)',
    chantTitle: '7-2. ㅎ·ㄶ·ㅀ 받침 챈트송',
    chantPresetId: 'batchim_chant',
    chantGroup: 'double_back',
  },
  {
    id: 'phonology',
    category: 'phonology',
    label: '연음·거센·된소리',
    mobileLabel: '연음·경음',
    theaterTitle: '8. J-발음맨 (연음·거센·된소리)',
    chantTitle: '8. 연음·거센·된소리 챈트송',
    chantPresetId: 'phonology_chant',
    chantGroup: 'phonology1',
  },
  {
    id: 'phonology2',
    category: 'phonology',
    label: '비음·유음·구개음',
    mobileLabel: '비음·구개',
    theaterTitle: '9. J-발음맨 (비음·유음·구개·ㅎ)',
    chantTitle: '9. 비음·유음·구개음 챈트송',
    chantPresetId: 'phonology_chant',
    chantGroup: 'phonology2',
  },
  {
    id: 'addition',
    category: 'phonology',
    label: '사잇소리·ㄴ첨가',
    mobileLabel: '사잇·첨가',
    theaterTitle: '10. J-발음맨 (사잇소리·ㄴ첨가)',
    chantTitle: '10. 사잇소리·ㄴ첨가 챈트송',
    chantPresetId: 'phonology_chant',
    chantGroup: 'addition',
  },
  {
    id: 'regular',
    category: 'morphology',
    label: '규칙활용',
    mobileLabel: '규칙',
    theaterTitle: '11. J-활용맨 (규칙 활용)',
    chantTitle: '11. 규칙 활용 챈트송',
    chantPresetId: 'phonology_chant',
    chantGroup: 'regular',
  },
  {
    id: 'irregular',
    category: 'morphology',
    label: '불규칙활용',
    mobileLabel: '불규칙',
    theaterTitle: '12. J-활용맨 (불규칙 활용)',
    chantTitle: '12. 불규칙 활용 챈트송',
    chantPresetId: 'phonology_chant',
    chantGroup: 'irregular',
  },
  {
    id: 'particleV2',
    category: 'particles',
    label: '은·이·을·와 기본조사',
    mobileLabel: '은·이·을·와',
    theaterTitle: '13. J-조사맨 (은·이·을·와)',
    chantTitle: '13. 은·이·을·와 기본조사 챈트송',
    chantPresetId: 'particles_chant',
    chantGroup: 'all',
  },
  {
    id: 'particleExt',
    category: 'particles',
    label: '에·에서·로 장소방향',
    mobileLabel: '에·에서·로',
    theaterTitle: '14. J-조사맨 (에·에서·로)',
    chantTitle: '14. 에·에서·로 장소방향 챈트송',
    chantPresetId: 'particles_next_chant',
    chantGroup: 'all',
  },
  {
    id: 'particle3',
    category: 'particles',
    label: '의·랑·보다 비교범위',
    mobileLabel: '의·랑·보다',
    theaterTitle: '15. J-조사맨 (의·랑·보다)',
    chantTitle: '15. 의·랑·보다 비교범위 챈트송',
    chantPresetId: 'particles_tier3_chant',
    chantGroup: 'all',
  },
  {
    id: 'expressions',
    category: 'expressions',
    label: '시제·의향 표현',
    mobileLabel: '시제·의향',
    theaterTitle: '16. J-표현맨 (시제·의향 표현)',
    chantTitle: '16. 시제·의향 표현 10종 챈트송',
    chantPresetId: 'ga_expression_chant',
    chantGroup: 'ga_expression',
  },
  {
    id: 'expressions2',
    category: 'expressions',
    label: '부정·가능 표현',
    mobileLabel: '부정·가능',
    theaterTitle: '17. J-표현맨 (부정·가능 표현)',
    chantTitle: '17. 부정·가능 표현 10종 챈트송',
    chantPresetId: 'expr2_chant',
    chantGroup: 'manna_expr2',
  },
  {
    id: 'expressions3',
    category: 'expressions',
    label: '요청·감정 표현',
    mobileLabel: '요청·감정',
    theaterTitle: '18. J-표현맨 (요청·감정 표현)',
    chantTitle: '18. 요청·감정 표현 10종 챈트송',
    chantPresetId: 'expr3_chant',
    chantGroup: 'ju_expr3',
  },
  {
    id: 'expressions4',
    category: 'expressions',
    label: '연결표현',
    mobileLabel: '연결표현',
    theaterTitle: '19. J-표현맨 (연결표현)',
    chantTitle: '19. 연결표현 10종 챈트송',
    chantPresetId: 'expr4_chant',
    chantGroup: 'ut_expr4',
  },
  {
    id: 'expressions5',
    category: 'expressions',
    label: '추측·변화 표현',
    mobileLabel: '추측·변화',
    theaterTitle: '20. J-표현맨 (추측·변화 표현)',
    chantTitle: '20. 추측·변화 표현 10종 챈트송',
    chantPresetId: 'expr5_chant',
    chantGroup: 'al_expr5',
  },
];

export const SERIES_CATALOG: SeriesMeta[] = SERIES_CATALOG_BASE.map((entry, idx) => ({
  ...entry,
  bgmTrack: entry.bgmTrack ?? getRotatedBgmTrack(idx),
}));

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

export function getBgmTrackForSeries(id: SeriesId): BgmTrackId {
  return getSeriesById(id).bgmTrack;
}

export function getSeriesByCategory(category: MainCategory): SeriesMeta[] {
  if (category === 'all') return SERIES_CATALOG;
  return SERIES_CATALOG.filter((s) => s.category === category);
}

