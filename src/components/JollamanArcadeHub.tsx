import React, { lazy, Suspense, useEffect } from 'react';
import { playCutePop } from '../utils/audio';
import { AdminWorkspace } from './AdminWorkspace';
import { useAdminCatalog } from '../context/AdminCatalogContext';
import { useI18n } from '../context/I18nContext';

import { ShortsStudioToolbar } from './ShortsStudioToolbar';
const JollamanConsonantSimulation = lazy(() =>
  import('./JollamanConsonantSimulation').then((m) => ({ default: m.JollamanConsonantSimulation }))
);
const JollamanVowelSimulation = lazy(() =>
  import('./JollamanVowelSimulation').then((m) => ({ default: m.JollamanVowelSimulation }))
);
const JollamanAdvancedSimulation = lazy(() =>
  import('./JollamanAdvancedSimulation').then((m) => ({ default: m.JollamanAdvancedSimulation }))
);
const JollamanCompoundVowelSimulation = lazy(() =>
  import('./JollamanCompoundVowelSimulation').then((m) => ({ default: m.JollamanCompoundVowelSimulation }))
);
const JollamanBatchimSimulation = lazy(() =>
  import('./JollamanBatchimSimulation').then((m) => ({ default: m.JollamanBatchimSimulation }))
);
const JollamanBatchim2Simulation = lazy(() =>
  import('./JollamanBatchim2Simulation').then((m) => ({ default: m.JollamanBatchim2Simulation }))
);
const JollamanDoubleBatchimSimulation = lazy(() =>
  import('./JollamanDoubleBatchimSimulation').then((m) => ({ default: m.JollamanDoubleBatchimSimulation }))
);
const JollamanPhonologySimulation = lazy(() =>
  import('./JollamanPhonologySimulation').then((m) => ({ default: m.JollamanPhonologySimulation }))
);
const JollamanPhonology2Simulation = lazy(() =>
  import('./JollamanPhonology2Simulation').then((m) => ({ default: m.JollamanPhonology2Simulation }))
);
const JollamanRegularSimulation = lazy(() =>
  import('./JollamanRegularSimulation').then((m) => ({ default: m.JollamanRegularSimulation }))
);
const JollamanIrregularSimulation = lazy(() =>
  import('./JollamanIrregularSimulation').then((m) => ({ default: m.JollamanIrregularSimulation }))
);
const JollamanAdditionSimulation = lazy(() =>
  import('./JollamanAdditionSimulation').then((m) => ({ default: m.JollamanAdditionSimulation }))
);
const JollamanParticleV2Simulation = lazy(() =>
  import('./JollamanParticleV2Simulation').then((m) => ({ default: m.JollamanParticleV2Simulation }))
);
const JollamanParticleExtSimulation = lazy(() =>
  import('./JollamanParticleExtSimulation').then((m) => ({ default: m.JollamanParticleExtSimulation }))
);
const JollamanParticle3Simulation = lazy(() =>
  import('./JollamanParticle3Simulation').then((m) => ({ default: m.JollamanParticle3Simulation }))
);
const JollamanExpressionSimulation = lazy(() =>
  import('./JollamanExpressionSimulation').then((m) => ({ default: m.JollamanExpressionSimulation }))
);
const JollamanExpression2Simulation = lazy(() =>
  import('./JollamanExpression2Simulation').then((m) => ({ default: m.JollamanExpression2Simulation }))
);
const JollamanExpression3Simulation = lazy(() =>
  import('./JollamanExpression3Simulation').then((m) => ({ default: m.JollamanExpression3Simulation }))
);
const JollamanExpression4Simulation = lazy(() =>
  import('./JollamanExpression4Simulation').then((m) => ({ default: m.JollamanExpression4Simulation }))
);
const JollamanExpression5Simulation = lazy(() =>
  import('./JollamanExpression5Simulation').then((m) => ({ default: m.JollamanExpression5Simulation }))
);
const JollamanChantSimulation = lazy(() =>
  import('./JollamanChantSimulation').then((m) => ({ default: m.JollamanChantSimulation }))
);

const StageLoadingFallback: React.FC<{ label: string }> = ({ label }) => (
  <div className="w-full min-h-[320px] sm:min-h-[420px] bg-[#F8FAFC] border-2 border-[#0F172A] flex items-center justify-center text-xs sm:text-sm font-bold text-[#475569]">
    {label}
  </div>
);
import {
  AppMode,
  isCategoryPublic,
  isSeriesPublic,
  MainCategory,
  SeriesId,
  TeacherSubTab,
} from '../constants/seriesCatalog';

export type { MainCategory, SeriesId, AppMode, TeacherSubTab };

interface JollamanArcadeHubProps {
  appMode: AppMode;
  category: MainCategory;
  activeSeries: SeriesId;
  stageWalkKey?: number;
  onSelectSeries: (id: SeriesId) => void;
  onSelectCategory: (cat: MainCategory, autoSelectFirst?: boolean) => void;
  teacherSubTab: TeacherSubTab;
  onSelectTeacherSubTab: (tab: TeacherSubTab) => void;
  onExitAdmin: () => void;
  onLockTeacher: () => void;
  audioEnabled: boolean;
  onOpenConsonantWorksheet?: () => void;
  adminToken?: string | null;
  authEnvManaged?: boolean;
  onAdminTokenUpdated?: (token: string) => void;
}

const CATEGORY_IDS: Exclude<MainCategory, 'all'>[] = [
  'jamo',
  'batchim',
  'phonology',
  'morphology',
  'particles',
  'expressions',
];

const renderSimulationForSeries = (seriesId: SeriesId, audioEnabled: boolean) => {
  switch (seriesId) {
    case 'consonants':
      return <JollamanConsonantSimulation audioEnabled={audioEnabled} />;
    case 'vowels':
      return <JollamanVowelSimulation audioEnabled={audioEnabled} />;
    case 'advanced':
      return <JollamanAdvancedSimulation audioEnabled={audioEnabled} />;
    case 'compound':
      return <JollamanCompoundVowelSimulation audioEnabled={audioEnabled} />;
    case 'batchim':
      return <JollamanBatchimSimulation audioEnabled={audioEnabled} />;
    case 'batchim2':
      return <JollamanBatchim2Simulation audioEnabled={audioEnabled} />;
    case 'doubleBatchim1':
      return <JollamanDoubleBatchimSimulation key="double-front" part="front" audioEnabled={audioEnabled} />;
    case 'doubleBatchim2':
      return <JollamanDoubleBatchimSimulation key="double-back" part="back" audioEnabled={audioEnabled} />;
    case 'phonology':
      return <JollamanPhonologySimulation audioEnabled={audioEnabled} />;
    case 'phonology2':
      return <JollamanPhonology2Simulation audioEnabled={audioEnabled} />;
    case 'addition':
      return <JollamanAdditionSimulation audioEnabled={audioEnabled} />;
    case 'regular':
      return <JollamanRegularSimulation audioEnabled={audioEnabled} />;
    case 'irregular':
      return <JollamanIrregularSimulation audioEnabled={audioEnabled} />;
    case 'particleV2':
      return <JollamanParticleV2Simulation audioEnabled={audioEnabled} />;
    case 'particleExt':
      return <JollamanParticleExtSimulation audioEnabled={audioEnabled} />;
    case 'particle3':
      return <JollamanParticle3Simulation audioEnabled={audioEnabled} />;
    case 'expressions':
      return <JollamanExpressionSimulation audioEnabled={audioEnabled} />;
    case 'expressions2':
      return <JollamanExpression2Simulation audioEnabled={audioEnabled} />;
    case 'expressions3':
      return <JollamanExpression3Simulation audioEnabled={audioEnabled} />;
    case 'expressions4':
      return <JollamanExpression4Simulation audioEnabled={audioEnabled} />;
    case 'expressions5':
      return <JollamanExpression5Simulation audioEnabled={audioEnabled} />;
  }
};

export const JollamanArcadeHub: React.FC<JollamanArcadeHubProps> = ({
  appMode,
  category,
  activeSeries,
  stageWalkKey = 0,
  onSelectSeries,
  onSelectCategory,
  teacherSubTab,
  onSelectTeacherSubTab,
  onExitAdmin,
  onLockTeacher,
  audioEnabled,
  onOpenConsonantWorksheet,
  adminToken = null,
  authEnvManaged = false,
  onAdminTokenUpdated,
}) => {
  const { orderedSeries, setCurrentViewSeriesId } = useAdminCatalog();
  const { t } = useI18n();

  useEffect(() => {
    setCurrentViewSeriesId(activeSeries);
  }, [activeSeries, setCurrentViewSeriesId]);

  const visibleSeries = (
    category === 'all'
      ? orderedSeries
      : orderedSeries.filter((s) => s.category === category)
  ).filter((s) => isSeriesPublic(s.id));

  // Full-Screen 3-Column Admin Workspace (and integrated Shorts/Chant Studio)
  if (appMode === 'teacher') {
    return (
      <AdminWorkspace
        activeCategory={category}
        activeSeries={activeSeries}
        stageWalkKey={stageWalkKey}
        onSelectSeries={onSelectSeries}
        onSelectCategory={onSelectCategory}
        teacherSubTab={teacherSubTab}
        onSelectTeacherSubTab={onSelectTeacherSubTab}
        onExitToLearner={onExitAdmin}
        onLockTeacher={onLockTeacher}
        audioEnabled={audioEnabled}
        renderSimulationForSeries={renderSimulationForSeries}
        renderChantViewer={(seriesId, audioOn) => (
          <JollamanChantSimulation
            mode="viewer"
            selectedSeriesId={seriesId}
            audioEnabled={audioOn}
          />
        )}
        renderShortsStudioToolbar={(unitControls) => (
          <ShortsStudioToolbar unitControls={unitControls} />
        )}
        renderChantStudio={(audioOn) => (
          <JollamanChantSimulation mode="studio" audioEnabled={audioOn} />
        )}
        onOpenConsonantWorksheet={onOpenConsonantWorksheet}
        adminToken={adminToken}
        authEnvManaged={authEnvManaged}
        onAdminTokenUpdated={onAdminTokenUpdated}
      />
    );
  }

  const displaySeriesId: SeriesId = isSeriesPublic(activeSeries)
    ? activeSeries
    : visibleSeries[0]?.id ?? 'consonants';

  // Public Twin-App View: Row 2 Category Bar + Unit Buttons
  return (
    <div className="w-full max-w-[1200px] mx-auto flex flex-col font-body">
      <div className="pb-4 border-b border-slate-200 space-y-3">
        {/* Row 2 Top Text Line: 전체 / 자음모음 받침 음운변동 용언활용 조사 한국어 표현 */}
        <nav
          className="flex flex-nowrap overflow-x-auto no-scrollbar md:overflow-visible items-center justify-between sm:justify-start gap-x-2 sm:gap-x-4 md:gap-x-6 lg:gap-x-7 text-xs sm:text-sm font-bold tracking-tight"
          aria-label={t.hub.categoryAriaLabel}
        >
          <button
            onClick={() => onSelectCategory('all')}
            className={`pb-0.5 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
              category === 'all'
                ? 'text-[#DC2626] border-[#DC2626]'
                : 'text-slate-800 border-transparent hover:text-[#DC2626]'
            }`}
          >
            <span className="sm:hidden">{t.hub.allCategoryMobile}</span>
            <span className="hidden sm:inline">{t.hub.allCategory}</span>
          </button>

          <span className="text-slate-300 select-none shrink-0" aria-hidden="true">
            /
          </span>

          {CATEGORY_IDS.map((catId) => {
            const open = isCategoryPublic(catId);
            const active = open && category === catId;
            return (
              <button
                key={catId}
                type="button"
                disabled={!open}
                aria-disabled={!open}
                onClick={() => {
                  if (!open) return;
                  onSelectCategory(catId);
                }}
                className={`pb-0.5 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                  !open
                    ? 'text-slate-300 border-transparent cursor-not-allowed'
                    : active
                    ? 'text-[#DC2626] border-[#DC2626] cursor-pointer'
                    : 'text-slate-800 border-transparent hover:text-[#DC2626] cursor-pointer'
                }`}
              >
                <span className="sm:hidden">{t.hub.categoriesMobile[catId]}</span>
                <span className="hidden sm:inline">{t.hub.categories[catId]}</span>
              </button>
            );
          })}
        </nav>

        {/* Row 2 Bottom Unit Selection Buttons */}
        <div
          className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          role="tablist"
          aria-label={t.hub.seriesAriaLabel}
        >
          {visibleSeries.map((series) => {
            const active = displaySeriesId === series.id;
            const localized = t.hub.seriesLabels[series.id];
            const desktopLabel = localized?.label ?? series.label;
            const mobileLabel = localized?.mobileLabel ?? series.mobileLabel;
            return (
              <button
                key={series.id}
                role="tab"
                aria-selected={active}
                title={desktopLabel}
                onClick={() => {
                  playCutePop();
                  onSelectSeries(series.id);
                }}
                className={`px-2 sm:px-3 py-1 sm:py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#DC2626] text-white border-2 border-slate-900'
                    : 'bg-white text-slate-800 border-2 border-slate-900 hover:bg-slate-50'
                }`}
              >
                <span className="sm:hidden">{mobileLabel}</span>
                <span className="hidden sm:inline">{desktopLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3단 단원 제목/컨트롤 + 무대 */}
      <Suspense fallback={<StageLoadingFallback label={t.hub.loadingStage} />}>
        <React.Fragment key={`${displaySeriesId}-${stageWalkKey}`}>
          {renderSimulationForSeries(displaySeriesId, audioEnabled)}
        </React.Fragment>
      </Suspense>
    </div>
  );
};
