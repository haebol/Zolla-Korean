import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { cancelKoreanSpeech, playCutePop } from '../utils/audio';
import { startMathMarioBgm, stopMathMarioBgm } from '../utils/mathMarioBgm';
import {
  isSeriesPublic,
  MainCategory,
  SeriesId,
  TeacherSubTab,
} from '../constants/seriesCatalog';
import { useAdminCatalog } from '../context/AdminCatalogContext';
import { useShortsStudio } from '../context/ShortsStudioContext';
import { getStandaloneAppUrl } from '../utils/appUrl';
import { LanguageDropdown } from './LanguageDropdown';

const AdminBlogStudio = lazy(() =>
  import('./AdminBlogStudio').then((m) => ({ default: m.AdminBlogStudio }))
);

interface AdminWorkspaceProps {
  activeCategory: MainCategory;
  activeSeries: SeriesId;
  stageWalkKey?: number;
  onSelectSeries: (id: SeriesId) => void;
  onSelectCategory: (cat: MainCategory, autoSelectFirst?: boolean) => void;
  teacherSubTab: TeacherSubTab;
  onSelectTeacherSubTab: (tab: TeacherSubTab) => void;
  onExitToLearner: () => void;
  onLockTeacher: () => void;
  audioEnabled: boolean;
  renderSimulationForSeries: (seriesId: SeriesId, audioEnabled: boolean) => React.ReactNode;
  renderChantViewer: (seriesId: SeriesId, audioEnabled: boolean) => React.ReactNode;
  renderShortsStudioToolbar: (unitControls?: {
    activeSeries: SeriesId;
    orderedSeries: ReturnType<typeof useAdminCatalog>['orderedSeries'];
    categoryLabels: Record<MainCategory, string>;
    onSelectUnit: (seriesId: SeriesId, category: Exclude<MainCategory, 'all'>) => void;
  }) => React.ReactNode;
  renderChantStudio: (audioEnabled: boolean) => React.ReactNode;
  onOpenConsonantWorksheet?: () => void;
  adminToken?: string | null;
  authEnvManaged?: boolean;
  onAdminTokenUpdated?: (token: string) => void;
}

const CATEGORY_LABELS: Record<MainCategory, string> = {
  all: '전체',
  jamo: '자음모음',
  batchim: '받침',
  phonology: '음운변동',
  morphology: '용언활용',
  particles: '조사',
  expressions: '한국어 표현',
};

const CATEGORY_FILTER_OPTIONS: { id: MainCategory; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'jamo', label: '자음모음' },
  { id: 'batchim', label: '받침' },
  { id: 'phonology', label: '음운변동' },
  { id: 'morphology', label: '용언활용' },
  { id: 'particles', label: '조사' },
  { id: 'expressions', label: '한국어 표현' },
];

const StageFallback: React.FC = () => (
  <div className="w-full min-h-[320px] bg-slate-50 border-2 border-slate-900 flex items-center justify-center text-xs sm:text-sm font-bold text-slate-500">
    화면 불러오는 중...
  </div>
);

export const AdminWorkspace: React.FC<AdminWorkspaceProps> = ({
  activeCategory,
  activeSeries,
  stageWalkKey = 0,
  onSelectSeries,
  onSelectCategory,
  teacherSubTab,
  onSelectTeacherSubTab,
  onExitToLearner,
  onLockTeacher,
  audioEnabled,
  renderSimulationForSeries,
  renderChantViewer,
  renderShortsStudioToolbar,
  renderChantStudio,
  onOpenConsonantWorksheet,
  adminToken = null,
  authEnvManaged = false,
  onAdminTokenUpdated,
}) => {
  const {
    orderedSeries,
    totalSeriesCount,
    moveSeriesOrder,
    getOrderedItems,
    moveItemOrder,
    resetItemOrderForSeries,
    itemOrderBySeries,
    resetAllAdminConfig,
    exportConfigJson,
    importConfigJson,
  } = useAdminCatalog();

  const {
    activeCatalog,
    activeMeta,
    customSelectedKeys,
    setCustomSelectedKeys,
    rangeMode,
    setRangeMode,
    stopAutoplay,
  } = useShortsStudio();

  const [searchQuery, setSearchQuery] = useState('');
  const [catFilter, setCatFilter] = useState<MainCategory>(
    activeCategory === 'all' ? 'jamo' : activeCategory
  );
  const [itemSearch, setItemSearch] = useState('');
  const [previewMode, setPreviewMode] = useState<'theater' | 'chant'>('theater');
  const [adminViewMode, setAdminViewMode] = useState<'preview' | 'audit'>('preview');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [expandMobileUnits, setExpandMobileUnits] = useState(false);
  const [expandMobileItems, setExpandMobileItems] = useState(false);

  // Inline password & backup settings state
  const [curPw, setCurPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showPwFields, setShowPwFields] = useState(false);
  const [pwSaving, setPwSaving] = useState(false);
  const [pwMsg, setPwMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [backupMsg, setBackupMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [resetArmed, setResetArmed] = useState(false);
  const [marioBgmPlaying, setMarioBgmPlaying] = useState(false);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      stopMathMarioBgm();
    };
  }, []);

  const handleToggleMarioBgm = () => {
    playCutePop();
    if (marioBgmPlaying) {
      stopMathMarioBgm();
      setMarioBgmPlaying(false);
    } else {
      startMathMarioBgm(0.22);
      setMarioBgmPlaying(true);
    }
  };

  const standaloneUrl = getStandaloneAppUrl();

  const selectedMeta = useMemo(
    () => orderedSeries.find((s) => s.id === activeSeries) ?? orderedSeries[0],
    [orderedSeries, activeSeries]
  );

  const publicCount = useMemo(
    () => orderedSeries.filter((s) => isSeriesPublic(s.id)).length,
    [orderedSeries]
  );

  const filteredSeries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orderedSeries.filter((s) => {
      if (catFilter !== 'all' && s.category !== catFilter) return false;
      if (!q) return true;
      const catLabel = CATEGORY_LABELS[s.category].toLowerCase();
      return (
        s.theaterTitle.toLowerCase().includes(q) ||
        s.label.toLowerCase().includes(q) ||
        s.mobileLabel.toLowerCase().includes(q) ||
        s.chantTitle.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        catLabel.includes(q)
      );
    });
  }, [orderedSeries, catFilter, searchQuery]);

  const canReorderUnits = searchQuery.trim() === '' && catFilter === 'all';

  const orderedUnitItems = useMemo(() => {
    return getOrderedItems(activeSeries, activeCatalog, (c) => c.key);
  }, [activeSeries, activeCatalog, getOrderedItems]);

  const orderedUnitKeys = useMemo(
    () => orderedUnitItems.map((c) => c.key),
    [orderedUnitItems]
  );

  const visibleUnitItems = useMemo(() => {
    const q = itemSearch.trim().toLowerCase();
    if (!q) return orderedUnitItems;
    return orderedUnitItems.filter(
      (it) =>
        it.key.toLowerCase().includes(q) ||
        it.label.toLowerCase().includes(q) ||
        it.badge.toLowerCase().includes(q) ||
        it.caption.toLowerCase().includes(q) ||
        it.romanized.toLowerCase().includes(q)
    );
  }, [orderedUnitItems, itemSearch]);

  const canReorderItems = itemSearch.trim() === '';
  const hasCustomItemOrder = Boolean(
    itemOrderBySeries[activeSeries] && itemOrderBySeries[activeSeries]!.length > 0
  );

  const activePreviewKey =
    rangeMode === 'single'
      ? customSelectedKeys[0] || activeMeta.itemKey || orderedUnitItems[0]?.key
      : activeMeta.itemKey || orderedUnitItems[0]?.key;

  const handleSelectUnit = (seriesId: SeriesId, category: Exclude<MainCategory, 'all'>) => {
    playCutePop();
    cancelKoreanSpeech();
    stopAutoplay();
    setRangeMode('all');
    setCustomSelectedKeys([]);
    if (catFilter !== 'all' && catFilter !== category) {
      setCatFilter(category);
    }
    onSelectCategory(category, false);
    onSelectSeries(seriesId);
    setItemSearch('');
  };

  const handleSelectPreviewItem = (itemKey: string, switchToPreview = false) => {
    playCutePop();
    setRangeMode('single');
    setCustomSelectedKeys([itemKey]);
    if (switchToPreview) {
      setAdminViewMode('preview');
    }
  };

  const handleShowAllItemsInUnit = () => {
    playCutePop();
    cancelKoreanSpeech();
    stopAutoplay();
    setRangeMode('all');
    setCustomSelectedKeys([]);
    onSelectSeries(activeSeries);
  };

  const handleCopyStandaloneUrl = async () => {
    playCutePop();
    try {
      await navigator.clipboard.writeText(standaloneUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1600);
    } catch {
      setCopiedUrl(false);
    }
  };

  const handleSaveNewPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwSaving) return;
    if (authEnvManaged) {
      setPwMsg({
        type: 'err',
        text: 'Secrets(ADMIN_PASSCODE)가 설정되어 있어 AI Studio Settings → Secrets에서 변경해야 합니다.',
      });
      return;
    }
    const currentVal = curPw.trim();
    const next = newPw.trim();
    if (!currentVal) {
      setPwMsg({ type: 'err', text: '현재 비밀번호를 먼저 입력해 주세요.' });
      return;
    }
    if (next.length < 4 || next.length > 64) {
      setPwMsg({ type: 'err', text: '새 비밀번호는 4자 이상 64자 이하로 입력해 주세요.' });
      return;
    }
    if (next !== confirmPw.trim()) {
      setPwMsg({ type: 'err', text: '새 비밀번호와 확인 비밀번호가 일치하지 않습니다.' });
      return;
    }
    setPwSaving(true);
    setPwMsg(null);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (adminToken) {
        headers.Authorization = `Bearer ${adminToken}`;
      }
      const res = await fetch('/api/admin/auth/change-password', {
        method: 'POST',
        credentials: 'same-origin',
        headers,
        body: JSON.stringify({ currentPasscode: currentVal, newPasscode: next }),
      });
      const data = (await res.json()) as { token?: string; error?: string; code?: string };
      if (!res.ok || !data.token) {
        if (data.code === 'UNAUTHORIZED') {
          onLockTeacher();
          return;
        }
        setPwMsg({ type: 'err', text: data.error || '비밀번호 저장에 실패했습니다.' });
        return;
      }
      playCutePop();
      onAdminTokenUpdated?.(data.token);
      setCurPw('');
      setNewPw('');
      setConfirmPw('');
      setPwMsg({
        type: 'ok',
        text: '서버에 고정 저장되었습니다. 이제 모든 기기에서 새 번호로만 열립니다.',
      });
      window.setTimeout(() => setPwMsg(null), 3500);
    } catch {
      setPwMsg({ type: 'err', text: '서버 통신에 실패했습니다. 잠시 후 다시 시도해 주세요.' });
    } finally {
      setPwSaving(false);
    }
  };

  const handleDownloadJsonBackup = () => {
    playCutePop();
    const json = exportConfigJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jollaman-admin-settings-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg({ type: 'ok', text: '단원·항목 순서 설정 JSON을 저장했습니다.' });
    window.setTimeout(() => setBackupMsg(null), 2500);
  };

  const handleImportJsonFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const res = importConfigJson(text);
      setBackupMsg({ type: res.ok ? 'ok' : 'err', text: res.message });
      window.setTimeout(() => setBackupMsg(null), 3000);
    } catch {
      setBackupMsg({ type: 'err', text: '파일을 읽을 수 없습니다.' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 flex flex-col font-body">
      {/* Top Full-Width Admin Bar: compact 2-row on mobile (non-sticky so stage maximizes viewport), classic 1-row sticky on md+ */}
      <header className="relative md:sticky md:top-0 z-30 bg-white border-b-2 border-slate-900 px-2.5 sm:px-6 py-2 md:py-2.5 flex flex-col md:flex-row md:flex-wrap md:items-center md:justify-between gap-2 md:gap-2.5">
        {/* Row 1: Title + Status Pill + Quick Actions */}
        <div className="flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="font-game text-base sm:text-xl tracking-tight text-slate-900 truncate">
                J-man한글 관리자
              </span>
              <span className="px-1.5 py-0.5 text-[10px] sm:text-[11px] font-bold bg-slate-900 text-white shrink-0">
                ADMIN
              </span>
            </div>

            {/* Mobile compact status badge */}
            <span
              className="md:hidden px-1.5 py-0.5 text-[10px] font-bold bg-emerald-50 border border-emerald-300 text-emerald-800 tabular-nums shrink-0 whitespace-nowrap"
              aria-label="단원 현황"
            >
              공개 {publicCount}/{totalSeriesCount}
            </span>

            {/* Desktop full status badges */}
            <div
              className="hidden md:flex flex-wrap items-center gap-1.5 text-xs font-bold"
              aria-label="단원 현황"
            >
              <span className="px-2 py-1 bg-slate-100 border border-slate-300 text-slate-800 tabular-nums">
                전체 <strong className="text-slate-950">{totalSeriesCount}</strong>
              </span>
              <span className="px-2 py-1 bg-emerald-50 border border-emerald-300 text-emerald-800 tabular-nums">
                공개 {publicCount}
              </span>
              <span className="px-2 py-1 bg-amber-50 border border-amber-300 text-amber-800 tabular-nums">
                미공개 {totalSeriesCount - publicCount}
              </span>
            </div>
          </div>

          {/* Mobile compact action icon buttons on Row 1 */}
          <div className="flex md:hidden items-center gap-1 shrink-0">
            <LanguageDropdown />
            <button
              type="button"
              onClick={handleToggleMarioBgm}
              title={marioBgmPlaying ? '마리오풍 BGM 정지' : '제이맨수학용 마리오풍 BGM 미리듣기'}
              aria-label="마리오풍 BGM 미리듣기"
              className={`h-7 px-2 text-[11px] font-bold border-2 cursor-pointer transition-colors whitespace-nowrap inline-flex items-center justify-center ${
                marioBgmPlaying
                  ? 'bg-[#DC2626] border-[#DC2626] text-white'
                  : 'bg-white border-slate-900 text-slate-900 hover:bg-slate-50'
              }`}
            >
              {marioBgmPlaying ? '⏹BGM' : '🎮BGM'}
            </button>

            <a
              href={standaloneUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playCutePop()}
              title="독립 웹앱으로 바로 열기 (인쇄 가능)"
              aria-label="독립 웹앱으로 바로 열기 (인쇄 가능)"
              className="h-7 px-2 text-[11px] font-bold bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-900 cursor-pointer transition-colors whitespace-nowrap inline-flex items-center justify-center"
            >
              🌐
            </a>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setSettingsOpen((v) => !v);
              }}
              aria-label="설정 및 백업"
              title="설정·백업"
              className={`h-7 px-2 text-[11px] font-bold border-2 border-slate-900 cursor-pointer transition-colors whitespace-nowrap inline-flex items-center justify-center ${
                settingsOpen ? 'bg-slate-900 text-white' : 'bg-white text-slate-900 hover:bg-slate-50'
              }`}
            >
              ⚙
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                onExitToLearner();
              }}
              className="h-7 px-2 text-[11px] font-bold bg-slate-900 hover:bg-slate-800 text-white border-2 border-slate-900 cursor-pointer transition-colors whitespace-nowrap"
            >
              ← 학습자
            </button>
          </div>
        </div>

        {/* Row 2 (Mobile: full-width 3-segment tabs) / Desktop: Tabs + Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div
            className="grid grid-cols-4 md:inline-flex items-stretch border-2 border-slate-900 divide-x divide-slate-900 bg-white w-full md:w-auto"
            role="tablist"
            aria-label="관리자 작업 모드"
          >
            <button
              type="button"
              role="tab"
              aria-selected={teacherSubTab === 'admin'}
              onClick={() => {
                playCutePop();
                onSelectTeacherSubTab('admin');
              }}
              className={`px-1.5 md:px-2.5 py-1.5 text-[11px] md:text-xs font-bold cursor-pointer transition-colors whitespace-nowrap text-center ${
                teacherSubTab === 'admin'
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              단원 검수
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={teacherSubTab === 'shorts'}
              onClick={() => {
                playCutePop();
                onSelectTeacherSubTab('shorts');
              }}
              className={`px-1.5 md:px-2.5 py-1.5 text-[11px] md:text-xs font-bold cursor-pointer transition-colors whitespace-nowrap text-center ${
                teacherSubTab === 'shorts'
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <span className="sm:hidden">쇼츠</span>
              <span className="hidden sm:inline">쇼츠 스튜디오</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={teacherSubTab === 'chantStudio'}
              onClick={() => {
                playCutePop();
                onSelectTeacherSubTab('chantStudio');
              }}
              className={`px-1.5 md:px-2.5 py-1.5 text-[11px] md:text-xs font-bold cursor-pointer transition-colors whitespace-nowrap text-center ${
                teacherSubTab === 'chantStudio'
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <span className="sm:hidden">챈트송</span>
              <span className="hidden sm:inline">챈트송 스튜디오</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={teacherSubTab === 'blog'}
              onClick={() => {
                playCutePop();
                onSelectTeacherSubTab('blog');
              }}
              className={`px-1.5 md:px-2.5 py-1.5 text-[11px] md:text-xs font-bold cursor-pointer transition-colors whitespace-nowrap text-center ${
                teacherSubTab === 'blog'
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <span className="sm:hidden">블로그</span>
              <span className="hidden sm:inline">블로그 작성</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleToggleMarioBgm}
            title={marioBgmPlaying ? '마리오풍 BGM 정지' : '제이맨수학용 마리오풍 8비트 BGM 미리듣기'}
            className={`hidden md:inline-flex px-2.5 py-1.5 text-xs font-bold border-2 cursor-pointer transition-colors whitespace-nowrap items-center gap-1 ${
              marioBgmPlaying
                ? 'bg-[#DC2626] border-[#DC2626] text-white hover:bg-[#B91C1C]'
                : 'bg-white border-slate-900 text-slate-900 hover:bg-slate-50'
            }`}
          >
            <span aria-hidden="true">{marioBgmPlaying ? '⏹' : '🎮'}</span>
            <span>{marioBgmPlaying ? 'BGM 정지' : '마리오BGM'}</span>
          </button>

          <a
            href={standaloneUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playCutePop()}
            title="독립 웹앱으로 바로 열기 (인쇄 가능)"
            aria-label="독립 웹앱으로 바로 열기 (인쇄 가능)"
            className="hidden md:inline-flex px-2.5 py-1.5 text-xs font-bold bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-900 cursor-pointer transition-colors whitespace-nowrap items-center gap-1"
          >
            <span aria-hidden="true">🌐</span>
            <span>독립웹</span>
          </a>

          <button
            type="button"
            onClick={() => {
              playCutePop();
              setSettingsOpen((v) => !v);
            }}
            className={`hidden md:inline-flex px-2.5 py-1.5 text-xs font-bold border-2 border-slate-900 cursor-pointer transition-colors whitespace-nowrap ${
              settingsOpen ? 'bg-slate-900 text-white' : 'bg-white text-slate-900 hover:bg-slate-50'
            }`}
          >
            ⚙ 설정·백업
          </button>

          <div className="hidden md:inline-flex items-center">
            <LanguageDropdown />
          </div>

          <button
            type="button"
            onClick={() => {
              playCutePop();
              onExitToLearner();
            }}
            className="hidden md:inline-flex px-3 py-1.5 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white border-2 border-slate-900 cursor-pointer transition-colors whitespace-nowrap"
          >
            ← 학습자 화면으로 돌아가기
          </button>
        </div>
      </header>

      {/* Inline Settings & Backup Panel */}
      {settingsOpen && (
        <section
          aria-label="관리자 설정 및 백업"
          className="bg-slate-50 border-b-2 border-slate-900 px-3 sm:px-6 py-3 flex flex-col gap-3"
        >
          <div className="max-w-[1200px] w-full mx-auto flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={handleDownloadJsonBackup}
                  className="px-2.5 py-1 border border-slate-900 bg-white text-slate-900 font-bold hover:bg-slate-100 cursor-pointer"
                >
                  설정 JSON 백업
                </button>
                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  className="px-2.5 py-1 border border-slate-900 bg-white text-slate-900 font-bold hover:bg-slate-100 cursor-pointer"
                >
                  설정 불러오기
                </button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportJsonFile}
                  className="hidden"
                />
                {!resetArmed ? (
                  <button
                    type="button"
                    onClick={() => setResetArmed(true)}
                    className="px-2.5 py-1 border border-rose-300 bg-rose-50 text-rose-700 font-bold hover:bg-rose-100 cursor-pointer"
                  >
                    순서 초기화
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        playCutePop();
                        resetAllAdminConfig();
                        setResetArmed(false);
                        setBackupMsg({ type: 'ok', text: '기본 순서로 초기화했습니다.' });
                        window.setTimeout(() => setBackupMsg(null), 2500);
                      }}
                      className="px-2.5 py-1 bg-[#DC2626] text-white font-bold cursor-pointer"
                    >
                      초기화 확인
                    </button>
                    <button
                      type="button"
                      onClick={() => setResetArmed(false)}
                      className="px-2 py-1 border border-slate-300 bg-white text-slate-600 font-bold cursor-pointer"
                    >
                      취소
                    </button>
                  </div>
                )}
                {backupMsg && (
                  <span
                    className={`font-bold ${
                      backupMsg.type === 'ok' ? 'text-emerald-700' : 'text-[#DC2626]'
                    }`}
                  >
                    {backupMsg.text}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <a
                  href={standaloneUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 border border-slate-900 bg-white text-slate-900 font-bold hover:bg-slate-100"
                >
                  🌐 독립 웹 열기
                </a>
                <button
                  type="button"
                  onClick={handleCopyStandaloneUrl}
                  className="px-2.5 py-1 border border-slate-900 bg-white text-slate-900 font-bold hover:bg-slate-100 cursor-pointer"
                >
                  {copiedUrl ? '✓ 주소 복사됨' : '📋 독립 웹 주소 복사'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playCutePop();
                    onLockTeacher();
                  }}
                  className="px-2.5 py-1 border border-slate-900 bg-white text-slate-900 font-bold hover:bg-slate-100 cursor-pointer"
                >
                  🔒 관리자 잠금
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 text-xs">
              {authEnvManaged ? (
                <div className="text-xs font-bold text-slate-700 leading-relaxed">
                  🔐 환경 변수(<code className="px-1 bg-slate-100 border border-slate-300">ADMIN_PASSCODE</code>)로 전 기기 고정 잠금 중입니다. 변경은{' '}
                  <strong>AI Studio (⚙️ Settings → Secrets)</strong> 또는{' '}
                  <strong>Cloudflare Pages (변수 및 비밀)</strong>에서 수정하세요. (해당 변수를 비우면 이곳에서 직접 비밀번호를 변경할 수 있습니다.)
                </div>
              ) : (
                <form
                  onSubmit={handleSaveNewPassword}
                  className="flex flex-wrap items-center gap-2"
                >
                  <span className="font-bold text-slate-700">관리자 비밀번호 변경 (전 기기 동기화):</span>
                  <input
                    type={showPwFields ? 'text' : 'password'}
                    value={curPw}
                    onChange={(e) => setCurPw(e.target.value)}
                    placeholder="현재 비번"
                    autoComplete="current-password"
                    className="w-24 px-2 py-1 border border-slate-900 bg-white text-slate-900 focus:outline-none focus:border-[#DC2626]"
                  />
                  <input
                    type={showPwFields ? 'text' : 'password'}
                    value={newPw}
                    onChange={(e) => setNewPw(e.target.value)}
                    placeholder="새 비번 (4자+)"
                    autoComplete="new-password"
                    className="w-28 px-2 py-1 border border-slate-900 bg-white text-slate-900 focus:outline-none focus:border-[#DC2626]"
                  />
                  <input
                    type={showPwFields ? 'text' : 'password'}
                    value={confirmPw}
                    onChange={(e) => setConfirmPw(e.target.value)}
                    placeholder="새 비번 확인"
                    autoComplete="new-password"
                    className="w-24 px-2 py-1 border border-slate-900 bg-white text-slate-900 focus:outline-none focus:border-[#DC2626]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwFields((v) => !v)}
                    className="px-2 py-1 border border-slate-300 bg-white text-slate-700 font-bold hover:bg-slate-100 cursor-pointer"
                  >
                    {showPwFields ? '🙈' : '👁️'}
                  </button>
                  <button
                    type="submit"
                    disabled={pwSaving}
                    className="px-3 py-1 bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-60 text-white font-bold cursor-pointer"
                  >
                    {pwSaving ? '저장 중...' : '비밀번호 저장'}
                  </button>
                  {pwMsg && (
                    <span className={`font-bold ${pwMsg.type === 'ok' ? 'text-emerald-700' : 'text-[#DC2626]'}`}>
                      {pwMsg.text}
                    </span>
                  )}
                </form>
              )}

              <span className="inline-flex items-center gap-1.5 font-bold text-emerald-800 bg-emerald-50 border border-emerald-300 px-2.5 py-1 select-none">
                <span>🔒 모든 기기 공통 서버 잠금 활성화 (초기 비번 없음)</span>
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Main Workspace Area */}
      {teacherSubTab === 'admin' ? (
        <div className="flex-1 w-full bg-white flex flex-col">
          {/* Student-Faithful Category & Full 16-Unit Navigation Bar */}
          <section
            aria-label="전체 단원 선택 바"
            className="bg-white border-b border-slate-200"
          >
            <div className="max-w-[1200px] w-full mx-auto px-2.5 sm:px-6 pt-2.5 sm:pt-4 pb-2 sm:pb-3 space-y-2 sm:space-y-3">
              {/* Row A: Category Filter + View Mode & Drawer Controls */}
              <div className="flex flex-col md:flex-row md:flex-wrap md:items-center md:justify-between gap-2">
                <nav
                  className="flex flex-nowrap overflow-x-auto no-scrollbar md:flex-wrap items-center gap-x-3.5 sm:gap-x-6 text-xs sm:text-sm font-bold tracking-tight pb-0.5 md:pb-0"
                  aria-label="단원 대분류 필터"
                >
                  {CATEGORY_FILTER_OPTIONS.map((opt, idx) => {
                    const active = catFilter === opt.id;
                    return (
                      <React.Fragment key={opt.id}>
                        {idx === 1 && (
                          <span className="text-slate-300 select-none shrink-0" aria-hidden="true">
                            /
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setCatFilter(opt.id);
                            setRangeMode('all');
                            setCustomSelectedKeys([]);
                            setItemSearch('');
                            onSelectCategory(opt.id, true);
                          }}
                          className={`pb-0.5 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                            active
                              ? 'text-[#DC2626] border-[#DC2626]'
                              : 'text-slate-800 border-transparent hover:text-[#DC2626]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      </React.Fragment>
                    );
                  })}
                </nav>

                {/* View Mode + Viewport Width + Order Drawer Toggle */}
                <div className="flex flex-nowrap overflow-x-auto no-scrollbar md:flex-wrap items-center gap-1.5">
                  <div
                    className="inline-flex items-stretch border-2 border-slate-900 divide-x divide-slate-900 bg-white shrink-0"
                    role="tablist"
                    aria-label="검수 보기 방식"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={adminViewMode === 'preview'}
                      onClick={() => {
                        playCutePop();
                        setAdminViewMode('preview');
                      }}
                      className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                        adminViewMode === 'preview'
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="sm:hidden">미리보기</span>
                      <span className="hidden sm:inline">실물 미리보기</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={adminViewMode === 'audit'}
                      onClick={() => {
                        playCutePop();
                        setAdminViewMode('audit');
                      }}
                      className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                        adminViewMode === 'audit'
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="sm:hidden">검수표 ({orderedUnitItems.length})</span>
                      <span className="hidden sm:inline">문법·항목 검수표 ({orderedUnitItems.length})</span>
                    </button>
                  </div>

                  {adminViewMode === 'preview' && (
                    <>
                      {/* Viewport toggle is only meaningful on md+ screens where desktop exceeds 390px */}
                      <div className="hidden md:inline-flex items-stretch border-2 border-slate-900 divide-x divide-slate-900 bg-white shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            playCutePop();
                            setViewportMode('desktop');
                          }}
                          className={`px-2 py-1 text-[11px] font-bold cursor-pointer transition-colors whitespace-nowrap ${
                            viewportMode === 'desktop'
                              ? 'bg-sky-600 text-white'
                              : 'bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                          title="실제 학생용 PC 폭 (1200px)"
                        >
                          PC (100%)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            playCutePop();
                            setViewportMode('mobile');
                          }}
                          className={`px-2 py-1 text-[11px] font-bold cursor-pointer transition-colors whitespace-nowrap ${
                            viewportMode === 'mobile'
                              ? 'bg-sky-600 text-white'
                              : 'bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                          title="모바일 세로 폭 (390px)"
                        >
                          모바일 (390px)
                        </button>
                      </div>

                      <div className="inline-flex items-stretch border-2 border-slate-900 divide-x divide-slate-900 bg-white shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            playCutePop();
                            setRangeMode('all');
                            setCustomSelectedKeys([]);
                            setPreviewMode('theater');
                          }}
                          className={`px-2 py-1 text-[11px] font-bold cursor-pointer transition-colors whitespace-nowrap ${
                            previewMode === 'theater'
                              ? 'bg-slate-900 text-white'
                              : 'bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          한글팡
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            playCutePop();
                            setRangeMode('all');
                            setCustomSelectedKeys([]);
                            setPreviewMode('chant');
                          }}
                          className={`px-2 py-1 text-[11px] font-bold cursor-pointer transition-colors whitespace-nowrap ${
                            previewMode === 'chant'
                              ? 'bg-slate-900 text-white'
                              : 'bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          챈트송
                        </button>
                      </div>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      playCutePop();
                      setDrawerOpen((v) => !v);
                    }}
                    className={`px-2 sm:px-2.5 py-1 text-[11px] font-bold border-2 border-slate-900 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                      drawerOpen
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span className="sm:hidden">{drawerOpen ? '순서 ▲' : '순서 ▼'}</span>
                    <span className="hidden sm:inline">{drawerOpen ? '목록·순서 닫기 ▲' : '목록·순서 ▼'}</span>
                  </button>

                  {onOpenConsonantWorksheet && (
                    <button
                      type="button"
                      onClick={() => {
                        playCutePop();
                        onOpenConsonantWorksheet();
                      }}
                      className="px-2 sm:px-2.5 py-1 text-[11px] font-bold border-2 border-slate-900 bg-amber-50 hover:bg-amber-100 text-slate-900 cursor-pointer transition-colors whitespace-nowrap shrink-0"
                    >
                      🎨 학습지
                    </button>
                  )}
                </div>
              </div>

              {/* Row B: Unit Selection Strip (single-row horizontal swipe on mobile with optional expand toggle; full wrap on md+) */}
              <div className="flex items-start gap-1.5">
                <div
                  className={`flex-1 min-w-0 flex items-center gap-1.5 sm:gap-2 ${
                    expandMobileUnits
                      ? 'flex-wrap'
                      : 'flex-nowrap overflow-x-auto no-scrollbar md:flex-wrap'
                  }`}
                  role="tablist"
                  aria-label="전체 단원 선택"
                >
                  {filteredSeries.map((series) => {
                    const active = activeSeries === series.id;
                    const isPublic = isSeriesPublic(series.id);
                    return (
                      <button
                        key={series.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        title={`${series.theaterTitle} (${isPublic ? '공개' : '미공개'})`}
                        onClick={() => handleSelectUnit(series.id, series.category)}
                        className={`px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs font-bold whitespace-nowrap shrink-0 border-2 border-slate-900 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                          active
                            ? 'bg-[#DC2626] text-white'
                            : isPublic
                            ? 'bg-white text-slate-900 hover:bg-slate-50'
                            : 'bg-slate-50 text-slate-700 hover:bg-amber-50'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            active
                              ? 'bg-white'
                              : isPublic
                              ? 'bg-emerald-500'
                              : 'bg-amber-500'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="md:hidden">{series.mobileLabel}</span>
                        <span className="hidden md:inline">{series.label}</span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playCutePop();
                    setExpandMobileUnits((v) => !v);
                  }}
                  aria-expanded={expandMobileUnits}
                  title={expandMobileUnits ? '단원 한 줄로 접기' : '단원 전체 펼치기'}
                  className="md:hidden px-2 py-1 text-[11px] font-bold border-2 border-slate-300 bg-slate-50 text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {expandMobileUnits ? '접기▲' : '전체▼'}
                </button>
              </div>

              {/* Row C: Quick Item Jump Chips for Active Unit (single-row swipe on mobile with expand toggle) */}
              {orderedUnitItems.length > 0 && (
                <div className="pt-1.5 sm:pt-2 border-t border-slate-100 flex items-start gap-1.5">
                  <div
                    className={`flex-1 min-w-0 flex items-center gap-1 ${
                      expandMobileItems
                        ? 'flex-wrap'
                        : 'flex-nowrap overflow-x-auto no-scrollbar md:flex-wrap'
                    }`}
                  >
                    <span className="text-[11px] font-extrabold text-slate-500 mr-0.5 shrink-0 whitespace-nowrap">
                      항목({orderedUnitItems.length})
                    </span>
                    <button
                      type="button"
                      onClick={handleShowAllItemsInUnit}
                      className={`px-2 py-0.5 text-[11px] font-bold border cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                        rangeMode !== 'single'
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-600 border-slate-300 hover:border-slate-900'
                      }`}
                    >
                      전체 보기
                    </button>
                    {orderedUnitItems.map((item, idx) => {
                      const isFocused = rangeMode === 'single' && item.key === activePreviewKey;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => handleSelectPreviewItem(item.key)}
                          title={`${item.label}${item.badge ? ` · ${item.badge}` : ''}`}
                          className={`px-2 py-0.5 text-[11px] font-bold border cursor-pointer transition-colors tabular-nums whitespace-nowrap shrink-0 ${
                            isFocused
                              ? 'bg-sky-600 text-white border-sky-700'
                              : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50 hover:border-slate-900'
                          }`}
                        >
                          <span className="opacity-60 mr-1">{String(idx + 1).padStart(2, '0')}</span>
                          <span>{item.key}</span>
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playCutePop();
                      setExpandMobileItems((v) => !v);
                    }}
                    aria-expanded={expandMobileItems}
                    title={expandMobileItems ? '항목 한 줄로 접기' : '항목 전체 펼치기'}
                    className="md:hidden px-1.5 py-0.5 text-[10.5px] font-bold border border-slate-300 bg-slate-50 text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {expandMobileItems ? '접기▲' : '펼침▼'}
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Optional Collapsible Order & Search Panel (Hidden by default so preview keeps 100% width) */}
          {drawerOpen && (
            <section
              aria-label="단원 및 항목 검색·순서 조정"
              className="bg-slate-50 border-b-2 border-slate-900 px-3 sm:px-6 py-4"
            >
              <div className="max-w-[1200px] w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Left: Unit Search & Order */}
                <div className="bg-white border-2 border-slate-900 flex flex-col max-h-[340px]">
                  <div className="p-2.5 border-b border-slate-200 flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-slate-900">
                      단원 목록 · 순서 ({filteredSeries.length}/{totalSeriesCount})
                    </span>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="단원/ID 검색..."
                      className="w-40 px-2 py-1 text-xs border border-slate-400 bg-white focus:outline-none focus:border-slate-900"
                    />
                  </div>
                  <div className="flex-1 overflow-y-auto divide-y divide-slate-200">
                    {filteredSeries.map((series, idx) => {
                      const isSelected = series.id === activeSeries;
                      const globalIdx = orderedSeries.findIndex((s) => s.id === series.id);
                      const isPublic = isSeriesPublic(series.id);
                      return (
                        <div
                          key={series.id}
                          className={`px-2.5 py-2 flex items-center gap-2 ${
                            isSelected ? 'bg-rose-50' : 'bg-white hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-0.5 shrink-0">
                            <button
                              type="button"
                              disabled={!canReorderUnits || globalIdx <= 0}
                              onClick={() => {
                                playCutePop();
                                moveSeriesOrder(series.id, 'up');
                              }}
                              className="w-5 h-5 text-[10px] font-bold border border-slate-300 bg-white hover:bg-slate-900 hover:text-white disabled:opacity-30 cursor-pointer"
                            >
                              ▲
                            </button>
                            <button
                              type="button"
                              disabled={!canReorderUnits || globalIdx >= orderedSeries.length - 1}
                              onClick={() => {
                                playCutePop();
                                moveSeriesOrder(series.id, 'down');
                              }}
                              className="w-5 h-5 text-[10px] font-bold border border-slate-300 bg-white hover:bg-slate-900 hover:text-white disabled:opacity-30 cursor-pointer"
                            >
                              ▼
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSelectUnit(series.id, series.category)}
                            className="flex-1 min-w-0 text-left flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <span className="text-xs font-bold text-slate-900 truncate">
                              <span className="font-mono text-[10px] text-slate-400 mr-1.5">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              {series.theaterTitle}
                            </span>
                            <span
                              className={`px-1.5 py-0.5 text-[10px] font-bold shrink-0 ${
                                isPublic
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {isPublic ? '공개' : '미공개'}
                            </span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Active Unit Items Search & Order */}
                <div className="bg-white border-2 border-slate-900 flex flex-col max-h-[340px]">
                  <div className="p-2.5 border-b border-slate-200 flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-slate-900 truncate">
                      {selectedMeta?.label} 항목 순서 ({orderedUnitItems.length})
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {hasCustomItemOrder && (
                        <button
                          type="button"
                          onClick={() => {
                            playCutePop();
                            resetItemOrderForSeries(activeSeries);
                          }}
                          className="px-2 py-0.5 text-[10px] font-bold border border-slate-300 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                        >
                          기본값
                        </button>
                      )}
                      <input
                        type="text"
                        value={itemSearch}
                        onChange={(e) => setItemSearch(e.target.value)}
                        placeholder="항목 검색..."
                        className="w-36 px-2 py-1 text-xs border border-slate-400 bg-white focus:outline-none focus:border-slate-900"
                      />
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto divide-y divide-slate-200">
                    {visibleUnitItems.map((item) => {
                      const realIdx = orderedUnitKeys.indexOf(item.key);
                      const isActiveItem = rangeMode === 'single' && item.key === activePreviewKey;
                      return (
                        <div
                          key={item.key}
                          className={`px-2.5 py-2 flex items-center gap-2 ${
                            isActiveItem ? 'bg-sky-50' : 'bg-white hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-0.5 shrink-0">
                            <button
                              type="button"
                              disabled={!canReorderItems || realIdx <= 0}
                              onClick={() => {
                                playCutePop();
                                moveItemOrder(activeSeries, orderedUnitKeys, item.key, 'up');
                              }}
                              className="w-5 h-5 text-[10px] font-bold border border-slate-300 bg-white hover:bg-slate-900 hover:text-white disabled:opacity-30 cursor-pointer"
                            >
                              ▲
                            </button>
                            <button
                              type="button"
                              disabled={!canReorderItems || realIdx >= orderedUnitKeys.length - 1}
                              onClick={() => {
                                playCutePop();
                                moveItemOrder(activeSeries, orderedUnitKeys, item.key, 'down');
                              }}
                              className="w-5 h-5 text-[10px] font-bold border border-slate-300 bg-white hover:bg-slate-900 hover:text-white disabled:opacity-30 cursor-pointer"
                            >
                              ▼
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSelectPreviewItem(item.key, true)}
                            className="flex-1 min-w-0 text-left flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <span className="text-xs font-bold text-slate-900 truncate">
                              <span className="font-mono text-[10px] text-slate-400 mr-1.5">
                                {String(realIdx + 1).padStart(2, '0')}
                              </span>
                              {item.label}
                            </span>
                            {item.badge && (
                              <span className="text-[10px] font-bold text-slate-500 shrink-0">
                                {item.badge}
                              </span>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* View 1: Real-Scale Student Preview (Exact 1200px Student Container, or 390px Mobile Frame) */}
          <main
            aria-label="실물 학생 화면 미리보기"
            className={`flex-1 bg-white pb-12 ${adminViewMode === 'preview' ? 'block' : 'hidden'}`}
          >
            <div
              className={`mx-auto pt-4 flex flex-col justify-start transition-all ${
                viewportMode === 'mobile'
                  ? 'max-w-[390px] w-full px-3 border-x-2 border-dashed border-slate-300 min-h-[680px]'
                  : 'max-w-[1200px] w-full px-3 sm:px-6'
              }`}
            >
              <Suspense fallback={<StageFallback />}>
                {previewMode === 'chant' ? (
                  renderChantViewer(activeSeries, audioEnabled)
                ) : (
                  <React.Fragment key={`${activeSeries}-${stageWalkKey}`}>
                    {renderSimulationForSeries(activeSeries, audioEnabled)}
                  </React.Fragment>
                )}
              </Suspense>
            </div>
          </main>

          {/* View 2: Grammar & Curriculum Audit Table */}
          {adminViewMode === 'audit' && (
            <section
              aria-label="문법 및 단원 항목 검수표"
              className="flex-1 bg-slate-50 pb-12"
            >
              <div className="max-w-[1200px] w-full mx-auto px-3 sm:px-6 pt-5 space-y-6">
                {/* Active Unit Grammar Audit Table */}
                <div className="bg-white border-2 border-slate-900 overflow-hidden">
                  <div className="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-black">
                        {selectedMeta?.theaterTitle}
                      </span>
                      <span className="px-2 py-0.5 text-[11px] font-bold bg-white/15 text-white">
                        {CATEGORY_LABELS[selectedMeta?.category ?? 'jamo']}
                      </span>
                      <span
                        className={`px-2 py-0.5 text-[11px] font-bold ${
                          isSeriesPublic(activeSeries)
                            ? 'bg-emerald-500 text-white'
                            : 'bg-amber-400 text-slate-950'
                        }`}
                      >
                        {isSeriesPublic(activeSeries) ? '공개 중' : '미공개(검수 대상)'}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-slate-300">
                      총 {orderedUnitItems.length}개 항목 · 행 클릭 시 실물 무대로 즉시 이동
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-100 border-b-2 border-slate-900 text-slate-700">
                          <th className="py-2 px-3 font-black w-12">#</th>
                          <th className="py-2 px-3 font-black whitespace-nowrap">Key</th>
                          <th className="py-2 px-3 font-black whitespace-nowrap">표제어 / 변화 결과</th>
                          <th className="py-2 px-3 font-black whitespace-nowrap">규칙·분류 배지</th>
                          <th className="py-2 px-3 font-black whitespace-nowrap">로마자 / 발음</th>
                          <th className="py-2 px-3 font-black">설명 (Caption)</th>
                          <th className="py-2 px-3 font-black text-right whitespace-nowrap">동작</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {orderedUnitItems.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="py-8 text-center text-slate-400 font-bold">
                              단원 항목을 불러오는 중입니다...
                            </td>
                          </tr>
                        ) : (
                          orderedUnitItems.map((item, idx) => (
                            <tr
                              key={item.key}
                              onClick={() => handleSelectPreviewItem(item.key, true)}
                              className="hover:bg-sky-50 cursor-pointer transition-colors"
                            >
                              <td className="py-2.5 px-3 font-mono text-[11px] font-bold text-slate-400 tabular-nums">
                                {String(idx + 1).padStart(2, '0')}
                              </td>
                              <td className="py-2.5 px-3 font-black text-slate-900 whitespace-nowrap">
                                {item.key}
                              </td>
                              <td className="py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap">
                                {item.label}
                              </td>
                              <td className="py-2.5 px-3 whitespace-nowrap">
                                {item.badge ? (
                                  <span className="px-2 py-0.5 text-[11px] font-bold bg-rose-50 text-[#DC2626] border border-rose-200">
                                    {item.badge}
                                  </span>
                                ) : (
                                  <span className="text-slate-300">-</span>
                                )}
                              </td>
                              <td className="py-2.5 px-3 font-mono text-[11px] font-bold text-emerald-700 whitespace-nowrap">
                                {item.romanized || '-'}
                              </td>
                              <td className="py-2.5 px-3 text-slate-600 max-w-[360px]">
                                {item.caption || '-'}
                              </td>
                              <td className="py-2.5 px-3 text-right whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelectPreviewItem(item.key, true);
                                  }}
                                  className="px-2.5 py-1 text-[11px] font-bold bg-slate-900 text-white hover:bg-[#DC2626] cursor-pointer transition-colors"
                                >
                                  무대 재생 →
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* All 17 Units Structure Overview */}
                <div className="bg-white border-2 border-slate-900 overflow-hidden">
                  <div className="px-4 py-2.5 bg-slate-100 border-b-2 border-slate-900 flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900">
                      전체 단원 체계 일람 ({totalSeriesCount}개)
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">
                      단원을 클릭하면 해당 단원의 항목 검수표로 전환됩니다
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-300 text-slate-600">
                          <th className="py-2 px-3 font-black w-12">#</th>
                          <th className="py-2 px-3 font-black">대분류</th>
                          <th className="py-2 px-3 font-black">단원명</th>
                          <th className="py-2 px-3 font-black">버튼명 (PC/모바일)</th>
                          <th className="py-2 px-3 font-black">Series ID</th>
                          <th className="py-2 px-3 font-black">상태</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {orderedSeries.map((series, idx) => {
                          const isCurrent = series.id === activeSeries;
                          const isPublic = isSeriesPublic(series.id);
                          return (
                            <tr
                              key={series.id}
                              onClick={() => handleSelectUnit(series.id, series.category)}
                              className={`cursor-pointer transition-colors ${
                                isCurrent ? 'bg-rose-50' : 'hover:bg-slate-50'
                              }`}
                            >
                              <td className="py-2 px-3 font-mono text-[11px] font-bold text-slate-400 tabular-nums">
                                {String(idx + 1).padStart(2, '0')}
                              </td>
                              <td className="py-2 px-3 font-bold text-slate-700 whitespace-nowrap">
                                {CATEGORY_LABELS[series.category]}
                              </td>
                              <td className="py-2 px-3 font-extrabold text-slate-900 whitespace-nowrap">
                                {series.theaterTitle}
                              </td>
                              <td className="py-2 px-3 text-slate-600 whitespace-nowrap">
                                {series.label} / {series.mobileLabel}
                              </td>
                              <td className="py-2 px-3 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                                {series.id}
                              </td>
                              <td className="py-2 px-3 whitespace-nowrap">
                                <span
                                  className={`px-2 py-0.5 text-[10px] font-bold ${
                                    isPublic
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-amber-100 text-amber-800'
                                  }`}
                                >
                                  {isPublic ? '공개' : '미공개'}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      ) : teacherSubTab === 'blog' ? (
        <Suspense fallback={<StageFallback />}>
          <AdminBlogStudio
            activeSeries={activeSeries}
            onSelectUnit={handleSelectUnit}
            onOpenWorksheet={onOpenConsonantWorksheet}
          />
        </Suspense>
      ) : (
        /* Existing Teacher Studios (Shorts Studio / Chant Studio) */
        <div className="flex-1 w-full max-w-[1280px] mx-auto px-2.5 sm:px-6 py-2.5 sm:py-4 flex flex-col gap-2 sm:gap-3">
          {teacherSubTab === 'shorts' ? (
            <div className="flex flex-col gap-2">
              <Suspense fallback={<StageFallback />}>
                {renderShortsStudioToolbar({
                  activeSeries,
                  orderedSeries,
                  categoryLabels: CATEGORY_LABELS,
                  onSelectUnit: handleSelectUnit,
                })}
                {renderSimulationForSeries(activeSeries, audioEnabled)}
              </Suspense>
            </div>
          ) : (
            <Suspense fallback={<StageFallback />}>
              {renderChantStudio(audioEnabled)}
            </Suspense>
          )}
        </div>
      )}
    </div>
  );
};
