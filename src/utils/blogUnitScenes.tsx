import React from 'react';
import { SeriesId } from '../constants/seriesCatalog';
import { EXPRESSION_PREDICATES, ExpressionGroup } from '../constants/expressionPredicates';
import { EXPRESSION2_PREDICATES, Expression2Group } from '../constants/expressionPredicates2';
import { EXPRESSION3_PREDICATES, Expression3Group } from '../constants/expressionPredicates3';
import { EXPRESSION4_PREDICATES, Expression4Group } from '../constants/expressionPredicates4';
import { EXPRESSION5_PREDICATES, Expression5Group } from '../constants/expressionPredicates5';
import { ExpressionBackdrop as _Expression1Backdrop } from '../components/JollamanExpressionSimulation';
import { Expression2Backdrop as _Expression2Backdrop } from '../components/JollamanExpression2Simulation';
import { Expression3Backdrop as _Expression3Backdrop } from '../components/JollamanExpression3Simulation';
import { Expression4Backdrop as _Expression4Backdrop } from '../components/JollamanExpression4Simulation';
import { Expression5Backdrop as _Expression5Backdrop } from '../components/JollamanExpression5Simulation';
import {
  HauntedHouseBackdrop,
  NightCityBackdrop,
  PastelHouseBackdrop,
} from '../components/JollamanSprites';
import { DynamicEpisode3Backdrop } from '../components/JollamanSprites3';
import {
  CompoundSceneBackdrop,
  getCompoundBackdropTheme,
} from '../components/JollamanSprites4';
import { BatchimBackdrop } from '../components/JollamanSprites5';
import { Batchim2Backdrop } from '../components/JollamanSprites6';
import { DoubleBatchimBackdrop } from '../components/JollamanSprites7';
import { PhonologyBackdrop } from '../components/JollamanSprites8';
import { Phonology2Backdrop } from '../components/JollamanSprites9';
import { IrregularBackdrop } from '../components/JollamanSprites10';
import { AdditionBackdrop, ColoredPencilSvg, DoubleCandleSvg } from '../components/JollamanSprites11';
import {
  GiantRamenBowlSvg,
  GreenCityBusSvg,
  Series13Backdrop,
  Series13BackdropTheme,
  SpringGiftBoxSvg,
} from '../components/JollamanSprites14';
import {
  FlippingCalendarPagesSvg,
  GiantStopHandStampSvg,
  RoyalCrownAndCarpetSvg,
} from '../components/JollamanSprites15';
import { KOREAN_CONSONANTS } from '../components/JollamanConsonantSimulation';
import { KOREAN_VOWELS } from '../components/JollamanVowelSimulation';
import { JOLLAMAN3_ITEMS } from '../components/JollamanAdvancedSimulation';
import { COMPOUND_VOWELS } from '../components/JollamanCompoundVowelSimulation';
import { BATCHIM_ITEMS } from '../components/JollamanBatchimSimulation';
import { BATCHIM2_ITEMS } from '../components/JollamanBatchim2Simulation';
import {
  DOUBLE_BATCHIM_BACK_ITEMS,
  DOUBLE_BATCHIM_FRONT_ITEMS,
} from '../components/JollamanDoubleBatchimSimulation';
import { PHONOLOGY_ITEMS } from '../components/JollamanPhonologySimulation';
import { PHONOLOGY2_ITEMS } from '../components/JollamanPhonology2Simulation';
import { ADDITION_ITEMS } from '../components/JollamanAdditionSimulation';
import { REGULAR_ITEMS, RegularBackdrop, RegularKey } from '../components/JollamanRegularSimulation';
import { IRREGULAR_ITEMS } from '../components/JollamanIrregularSimulation';
import { PARTICLE_EPISODES } from '../components/JollamanParticleV2Simulation';
import { PARTICLE_EXT_ITEMS } from '../components/JollamanParticleExtSimulation';
import { PARTICLE3_EPISODES } from '../components/JollamanParticle3Simulation';
import { getSeriesCornerIcon, MiniLightningSvg, MiniTreeSvg } from '../components/JollamanFlashcardIcons';
import { HeroStageCornerIcon, HeroStageScenePayload, StageSkyToken } from './blogImageUtils';
import { romanizeKorean } from './koreanRomanizer';

export interface BlogUnitSceneOption {
  key: string;
  label: string;
  tagBadge?: string;
  scene: HeroStageScenePayload;
}

export interface BlogUnitSceneCatalog {
  defaultKey: string;
  supportsMeadowToggle?: boolean;
  options: BlogUnitSceneOption[];
}

const CONSONANT_THEME_LABELS: Record<string, string> = {
  railway: '철도',
  sunset: '노을',
  jungle: '정글',
  space: '우주',
  thunderstorm: '번개',
  savannah: '사바나',
  farm: '농장',
  city: '도시',
  disco: '디스코',
  nightmarket: '야시장',
  beach: '해변',
  default: '초원',
};

const VOWEL_MEANINGS: Record<string, string> = {
  'ㅏ': 'Baby',
  'ㅑ': 'Baseball',
  'ㅓ': 'Fishbowl',
  'ㅕ': 'Fox',
  'ㅗ': 'Squid',
  'ㅛ': 'Yo-yo',
  'ㅜ': 'Spaceship',
  'ㅠ': 'Ghost',
  'ㅡ': 'Spooky House',
  'ㅣ': 'Teeth Monster',
};

const ADVANCED_MEANINGS: Record<string, string> = {
  'ㄲ': 'Crow',
  'ㄸ': 'Poop',
  'ㅃ': 'Kiss',
  'ㅆ': 'Garbage Truck',
  'ㅉ': 'Best Buddy',
};

const COMPOUND_MEANINGS: Record<string, string> = {
  'ㅐ': 'Frog',
  'ㅒ': 'Story / Talk',
  'ㅔ': 'Crab',
  'ㅖ': 'Egg',
  'ㅘ': 'Apple',
  'ㅙ': 'Why?!',
  'ㅚ': 'Tornado',
  'ㅝ': 'Monkey',
  'ㅞ': 'Wedding',
  'ㅟ': 'Up / Cloud',
  'ㅢ': 'Chair',
};

const BATCHIM_MEANINGS: Record<string, string> = {
  'ㄱ': 'Watermelon',
  'ㄴ': 'Snow',
  'ㄷ': 'Spoon',
  'ㄹ': 'Sword',
  'ㅁ': 'Bear',
  'ㅂ': 'Shovel',
  'ㅇ': 'Ball',
};

const BATCHIM2_MEANINGS: Record<string, string> = {
  'ㅋ': 'Kitchen',
  'ㄲ': 'Outside',
  'ㅌ': 'Farm Field',
  'ㅊ': 'Flower',
  'ㅅ': 'Chef Coat (Clothes)',
  'ㅈ': 'To Shape (Dumplings)',
  'ㅆ': 'To Exist / Have',
  'ㅍ': 'To Be High',
};

const DOUBLE_BATCHIM_MEANINGS: Record<string, string> = {
  'ㄳ': 'Share / Portion',
  'ㄵ': 'To Sit',
  'ㄶ': 'So Many!',
  '짧다': 'To Be Short',
  'ㄽ': 'One-Way Only',
  'ㄾ': 'To Lick',
  'ㅀ': 'No! / Hate It!',
  'ㅄ': 'No Exit / None',
  'ㄺ': 'Chicken',
  'ㄻ': 'To Starve',
  'ㄿ': 'To Recite',
  'ㄼ': 'To Step On',
  '읽고': 'Read and...',
  '많아': 'Is A Lot',
  '많고': 'Many and...',
  'ㅎ': 'Let Go (ㅎ Drop)',
  '놓는': 'Put Down (ㅎ→ㄴ)',
  '싫다': 'Dislike (ㅀ+ㄷ→ㅌ)',
};

const PHONOLOGY1_MEANINGS: Record<string, string> = {
  먹어: 'Eat (Liaison)',
  앉아: 'Sit down (Liaison)',
  축하: 'Congrats (Aspiration)',
  좋다: 'Good (Aspiration)',
  입학: 'Entrance (Aspiration)',
  잊히다: 'Forgotten (Aspiration)',
  학교: 'School (Tensify)',
  국밥: 'Soup & Rice (Tensify)',
  잡자: "Let's Catch (Tensify)",
  신고: 'Wear Shoes (Tensify)',
  갈등: 'Conflict (Tensify)',
  '할 수': 'Can Do (Tensify)',
};

const PHONOLOGY2_MEANINGS: Record<string, string> = {
  국물: 'Soup Broth (Nasal)',
  닫는다: 'Close (Nasal)',
  입니다: 'Is / Am (Nasal)',
  강릉: 'Gangneung (Nasal)',
  연락: 'Contact (Liquid)',
  설날: 'Lunar New Year (Liquid)',
  같이: 'Together (Palatal)',
  굳이: 'Deliberately (Palatal)',
  좋아: 'Good / Like (ㅎ Drop)',
  넣어: 'Put In (ㅎ Drop)',
};

const ADDITION_MEANINGS: Record<string, string> = {
  콧물: 'Runny nose',
  촛불: 'Candlelight',
  깻잎: 'Perilla leaf',
  한여름: 'Midsummer',
  색연필: 'Colored pencil',
  서울역: 'Seoul Station',
};

const REGULAR_MEANINGS: Record<RegularKey, string> = {
  잡다: 'To catch / hold',
  먹다: 'To eat',
  가다: 'To go',
  서다: 'To stand',
  아프다: 'To hurt / be sick',
  쓰다: 'To write / use',
  오다: 'To come',
  주다: 'To give',
  만들다: 'Please make',
  하다: 'To do',
};

const IRREGULAR_MEANINGS: Record<string, string> = {
  춥다: 'It is cold',
  듣다: 'To listen',
  짓다: 'To build',
  부르다: 'To call / sing',
  파랗다: 'It is blue',
  푸르다: 'Lush & Blue',
  푸다: 'To scoop out',
};

const PARTICLE_V2_MEANINGS: Record<string, string> = {
  'eun-neun': 'J-man is a man.',
  'i-ga': 'The monster is sleeping.',
  'eul-reul': 'Kick the monster!',
  'wa-gwa': 'Dance with girlfriend!',
};

function capFirst(text: string): string {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
}

function getPhonology1CornerIcon(key: string): HeroStageCornerIcon {
  switch (key) {
    case '먹어':
    case '국밥':
      return { viewBox: '-82 -102 164 162', svg: <GiantRamenBowlSvg walkTime={0.8} full={true} /> };
    case '앉아':
      return getSeriesCornerIcon(4, 'ㅢ', 0.8)!;
    case '축하':
      return { viewBox: '-34 -88 68 124', svg: <DoubleCandleSvg flared={true} flicker={1} /> };
    case '좋다':
    case '잡자':
      return getSeriesCornerIcon(18, 'wish', 0.8)!;
    case '입학':
    case '신고':
      return { viewBox: '-32 -42 64 84', svg: <ColoredPencilSvg bounce={0} /> };
    case '학교':
      return { viewBox: '-134 -78 268 152', svg: <GreenCityBusSvg walkTime={0.8} label="SCHOOL" /> };
    case '잊히다':
      return getSeriesCornerIcon(2, 'ㅠ', 0.8)!;
    case '갈등':
    case '할 수':
    default:
      return { viewBox: '-64 -44 128 96', svg: <GiantStopHandStampSvg slammed={true} /> };
  }
}

function getPhonology2CornerIcon(key: string): HeroStageCornerIcon {
  switch (key) {
    case '국물':
      return { viewBox: '-82 -102 164 162', svg: <GiantRamenBowlSvg walkTime={0.8} full={true} /> };
    case '닫는다':
      return getSeriesCornerIcon(2, 'ㅡ', 0.8)!;
    case '입니다':
    case '강릉':
      return { viewBox: '-42 -48 84 62', svg: <RoyalCrownAndCarpetSvg /> };
    case '연락':
      return getSeriesCornerIcon(11, '서울역', 0.8)!;
    case '설날':
      return { viewBox: '-42 -58 96 86', svg: <SpringGiftBoxSvg sprung={false} progress={0} /> };
    case '같이':
      return getSeriesCornerIcon(3, 'ㅉ', 0.8)!;
    case '굳이':
      return getSeriesCornerIcon(18, 'present', 0.8)!;
    case '좋아':
      return getSeriesCornerIcon(14, '사랑해', 0.8)!;
    case '넣어':
    default:
      return getSeriesCornerIcon(6, 'ㅎ', 0.8)!;
  }
}

function getRegularCornerIcon(key: RegularKey): HeroStageCornerIcon {
  switch (key) {
    case '잡다':
      return getSeriesCornerIcon(2, 'ㅑ', 0.8)!;
    case '먹다':
      return { viewBox: '-82 -102 164 162', svg: <GiantRamenBowlSvg walkTime={0.8} full={true} /> };
    case '가다':
      return getSeriesCornerIcon(18, 'present', 0.8)!;
    case '서다':
      return getSeriesCornerIcon(1, 'ㄷ', 0.8)!;
    case '아프다':
      return getSeriesCornerIcon(10, '춥다', 0.8)!;
    case '쓰다':
      return { viewBox: '-32 -42 64 84', svg: <ColoredPencilSvg bounce={0} /> };
    case '오다':
      return { viewBox: '-134 -78 268 152', svg: <GreenCityBusSvg walkTime={0.8} label="BUS" /> };
    case '주다':
    case '하다':
      return { viewBox: '-42 -58 96 86', svg: <SpringGiftBoxSvg sprung={false} progress={0} /> };
    case '만들다':
    default:
      return getSeriesCornerIcon(14, '사랑해', 0.8)!;
  }
}

function getDoubleBatchimFallbackIcon(char: string): HeroStageCornerIcon {
  const native = getSeriesCornerIcon(7, char, 0.8);
  if (native) return native;
  switch (char) {
    case 'ㄶ':
    case '많아':
    case '많고':
    case 'ㅎ':
    case '놓는':
      return getSeriesCornerIcon(5, 'ㄱ', 0.8)!;
    case 'ㄽ':
      return getSeriesCornerIcon(11, '서울역', 0.8)!;
    case 'ㅀ':
    case '싫다':
      return getSeriesCornerIcon(6, 'ㅎ', 0.8)!;
    case 'ㅄ':
      return { viewBox: '-64 -44 128 96', svg: <GiantStopHandStampSvg slammed={true} /> };
    case 'ㄼ':
      return getSeriesCornerIcon(5, 'ㅂ', 0.8)!;
    case '읽고':
    default:
      return getSeriesCornerIcon(18, 'if', 0.8)!;
  }
}

function buildEvenRowSkyTokens(
  items: { key: string; text: string; subText?: string; color: string }[]
): StageSkyToken[] {
  const n = items.length;
  if (n <= 6) {
    return items.map((it, i) => ({
      key: it.key,
      text: it.text,
      subText: it.subText,
      color: it.color,
      skyX: Math.round(115 + (i * 770) / Math.max(1, n - 1)),
      skyY: i % 2 === 0 ? 58 : 82,
    }));
  }
  const topCount = Math.ceil(n / 2);
  const botCount = n - topCount;
  return items.map((it, i) => {
    const isTop = i < topCount;
    const idxInRow = isTop ? i : i - topCount;
    const rowLen = isTop ? topCount : botCount;
    const minX = isTop ? 105 : 155;
    const span = isTop ? 790 : 690;
    return {
      key: it.key,
      text: it.text,
      subText: it.subText,
      color: it.color,
      skyX: Math.round(minX + (idxInRow * span) / Math.max(1, rowLen - 1)),
      skyY: isTop ? 52 : 96,
    };
  });
}

function splitSentenceHighlight(
  sentence: string,
  highlight: string
): { prefix: string; hl: string; suffix: string } {
  const idx = sentence.indexOf(highlight);
  if (idx < 0) return { prefix: '', hl: sentence, suffix: '' };
  return {
    prefix: sentence.slice(0, idx),
    hl: highlight,
    suffix: sentence.slice(idx + highlight.length),
  };
}

export function getBlogUnitSceneCatalog(
  seriesId: SeriesId,
  useDefaultMeadow = false
): BlogUnitSceneCatalog {
  switch (seriesId) {
    // 1. 기본자음
    case 'consonants': {
      const skyTokens: StageSkyToken[] = KOREAN_CONSONANTS.map((c) => ({
        key: c.char,
        text: c.char,
        color: c.color,
        skyX: c.skyX,
        skyY: c.skyY,
      }));
      return {
        defaultKey: 'ㄱ',
        supportsMeadowToggle: true,
        options: KOREAN_CONSONANTS.map((c) => ({
          key: c.char,
          label: `${c.char} ${c.name} · ${c.triggerWord}`,
          tagBadge: CONSONANT_THEME_LABELS[c.sceneTheme] ?? c.sceneTheme,
          scene: {
            unitId: seriesId,
            itemKey: c.char,
            charForJollaman: c.char,
            glyph: c.char,
            subLabel: `${c.name} [${c.soundCue}]`,
            headlinePrefix: '',
            headlineHighlight: c.triggerWord.slice(0, 1),
            headlineSuffix: c.triggerWord.slice(1),
            meaning: capFirst(c.words[0]?.meaning || ''),
            romanized: romanizeKorean(c.triggerWord),
            accentColor: c.color,
            skyTokenStyle: 'orb',
            skyTokens,
            cornerIcon: getSeriesCornerIcon(1, c.char, 0.8),
            renderBackdrop: () => (
              <DynamicEpisode3Backdrop
                theme={useDefaultMeadow ? 'default' : c.sceneTheme}
                scrollOffset={120}
                walkTime={0.8}
                terrainMode="road"
              />
            ),
          },
        })),
      };
    }

    // 2. 기본모음
    case 'vowels': {
      const skyTokens: StageSkyToken[] = KOREAN_VOWELS.map((v) => ({
        key: v.char,
        text: v.char,
        color: v.color,
        skyX: v.skyX,
        skyY: v.skyY,
      }));
      return {
        defaultKey: 'ㅏ',
        options: KOREAN_VOWELS.map((v) => ({
          key: v.char,
          label: `${v.char} [${v.sound}] · ${v.triggerWord}`,
          tagBadge: v.char === 'ㅠ' ? '폐가' : v.char === 'ㅜ' || v.char === 'ㅡ' || v.char === 'ㅣ' ? '밤도시' : '파스텔집',
          scene: {
            unitId: seriesId,
            itemKey: v.char,
            charForJollaman: v.char,
            glyph: v.char,
            subLabel: `[${v.sound}]`,
            headlinePrefix: '',
            headlineHighlight: v.triggerWord.slice(0, 1),
            headlineSuffix: v.triggerWord.slice(1),
            meaning: VOWEL_MEANINGS[v.char] ?? capFirst(v.words[0]?.meaning || ''),
            romanized: romanizeKorean(v.triggerWord),
            accentColor: v.color,
            skyTokenStyle: 'orb',
            skyTokens,
            cornerIcon: getSeriesCornerIcon(2, v.char, 0.8),
            renderBackdrop: () => {
              if (v.char === 'ㅠ') return <HauntedHouseBackdrop walkTime={0.8} />;
              if (v.char === 'ㅜ' || v.char === 'ㅡ' || v.char === 'ㅣ') {
                return <NightCityBackdrop walkTime={0.8} showHauntedExterior={v.char === 'ㅡ'} />;
              }
              return <PastelHouseBackdrop walkTime={0.8} />;
            },
          },
        })),
      };
    }

    // 3. 쌍자음
    case 'advanced': {
      const skyTokens: StageSkyToken[] = JOLLAMAN3_ITEMS.map((it) => ({
        key: it.char,
        text: it.char,
        color: it.color,
        skyX: it.skyX,
        skyY: it.skyY,
      }));
      return {
        defaultKey: 'ㄲ',
        supportsMeadowToggle: true,
        options: JOLLAMAN3_ITEMS.map((it) => ({
          key: it.char,
          label: `${it.char} ${it.sound} · ${it.triggerWord}`,
          tagBadge: CONSONANT_THEME_LABELS[it.sceneTheme] ?? it.sceneTheme,
          scene: {
            unitId: seriesId,
            itemKey: it.char,
            charForJollaman: it.char,
            glyph: it.char,
            subLabel: it.sound,
            headlinePrefix: '',
            headlineHighlight: it.triggerWord.slice(0, 1),
            headlineSuffix: it.triggerWord.slice(1),
            meaning: ADVANCED_MEANINGS[it.char] ?? '',
            romanized: romanizeKorean(it.triggerWord),
            accentColor: it.color,
            skyTokenStyle: 'orb',
            orbRadius: 27,
            orbFontSize: 32,
            skyTokens,
            cornerIcon: getSeriesCornerIcon(3, it.char, 0.8),
            renderBackdrop: () => (
              <DynamicEpisode3Backdrop
                theme={useDefaultMeadow ? 'default' : it.sceneTheme}
                scrollOffset={120}
                walkTime={0.8}
                terrainMode="road"
              />
            ),
          },
        })),
      };
    }

    // 4. 복합모음
    case 'compound': {
      const skyTokens: StageSkyToken[] = COMPOUND_VOWELS.map((c) => ({
        key: c.char,
        text: c.char,
        color: c.color,
        skyX: c.skyX,
        skyY: c.skyY,
      }));
      return {
        defaultKey: 'ㅐ',
        options: COMPOUND_VOWELS.map((c) => {
          const theme = getCompoundBackdropTheme(c.char);
          return {
            key: c.char,
            label: `${c.char} [${c.sound}] · ${c.triggerWord}`,
            tagBadge: theme,
            scene: {
              unitId: seriesId,
              itemKey: c.char,
              charForJollaman: c.char,
              glyph: c.char,
              subLabel: `[${c.sound}]`,
              headlinePrefix: '',
              headlineHighlight: c.triggerWord,
              headlineSuffix: '',
              meaning: COMPOUND_MEANINGS[c.char] ?? '',
              romanized: romanizeKorean(c.triggerWord),
              accentColor: c.color,
              skyTokenStyle: 'orb',
              skyTokens,
              cornerIcon: getSeriesCornerIcon(4, c.char, 0.8),
              renderBackdrop: () => (
                <CompoundSceneBackdrop theme={theme} walkTime={0.8} activeChar={c.char} />
              ),
            },
          };
        }),
      };
    }

    // 5. 대표받침 7종
    case 'batchim': {
      const skyTokens: StageSkyToken[] = BATCHIM_ITEMS.map((b) => ({
        key: b.char,
        text: b.char,
        color: b.color,
        skyX: b.skyX,
        skyY: b.skyY,
      }));
      return {
        defaultKey: 'ㄱ',
        options: BATCHIM_ITEMS.map((b) => ({
          key: b.char,
          label: `${b.sampleSyllable} · ${b.triggerWord}`,
          tagBadge: b.soundLabel,
          scene: {
            unitId: seriesId,
            itemKey: b.char,
            charForJollaman: b.char,
            glyph: b.char,
            subLabel: b.soundLabel,
            headlinePrefix: '',
            headlineHighlight: b.triggerWord,
            headlineSuffix: '',
            meaning: BATCHIM_MEANINGS[b.char] ?? '',
            romanized: romanizeKorean(b.triggerWord),
            accentColor: b.color,
            skyTokenStyle: 'balloon',
            skyTokens,
            cornerIcon: getSeriesCornerIcon(5, b.char, 0.8),
            renderBackdrop: () => (
              <BatchimBackdrop
                activeChar={b.char}
                isWalkingMode={false}
                walkTime={0.8}
                scrollOffset={120}
              />
            ),
          },
        })),
      };
    }

    // 6. 끝소리 변신
    case 'batchim2': {
      const skyTokens: StageSkyToken[] = BATCHIM2_ITEMS.map((b) => ({
        key: b.char,
        text: b.char,
        color: b.color,
        skyX: b.skyX,
        skyY: b.skyY,
      }));
      return {
        defaultKey: 'ㅋ',
        options: BATCHIM2_ITEMS.map((b) => ({
          key: b.char,
          label: `${b.triggerWord} [${b.pronunciation}]`,
          tagBadge: `→[${b.repSound}]`,
          scene: {
            unitId: seriesId,
            itemKey: b.char,
            charForJollaman: b.char,
            glyph: `${b.char}→${b.repSound}`,
            subLabel: b.soundLabel,
            headlinePrefix: '',
            headlineHighlight: b.triggerWord,
            headlineSuffix: ` [${b.pronunciation}]`,
            meaning: BATCHIM2_MEANINGS[b.char] ?? '',
            romanized: romanizeKorean(b.pronunciation),
            accentColor: b.color,
            skyTokenStyle: 'balloon',
            skyTokens,
            cornerIcon:
              getSeriesCornerIcon(6, b.char, 0.8) ??
              (b.repSound === 'ㄱ'
                ? getSeriesCornerIcon(5, 'ㄱ', 0.8)
                : { viewBox: '-64 -44 128 96', svg: <GiantStopHandStampSvg slammed={true} /> }),
            renderBackdrop: () => (
              <Batchim2Backdrop
                activeChar={b.char}
                isWalkingMode={false}
                walkTime={0.8}
                scrollOffset={120}
              />
            ),
          },
        })),
      };
    }

    // 7-1. 앞소리 겹받침
    case 'doubleBatchim1': {
      const skyTokens: StageSkyToken[] = DOUBLE_BATCHIM_FRONT_ITEMS.map((d) => ({
        key: d.char,
        text: d.sampleSyllable,
        color: d.color,
        skyX: d.skyX,
        skyY: d.skyY,
      }));
      return {
        defaultKey: 'ㄳ',
        options: DOUBLE_BATCHIM_FRONT_ITEMS.map((d) => {
          const wordPart = d.triggerWord.split(' ')[0] || d.triggerWord;
          return {
            key: d.char,
            label: `${d.triggerWord}`,
            tagBadge: `→[${d.repSound}]`,
            scene: {
              unitId: seriesId,
              itemKey: d.char,
              charForJollaman: d.char,
              glyph: d.char,
              subLabel: d.soundLabel,
              headlinePrefix: '',
              headlineHighlight: wordPart,
              headlineSuffix: ` [${d.pronunciation}]`,
              meaning: DOUBLE_BATCHIM_MEANINGS[d.char] ?? '',
              romanized: romanizeKorean(d.pronunciation),
              accentColor: d.color,
              skyTokenStyle: 'balloon',
              skyTokens,
              cornerIcon: getDoubleBatchimFallbackIcon(d.char),
              renderBackdrop: () => (
                <DoubleBatchimBackdrop
                  activeChar={d.char}
                  isWalkingMode={false}
                  walkTime={0.8}
                  scrollOffset={120}
                />
              ),
            },
          };
        }),
      };
    }

    // 7-2. ㅎ·ㄶ·ㅀ 받침 특별편
    case 'doubleBatchim2': {
      const skyTokens: StageSkyToken[] = DOUBLE_BATCHIM_BACK_ITEMS.map((d) => ({
        key: d.char,
        text: d.sampleSyllable,
        color: d.color,
        skyX: d.skyX,
        skyY: d.skyY,
      }));
      return {
        defaultKey: 'ㅎ',
        options: DOUBLE_BATCHIM_BACK_ITEMS.map((d) => {
          const wordPart = d.triggerWord.split(' ')[0] || d.triggerWord;
          return {
            key: d.char,
            label: `${d.triggerWord}`,
            tagBadge: `→[${d.repSound}]`,
            scene: {
              unitId: seriesId,
              itemKey: d.char,
              charForJollaman: d.char,
              glyph: d.char,
              subLabel: d.soundLabel,
              headlinePrefix: '',
              headlineHighlight: wordPart,
              headlineSuffix: ` [${d.pronunciation}]`,
              meaning: DOUBLE_BATCHIM_MEANINGS[d.char] ?? '',
              romanized: romanizeKorean(d.pronunciation),
              accentColor: d.color,
              skyTokenStyle: 'balloon',
              skyTokens,
              cornerIcon: getDoubleBatchimFallbackIcon(d.char),
              renderBackdrop: () => (
                <DoubleBatchimBackdrop
                  activeChar={d.char}
                  isWalkingMode={false}
                  walkTime={0.8}
                  scrollOffset={120}
                />
              ),
            },
          };
        }),
      };
    }

    // 8. 연음·거센·된소리
    case 'phonology': {
      const skyTokens: StageSkyToken[] = PHONOLOGY_ITEMS.map((p) => ({
        key: p.key,
        text: p.skyLabel,
        color: p.color,
        skyX: p.skyX,
        skyY: p.skyY,
      }));
      return {
        defaultKey: '먹어',
        options: PHONOLOGY_ITEMS.map((p) => ({
          key: p.key,
          label: p.resultDisplay,
          tagBadge: p.ruleBadge,
          scene: {
            unitId: seriesId,
            itemKey: p.key,
            charForJollaman: p.key,
            glyph: p.key,
            subLabel: p.ruleBadge,
            headlinePrefix: '',
            headlineHighlight: `[${p.pronunciation}]`,
            headlineSuffix: '',
            meaning: PHONOLOGY1_MEANINGS[p.key] ?? '',
            romanized: romanizeKorean(p.pronunciation),
            accentColor: p.color,
            skyTokenStyle: 'pill',
            pillWidth: 74,
            pillHeight: 40,
            skyTokens,
            cornerIcon: getPhonology1CornerIcon(p.key),
            renderBackdrop: () => (
              <PhonologyBackdrop
                activeKey={p.key}
                isWalkingMode={false}
                walkTime={0.8}
                scrollOffset={120}
              />
            ),
          },
        })),
      };
    }

    // 9. 비음·유음·구개음
    case 'phonology2': {
      const skyTokens: StageSkyToken[] = PHONOLOGY2_ITEMS.map((p) => ({
        key: p.key,
        text: p.skyLabel,
        color: p.color,
        skyX: p.skyX,
        skyY: p.skyY,
      }));
      return {
        defaultKey: '국물',
        options: PHONOLOGY2_ITEMS.map((p) => ({
          key: p.key,
          label: p.resultDisplay,
          tagBadge: p.ruleBadge,
          scene: {
            unitId: seriesId,
            itemKey: p.key,
            charForJollaman: p.key,
            glyph: p.key,
            subLabel: p.ruleBadge,
            headlinePrefix: '',
            headlineHighlight: `[${p.pronunciation}]`,
            headlineSuffix: '',
            meaning: PHONOLOGY2_MEANINGS[p.key] ?? '',
            romanized: romanizeKorean(p.pronunciation),
            accentColor: p.color,
            skyTokenStyle: 'pill',
            pillWidth: 78,
            pillHeight: 40,
            skyTokens,
            cornerIcon: getPhonology2CornerIcon(p.key),
            renderBackdrop: () => (
              <Phonology2Backdrop
                activeKey={p.key}
                isWalkingMode={false}
                walkTime={0.8}
                scrollOffset={120}
              />
            ),
          },
        })),
      };
    }

    // 10. 사잇소리·ㄴ첨가
    case 'addition': {
      const skyTokens: StageSkyToken[] = ADDITION_ITEMS.map((a) => ({
        key: a.key,
        text: a.skyLabel,
        color: a.color,
        skyX: a.skyX,
        skyY: a.skyY,
      }));
      return {
        defaultKey: '깻잎',
        options: ADDITION_ITEMS.map((a) => ({
          key: a.key,
          label: a.resultDisplay,
          tagBadge: a.ruleBadge,
          scene: {
            unitId: seriesId,
            itemKey: a.key,
            charForJollaman: a.key,
            glyph: a.key,
            subLabel: a.ruleBadge,
            headlinePrefix: '',
            headlineHighlight: `[${a.pronunciation}]`,
            headlineSuffix: '',
            meaning: ADDITION_MEANINGS[a.key] ?? '',
            romanized: romanizeKorean(a.pronunciation),
            accentColor: a.color,
            skyTokenStyle: 'pill',
            pillWidth: 88,
            pillHeight: 42,
            skyTokens,
            cornerIcon: getSeriesCornerIcon(11, a.key, 0.8),
            renderBackdrop: () => (
              <AdditionBackdrop
                activeKey={a.key}
                isWalkingMode={false}
                walkTime={0.8}
                scrollOffset={120}
              />
            ),
          },
        })),
      };
    }

    // 11. 규칙활용
    case 'regular': {
      const skyTokens: StageSkyToken[] = REGULAR_ITEMS.map((r) => ({
        key: r.key,
        text: r.skyLabel,
        color: r.color,
        skyX: r.skyX,
        skyY: r.skyY,
      }));
      return {
        defaultKey: '먹다',
        options: REGULAR_ITEMS.map((r) => ({
          key: r.key,
          label: r.resultDisplay,
          tagBadge: r.ruleBadge,
          scene: {
            unitId: seriesId,
            itemKey: r.key,
            charForJollaman: r.key,
            glyph: r.key,
            subLabel: r.ruleBadge,
            headlinePrefix: '',
            headlineHighlight: r.completedWord,
            headlineSuffix: '',
            meaning: REGULAR_MEANINGS[r.key] ?? '',
            romanized: romanizeKorean(r.pronunciation),
            accentColor: r.color,
            skyTokenStyle: 'pill',
            pillWidth: 82,
            pillHeight: 42,
            skyTokens,
            cornerIcon: getRegularCornerIcon(r.key),
            renderBackdrop: () => (
              <RegularBackdrop activeKey={r.key} walkTime={0.8} scrollOffset={120} />
            ),
          },
        })),
      };
    }

    // 12. 불규칙활용
    case 'irregular': {
      const skyTokens: StageSkyToken[] = IRREGULAR_ITEMS.map((ir) => ({
        key: ir.key,
        text: ir.skyLabel,
        color: ir.color,
        skyX: ir.skyX,
        skyY: ir.skyY,
      }));
      return {
        defaultKey: '춥다',
        options: IRREGULAR_ITEMS.map((ir) => ({
          key: ir.key,
          label: ir.resultDisplay,
          tagBadge: ir.ruleBadge,
          scene: {
            unitId: seriesId,
            itemKey: ir.key,
            charForJollaman: ir.key,
            glyph: ir.key,
            subLabel: ir.ruleBadge,
            headlinePrefix: '',
            headlineHighlight: ir.completedWord,
            headlineSuffix: '',
            meaning: IRREGULAR_MEANINGS[ir.key] ?? '',
            romanized: romanizeKorean(ir.pronunciation),
            accentColor: ir.color,
            skyTokenStyle: 'pill',
            pillWidth: 88,
            pillHeight: 42,
            skyTokens,
            cornerIcon:
              getSeriesCornerIcon(10, ir.key, 0.8) ?? getSeriesCornerIcon(4, 'ㅘ', 0.8),
            renderBackdrop: () => (
              <IrregularBackdrop
                activeKey={ir.key}
                isWalkingMode={false}
                walkTime={0.8}
                scrollOffset={120}
              />
            ),
          },
        })),
      };
    }

    // 13. 은·이·을·와 기본조사
    case 'particleV2': {
      const skyTokens = buildEvenRowSkyTokens(
        PARTICLE_EPISODES.map((ep) => ({
          key: ep.id,
          text: `${ep.leftOption}/${ep.rightOption}`,
          color: ep.id === 'wa-gwa' ? '#EC4899' : ep.id === 'eul-reul' ? '#7C3AED' : ep.id === 'i-ga' ? '#0EA5E9' : '#2563EB',
        }))
      );
      return {
        defaultKey: 'i-ga',
        options: PARTICLE_EPISODES.map((ep) => {
          const color =
            ep.id === 'wa-gwa'
              ? '#EC4899'
              : ep.id === 'eul-reul'
              ? '#7C3AED'
              : ep.id === 'i-ga'
              ? '#0EA5E9'
              : '#2563EB';
          const parts = splitSentenceHighlight(ep.completedSentence, ep.breakdown.correctParticle);
          const theme: Series13BackdropTheme =
            ep.id === 'wa-gwa' ? 'spotlight' : ep.id === 'eun-neun' ? 'suburb' : 'park';
          return {
            key: ep.id,
            label: `${ep.leftOption}/${ep.rightOption} · ${ep.completedSentence}`,
            tagBadge: ep.breakdown.badgeLabel,
            scene: {
              unitId: seriesId,
              itemKey: ep.id,
              charForJollaman: ep.breakdown.correctParticle,
              glyph: ep.breakdown.correctParticle,
              subLabel: ep.breakdown.badgeLabel,
              headlinePrefix: parts.prefix,
              headlineHighlight: parts.hl,
              headlineSuffix: parts.suffix,
              meaning: PARTICLE_V2_MEANINGS[ep.id] ?? ep.englishCue,
              romanized: romanizeKorean(ep.completedSentence),
              accentColor: color,
              skyTokenStyle: 'pill',
              pillWidth: 112,
              pillHeight: 44,
              skyTokens,
              cornerIcon:
                getSeriesCornerIcon(12, ep.id, 0.8) ?? getSeriesCornerIcon(3, 'ㅉ', 0.8),
              renderBackdrop: () => <Series13Backdrop theme={theme} walkTime={0.8} />,
            },
          };
        }),
      };
    }

    // 14. 에·에서·로 장소방향
    case 'particleExt': {
      const skyTokens = buildEvenRowSkyTokens(
        PARTICLE_EXT_ITEMS.map((it) => ({
          key: it.key,
          text: it.tabLabel,
          color: it.color,
        }))
      );
      return {
        defaultKey: '에 (도착)',
        options: PARTICLE_EXT_ITEMS.map((it) => {
          const parts = splitSentenceHighlight(it.completedSentence, it.lesson.correctParticle);
          const fallbackCorner: HeroStageCornerIcon =
            it.key === '에서'
              ? { viewBox: '-56 -78 112 120', svg: <MiniTreeSvg /> }
              : it.key === '으로'
              ? getSeriesCornerIcon(13, '에 (도착)', 0.8)!
              : it.key === '부터~까지'
              ? { viewBox: '-54 -52 108 108', svg: <FlippingCalendarPagesSvg t={0.25} /> }
              : { viewBox: '-42 -48 84 62', svg: <RoyalCrownAndCarpetSvg /> };
          return {
            key: it.key,
            label: `${it.tabLabel} · ${it.completedSentence}`,
            tagBadge: it.badgeLabel,
            scene: {
              unitId: seriesId,
              itemKey: it.key,
              charForJollaman: it.lesson.correctParticle,
              glyph: it.revealGlyph,
              subLabel: it.badgeLabel,
              headlinePrefix: parts.prefix,
              headlineHighlight: parts.hl,
              headlineSuffix: parts.suffix,
              meaning: it.englishMeaning,
              romanized: romanizeKorean(it.completedSentence),
              accentColor: it.color,
              skyTokenStyle: 'pill',
              pillWidth: 96,
              pillHeight: 40,
              skyTokens,
              cornerIcon: getSeriesCornerIcon(13, it.key, 0.8) ?? fallbackCorner,
              renderBackdrop: () => <Series13Backdrop theme={it.backdrop} walkTime={0.8} />,
            },
          };
        }),
      };
    }

    // 15. 의·랑·보다 비교범위
    case 'particle3': {
      const skyTokens = buildEvenRowSkyTokens(
        PARTICLE3_EPISODES.map((ep) => ({
          key: ep.id,
          text: ep.tabLabel,
          color: ep.accentColor,
        }))
      );
      return {
        defaultKey: 'irang-batchim',
        options: PARTICLE3_EPISODES.map((ep) => {
          const parts = splitSentenceHighlight(ep.completedSentence, ep.breakdown.correctParticle);
          const fallbackCorner: HeroStageCornerIcon =
            ep.id === 'ui-possessive'
              ? getSeriesCornerIcon(13, '에 (도착)', 0.8)!
              : ep.id === 'rang-vowel'
              ? getSeriesCornerIcon(18, 'sequence', 0.8)!
              : ep.id === 'boda-than'
              ? getSeriesCornerIcon(1, 'ㄹ', 0.8)!
              : { viewBox: '-36 -60 76 118', svg: <MiniLightningSvg /> };
          const theme: Series13BackdropTheme =
            ep.id === 'a-ya-vocative' ? 'spotlight' : 'park';
          return {
            key: ep.id,
            label: `${ep.tabLabel} · ${ep.completedSentence}`,
            tagBadge: ep.badgeLabel,
            scene: {
              unitId: seriesId,
              itemKey: ep.id,
              charForJollaman: ep.breakdown.correctParticle,
              glyph: ep.breakdown.correctParticle,
              subLabel: ep.badgeLabel,
              headlinePrefix: parts.prefix,
              headlineHighlight: parts.hl,
              headlineSuffix: parts.suffix,
              meaning: ep.englishMeaning,
              romanized: romanizeKorean(ep.completedSentence),
              accentColor: ep.accentColor,
              skyTokenStyle: 'pill',
              pillWidth: 102,
              pillHeight: 40,
              skyTokens,
              cornerIcon: getSeriesCornerIcon(16, ep.id, 0.8) ?? fallbackCorner,
              renderBackdrop: () => <Series13Backdrop theme={theme} walkTime={0.8} />,
            },
          };
        }),
      };
    }

    // 16. 시제·의향 표현 (가다)
    case 'expressions': {
      const pred = EXPRESSION_PREDICATES[0];
      const skyTokens: StageSkyToken[] = pred.items.map((it) => ({
        key: it.slotId,
        text: it.skyLabel,
        subText: it.endingText,
        color: it.color,
        skyX: it.skyX,
        skyY: it.skyY,
      }));
      return {
        defaultKey: 'past',
        options: pred.items.map((it) => ({
          key: it.slotId,
          label: `${it.key} · ${it.exampleSentence}`,
          tagBadge: it.ruleBadge,
          scene: {
            unitId: seriesId,
            itemKey: it.slotId,
            charForJollaman: it.key,
            glyph: it.key,
            subLabel: it.ruleBadge,
            headlinePrefix: '',
            headlineHighlight: it.exampleSentence,
            headlineSuffix: '',
            meaning: it.englishMeaning,
            romanized: romanizeKorean(it.exampleSentence),
            accentColor: it.color,
            skyTokenStyle: 'leftBubble',
            skyTokens,
            taekwondoDobok: true,
            cornerIcon: getSeriesCornerIcon(18, it.slotId, 0.8),
            renderBackdrop: () => (
              <DynamicExpression1Backdrop group={it.group} />
            ),
          },
        })),
      };
    }

    // 17. 부정·가능 표현 (만나다)
    case 'expressions2': {
      const pred = EXPRESSION2_PREDICATES[0];
      const skyTokens: StageSkyToken[] = pred.items.map((it) => ({
        key: it.slotId,
        text: it.skyLabel,
        subText: it.endingText,
        color: it.color,
        skyX: it.skyX,
        skyY: it.skyY,
      }));
      return {
        defaultKey: 'can',
        options: pred.items.map((it) => ({
          key: it.slotId,
          label: `${it.key} · ${it.exampleSentence}`,
          tagBadge: it.ruleBadge,
          scene: {
            unitId: seriesId,
            itemKey: it.slotId,
            charForJollaman: it.key,
            glyph: it.key,
            subLabel: it.ruleBadge,
            headlinePrefix: '',
            headlineHighlight: it.exampleSentence,
            headlineSuffix: '',
            meaning: it.englishMeaning,
            romanized: romanizeKorean(it.exampleSentence),
            accentColor: it.color,
            skyTokenStyle: 'leftBubble',
            skyTokens,
            cornerIcon: getSeriesCornerIcon(19, it.slotId, 0.8),
            renderBackdrop: () => (
              <DynamicExpression2Backdrop group={it.group} />
            ),
          },
        })),
      };
    }

    // 18. 요청·감정 표현 (주다)
    case 'expressions3': {
      const pred = EXPRESSION3_PREDICATES[0];
      const skyTokens: StageSkyToken[] = pred.items.map((it) => ({
        key: it.slotId,
        text: it.skyLabel,
        subText: it.endingText,
        color: it.color,
        skyX: it.skyX,
        skyY: it.skyY,
      }));
      return {
        defaultKey: 'please',
        options: pred.items.map((it) => ({
          key: it.slotId,
          label: `${it.key} · ${it.exampleSentence}`,
          tagBadge: it.ruleBadge,
          scene: {
            unitId: seriesId,
            itemKey: it.slotId,
            charForJollaman: it.key,
            glyph: it.key,
            subLabel: it.ruleBadge,
            headlinePrefix: '',
            headlineHighlight: it.exampleSentence,
            headlineSuffix: '',
            meaning: it.englishMeaning,
            romanized: romanizeKorean(it.exampleSentence),
            accentColor: it.color,
            skyTokenStyle: 'leftBubble',
            skyTokens,
            cornerIcon: getSeriesCornerIcon(20, it.slotId, 0.8),
            renderBackdrop: () => (
              <DynamicExpression3Backdrop group={it.group} />
            ),
          },
        })),
      };
    }

    // 19. 연결표현 (웃다)
    case 'expressions4': {
      const pred = EXPRESSION4_PREDICATES[0];
      const skyTokens: StageSkyToken[] = pred.items.map((it) => ({
        key: it.slotId,
        text: it.skyLabel,
        subText: it.endingText,
        color: it.color,
        skyX: it.skyX,
        skyY: it.skyY,
      }));
      return {
        defaultKey: 'but',
        options: pred.items.map((it) => ({
          key: it.slotId,
          label: `${it.key} · ${it.exampleSentence}`,
          tagBadge: it.ruleBadge,
          scene: {
            unitId: seriesId,
            itemKey: it.slotId,
            charForJollaman: it.key,
            glyph: it.key,
            subLabel: it.ruleBadge,
            headlinePrefix: '',
            headlineHighlight: it.exampleSentence,
            headlineSuffix: '',
            meaning: it.englishMeaning,
            romanized: romanizeKorean(it.exampleSentence),
            accentColor: it.color,
            skyTokenStyle: 'leftBubble',
            skyTokens,
            cornerIcon: getSeriesCornerIcon(21, it.slotId, 0.8),
            renderBackdrop: () => (
              <DynamicExpression4Backdrop group={it.group} />
            ),
          },
        })),
      };
    }

    // 20. 추측·변화 표현 (알다)
    case 'expressions5':
    default: {
      const pred = EXPRESSION5_PREDICATES[0];
      const skyTokens: StageSkyToken[] = pred.items.map((it) => ({
        key: it.slotId,
        text: it.skyLabel,
        subText: it.endingText,
        color: it.color,
        skyX: it.skyX,
        skyY: it.skyY,
      }));
      return {
        defaultKey: 'seems',
        options: pred.items.map((it) => ({
          key: it.slotId,
          label: `${it.key} · ${it.exampleSentence}`,
          tagBadge: it.ruleBadge,
          scene: {
            unitId: seriesId,
            itemKey: it.slotId,
            charForJollaman: it.key,
            glyph: it.key,
            subLabel: it.ruleBadge,
            headlinePrefix: '',
            headlineHighlight: it.exampleSentence,
            headlineSuffix: '',
            meaning: it.englishMeaning,
            romanized: romanizeKorean(it.exampleSentence),
            accentColor: it.color,
            skyTokenStyle: 'leftBubble',
            skyTokens,
            cornerIcon: getSeriesCornerIcon(22, it.slotId, 0.8),
            renderBackdrop: () => (
              <DynamicExpression5Backdrop group={it.group} />
            ),
          },
        })),
      };
    }
  }
}

export function resolveBlogUnitStageScene(
  seriesId: SeriesId,
  selectedKey?: string,
  useDefaultMeadow = false
): {
  activeKey: string;
  scene: HeroStageScenePayload;
  catalog: BlogUnitSceneCatalog;
} {
  const catalog = getBlogUnitSceneCatalog(seriesId, useDefaultMeadow);
  const found =
    catalog.options.find((o) => o.key === selectedKey) ??
    catalog.options.find((o) => o.key === catalog.defaultKey) ??
    catalog.options[0];
  return {
    activeKey: found.key,
    scene: found.scene,
    catalog,
  };
}

const DynamicExpression1Backdrop: React.FC<{ group: ExpressionGroup }> = ({ group }) => (
  <_Expression1Backdrop group={group} walkTime={0.8} scrollOffset={120} />
);
const DynamicExpression2Backdrop: React.FC<{ group: Expression2Group }> = ({ group }) => (
  <_Expression2Backdrop group={group} walkTime={0.8} scrollOffset={120} />
);
const DynamicExpression3Backdrop: React.FC<{ group: Expression3Group }> = ({ group }) => (
  <_Expression3Backdrop group={group} walkTime={0.8} scrollOffset={120} />
);
const DynamicExpression4Backdrop: React.FC<{ group: Expression4Group }> = ({ group }) => (
  <_Expression4Backdrop group={group} walkTime={0.8} scrollOffset={120} />
);
const DynamicExpression5Backdrop: React.FC<{ group: Expression5Group }> = ({ group }) => (
  <_Expression5Backdrop group={group} walkTime={0.8} scrollOffset={120} />
);
