import React from 'react';
import { BgmTrackId, playCutePop, startBgm } from '../utils/audio';
import { JollamanStageFrame } from './JollamanStageFrame';
import { JollamanFlashcardCard, JollamanFlashcardConfig } from './JollamanFlashcardCard';
import { BgmCompactButton } from './BgmCompactButton';
import {
  ParticleTheaterBeat,
  ParticleTheaterEpisodeBase,
} from '../hooks/useParticleTheaterEngine';
import { useShortsStudio } from '../context/ShortsStudioContext';
import { useAdminCatalog } from '../context/AdminCatalogContext';
import { useI18n } from '../context/I18nContext';

interface ParticleTheaterShellProps<T extends ParticleTheaterEpisodeBase> {
  title: string;
  ariaLabel: string;
  stageBgClass: string;
  cameraViewBox: string;
  episodes: T[];
  episode: T;
  episodeIdx: number;
  clearedEpisodes: string[];
  beat: ParticleTheaterBeat;
  audioEnabled: boolean;
  bgmEnabled: boolean;
  bgmTrack?: BgmTrackId;
  onToggleBgm: () => void;
  onSelectEpisode: (idx: number) => void;
  onSelectSide: (side: 'left' | 'right') => void;
  onStartAutoplay: () => void;
  onStopAutoplay: () => void;
  onCloseReveal: () => void;
  flashcard: JollamanFlashcardConfig;
  footerText: string;
  footerSubText?: string;
  cutStep?: {
    current: number;
    total: number;
    onPrev: () => void;
    onNext: () => void;
  };
  externalTipNode?: React.ReactNode;
  defsSlot?: React.ReactNode;
  children: React.ReactNode;
}

export function ParticleTheaterShell<T extends ParticleTheaterEpisodeBase>({
  title,
  ariaLabel,
  stageBgClass,
  cameraViewBox,
  episodes,
  episode,
  episodeIdx,
  clearedEpisodes,
  beat,
  audioEnabled,
  bgmEnabled,
  bgmTrack = 'memeShorts',
  onToggleBgm,
  onSelectEpisode,
  onSelectSide,
  onStartAutoplay,
  onStopAutoplay,
  onCloseReveal,
  flashcard,
  footerText,
  footerSubText,
  cutStep,
  externalTipNode,
  defsSlot,
  children,
}: ParticleTheaterShellProps<T>) {
  const shorts = useShortsStudio();
  const { currentViewSeriesId, getOrderedItems } = useAdminCatalog();
  const { t } = useI18n();
  const orderedEpisodeEntries = React.useMemo(
    () =>
      getOrderedItems(
        currentViewSeriesId,
        episodes.map((ep, idx) => ({ ep, idx })),
        (entry) => entry.ep.id
      ),
    [getOrderedItems, currentViewSeriesId, episodes]
  );
  const isSimpleWhite = shorts.shortsAspect && shorts.simpleWhiteShorts;
  const showHeader = !isSimpleWhite || !shorts.studioOpen;

  return (
    <div className="w-full max-w-[1200px] mx-auto flex flex-col select-none font-body">
      {/* Row 3 Unified Stage Header */}
      {showHeader && (
        <div className="pt-4 pb-3 border-b-2 border-slate-900 flex flex-wrap md:flex-nowrap items-center justify-between gap-y-2.5 gap-x-3 lg:gap-x-4">
          <div className="w-full flex items-center justify-between gap-1.5 sm:gap-2 md:contents">
            <div className="flex items-baseline gap-1 sm:gap-1.5 min-w-0 md:order-1 md:shrink-0">
              <h1 className="font-game text-xl sm:text-2xl text-slate-900 tracking-tight whitespace-nowrap truncate font-normal">
                {title}
              </h1>
              <span className="font-game text-base sm:text-lg text-[#DC2626] tabular-nums whitespace-nowrap shrink-0 font-normal">
                ({episodes.length})
              </span>
            </div>

            <div className="flex items-center justify-end gap-1 sm:gap-2 shrink-0 md:order-3">
              <BgmCompactButton
                enabled={audioEnabled && bgmEnabled}
                volumeLevel={shorts.bgmVolumeLevel}
                onToggleEnabled={onToggleBgm}
                onSelectVolume={shorts.setBgmVolumeLevel}
                onStartBgm={() => {
                  if (audioEnabled) {
                    startBgm(bgmTrack);
                  }
                }}
              />

              {!shorts.shortsAspect && (
                <button
                  type="button"
                  onClick={() => {
                    playCutePop();
                    shorts.toggleLearnerFullscreen();
                  }}
                  title={shorts.learnerFullscreen ? t.stage.exitFullscreenTitle : t.stage.fullscreenTitle}
                  aria-label={shorts.learnerFullscreen ? t.stage.exitFullscreenTitle : t.stage.fullscreenTitle}
                  className={`w-7 h-7 flex items-center justify-center border border-slate-900 transition-colors shrink-0 cursor-pointer ${
                    shorts.learnerFullscreen
                      ? 'bg-rose-50 text-[#DC2626]'
                      : 'bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5"
                    aria-hidden="true"
                  >
                    <path d="M3 8V3h5" />
                    <path d="M21 8V3h-5" />
                    <path d="M3 16v5h5" />
                    <path d="M21 16v5h-5" />
                  </svg>
                </button>
              )}

              <div className="inline-flex items-stretch border border-slate-900 bg-white divide-x divide-slate-900 shrink-0">
                <button
                  onClick={
                    shorts.autoplayActive || shorts.introHookActive
                      ? onStopAutoplay
                      : onStartAutoplay
                  }
                  title={shorts.autoplayActive || shorts.introHookActive ? t.stage.stopAllTitle : t.stage.playAllTitle}
                  aria-label={
                    shorts.autoplayActive || shorts.introHookActive ? t.stage.stopAllTitle : t.stage.playAllTitle
                  }
                  className={`h-7 px-2 sm:px-3 flex items-center justify-center text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    shorts.autoplayActive || shorts.introHookActive
                      ? 'bg-rose-50 text-[#DC2626]'
                      : 'bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <span>
                    {shorts.autoplayActive || shorts.introHookActive ? t.stage.stopAllButton : t.stage.playAllButton}
                  </span>
                </button>

                <button
                  onClick={() => {
                    playCutePop();
                    shorts.togglePause();
                  }}
                  title={shorts.isPaused ? '계속 감상' : '일시정지'}
                  aria-label={shorts.isPaused ? '계속 감상' : '일시정지'}
                  className={`h-7 w-7 px-0 flex items-center justify-center text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    shorts.isPaused
                      ? 'bg-rose-50 text-[#DC2626]'
                      : 'bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center justify-center" aria-hidden="true">
                    {shorts.isPaused ? (
                      <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current">
                        <polygon points="4,2.5 13.5,8 4,13.5" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current">
                        <rect x="3.5" y="3" width="3" height="10" />
                        <rect x="9.5" y="3" width="3" height="10" />
                      </svg>
                    )}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div
            className="w-full md:w-auto md:flex-1 md:min-w-0 md:order-2 md:pl-3 lg:pl-5 md:pr-2 flex flex-wrap items-center justify-start gap-x-2 sm:gap-x-3.5 md:gap-x-2 lg:gap-x-3.5 gap-y-1 text-[12.5px] sm:text-[14px] md:text-[13px] lg:text-[15px] font-bold"
            role="tablist"
            aria-label="조사 에피소드 선택"
          >
            {orderedEpisodeEntries.map(({ ep, idx }) => {
              const active = idx === episodeIdx;
              const cleared = clearedEpisodes.includes(ep.id);
              return (
                <button
                  key={ep.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectEpisode(idx)}
                  className={`px-[2.5px] sm:px-1.5 md:px-1 lg:px-1.5 py-0.5 border-b-2 bg-transparent whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'text-[#DC2626] border-[#DC2626] font-extrabold'
                      : cleared
                      ? 'text-slate-800 border-transparent hover:text-slate-900'
                      : 'text-slate-500 border-transparent hover:text-slate-900'
                  }`}
                >
                  <span className="inline-block scale-x-[1.05] tracking-[0.02em] origin-center">
                    {ep.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main 2D Stage */}
      <div className={showHeader ? 'mt-3 sm:mt-4' : 'mt-2'}>
        <JollamanStageFrame stageBgClass={stageBgClass}>
          <svg
            viewBox={cameraViewBox}
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full block cursor-pointer"
            role="img"
            aria-label={ariaLabel}
            onClick={() => {
              if (shorts.cleanRecordMode) return;
              if (beat === 'reveal') {
                onCloseReveal();
                return;
              }
              playCutePop();
              shorts.togglePause();
            }}
          >
            {defsSlot}
            {children}
          </svg>

          {/* Unified Reveal Flashcard Overlay (Matches Series 1~15!) */}
          {beat === 'reveal' && (
            <div
              style={{ containerType: 'size' }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-transparent pointer-events-none"
              role="dialog"
              aria-label={`${episode.completedSentence} 학습 카드`}
            >
              <JollamanFlashcardCard
                {...flashcard}
                shortsAspect={shorts.shortsAspect}
                isPaused={shorts.isPaused}
                onClose={() => {
                  if (!shorts.isPaused) {
                    playCutePop();
                    shorts.togglePause();
                  } else {
                    onCloseReveal();
                  }
                }}
              />
            </div>
          )}
        </JollamanStageFrame>
      </div>

      {/* High-Readability Unified Bottom Explanation & Control Deck */}
      <div className="mt-2 bg-[#FFFFFF] border-2 border-[#141B29] rounded-none px-3.5 py-2.5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        {!shorts.shortsAspect && !shorts.cleanRecordMode && !shorts.learnerFullscreen && (
          <div className="min-w-0 flex-1">
            {externalTipNode ? (
              externalTipNode
            ) : (
              <div className="flex flex-col gap-0.5">
                <div className="text-xs sm:text-sm text-[#0F172A] font-black leading-snug break-keep">
                  {footerText}
                </div>
                {footerSubText && (
                  <div className="text-[11px] sm:text-xs text-[#475569] font-bold leading-snug break-keep">
                    {footerSubText}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-1.5 shrink-0">
          {cutStep && (
            <div className="inline-flex items-stretch border-[1.5px] border-[#0F172A] bg-[#F8FAFC]">
              <button
                type="button"
                onClick={cutStep.onPrev}
                aria-label="이전 컷"
                className="px-2 py-1 text-[11px] sm:text-xs font-black text-[#0F172A] hover:bg-[#E2E8F0] cursor-pointer whitespace-nowrap shrink-0"
              >
                ◀ 이전
              </button>
              <span className="font-mono-num px-2 py-1 text-[11px] sm:text-xs font-black text-[#DC2626] border-x border-[#0F172A] bg-[#FFFFFF] flex items-center whitespace-nowrap">
                {cutStep.current}/{cutStep.total}컷
              </span>
              <button
                type="button"
                onClick={cutStep.onNext}
                aria-label="다음 컷"
                className="px-2 py-1 text-[11px] sm:text-xs font-black text-[#0F172A] hover:bg-[#E2E8F0] cursor-pointer whitespace-nowrap shrink-0"
              >
                다음 ▶
              </button>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSelectSide('left')}
              className="px-2.5 py-1 text-xs font-black rounded-none border-[1.5px] border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE] cursor-pointer whitespace-nowrap shrink-0"
            >
              {episode.leftOption}
            </button>
            <button
              type="button"
              onClick={() => onSelectSide('right')}
              className="px-2.5 py-1 text-xs font-black rounded-none border-[1.5px] border-[#E11D48] bg-[#FFF1F2] text-[#BE123C] hover:bg-[#FFE4E6] cursor-pointer whitespace-nowrap shrink-0"
            >
              {episode.rightOption}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
