import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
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

const ConsonantWorksheetView = lazy(() =>
  import('./components/ConsonantWorksheetView').then((m) => ({
    default: m.ConsonantWorksheetView,
  }))
);
const VowelWorksheetView = lazy(() =>
  import('./components/VowelWorksheetView').then((m) => ({
    default: m.VowelWorksheetView,
  }))
);
const DoubleConsonantWorksheetView = lazy(() =>
  import('./components/DoubleConsonantWorksheetView').then((m) => ({
    default: m.DoubleConsonantWorksheetView,
  }))
);
const CompoundVowelWorksheetView = lazy(() =>
  import('./components/CompoundVowelWorksheetView').then((m) => ({
    default: m.CompoundVowelWorksheetView,
  }))
);
const BatchimWorksheetView = lazy(() =>
  import('./components/BatchimWorksheetView').then((m) => ({
    default: m.BatchimWorksheetView,
  }))
);
const Batchim2WorksheetView = lazy(() =>
  import('./components/Batchim2WorksheetView').then((m) => ({
    default: m.Batchim2WorksheetView,
  }))
);
const DoubleBatchimWorksheetView = lazy(() =>
  import('./components/DoubleBatchimWorksheetView').then((m) => ({
    default: m.DoubleBatchimWorksheetView,
  }))
);
const Phonology1WorksheetView = lazy(() =>
  import('./components/Phonology1WorksheetView').then((m) => ({
    default: m.Phonology1WorksheetView,
  }))
);
const Phonology2WorksheetView = lazy(() =>
  import('./components/Phonology2WorksheetView').then((m) => ({
    default: m.Phonology2WorksheetView,
  }))
);
const AdditionWorksheetView = lazy(() =>
  import('./components/AdditionWorksheetView').then((m) => ({
    default: m.AdditionWorksheetView,
  }))
);
const RegularWorksheetView = lazy(() =>
  import('./components/RegularWorksheetView').then((m) => ({
    default: m.RegularWorksheetView,
  }))
);
const IrregularWorksheetView = lazy(() =>
  import('./components/IrregularWorksheetView').then((m) => ({
    default: m.IrregularWorksheetView,
  }))
);
const ParticleWorksheetView = lazy(() =>
  import('./components/ParticleWorksheetView').then((m) => ({
    default: m.ParticleWorksheetView,
  }))
);
const ExpressionWorksheetView = lazy(() =>
  import('./components/ExpressionWorksheetView').then((m) => ({
    default: m.ExpressionWorksheetView,
  }))
);
const Expression2WorksheetView = lazy(() =>
  import('./components/Expression2WorksheetView').then((m) => ({
    default: m.Expression2WorksheetView,
  }))
);
import {
  AppMode,
  isCategoryPublic,
  isSeriesPublic,
  MainCategory,
  SeriesId,
  TeacherSubTab,
} from './constants/seriesCatalog';

type AdminAuthGateState = 'idle' | 'loading' | 'unconfigured' | 'cf_env_missing' | 'locked' | 'error';

const AppContent: React.FC = () => {
  const [appMode, setAppMode] = useState<AppMode>('theater');
  const [activeCategory, setActiveCategory] = useState<MainCategory>('jamo');
  const [activeSeries, setActiveSeries] = useState<SeriesId>('consonants');
  const [teacherSubTab, setTeacherSubTab] = useState<TeacherSubTab>('admin');
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [authEnvManaged, setAuthEnvManaged] = useState<boolean>(false);
  const [authGateState, setAuthGateState] = useState<AdminAuthGateState>('idle');
  const [authSubmitting, setAuthSubmitting] = useState<boolean>(false);

  // Inline server-backed passcode & first-run claim state
  const [pwInput, setPwInput] = useState('');
  const [claimConfirmInput, setClaimConfirmInput] = useState('');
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

  const [openWorksheetSeries, setOpenWorksheetSeries] = useState<SeriesId | null>(null);

  useEffect(() => {
    if (appMode !== 'teacher') return;
    let cancelled = false;
    const syncAuthStatus = async () => {
      if (!adminToken) {
        setAuthGateState('loading');
      }
      try {
        const res = await fetch('/api/admin/auth/status', {
          headers: adminToken ? { Authorization: `Bearer ${adminToken}` } : undefined,
        });
        if (!res.ok) throw new Error('status_failed');
        const data = (await res.json()) as {
          configured: boolean;
          envManaged: boolean;
          cfManagedNotice?: boolean;
          authenticated: boolean;
        };
        if (cancelled) return;
        setAuthEnvManaged(Boolean(data.envManaged));
        if (data.authenticated && adminToken) {
          setAuthGateState('idle');
          return;
        }
        if (adminToken && !data.authenticated) {
          setAdminToken(null);
        }
        if (data.cfManagedNotice) {
          setAuthGateState('cf_env_missing');
        } else {
          setAuthGateState(data.configured ? 'locked' : 'unconfigured');
        }
        window.setTimeout(() => pwInputRef.current?.focus(), 40);
      } catch {
        if (!cancelled) {
          setAuthGateState('error');
          setPwError('서버 인증 상태를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.');
        }
      }
    };
    void syncAuthStatus();
    return () => {
      cancelled = true;
    };
  }, [appMode, adminToken]);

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
    setClaimConfirmInput('');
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

  const handleSubmitPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authSubmitting) return;
    const trimmed = pwInput.trim();
    if (!trimmed) {
      setPwError('비밀번호를 입력해 주세요.');
      pwInputRef.current?.focus();
      return;
    }

    setAuthSubmitting(true);
    setPwError('');
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: trimmed }),
      });
      const data = (await res.json()) as { token?: string; envManaged?: boolean; error?: string; code?: string };
      if (!res.ok || !data.token) {
        if (data.code === 'NOT_CONFIGURED') {
          setAuthGateState('unconfigured');
          setPwInput('');
          setClaimConfirmInput('');
        }
        setPwError(data.error || '비밀번호가 올바르지 않습니다.');
        pwInputRef.current?.focus();
        pwInputRef.current?.select();
        return;
      }
      playCutePop();
      setAuthEnvManaged(Boolean(data.envManaged));
      setAdminToken(data.token);
      setAuthGateState('idle');
      setPwInput('');
      setPwError('');
    } catch {
      setPwError('서버와 통신하지 못했습니다. 다시 시도해 주세요.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleClaimInitialPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authSubmitting) return;
    const next = pwInput.trim();
    if (next.length < 4) {
      setPwError('비밀번호는 최소 4자 이상으로 설정해 주세요.');
      pwInputRef.current?.focus();
      return;
    }
    if (next !== claimConfirmInput.trim()) {
      setPwError('비밀번호 확인이 일치하지 않습니다.');
      return;
    }

    setAuthSubmitting(true);
    setPwError('');
    try {
      const res = await fetch('/api/admin/auth/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: next }),
      });
      const data = (await res.json()) as { token?: string; envManaged?: boolean; error?: string; code?: string };
      if (!res.ok || !data.token) {
        if (data.code === 'ALREADY_CONFIGURED') {
          setAuthGateState('locked');
          setPwInput('');
          setClaimConfirmInput('');
        }
        setPwError(data.error || '초기 비밀번호 설정에 실패했습니다.');
        return;
      }
      playCutePop();
      setAuthEnvManaged(Boolean(data.envManaged));
      setAdminToken(data.token);
      setAuthGateState('idle');
      setPwInput('');
      setClaimConfirmInput('');
      setPwError('');
    } catch {
      setPwError('서버와 통신하지 못했습니다. 다시 시도해 주세요.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLockTeacher = () => {
    const tokenToRevoke = adminToken;
    setAdminToken(null);
    setAuthGateState('locked');
    setPwInput('');
    setClaimConfirmInput('');
    setPwError('');
    setAppMode('theater');
    if (tokenToRevoke) {
      void fetch('/api/admin/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${tokenToRevoke}` },
      }).catch(() => {});
    }
  };

  if (openWorksheetSeries !== null) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen w-full bg-slate-100 flex items-center justify-center text-sm font-bold text-slate-700">
            컬러 학습지 불러오는 중...
          </div>
        }
      >
        {openWorksheetSeries === 'consonants' ? (
          <ConsonantWorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : openWorksheetSeries === 'vowels' ? (
          <VowelWorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : openWorksheetSeries === 'advanced' ? (
          <DoubleConsonantWorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : openWorksheetSeries === 'compound' ? (
          <CompoundVowelWorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : openWorksheetSeries === 'batchim' ? (
          <BatchimWorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : openWorksheetSeries === 'batchim2' ? (
          <Batchim2WorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : openWorksheetSeries === 'doubleBatchim1' ||
          openWorksheetSeries === 'doubleBatchim2' ? (
          <DoubleBatchimWorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : openWorksheetSeries === 'phonology' ? (
          <Phonology1WorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : openWorksheetSeries === 'phonology2' ? (
          <Phonology2WorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : openWorksheetSeries === 'addition' ? (
          <AdditionWorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : openWorksheetSeries === 'regular' ? (
          <RegularWorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : openWorksheetSeries === 'irregular' ? (
          <IrregularWorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : openWorksheetSeries === 'expressions' ? (
          <ExpressionWorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : openWorksheetSeries === 'expressions2' ? (
          <Expression2WorksheetView onClose={() => setOpenWorksheetSeries(null)} />
        ) : (
          <ParticleWorksheetView
            initialUnit={openWorksheetSeries}
            onClose={() => setOpenWorksheetSeries(null)}
          />
        )}
      </Suspense>
    );
  }

  // Full-Screen Admin Mode (Popup removed -> full browser width 3-column Admin workspace)
  if (appMode === 'teacher') {
    if (!adminToken) {
      return (
        <div className="min-h-screen w-full bg-white text-slate-900 flex flex-col font-body">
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
            {authGateState === 'loading' || authGateState === 'idle' ? (
              <div className="w-full max-w-[360px] bg-white border-2 border-slate-900 p-6 text-center text-xs font-bold text-slate-600">
                서버 인증 상태 확인 중...
              </div>
            ) : authGateState === 'cf_env_missing' ? (
              <div className="w-full max-w-[400px] bg-white border-2 border-slate-900 p-6 flex flex-col gap-3">
                <h2 className="font-game text-xl text-slate-900 font-normal">
                  Cloudflare Pages 비밀번호 설정 필요
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Cloudflare Pages 대시보드의{' '}
                  <strong className="text-slate-900">Settings → Variables and Secrets</strong>에{' '}
                  <code className="px-1 bg-slate-100 border border-slate-300 font-bold">
                    ADMIN_PASSCODE
                  </code>{' '}
                  변수를 추가하고 재배포하면, 모든 기기에서 해당 비밀번호로만 관리자 화면이 열립니다.
                </p>
                <div className="flex items-center justify-end pt-1">
                  <button
                    type="button"
                    onClick={handleExitToLearner}
                    className="px-3.5 py-1.5 text-xs font-bold border-2 border-slate-900 bg-white text-slate-900 hover:bg-slate-50 cursor-pointer"
                  >
                    학습자 화면으로
                  </button>
                </div>
              </div>
            ) : authGateState === 'unconfigured' ? (
              <form
                onSubmit={handleClaimInitialPassword}
                className="w-full max-w-[380px] bg-white border-2 border-slate-900 p-6 flex flex-col gap-3"
              >
                <h2 className="font-game text-xl text-slate-900 font-normal">
                  최초 관리자 비밀번호 설정
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  보안을 위해 기본 비밀번호(1234/0000)는 제거되었습니다. 지금 설정한 비밀번호가
                  서버에 고정 저장되며, 이후 모든 컴퓨터·기기에서 이 비밀번호로만 열립니다.
                </p>
                <input
                  ref={pwInputRef}
                  type="password"
                  value={pwInput}
                  onChange={(e) => {
                    setPwInput(e.target.value);
                    if (pwError) setPwError('');
                  }}
                  placeholder="새 비밀번호 (4자 이상)"
                  className="w-full px-3 py-2 text-sm border-2 border-slate-900 bg-white text-slate-900 focus:outline-none focus:border-[#DC2626]"
                />
                <input
                  type="password"
                  value={claimConfirmInput}
                  onChange={(e) => {
                    setClaimConfirmInput(e.target.value);
                    if (pwError) setPwError('');
                  }}
                  placeholder="새 비밀번호 확인"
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
                    disabled={authSubmitting}
                    className="px-4 py-1.5 text-xs font-bold bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-60 text-white border-2 border-slate-900 cursor-pointer"
                  >
                    {authSubmitting ? '저장 중...' : '비밀번호 고정 저장'}
                  </button>
                </div>
              </form>
            ) : (
              <form
                onSubmit={handleSubmitPassword}
                className="w-full max-w-[360px] bg-white border-2 border-slate-900 p-6 flex flex-col gap-3"
              >
                <h2 className="font-game text-xl text-slate-900 font-normal">관리자 잠금 해제</h2>
                <p className="text-xs text-slate-600">
                  서버에 저장된 관리자 비밀번호를 입력하면 모든 기기에서 관리자 화면으로 이동합니다.
                </p>
                <input
                  ref={pwInputRef}
                  type="password"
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
                    disabled={authSubmitting}
                    className="px-4 py-1.5 text-xs font-bold bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-60 text-white border-2 border-slate-900 cursor-pointer"
                  >
                    {authSubmitting ? '확인 중...' : '확인'}
                  </button>
                </div>
              </form>
            )}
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
        onOpenConsonantWorksheet={() => setOpenWorksheetSeries(activeSeries)}
        adminToken={adminToken}
        authEnvManaged={authEnvManaged}
        onAdminTokenUpdated={setAdminToken}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-body">
      {/* Row 1 Twin Global Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 print:hidden">
        <div className="max-w-[1200px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-1 sm:gap-4">
          <div className="inline-flex items-center gap-1 sm:gap-2 shrink-0">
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
              className="font-game text-[17px] sm:text-2xl tracking-tight text-slate-900 whitespace-nowrap font-normal select-none cursor-pointer touch-manipulation bg-transparent border-0 p-0 text-left focus:outline-none"
            >
              J-man한글
            </button>
            <a
              href={`https://haebol.com?lang=${encodeURIComponent(lang)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="haebol.com"
              title="haebol.com"
              className="inline-flex items-center shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <RedShoesJollamanLogoSvg className="h-7 sm:h-9 w-auto object-contain shrink-0" />
            </a>
          </div>

          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
            <nav className="flex items-center gap-0.5 sm:gap-2" aria-label={t.nav.modeSwitchLabel}>
              <button
                onClick={() => handleSelectAppMode('theater')}
                className={`px-1 sm:px-3 py-1.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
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
                className="px-1 sm:px-3 py-1.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 border-b-2 text-slate-300 border-transparent cursor-not-allowed"
              >
                <span className="sm:hidden">{t.nav.chantMobile}</span>
                <span className="hidden sm:inline">{t.nav.chant}</span>
              </button>
            </nav>

            <span className="h-4 w-px bg-slate-200 mx-0 sm:mx-0.5 shrink-0" aria-hidden="true" />

            <button
              type="button"
              disabled
              aria-disabled="true"
              aria-label={t.nav.print}
              className="px-1.5 sm:px-3.5 py-1.5 text-xs font-bold border-2 inline-flex items-center justify-center transition-colors whitespace-nowrap shrink-0 bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
            >
              <span>{t.nav.print}</span>
            </button>

            <LanguageDropdown />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pb-12 bg-white flex-1">
        <div className="max-w-[1200px] w-full mx-auto px-3 sm:px-6 pt-4 flex flex-col justify-start">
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
          <HaebolPromoBanner />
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

