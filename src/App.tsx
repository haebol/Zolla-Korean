import React, { useEffect, useRef, useState } from 'react';
import { JollamanArcadeHub } from './components/JollamanArcadeHub';
import { ShortsStudioProvider, useShortsStudio } from './context/ShortsStudioContext';
import { ChantStudioProvider } from './context/ChantStudioContext';
import { AdminCatalogProvider, useAdminCatalog } from './context/AdminCatalogContext';
import { notifyUserBgmActivity, playCutePop } from './utils/audio';
import { RedShoesJollamanLogoSvg } from './components/RedShoesJollamanLogoSvg';
import { I18nProvider, useI18n } from './context/I18nContext';
import { LanguageDropdown } from './components/LanguageDropdown';
import { HaebolFamilyFooter } from './components/HaebolFamilyFooter';
import { HaebolFamilyMenu } from './components/HaebolFamilyMenu';
import { HaebolPromoBanner } from './components/HaebolPromoBanner';
import {
  AppMode,
  isCategoryPublic,
  isSeriesPublic,
  MainCategory,
  SeriesId,
  TeacherSubTab,
} from './constants/seriesCatalog';

const TEACHER_LOCKED_STORAGE_KEY = 'haebol_admin_explicit_lock';
export const TEACHER_PASSWORD_STORAGE_KEY = 'haebol_teacher_password';
const DEFAULT_TEACHER_PASSWORD = '1234';

export function getTeacherPassword(): string {
  try {
    const saved = window.localStorage.getItem(TEACHER_PASSWORD_STORAGE_KEY);
    if (saved && saved.length > 0) return saved;
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_TEACHER_PASSWORD;
}

const AppContent: React.FC = () => {
  const [appMode, setAppMode] = useState<AppMode>('theater');
  const [activeCategory, setActiveCategory] = useState<MainCategory>('jamo');
  const [activeSeries, setActiveSeries] = useState<SeriesId>('consonants');
  const [teacherSubTab, setTeacherSubTab] = useState<TeacherSubTab>('admin');
  const [adminLocked, setAdminLocked] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(TEACHER_LOCKED_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  // Inline full-screen password gate state (used only if teacher explicitly locked Admin mode)
  const [pwInput, setPwInput] = useState('');
  const [pwError, setPwError] = useState('');
  const pwInputRef = useRef<HTMLInputElement | null>(null);
  const lastBrandTapRef = useRef<number>(0);
  const singleClickTimerRef = useRef<number | null>(null);

  const { setStudioOpen, setShortsAspect, setCleanRecordMode, setRangeMode } = useShortsStudio();
  const { orderedSeries } = useAdminCatalog();
  const { lang, t } = useI18n();

  // Keep ShortsStudioContext synced cleanly: studio mode active only inside Shorts/Chant studios (not 3-col preview)
  useEffect(() => {
    if (appMode === 'teacher' && teacherSubTab !== 'admin') {
      setStudioOpen(true);
    } else {
      setStudioOpen(false);
      setShortsAspect(false);
      setCleanRecordMode(false);
    }
  }, [appMode, teacherSubTab, setStudioOpen, setShortsAspect, setCleanRecordMode]);

  // Ensure learner view only renders released mode, category, and series
  useEffect(() => {
    if (appMode === 'teacher') return;
    if (appMode === 'chant') {
      setAppMode('theater');
    }
    if (!isCategoryPublic(activeCategory)) {
      setActiveCategory('jamo');
    }
    if (!isSeriesPublic(activeSeries)) {
      const firstPublic = orderedSeries.find((s) => isSeriesPublic(s.id));
      if (firstPublic) {
        setActiveSeries(firstPublic.id);
        if (activeCategory !== 'all' && firstPublic.category !== activeCategory) {
          setActiveCategory(firstPublic.category);
        }
      }
    }
  }, [appMode, activeSeries, activeCategory, orderedSeries]);

  useEffect(() => {
    if (appMode === 'teacher' && adminLocked) {
      window.setTimeout(() => pwInputRef.current?.focus(), 40);
    }
  }, [appMode, adminLocked]);

  useEffect(() => {
    const onUserActivity = () => {
      notifyUserBgmActivity();
    };
    window.addEventListener('pointerdown', onUserActivity, { passive: true });
    window.addEventListener('keydown', onUserActivity, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onUserActivity);
      window.removeEventListener('keydown', onUserActivity);
      if (singleClickTimerRef.current !== null) {
        window.clearTimeout(singleClickTimerRef.current);
      }
    };
  }, []);

  const handleSelectCategory = (cat: MainCategory) => {
    if (appMode !== 'teacher' && !isCategoryPublic(cat)) return;
    playCutePop();
    setActiveCategory(cat);
    const inCategory =
      cat === 'all' ? orderedSeries : orderedSeries.filter((s) => s.category === cat);
    const currentInCat = inCategory.find((s) => s.id === activeSeries);
    if (!currentInCat || (appMode !== 'teacher' && !isSeriesPublic(activeSeries))) {
      const firstAvailable =
        appMode === 'teacher'
          ? inCategory[0]
          : inCategory.find((s) => isSeriesPublic(s.id)) ?? inCategory[0];
      if (firstAvailable) setActiveSeries(firstAvailable.id);
    }
  };

  const handleSelectAppMode = (mode: AppMode) => {
    if (mode === 'chant') return;
    playCutePop();
    setAppMode(mode);
  };

  const handleEnterAdminMode = () => {
    playCutePop();
    setPwInput('');
    setPwError('');
    setTeacherSubTab('admin');
    setAppMode('teacher');
  };

  const handleExitToLearner = () => {
    playCutePop();
    setRangeMode('all');
    if (!isCategoryPublic(activeCategory)) {
      setActiveCategory('jamo');
    }
    if (!isSeriesPublic(activeSeries)) {
      const firstPublic = orderedSeries.find((s) => isSeriesPublic(s.id));
      if (firstPublic) {
        setActiveSeries(firstPublic.id);
        setActiveCategory(firstPublic.category);
      }
    }
    setAppMode('theater');
  };

  // Single click on title reloads the page; double-click/double-tap opens Admin mode
  const handleBrandClick = () => {
    const now = Date.now();
    if (now - lastBrandTapRef.current < 320) {
      lastBrandTapRef.current = 0;
      if (singleClickTimerRef.current !== null) {
        window.clearTimeout(singleClickTimerRef.current);
        singleClickTimerRef.current = null;
      }
      handleEnterAdminMode();
      return;
    }

    lastBrandTapRef.current = now;
    if (singleClickTimerRef.current !== null) {
      window.clearTimeout(singleClickTimerRef.current);
    }
    singleClickTimerRef.current = window.setTimeout(() => {
      singleClickTimerRef.current = null;
      lastBrandTapRef.current = 0;
      window.location.reload();
    }, 240);
  };

  const handleBrandDoubleClick = () => {
    lastBrandTapRef.current = 0;
    if (singleClickTimerRef.current !== null) {
      window.clearTimeout(singleClickTimerRef.current);
      singleClickTimerRef.current = null;
    }
    handleEnterAdminMode();
  };

  const handleSubmitPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (pwInput.trim() === getTeacherPassword()) {
      playCutePop();
      try {
        window.sessionStorage.removeItem(TEACHER_LOCKED_STORAGE_KEY);
      } catch {
        // Ignore storage restrictions
      }
      setAdminLocked(false);
      setPwInput('');
      setPwError('');
    } else {
      setPwError('비밀번호가 올바르지 않습니다.');
      pwInputRef.current?.focus();
      pwInputRef.current?.select();
    }
  };

  const handleLockTeacher = () => {
    try {
      window.sessionStorage.setItem(TEACHER_LOCKED_STORAGE_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    setAdminLocked(true);
    setAppMode('theater');
  };

  // Full-Screen Admin Mode (Popup removed -> full browser width 3-column Admin workspace)
  if (appMode === 'teacher') {
    if (adminLocked) {
      return (
        <div className="min-h-screen w-full bg-slate-100 text-slate-900 flex flex-col font-body">
          <header className="bg-white border-b-2 border-slate-900 px-4 sm:px-6 h-16 flex items-center justify-between">
            <span className="font-game text-xl sm:text-2xl tracking-tight text-slate-900">
              J-man한글 관리자
            </span>
            <button
              type="button"
              onClick={handleExitToLearner}
              className="px-3 py-1.5 text-xs font-bold bg-slate-900 text-white border-2 border-slate-900 cursor-pointer hover:bg-slate-800"
            >
              ← 학습자 화면으로 돌아가기
            </button>
          </header>
          <div className="flex-1 flex items-center justify-center p-4">
            <form
              onSubmit={handleSubmitPassword}
              className="w-full max-w-[360px] bg-white border-2 border-slate-900 p-6 flex flex-col gap-3"
            >
              <h2 className="font-game text-xl text-slate-900 font-normal">관리자 잠금 해제</h2>
              <p className="text-xs text-slate-600">
                비밀번호를 입력하면 전체 화면 3단 관리자 화면으로 이동합니다.
              </p>
              <input
                ref={pwInputRef}
                type="password"
                inputMode="numeric"
                value={pwInput}
                onChange={(e) => {
                  setPwInput(e.target.value);
                  if (pwError) setPwError('');
                }}
                placeholder="비밀번호 입력"
                className="w-full px-3 py-2 text-sm border-2 border-slate-900 bg-white text-slate-900 focus:outline-none focus:border-[#DC2626]"
              />
              {pwError && (
                <p className="text-xs font-bold text-[#DC2626]" role="alert">
                  {pwError}
                </p>
              )}
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleExitToLearner}
                  className="px-3.5 py-1.5 text-xs font-bold border-2 border-slate-900 bg-white text-slate-900 hover:bg-slate-50 cursor-pointer"
                >
                  학습자 화면
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-bold bg-[#DC2626] hover:bg-[#B91C1C] text-white border-2 border-slate-900 cursor-pointer"
                >
                  확인
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    return (
      <JollamanArcadeHub
        appMode="teacher"
        category={activeCategory}
        activeSeries={activeSeries}
        onSelectSeries={setActiveSeries}
        onSelectCategory={handleSelectCategory}
        teacherSubTab={teacherSubTab}
        onSelectTeacherSubTab={setTeacherSubTab}
        onExitAdmin={handleExitToLearner}
        onLockTeacher={handleLockTeacher}
        audioEnabled={true}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#EFF4FA] text-slate-900 flex flex-col">
      {/* Row 1 Twin Global Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 print:hidden">
        <div className="max-w-[min(100%,968px,calc(72dvh*16/9+88px))] mx-auto px-3 sm:px-6 h-13 sm:h-14 flex items-center justify-between gap-1 sm:gap-3">
          <div className="inline-flex items-center gap-1 sm:gap-1.5 shrink-0">
            <HaebolFamilyMenu
              currentSiteId="jk"
              lang={lang}
              menuLabel={t.nav.familyMenuLabel}
              homeLabel={t.nav.homeLabel}
            />
            <button
              type="button"
              onClick={handleBrandClick}
              onDoubleClick={handleBrandDoubleClick}
              className="font-game text-[15px] sm:text-xl tracking-tight text-slate-900 whitespace-nowrap font-normal select-none cursor-pointer touch-manipulation bg-transparent border-0 p-0 text-left focus:outline-none"
            >
              J-man한글
            </button>
            <a
              href={`https://haebol.com?lang=${encodeURIComponent(lang)}`}
              aria-label="haebol.com"
              title="haebol.com"
              className="inline-flex items-center shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <RedShoesJollamanLogoSvg className="h-6 sm:h-7 w-auto object-contain shrink-0" />
            </a>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <nav className="flex items-center gap-0.5 sm:gap-1.5" aria-label={t.nav.modeSwitchLabel}>
              <button
                onClick={() => handleSelectAppMode('theater')}
                className={`px-1 sm:px-2.5 py-1 text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                  appMode === 'theater'
                    ? 'text-[#DC2626] border-[#DC2626]'
                    : 'text-slate-600 border-transparent hover:text-slate-900'
                }`}
              >
                <span className="sm:hidden">{t.nav.theaterMobile}</span>
                <span className="hidden sm:inline">{t.nav.theater}</span>
              </button>
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="px-1 sm:px-2.5 py-1 text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap shrink-0 border-b-2 text-slate-300 border-transparent cursor-not-allowed"
              >
                <span className="sm:hidden">{t.nav.chantMobile}</span>
                <span className="hidden sm:inline">{t.nav.chant}</span>
              </button>
            </nav>

            <span className="h-3.5 w-px bg-slate-200 mx-0 sm:mx-0.5 shrink-0" aria-hidden="true" />

            <button
              type="button"
              disabled
              aria-disabled="true"
              aria-label={t.nav.print}
              className="px-1.5 sm:px-2.5 py-1 text-[11px] font-bold border inline-flex items-center justify-center transition-colors whitespace-nowrap shrink-0 bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
            >
              <span>{t.nav.print}</span>
            </button>

            <LanguageDropdown />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pb-10 bg-[#EFF4FA] flex-1">
        <div className="max-w-[min(100%,968px,calc(72dvh*16/9+88px))] w-full mx-auto px-3 sm:px-6 pt-3 flex flex-col justify-start">
          <JollamanArcadeHub
            appMode={appMode}
            category={activeCategory}
            activeSeries={activeSeries}
            onSelectSeries={setActiveSeries}
            onSelectCategory={handleSelectCategory}
            teacherSubTab={teacherSubTab}
            onSelectTeacherSubTab={setTeacherSubTab}
            onExitAdmin={handleExitToLearner}
            onLockTeacher={handleLockTeacher}
            audioEnabled={true}
          />
          <HaebolPromoBanner
            ctaLabel={t.banner.cta}
            lang={lang}
          />
        </div>
      </main>

      {/* Unified 5-Site Circular Footer */}
      <HaebolFamilyFooter
        currentSiteId="jk"
        lang={lang}
        tagline={t.footer.tagline}
        mobileContent={t.footer.tagline}
        homeLabel={t.nav.homeLabel}
        onDoubleClick={handleBrandDoubleClick}
      />
    </div>
  );
};

export default function App() {
  return (
    <I18nProvider>
      <AdminCatalogProvider>
        <ShortsStudioProvider>
          <ChantStudioProvider>
            <AppContent />
          </ChantStudioProvider>
        </ShortsStudioProvider>
      </AdminCatalogProvider>
    </I18nProvider>
  );
}

