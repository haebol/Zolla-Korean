import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { MainCategory, SeriesId } from '../constants/seriesCatalog';

export type UiLang = 'ko' | 'en' | 'vi' | 'bn';

export const HAEBOL_LANG_KEY = 'haebol_lang';

export interface LanguageMeta {
  code: UiLang;
  label: string;
  shortCode: string;
}

export const UI_LANGUAGES: LanguageMeta[] = [
  { code: 'ko', label: '한국어', shortCode: 'KO' },
  { code: 'en', label: 'English', shortCode: 'EN' },
  { code: 'vi', label: 'Tiếng Việt', shortCode: 'VI' },
  { code: 'bn', label: 'বাংলা', shortCode: 'BN' },
];

export interface UiTranslations {
  nav: {
    modeSwitchLabel: string;
    theater: string;
    theaterMobile: string;
    chant: string;
    chantMobile: string;
    print: string;
    selectLanguage: string;
    familyMenuLabel: string;
    homeLabel: string;
  };
  footer: {
    tagline: string;
  };
  banner: {
    cta: string;
  };
  hub: {
    loadingStage: string;
    categoryAriaLabel: string;
    seriesAriaLabel: string;
    allCategory: string;
    allCategoryMobile: string;
    categories: Record<Exclude<MainCategory, 'all'>, string>;
    categoriesMobile: Record<Exclude<MainCategory, 'all'>, string>;
    seriesLabels: Partial<Record<SeriesId, { label: string; mobileLabel: string }>>;
  };
  stage: {
    itemQuickSelectAria: string;
    playAllButton: string;
    playAllTitle: string;
    stopAllButton: string;
    stopAllTitle: string;
    pauseTitle: string;
    resumeTitle: string;
    cardClickToPause: string;
    cardClickToClose: string;
    celebrationComplete: string;
    bgmVolumeGroupAria: string;
    bgmVolumeLevelTitle: (lvl: number) => string;
    bgmOffLabel: string;
    bgmOffTitle: string;
    bgmOnTitle: string;
    bgmOpenVolumeTitle: string;
    bgmOpenVolumeAria: string;
    fullscreenTitle: string;
    exitFullscreenTitle: string;
  };
  series: {
    1: { title: string; stageAria: string; walkingHint: string; bgmTitle: string };
    2: { title: string; stageAria: string; walkingHint: string; bgmTitle: string };
    3: { title: string; stageAria: string; walkingHint: string; bgmTitle: string };
    4: { title: string; stageAria: string; walkingHint: string; bgmTitle: string };
  };
}

const TRANSLATIONS: Record<UiLang, UiTranslations> = {
  ko: {
    nav: {
      modeSwitchLabel: '모드 전환',
      theater: '한글팡',
      theaterMobile: '팡!',
      chant: '챈트',
      chantMobile: '챈트',
      print: '인쇄',
      selectLanguage: '언어 선택',
      familyMenuLabel: 'HAEBOL 패밀리 앱',
      homeLabel: '홈',
    },
    footer: {
      tagline: '© J-man한글(haebol.com) | 한글 나라 고생 배틀',
    },
    banner: {
      cta: '한글 학습지 다운로드',
    },
    hub: {
      loadingStage: '무대 불러오는 중...',
      categoryAriaLabel: '단원 대분류',
      seriesAriaLabel: '단원 시리즈 선택',
      allCategory: '전체',
      allCategoryMobile: '전체',
      categories: {
        jamo: '자음모음',
        batchim: '받침',
        phonology: '음운변동',
        morphology: '용언활용',
        particles: '조사',
      },
      categoriesMobile: {
        jamo: '자음모음',
        batchim: '받침',
        phonology: '음운변동',
        morphology: '활용',
        particles: '조사',
      },
      seriesLabels: {
        consonants: { label: '기본자음', mobileLabel: '자음' },
        vowels: { label: '기본모음', mobileLabel: '모음' },
        advanced: { label: '쌍자음', mobileLabel: '쌍자음' },
        compound: { label: '복합모음', mobileLabel: '복합' },
        expressions: { label: '표현 (용언 9종)', mobileLabel: '표현' },
        expressions2: { label: '표현 2 (생활 9종)', mobileLabel: '표현2' },
      },
    },
    stage: {
      itemQuickSelectAria: '항목 빠른 선택',
      playAllButton: '▶ 전체감상',
      playAllTitle: '전체감상',
      stopAllButton: '⏹ 정지',
      stopAllTitle: '전체감상 정지',
      pauseTitle: '일시정지',
      resumeTitle: '계속 감상',
      cardClickToPause: '클릭하면 일시정지돼요!',
      cardClickToClose: '클릭하면 카드를 닫고 걷기로 돌아가요!',
      celebrationComplete: '학습 완료! 참 잘했어요!',
      bgmVolumeGroupAria: 'BGM 음량 3단 조절',
      bgmVolumeLevelTitle: (lvl) => `BGM 음량 ${lvl}단계`,
      bgmOffLabel: '끄기',
      bgmOffTitle: 'BGM 끄기',
      bgmOnTitle: 'BGM 켜기',
      bgmOpenVolumeTitle: 'BGM 음량(1·2·3) / 끄기',
      bgmOpenVolumeAria: 'BGM 음량 및 끄기 열기',
      fullscreenTitle: '전체 화면 (가로 감상)',
      exitFullscreenTitle: '전체 화면 닫기',
    },
    series: {
      1: {
        title: '1. J-자음맨 (ㄱ ~ ㅎ)',
        stageAria: 'J-man 한글 자음 2D 시뮬레이션 무대',
        walkingHint: '하늘의 자음 (ㄱ ~ ㅎ)을 눌러보세요!',
        bgmTitle: '따뜻한 로파이 힐링 배경음악 켜기/끄기',
      },
      2: {
        title: '2. J-모음맨 (ㅏ ~ ㅣ)',
        stageAria: 'J-man 모음 2D 시뮬레이션 무대',
        walkingHint: '하늘의 모음 (ㅏ ~ ㅣ)을 눌러보세요!',
        bgmTitle: '아날로그 2D 레트로 게임 배경음악 켜기/끄기',
      },
      3: {
        title: '3. J-쌍자음맨 (ㄲ ~ ㅉ)',
        stageAria: 'J-man 쌍자음 2D 시뮬레이션 무대',
        walkingHint: '하늘의 쌍자음 (ㄲ ~ ㅉ)을 눌러보세요!',
        bgmTitle: '코믹 배경음악 켜기/끄기',
      },
      4: {
        title: '4. J-복합모음맨 (ㅐ ~ ㅢ)',
        stageAria: 'J-man 복합 모음 2D 시뮬레이션 무대',
        walkingHint: '하늘의 복합 모음 (ㅐ ~ ㅢ)을 눌러보세요!',
        bgmTitle: '배경음악 켜기/끄기',
      },
    },
  },
  en: {
    nav: {
      modeSwitchLabel: 'Switch mode',
      theater: 'Pop!',
      theaterMobile: 'Pop!',
      chant: 'Chant',
      chantMobile: 'Chant',
      print: 'Print',
      selectLanguage: 'Select language',
      familyMenuLabel: 'HAEBOL family apps',
      homeLabel: 'Home',
    },
    footer: {
      tagline: '© J-man한글(haebol.com) | Hangul Land Struggle Battle',
    },
    banner: {
      cta: 'Download Hangul Worksheets',
    },
    hub: {
      loadingStage: 'Loading stage...',
      categoryAriaLabel: 'Unit categories',
      seriesAriaLabel: 'Select unit series',
      allCategory: 'All',
      allCategoryMobile: 'All',
      categories: {
        jamo: 'Consonants & Vowels',
        batchim: 'Final Consonants',
        phonology: 'Sound Changes',
        morphology: 'Conjugation',
        particles: 'Particles',
      },
      categoriesMobile: {
        jamo: 'Jamo',
        batchim: 'Batchim',
        phonology: 'Sound',
        morphology: 'Verbs',
        particles: 'Particles',
      },
      seriesLabels: {
        consonants: { label: 'Basic Consonants', mobileLabel: 'Consonants' },
        vowels: { label: 'Basic Vowels', mobileLabel: 'Vowels' },
        advanced: { label: 'Double Consonants', mobileLabel: 'Doubles' },
        compound: { label: 'Compound Vowels', mobileLabel: 'Compound' },
        expressions: { label: 'Expressions (9 Verbs)', mobileLabel: 'Expr' },
        expressions2: { label: 'Expressions 2 (Daily 9)', mobileLabel: 'Expr 2' },
      },
    },
    stage: {
      itemQuickSelectAria: 'Quick item select',
      playAllButton: '▶ Play All',
      playAllTitle: 'Play All',
      stopAllButton: '⏹ Stop',
      stopAllTitle: 'Stop Play All',
      pauseTitle: 'Pause',
      resumeTitle: 'Resume',
      cardClickToPause: 'Click to pause!',
      cardClickToClose: 'Click to close card and return to walking!',
      celebrationComplete: 'Completed! Great Job!',
      bgmVolumeGroupAria: 'BGM Volume (1-3)',
      bgmVolumeLevelTitle: (lvl) => `BGM Volume Level ${lvl}`,
      bgmOffLabel: 'Off',
      bgmOffTitle: 'Turn off BGM',
      bgmOnTitle: 'Turn on BGM',
      bgmOpenVolumeTitle: 'BGM Volume (1·2·3) / Off',
      bgmOpenVolumeAria: 'Open BGM volume and mute',
      fullscreenTitle: 'Fullscreen Landscape',
      exitFullscreenTitle: 'Exit Fullscreen',
    },
    series: {
      1: {
        title: '1. Basic Consonants (ㄱ ~ ㅎ)',
        stageAria: 'J-man Korean Consonants 2D Stage',
        walkingHint: 'Tap a consonant (ㄱ ~ ㅎ) in the sky!',
        bgmTitle: 'Toggle healing lo-fi BGM',
      },
      2: {
        title: '2. Basic Vowels (ㅏ ~ ㅣ)',
        stageAria: 'J-man Korean Vowels 2D Stage',
        walkingHint: 'Tap a vowel (ㅏ ~ ㅣ) in the sky!',
        bgmTitle: 'Toggle retro game BGM',
      },
      3: {
        title: '3. Double Consonants (ㄲ ~ ㅉ)',
        stageAria: 'J-man Double Consonants 2D Stage',
        walkingHint: 'Tap a double consonant (ㄲ ~ ㅉ) in the sky!',
        bgmTitle: 'Toggle comic BGM',
      },
      4: {
        title: '4. Compound Vowels (ㅐ ~ ㅢ)',
        stageAria: 'J-man Compound Vowels 2D Stage',
        walkingHint: 'Tap a compound vowel (ㅐ ~ ㅢ) in the sky!',
        bgmTitle: 'Toggle BGM',
      },
    },
  },
  vi: {
    nav: {
      modeSwitchLabel: 'Chuyển chế độ',
      theater: 'Bùm!',
      theaterMobile: 'Bùm!',
      chant: 'Hát',
      chantMobile: 'Hát',
      print: 'In',
      selectLanguage: 'Chọn ngôn ngữ',
      familyMenuLabel: 'Ứng dụng HAEBOL',
      homeLabel: 'Trang chủ',
    },
    footer: {
      tagline: '© J-man한글(haebol.com) | Đại Chiến Xứ Sở Hangul',
    },
    banner: {
      cta: 'Tải phiếu học Hangul',
    },
    hub: {
      loadingStage: 'Đang tải sân khấu...',
      categoryAriaLabel: 'Danh mục bài học',
      seriesAriaLabel: 'Chọn bài học',
      allCategory: 'Tất cả',
      allCategoryMobile: 'Tất cả',
      categories: {
        jamo: 'Phụ âm & Nguyên âm',
        batchim: 'Phụ âm cuối',
        phonology: 'Biến âm',
        morphology: 'Chia động từ',
        particles: 'Trợ từ',
      },
      categoriesMobile: {
        jamo: 'Chữ',
        batchim: 'Cuối',
        phonology: 'Biến âm',
        morphology: 'Động từ',
        particles: 'Trợ từ',
      },
      seriesLabels: {
        consonants: { label: 'Phụ âm cơ bản', mobileLabel: 'Phụ âm' },
        vowels: { label: 'Nguyên âm cơ bản', mobileLabel: 'Nguyên âm' },
        advanced: { label: 'Phụ âm đôi', mobileLabel: 'Phụ âm đôi' },
        compound: { label: 'Nguyên âm ghép', mobileLabel: 'Âm ghép' },
        expressions: { label: 'Biểu đạt (9 từ)', mobileLabel: 'Biểu đạt' },
        expressions2: { label: 'Biểu đạt 2 (9 từ)', mobileLabel: 'Biểu đạt 2' },
      },
    },
    stage: {
      itemQuickSelectAria: 'Chọn nhanh mục',
      playAllButton: '▶ Phát hết',
      playAllTitle: 'Phát hết',
      stopAllButton: '⏹ Dừng',
      stopAllTitle: 'Dừng phát hết',
      pauseTitle: 'Tạm dừng',
      resumeTitle: 'Tiếp tục',
      cardClickToPause: 'Nhấn để tạm dừng!',
      cardClickToClose: 'Nhấn để đóng thẻ và quay lại đi bộ!',
      celebrationComplete: 'Hoàn thành! Làm tốt lắm!',
      bgmVolumeGroupAria: 'Âm lượng BGM (1-3)',
      bgmVolumeLevelTitle: (lvl) => `Âm lượng BGM mức ${lvl}`,
      bgmOffLabel: 'Tắt',
      bgmOffTitle: 'Tắt BGM',
      bgmOnTitle: 'Bật BGM',
      bgmOpenVolumeTitle: 'Âm lượng BGM (1·2·3) / Tắt',
      bgmOpenVolumeAria: 'Mở âm lượng và tắt BGM',
      fullscreenTitle: 'Toàn màn hình ngang',
      exitFullscreenTitle: 'Thoát toàn màn hình',
    },
    series: {
      1: {
        title: '1. Phụ âm cơ bản (ㄱ ~ ㅎ)',
        stageAria: 'Sân khấu 2D Phụ âm tiếng Hàn J-man',
        walkingHint: 'Hãy chạm vào phụ âm (ㄱ ~ ㅎ) trên bầu trời!',
        bgmTitle: 'Bật/tắt nhạc nền lo-fi nhẹ nhàng',
      },
      2: {
        title: '2. Nguyên âm cơ bản (ㅏ ~ ㅣ)',
        stageAria: 'Sân khấu 2D Nguyên âm tiếng Hàn J-man',
        walkingHint: 'Hãy chạm vào nguyên âm (ㅏ ~ ㅣ) trên bầu trời!',
        bgmTitle: 'Bật/tắt nhạc nền game retro',
      },
      3: {
        title: '3. Phụ âm đôi (ㄲ ~ ㅉ)',
        stageAria: 'Sân khấu 2D Phụ âm đôi J-man',
        walkingHint: 'Hãy chạm vào phụ âm đôi (ㄲ ~ ㅉ) trên bầu trời!',
        bgmTitle: 'Bật/tắt nhạc nền vui nhộn',
      },
      4: {
        title: '4. Nguyên âm ghép (ㅐ ~ ㅢ)',
        stageAria: 'Sân khấu 2D Nguyên âm ghép J-man',
        walkingHint: 'Hãy chạm vào nguyên âm ghép (ㅐ ~ ㅢ) trên bầu trời!',
        bgmTitle: 'Bật/tắt nhạc nền',
      },
    },
  },
  bn: {
    nav: {
      modeSwitchLabel: 'মোড পরিবর্তন',
      theater: 'পপ!',
      theaterMobile: 'পপ!',
      chant: 'গান',
      chantMobile: 'গান',
      print: 'প্রিন্ট',
      selectLanguage: 'ভাষা নির্বাচন',
      familyMenuLabel: 'HAEBOL অ্যাপ মেনু',
      homeLabel: 'হোম',
    },
    footer: {
      tagline: '© J-man한글(haebol.com) | হাঙ্গুল দেশের মজার যুদ্ধ',
    },
    banner: {
      cta: 'হাঙ্গুল ওয়ার্কশিট ডাউনলোড',
    },
    hub: {
      loadingStage: 'স্টেজ লোড হচ্ছে...',
      categoryAriaLabel: 'পাঠ বিভাগ',
      seriesAriaLabel: 'পাঠ নির্বাচন করুন',
      allCategory: 'সব',
      allCategoryMobile: 'সব',
      categories: {
        jamo: 'ব্যঞ্জন ও স্বরবর্ণ',
        batchim: 'শেষ ব্যঞ্জনবর্ণ',
        phonology: 'ধ্বনি পরিবর্তন',
        morphology: 'ক্রিয়া রূপান্তর',
        particles: 'অব্যয়',
      },
      categoriesMobile: {
        jamo: 'বর্ণ',
        batchim: 'শেষ',
        phonology: 'ধ্বনি',
        morphology: 'ক্রিয়া',
        particles: 'অব্যয়',
      },
      seriesLabels: {
        consonants: { label: 'মৌলিক ব্যঞ্জন', mobileLabel: 'ব্যঞ্জন' },
        vowels: { label: 'মৌলিক স্বর', mobileLabel: 'স্বরবর্ণ' },
        advanced: { label: 'যুগ্ম ব্যঞ্জন', mobileLabel: 'যুগ্ম' },
        compound: { label: 'যৌগিক স্বর', mobileLabel: 'যৌগিক' },
        expressions: { label: 'প্রকাশভঙ্গি (৯টি)', mobileLabel: 'প্রকাশ' },
        expressions2: { label: 'প্রকাশভঙ্গি ২ (৯টি)', mobileLabel: 'প্রকাশ ২' },
      },
    },
    stage: {
      itemQuickSelectAria: 'দ্রুত অক্ষর নির্বাচন',
      playAllButton: '▶ সব দেখুন',
      playAllTitle: 'সব দেখুন',
      stopAllButton: '⏹ থামান',
      stopAllTitle: 'সব দেখা থামান',
      pauseTitle: 'বিরতি',
      resumeTitle: 'চালিয়ে যান',
      cardClickToPause: 'বিরতি দিতে ক্লিক করুন!',
      cardClickToClose: 'কার্ড বন্ধ করে হাঁটায় ফিরতে ক্লিক করুন!',
      celebrationComplete: 'শেখা সম্পূর্ণ! দারুণ হয়েছে!',
      bgmVolumeGroupAria: 'BGM ভলিউম (১-৩)',
      bgmVolumeLevelTitle: (lvl) => `BGM ভলিউম স্তর ${lvl}`,
      bgmOffLabel: 'বন্ধ',
      bgmOffTitle: 'BGM বন্ধ করুন',
      bgmOnTitle: 'BGM চালু করুন',
      bgmOpenVolumeTitle: 'BGM ভলিউম (১·২·৩) / বন্ধ',
      bgmOpenVolumeAria: 'BGM ভলিউম ও মিউট খুলুন',
      fullscreenTitle: 'পূর্ণ পর্দা (আড়াআড়ি)',
      exitFullscreenTitle: 'পূর্ণ পর্দা বন্ধ করুন',
    },
    series: {
      1: {
        title: '1. মৌলিক ব্যঞ্জনবর্ণ (ㄱ ~ ㅎ)',
        stageAria: 'জে-ম্যান কোরিয়ান ব্যঞ্জনবর্ণ ২ডি স্টেজ',
        walkingHint: 'আকাশের ব্যঞ্জনবর্ণে (ㄱ ~ ㅎ) ট্যাপ করুন!',
        bgmTitle: 'হিলিং লো-ফাই BGM চালু/বন্ধ করুন',
      },
      2: {
        title: '2. মৌলিক স্বরবর্ণ (ㅏ ~ ㅣ)',
        stageAria: 'জে-ম্যান কোরিয়ান স্বরবর্ণ ২ডি স্টেজ',
        walkingHint: 'আকাশের স্বরবর্ণে (ㅏ ~ ㅣ) ট্যাপ করুন!',
        bgmTitle: 'রেট্রো গেম BGM চালু/বন্ধ করুন',
      },
      3: {
        title: '3. যুগ্ম ব্যঞ্জনবর্ণ (ㄲ ~ ㅉ)',
        stageAria: 'জে-ম্যান যুগ্ম ব্যঞ্জনবর্ণ ২ডি স্টেজ',
        walkingHint: 'আকাশের যুগ্ম ব্যঞ্জনবর্ণে (ㄲ ~ ㅉ) ট্যাপ করুন!',
        bgmTitle: 'কমিক BGM চালু/বন্ধ করুন',
      },
      4: {
        title: '4. যৌগিক স্বরবর্ণ (ㅐ ~ ㅢ)',
        stageAria: 'জে-ম্যান যৌগিক স্বরবর্ণ ২ডি স্টেজ',
        walkingHint: 'আকাশের যৌগিক স্বরবর্ণে (ㅐ ~ ㅢ) ট্যাপ করুন!',
        bgmTitle: 'BGM চালু/বন্ধ করুন',
      },
    },
  },
};

function normalizeLang(raw?: string | null): UiLang | null {
  if (!raw) return null;
  const cleaned = raw.trim().toLowerCase();
  if (cleaned === 'ko' || cleaned.startsWith('ko-')) return 'ko';
  if (cleaned === 'en' || cleaned.startsWith('en-')) return 'en';
  if (cleaned === 'vi' || cleaned.startsWith('vi-')) return 'vi';
  if (cleaned === 'bn' || cleaned.startsWith('bn-')) return 'bn';
  return null;
}

function readLangCookie(): UiLang | null {
  if (typeof document === 'undefined') return null;
  try {
    const parts = document.cookie.split(';');
    for (const part of parts) {
      const eqIdx = part.indexOf('=');
      if (eqIdx === -1) continue;
      const name = part.slice(0, eqIdx).trim();
      if (name === HAEBOL_LANG_KEY) {
        const val = decodeURIComponent(part.slice(eqIdx + 1).trim());
        const matched = normalizeLang(val);
        if (matched) return matched;
      }
    }
  } catch {
    // Ignore malformed cookie strings
  }
  return null;
}

function writeLangPersistence(lang: UiLang): void {
  if (typeof document !== 'undefined') {
    const hostname = typeof window !== 'undefined' ? window.location.hostname : '';
    const isHaebolDomain = hostname === 'haebol.com' || hostname.endsWith('.haebol.com');
    document.cookie = `${HAEBOL_LANG_KEY}=${lang}; domain=.haebol.com; path=/; max-age=31536000; SameSite=Lax`;
    if (!isHaebolDomain) {
      document.cookie = `${HAEBOL_LANG_KEY}=${lang}; path=/; max-age=31536000; SameSite=Lax`;
    }
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(HAEBOL_LANG_KEY, lang);
    } catch {
      // Ignore storage restrictions
    }
  }
}

function detectInitialLang(): UiLang {
  if (typeof window === 'undefined') return 'ko';

  // 1. URL ?lang=
  try {
    const urlLang = normalizeLang(new URLSearchParams(window.location.search).get('lang'));
    if (urlLang) return urlLang;
  } catch {
    // Ignore URL errors
  }

  // 2. haebol_lang cookie
  const cookieLang = readLangCookie();
  if (cookieLang) return cookieLang;

  // 3. localStorage
  try {
    const storageLang = normalizeLang(window.localStorage.getItem(HAEBOL_LANG_KEY));
    if (storageLang) return storageLang;
  } catch {
    // Ignore storage restrictions
  }

  // 4. Browser language
  if (typeof navigator !== 'undefined') {
    if (Array.isArray(navigator.languages)) {
      for (const candidate of navigator.languages) {
        const matched = normalizeLang(candidate);
        if (matched) return matched;
      }
    }
    const navMatched = normalizeLang(navigator.language);
    if (navMatched) return navMatched;
  }

  return 'ko';
}

interface I18nContextValue {
  lang: UiLang;
  setLang: (next: UiLang) => void;
  t: UiTranslations;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<UiLang>(detectInitialLang);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const setLang = useCallback((next: UiLang) => {
    setLangState(next);
    writeLangPersistence(next);
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang,
      t: TRANSLATIONS[lang],
    }),
    [lang, setLang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return ctx;
}
