import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import {
  resolveSelectedKeys,
  SHORTS_STAGE_ASPECT_OPTIONS,
  ShortsRangeMode,
  useShortsStudio,
} from '../context/ShortsStudioContext';
import { MainCategory, SeriesId, SeriesMeta } from '../constants/seriesCatalog';
import { playCutePop } from '../utils/audio';
import { getStandaloneAppUrl } from '../utils/appUrl';
import {
  buildSpeedSyncedTimeline,
  buildYouTubeUploadPackage,
  EXPORT_LANGUAGES,
  ExportLangCode,
  formatFullUploadPackageTxt,
  generateSrtForLanguage,
  LocalizedUploadMeta,
  TITLE_PATTERN_LABELS,
} from '../utils/shortsExportPackage';
import { createZipBlob, triggerBlobDownload } from '../utils/zipBuilder';
import {
  captureLiveStageSnapshot,
  exportThumbnailPng,
  renderThumbnailCanvas,
  ThumbnailDimensions,
  ThumbnailDraft,
} from '../utils/thumbnailExporter';
import { BgmCompactButton } from './BgmCompactButton';

type StudioTabId = 'controls' | 'range' | 'thumbnail' | 'export' | null;

export interface ShortsStudioUnitControls {
  activeSeries: SeriesId;
  orderedSeries: SeriesMeta[];
  categoryLabels: Record<MainCategory, string>;
  onSelectUnit: (seriesId: SeriesId, category: Exclude<MainCategory, 'all'>) => void;
}

interface ShortsStudioToolbarProps {
  unitControls?: ShortsStudioUnitControls;
}

const UNIT_CATEGORY_ORDER: Exclude<MainCategory, 'all'>[] = [
  'jamo',
  'batchim',
  'phonology',
  'morphology',
  'particles',
  'expressions',
];

const RANGE_OPTIONS: { id: ShortsRangeMode; label: string }[] = [
  { id: 'all', label: '전체 연속' },
  { id: 'part1', label: '1부' },
  { id: 'part2', label: '2부' },
  { id: 'part3', label: '3부' },
  { id: 'single', label: '단일 (1개)' },
  { id: 'custom', label: '선택 묶음' },
];

export const ShortsStudioToolbar: React.FC<ShortsStudioToolbarProps> = ({ unitControls }) => {
  const {
    studioOpen,
    shortsAspect,
    setShortsAspect,
    stageAspectPreset,
    setStageAspectPreset,
    autoplayActive,
    startAutoplay,
    stopAutoplay,
    isPaused,
    togglePause,
    bgmEnabled,
    toggleBgm,
    bgmVolumeLevel,
    setBgmVolumeLevel,
    rangeMode,
    setRangeMode,
    customSelectedKeys,
    setCustomSelectedKeys,
    activeCatalog,
    stageBgClass,
    stageContainerRef,
    cameraZoom,
    setCameraZoom,
    hideSkyTokens,
    setHideSkyTokens,
    setCleanRecordMode,
    playbackSpeed,
    setPlaybackSpeed,
    aftermathHoldSec,
    setAftermathHoldSec,
    revealHoldSec,
    setRevealHoldSec,
    viralHookEnabled,
    setViralHookEnabled,
    comicBubbleEnabled,
    setComicBubbleEnabled,
    quickCutMode,
    setQuickCutMode,
    infiniteLoop,
    setInfiniteLoop,
    channelWatermarkEnabled,
    setChannelWatermarkEnabled,
    globalRomanization,
    setGlobalRomanization,
    globalAudienceMode,
    setGlobalAudienceMode,
    titlePatternIndex,
    cycleTitlePattern,
    shortsSafeZoneGuide,
    setShortsSafeZoneGuide,
    showStepHud,
    setShowStepHud,
    koreanSpeechEnabled,
    setKoreanSpeechEnabled,
    simpleWhiteShorts,
    setSimpleWhiteShorts,
    introHookEnabled,
    setIntroHookEnabled,
    introHookSubtitleEnabled,
    setIntroHookSubtitleEnabled,
    introHookTitle,
    setIntroHookTitle,
    introHookTitleKo,
    setIntroHookTitleKo,
    introHookSubtitle,
    setIntroHookSubtitle,
    introHookActive,
    previewIntroHook,
    resetIntroHookDefaults,
    applyViralPreset,
    activeMeta,
    chantMeta,
  } = useShortsStudio();

  const isVisualSyncedUnit =
    (activeMeta.seriesNum >= 1 && activeMeta.seriesNum <= 11) || activeMeta.seriesNum === 17;

  const [openTab, setOpenTab] = useState<StudioTabId>(null);
  const [showMobileTools, setShowMobileTools] = useState(false);
  const [showHookEditor, setShowHookEditor] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewSrtLang, setPreviewSrtLang] = useState<ExportLangCode>('ko');
  const [showSrtPreview, setShowSrtPreview] = useState(false);
  const [showLocalizedMeta, setShowLocalizedMeta] = useState(false);
  const [formatBusy, setFormatBusy] = useState<'shorts' | 'main' | null>(null);
  const [batchCursor, setBatchCursor] = useState(0);
  const [batchHint, setBatchHint] = useState<string | null>(null);

  // Thumbnail Generator state
  const [thumbPreviewDim, setThumbPreviewDim] = useState<ThumbnailDimensions>('1080x1920');
  const [thumbDraft, setThumbDraft] = useState<ThumbnailDraft>({
    snapshotDataUrl: null,
    stageBgHex: '#F0F9FF',
    badgeText: '99% MISPRONOUNCE! · 3초 컷',
    headline1: 'J-man 한국어',
    headline2: '진짜 정답은?!',
    footerSub: 'J-man한글 · 1초 만에 이해하기!',
  });
  const [thumbBusy, setThumbBusy] = useState(false);
  const [thumbError, setThumbError] = useState<string | null>(null);
  const thumbCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Upload Package editable state (auto-refreshes when range/speed/series/pattern changes)
  const defaultAppLink = getStandaloneAppUrl();
  const [funnelLink, setFunnelLink] = useState(defaultAppLink);
  const [titles, setTitles] = useState<[string, string, string]>(['', '', '']);
  const [chaptersDesc, setChaptersDesc] = useState('');
  const [pinnedComment, setPinnedComment] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [localizedMeta, setLocalizedMeta] = useState<LocalizedUploadMeta[]>([]);

  // Resolve current catalog & speed-synced timeline
  const allCatalogKeys = useMemo(() => activeCatalog.map((c) => c.key), [activeCatalog]);
  const selectedKeys = useMemo(
    () => resolveSelectedKeys(allCatalogKeys, rangeMode, customSelectedKeys, activeMeta.itemKey),
    [allCatalogKeys, rangeMode, customSelectedKeys, activeMeta.itemKey]
  );
  const selectedItems = useMemo(() => {
    const map = new Map(activeCatalog.map((item) => [item.key, item]));
    return selectedKeys.map((k) => map.get(k)).filter((v): v is NonNullable<typeof v> => Boolean(v));
  }, [activeCatalog, selectedKeys]);

  // Reset batch cursor when unit changes
  useEffect(() => {
    setBatchCursor(0);
    setBatchHint(null);
  }, [activeMeta.seriesNum, allCatalogKeys.length]);

  const timeline = useMemo(
    () =>
      buildSpeedSyncedTimeline(selectedItems, {
        seriesNum: activeMeta.seriesNum,
        playbackSpeed,
        quickCutMode,
        aftermathHoldSec,
        revealHoldSec,
        chantMeta,
      }),
    [
      selectedItems,
      activeMeta.seriesNum,
      playbackSpeed,
      quickCutMode,
      aftermathHoldSec,
      revealHoldSec,
      chantMeta,
    ]
  );

  // Auto-sync Upload Package whenever series / selection / speed / chantMeta / funnelLink / pattern updates
  const selectionSig = `${activeMeta.seriesNum}:${selectedKeys.join(',')}:${playbackSpeed.toFixed(2)}:${quickCutMode}:${aftermathHoldSec.toFixed(1)}:${revealHoldSec.toFixed(1)}:${chantMeta.bpm}:${chantMeta.repeats}:${funnelLink}:${titlePatternIndex}`;
  useEffect(() => {
    if (selectedItems.length === 0) return;
    const pkg = buildYouTubeUploadPackage(
      activeMeta.seriesNum,
      activeMeta.seriesTitle,
      timeline,
      funnelLink.trim() || defaultAppLink,
      titlePatternIndex
    );
    setTitles(pkg.titles);
    setChaptersDesc(pkg.chaptersDescription);
    setPinnedComment(pkg.pinnedComment);
    setTagsText(pkg.tags);
    setLocalizedMeta(pkg.localizedMeta);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectionSig]);

  // Pre-fill Thumbnail text smartly when switching episodes or capturing
  const syncThumbTextFromStage = useCallback(() => {
    setThumbDraft((prev) => ({
      ...prev,
      badgeText: activeMeta.viralHookTag || '외국인 99% 헷갈리는!',
      headline1: activeMeta.itemKey || activeMeta.seriesTitle,
      headline2: activeMeta.viralHookQuestion || activeMeta.itemLabel || '진짜 정답은?!',
      footerSub: `${activeMeta.seriesTitle} · 1초 만에 이해하기!`,
    }));
  }, [
    activeMeta.viralHookTag,
    activeMeta.itemKey,
    activeMeta.seriesTitle,
    activeMeta.viralHookQuestion,
    activeMeta.itemLabel,
  ]);

  const handleCaptureStageSnapshot = useCallback(
    async (alsoRefreshCopy = false) => {
      setThumbBusy(true);
      setThumbError(null);
      try {
        const { dataUrl, bgHex } = await captureLiveStageSnapshot(
          stageContainerRef.current,
          stageBgClass
        );
        setThumbDraft((prev) => ({
          ...prev,
          snapshotDataUrl: dataUrl,
          stageBgHex: bgHex,
          ...(alsoRefreshCopy
            ? {
                badgeText: activeMeta.viralHookTag || prev.badgeText,
                headline1: activeMeta.itemKey || prev.headline1,
                headline2: activeMeta.viralHookQuestion || activeMeta.itemLabel || prev.headline2,
                footerSub: `${activeMeta.seriesTitle} · 1초 만에 이해하기!`,
              }
            : {}),
        }));
      } catch (err) {
        setThumbError(err instanceof Error ? err.message : '스냅샷 캡처 중 오류가 발생했습니다.');
      } finally {
        setThumbBusy(false);
      }
    },
    [stageContainerRef, stageBgClass, activeMeta]
  );

  // Auto-capture initial frame when opening Thumbnail tab if empty
  useEffect(() => {
    if (openTab === 'thumbnail' && !thumbDraft.snapshotDataUrl) {
      syncThumbTextFromStage();
      void handleCaptureStageSnapshot(false);
    }
  }, [openTab, thumbDraft.snapshotDataUrl, syncThumbTextFromStage, handleCaptureStageSnapshot]);

  // Re-render live preview Canvas whenever draft or preview dimension changes
  useEffect(() => {
    if (openTab !== 'thumbnail' || !thumbCanvasRef.current) return;
    void renderThumbnailCanvas(thumbCanvasRef.current, thumbPreviewDim, thumbDraft);
  }, [openTab, thumbPreviewDim, thumbDraft]);

  const handleCopyText = useCallback((id: string, text: string) => {
    playCutePop();
    const markCopied = () => {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1600);
    };

    const fallbackCopy = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        markCopied();
      } finally {
        document.body.removeChild(ta);
      }
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }, []);

  const handleDownloadSingleSrt = (lang: ExportLangCode) => {
    playCutePop();
    const srt = generateSrtForLanguage(lang, activeMeta.seriesNum, timeline, chantMeta);
    const blob = new Blob([srt], { type: 'text/plain;charset=utf-8' });
    triggerBlobDownload(blob, `jollaman-s${activeMeta.seriesNum}-${lang}.srt`);
  };

  const handleDownloadAllSrtZip = () => {
    playCutePop();
    const entries = EXPORT_LANGUAGES.map((lang, i) => ({
      name: `${String(i + 1).padStart(2, '0')}_${lang.code}_${lang.label}.srt`,
      content: generateSrtForLanguage(lang.code, activeMeta.seriesNum, timeline, chantMeta),
    }));
    const zipBlob = createZipBlob(entries);
    triggerBlobDownload(zipBlob, `jollaman-s${activeMeta.seriesNum}-subtitles-8langs.zip`);
  };

  const handleDownloadFormatPackage = async (format: 'shorts' | 'main') => {
    playCutePop();
    setFormatBusy(format);
    try {
      const targetShorts = format === 'shorts';
      if (shortsAspect !== targetShorts) {
        setShortsAspect(targetShorts);
      }
      setCameraZoom(targetShorts ? 0.8 : 1.0);

      // Wait 2 animation frames so SVG viewBox updates cleanly before snapshot capture
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );

      const entries = [
        ...EXPORT_LANGUAGES.map((lang, i) => ({
          name: `${String(i + 1).padStart(2, '0')}_${lang.code}_${lang.label}.srt`,
          content: generateSrtForLanguage(lang.code, activeMeta.seriesNum, timeline, chantMeta),
        })),
        {
          name: format === 'shorts' ? '00_쇼츠용_업로드패키지.txt' : '00_본편용_업로드패키지.txt',
          content: formatFullUploadPackageTxt({
            titles,
            chaptersDescription: chaptersDesc,
            pinnedComment,
            tags: tagsText,
            localizedMeta,
          }),
        },
      ];
      const zipBlob = createZipBlob(entries);
      triggerBlobDownload(
        zipBlob,
        `jollaman-s${activeMeta.seriesNum}-${format === 'shorts' ? 'shorts-9x16' : 'main-16x9'}.zip`
      );

      try {
        const { dataUrl, bgHex } = await captureLiveStageSnapshot(
          stageContainerRef.current,
          stageBgClass
        );
        await exportThumbnailPng(
          targetShorts ? '1080x1920' : '1280x720',
          {
            ...thumbDraft,
            snapshotDataUrl: dataUrl,
            stageBgHex: bgHex,
            badgeText: thumbDraft.badgeText || activeMeta.viralHookTag || '외국인 99% 헷갈리는!',
            headline1: thumbDraft.headline1 || activeMeta.itemKey || activeMeta.seriesTitle,
            headline2: thumbDraft.headline2 || activeMeta.viralHookQuestion || activeMeta.itemLabel,
            footerSub: thumbDraft.footerSub || `${activeMeta.seriesTitle}`,
          },
          `jollaman-s${activeMeta.seriesNum}-${format}`
        );
      } catch {
        // Zip already downloaded cleanly even if snapshot wasn't ready
      }
    } finally {
      setFormatBusy(null);
    }
  };

  const handleDownloadTxtPackage = () => {
    playCutePop();
    const txt = formatFullUploadPackageTxt({
      titles,
      chaptersDescription: chaptersDesc,
      pinnedComment,
      tags: tagsText,
      localizedMeta,
    });
    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
    triggerBlobDownload(blob, `jollaman-s${activeMeta.seriesNum}-youtube-package.txt`);
  };

  const handleCopyAllPackage = () => {
    const txt = formatFullUploadPackageTxt({
      titles,
      chaptersDescription: chaptersDesc,
      pinnedComment,
      tags: tagsText,
      localizedMeta,
    });
    handleCopyText('all-pkg', txt);
  };

  const handleTrimTags500 = () => {
    playCutePop();
    const tokens = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    let trimmed = '';
    for (const tk of tokens) {
      const candidate = trimmed ? `${trimmed}, ${tk}` : tk;
      if (candidate.length <= 500) trimmed = candidate;
      else break;
    }
    setTagsText(trimmed);
  };

  const handleExportThumbPng = async (dim: ThumbnailDimensions) => {
    playCutePop();
    setThumbBusy(true);
    try {
      await exportThumbnailPng(dim, thumbDraft, `jollaman-s${activeMeta.seriesNum}`);
    } finally {
      setThumbBusy(false);
    }
  };

  const handleSelectAspectFormat = (targetShorts: boolean) => {
    playCutePop();
    setShortsAspect(targetShorts);
    setCameraZoom(targetShorts ? 0.8 : 1.0);
  };

  const handleCycleFiveBatch = () => {
    if (allCatalogKeys.length === 0) return;
    playCutePop();
    const start = batchCursor >= allCatalogKeys.length ? 0 : batchCursor;
    const end = Math.min(start + 5, allCatalogKeys.length);
    const slice = allCatalogKeys.slice(start, end);
    setRangeMode('custom');
    setCustomSelectedKeys(slice);
    const nextStart = end >= allCatalogKeys.length ? 0 : end;
    setBatchCursor(nextStart);
    setBatchHint(`쇼츠 컷 ${start + 1}~${end}번 (${slice.length}개 선택됨)`);
    window.setTimeout(() => setBatchHint(null), 2400);
  };

  const handleCycleMobileSpeed = () => {
    playCutePop();
    const steps = [1.0, 1.25, 1.5, 0.75];
    const idx = steps.findIndex((s) => Math.abs(playbackSpeed - s) < 0.04);
    setPlaybackSpeed(steps[(idx + 1) % steps.length]);
  };

  if (!studioOpen) return null;

  const isPlayingOrHook = autoplayActive || introHookActive;
  const tagsCharCount = tagsText.length;
  const tagsOverLimit = tagsCharCount > 500;
  const globalSynced = globalAudienceMode && globalRomanization;

  return (
    <div className="flex flex-col gap-1.5 sm:gap-2 font-body text-[#0F172A]">
      {/* Mobile Ultra-Compact Zero-Scroll Command Strip (< 640px) */}
      <div className="sm:hidden bg-white border-2 border-[#0F172A] p-1.5 flex flex-col gap-1.5">
        {/* Mobile Row 1: Essential Transport + 9:16 + Clean Record + Tools Drawer */}
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                playCutePop();
                if (isPlayingOrHook) stopAutoplay();
                else startAutoplay();
              }}
              className={`h-8 px-2.5 flex items-center justify-center gap-1 rounded-none border text-[11px] font-black cursor-pointer whitespace-nowrap shrink-0 ${
                isPlayingOrHook
                  ? 'bg-[#DC2626] border-[#DC2626] text-white'
                  : 'bg-[#0F172A] border-[#0F172A] text-white'
              }`}
              title={isPlayingOrHook ? '정지' : '재생'}
            >
              <span aria-hidden="true">{isPlayingOrHook ? '⏹' : '▶'}</span>
              <span>{isPlayingOrHook ? '정지' : '재생'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                togglePause();
              }}
              className={`h-8 w-8 flex items-center justify-center rounded-none border text-[11px] font-bold cursor-pointer shrink-0 ${
                isPaused
                  ? 'bg-[#DC2626] border-[#DC2626] text-white'
                  : 'bg-white border-[#0F172A] text-[#0F172A]'
              }`}
              aria-label={isPaused ? '계속 재생' : '일시정지'}
            >
              {isPaused ? '▶' : '⏸'}
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setKoreanSpeechEnabled(!koreanSpeechEnabled);
              }}
              className={`h-8 w-7 flex items-center justify-center rounded-none border text-[11px] cursor-pointer shrink-0 ${
                koreanSpeechEnabled
                  ? 'border-[#0F172A] bg-white text-[#0F172A]'
                  : 'border-slate-300 bg-slate-100 text-slate-400'
              }`}
              aria-label="음성 ON/OFF"
            >
              {koreanSpeechEnabled ? '🔊' : '🔇'}
            </button>

            <BgmCompactButton
              enabled={bgmEnabled}
              volumeLevel={bgmVolumeLevel}
              onToggleEnabled={toggleBgm}
              onSelectVolume={setBgmVolumeLevel}
            />
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectAspectFormat(!shortsAspect)}
              className={`h-8 px-2 rounded-none border font-mono-num text-[11px] font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                shortsAspect
                  ? 'bg-[#DC2626] border-[#DC2626] text-white'
                  : 'bg-[#0F172A] border-[#0F172A] text-white'
              }`}
              title="9:16 쇼츠 / 16:9 본편 전환"
            >
              {shortsAspect ? '9:16' : '16:9'}
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setCleanRecordMode(true);
              }}
              className="h-8 px-2 rounded-none border border-[#DC2626] bg-white text-[#DC2626] text-[11px] font-black cursor-pointer whitespace-nowrap shrink-0"
              title="무버튼 녹화 시작"
            >
              🎥녹화
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setShowMobileTools((v) => !v);
              }}
              aria-expanded={showMobileTools}
              className={`h-8 px-2 rounded-none border text-[11px] font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                showMobileTools
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-slate-300 bg-slate-50 text-[#0F172A]'
              }`}
              title="추가 설정 및 내보내기 열기"
            >
              ⚙{showMobileTools ? '▲' : '▼'}
            </button>
          </div>
        </div>

        {/* Mobile Row 2: Unit Select + Item Count + 5-Cut + Speed Cycle */}
        <div className="flex items-center gap-1">
          {unitControls && (
            <select
              value={unitControls.activeSeries}
              onChange={(e) => {
                const target = unitControls.orderedSeries.find((s) => s.id === e.target.value);
                if (target) {
                  unitControls.onSelectUnit(target.id, target.category);
                }
              }}
              aria-label="단원 선택"
              className="h-8 px-1.5 border border-[#0F172A] bg-white text-[11px] font-bold text-[#0F172A] rounded-none cursor-pointer focus:outline-none flex-1 min-w-0 truncate"
            >
              {UNIT_CATEGORY_ORDER.map((cat) => {
                const groupItems = unitControls.orderedSeries.filter((s) => s.category === cat);
                if (groupItems.length === 0) return null;
                return (
                  <optgroup key={cat} label={unitControls.categoryLabels[cat]}>
                    {groupItems.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
          )}

          <button
            type="button"
            onClick={() => {
              playCutePop();
              setOpenTab((cur) => (cur === 'range' ? null : 'range'));
            }}
            className={`h-8 px-2 rounded-none border text-[11px] font-bold cursor-pointer whitespace-nowrap shrink-0 ${
              openTab === 'range'
                ? 'border-[#0F172A] bg-[#0F172A] text-white'
                : 'border-[#0F172A] bg-white text-[#0F172A]'
            }`}
          >
            항목({selectedItems.length})
          </button>

          {allCatalogKeys.length > 5 && (
            <button
              type="button"
              onClick={handleCycleFiveBatch}
              className="h-8 px-2 rounded-none border border-[#DC2626] bg-rose-50 text-[#DC2626] text-[11px] font-bold cursor-pointer whitespace-nowrap shrink-0"
              title="5개씩 쇼츠 구간 컷"
            >
              ✂5컷
            </button>
          )}

          <button
            type="button"
            onClick={handleCycleMobileSpeed}
            className="h-8 px-2 rounded-none border border-slate-300 bg-white text-[#0F172A] font-mono-num text-[11px] font-bold cursor-pointer whitespace-nowrap shrink-0"
            title="재생 배속 순환 (1.0x → 1.25x → 1.5x → 0.75x)"
          >
            {Number(playbackSpeed.toFixed(2))}x
          </button>
        </div>

        {/* Mobile Collapsible Tools Drawer (hidden by default to prevent vertical scroll) */}
        {showMobileTools && (
          <div className="pt-1.5 border-t border-slate-200 flex flex-col gap-1.5 text-[11px]">
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  applyViralPreset();
                }}
                className="h-7 px-2 rounded-none border border-[#DC2626] bg-[#DC2626] text-white font-bold cursor-pointer whitespace-nowrap"
              >
                ✨추천세팅
              </button>
              <button
                type="button"
                onClick={() => void handleDownloadFormatPackage(shortsAspect ? 'shorts' : 'main')}
                disabled={formatBusy !== null}
                className="h-7 px-2 rounded-none border border-[#0F172A] bg-[#0F172A] text-white font-bold cursor-pointer whitespace-nowrap disabled:opacity-60"
              >
                {formatBusy ? '저장...' : '⬇패키지'}
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setOpenTab((cur) => (cur === 'thumbnail' ? null : 'thumbnail'));
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer whitespace-nowrap ${
                  openTab === 'thumbnail' ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-300 text-[#0F172A]'
                }`}
              >
                🖼썸네일
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setOpenTab((cur) => (cur === 'export' ? null : 'export'));
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer whitespace-nowrap ${
                  openTab === 'export' ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-300 text-[#0F172A]'
                }`}
              >
                📋문구·자막
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setOpenTab((cur) => (cur === 'controls' ? null : 'controls'));
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer whitespace-nowrap ${
                  openTab === 'controls' ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-300 text-[#0F172A]'
                }`}
              >
                ⏱체류시간
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1">
              <select
                value={rangeMode}
                onChange={(e) => {
                  playCutePop();
                  setRangeMode(e.target.value as ShortsRangeMode);
                }}
                aria-label="촬영 범위 선택"
                className="h-7 px-1.5 border border-slate-300 bg-white text-[11px] font-bold text-[#0F172A] rounded-none"
              >
                {RANGE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>

              {SHORTS_STAGE_ASPECT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    playCutePop();
                    if (!shortsAspect) setShortsAspect(true);
                    setStageAspectPreset(opt.id);
                  }}
                  className={`h-7 px-2 rounded-none border font-mono-num font-bold cursor-pointer ${
                    stageAspectPreset === opt.id ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-300 text-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setSimpleWhiteShorts(!simpleWhiteShorts);
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer ${
                  shortsAspect && simpleWhiteShorts ? 'border-[#DC2626] bg-rose-50 text-[#DC2626]' : 'border-slate-300 bg-white text-slate-700'
                }`}
              >
                심플
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setShortsSafeZoneGuide(!shortsSafeZoneGuide);
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer ${
                  shortsSafeZoneGuide ? 'border-[#DC2626] bg-rose-50 text-[#DC2626]' : 'border-slate-300 bg-white text-slate-700'
                }`}
              >
                안전
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  const next = !globalSynced;
                  setGlobalAudienceMode(next);
                  setGlobalRomanization(next);
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer ${
                  globalSynced ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                글로벌EN
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setQuickCutMode(!quickCutMode);
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer ${
                  quickCutMode ? 'border-[#DC2626] bg-rose-50 text-[#DC2626]' : 'border-slate-300 bg-white text-slate-700'
                }`}
              >
                숏컷
              </button>
              <button
                type="button"
                disabled={isVisualSyncedUnit}
                onClick={() => {
                  if (isVisualSyncedUnit) return;
                  playCutePop();
                  setComicBubbleEnabled(!comicBubbleEnabled);
                }}
                title={
                  isVisualSyncedUnit
                    ? '이 단원은 최종 본편 화면과 동기화되어 말풍선이 표시되지 않습니다'
                    : '장면 코믹 말풍선 ON/OFF'
                }
                className={`h-7 px-2 rounded-none border font-bold ${
                  isVisualSyncedUnit
                    ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                    : comicBubbleEnabled
                    ? 'border-[#0F172A] bg-white text-[#0F172A] cursor-pointer'
                    : 'border-slate-300 bg-slate-50 text-slate-400 cursor-pointer'
                }`}
              >
                말풍선
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setInfiniteLoop(!infiniteLoop);
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer ${
                  infiniteLoop ? 'border-[#0F172A] bg-[#0F172A] text-white' : 'border-slate-300 bg-white text-slate-600'
                }`}
              >
                루프
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setIntroHookEnabled(!introHookEnabled);
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer ${
                  introHookEnabled ? 'border-[#0F172A] bg-white text-[#0F172A]' : 'border-slate-300 bg-slate-50 text-slate-400'
                }`}
              >
                후킹
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setShowHookEditor((v) => !v);
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer ${
                  showHookEditor ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                ✎후킹
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <label className="flex items-center gap-1.5 bg-slate-50 border border-slate-300 px-2 py-1 font-bold">
                <span>배속</span>
                <input
                  type="range"
                  min={0.5}
                  max={2.0}
                  step={0.05}
                  value={playbackSpeed}
                  onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}
                  className="flex-1 min-w-0 accent-[#DC2626]"
                />
                <span className="font-mono-num text-[#DC2626]">{playbackSpeed.toFixed(2)}x</span>
              </label>
              <label className="flex items-center gap-1.5 bg-slate-50 border border-slate-300 px-2 py-1 font-bold">
                <span>줌</span>
                <input
                  type="range"
                  min={0.7}
                  max={1.8}
                  step={0.05}
                  value={cameraZoom}
                  onChange={(e) => setCameraZoom(parseFloat(e.target.value))}
                  className="flex-1 min-w-0 accent-[#DC2626]"
                />
                <span className="font-mono-num">{cameraZoom.toFixed(2)}x</span>
              </label>
            </div>
          </div>
        )}

        {batchHint && <p className="text-[11px] font-bold text-[#DC2626]">{batchHint}</p>}
      </div>

      {/* Desktop Mega-YouTuber Top Command Deck (>= 640px) */}
      <div className="hidden sm:flex bg-white border-2 border-[#0F172A] p-3 flex-col gap-2.5">
        {/* Row 1: Left-Anchored Transport & Audio + Right-Anchored Format, Record & 1-Click Package */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                playCutePop();
                if (isPlayingOrHook) stopAutoplay();
                else startAutoplay();
              }}
              className={`h-10 px-3.5 sm:px-4 flex items-center justify-center gap-1.5 rounded-none border-2 text-xs sm:text-sm font-black cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                isPlayingOrHook
                  ? 'bg-[#DC2626] border-[#DC2626] text-white hover:bg-[#B91C1C]'
                  : 'bg-[#0F172A] border-[#0F172A] text-white hover:bg-slate-800'
              }`}
              title={isPlayingOrHook ? '전체감상 정지' : '선택 범위 재생 시작'}
            >
              <span aria-hidden="true">{isPlayingOrHook ? '⏹' : '▶'}</span>
              <span>{isPlayingOrHook ? '정지' : '재생'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                togglePause();
              }}
              className={`h-10 px-3 flex items-center justify-center gap-1 rounded-none border-2 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                isPaused
                  ? 'bg-[#DC2626] border-[#DC2626] text-white hover:bg-[#B91C1C]'
                  : 'bg-white border-[#0F172A] text-[#0F172A] hover:bg-slate-50'
              }`}
              title={isPaused ? '계속 재생' : '일시정지'}
            >
              <span aria-hidden="true">{isPaused ? '▶' : '⏸'}</span>
              <span className="hidden sm:inline">{isPaused ? '계속' : '일시정지'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setInfiniteLoop(!infiniteLoop);
              }}
              className={`h-10 px-2.5 flex items-center justify-center gap-1 rounded-none border-2 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                infiniteLoop
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-slate-300 bg-white text-slate-600 hover:border-[#0F172A]'
              }`}
              title="끝까지 가면 처음부터 무한 반복"
            >
              <span aria-hidden="true">🔁</span>
              <span>루프</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setKoreanSpeechEnabled(!koreanSpeechEnabled);
              }}
              className={`h-10 px-2.5 flex items-center justify-center gap-1 rounded-none border-2 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                koreanSpeechEnabled
                  ? 'border-[#0F172A] bg-white text-[#0F172A] hover:bg-slate-50'
                  : 'border-slate-300 bg-slate-100 text-slate-400'
              }`}
              title={koreanSpeechEnabled ? '음성 ON (클릭 시 끄기)' : '음성 OFF (클릭 시 켜기)'}
              aria-label="음성 ON/OFF"
            >
              <span aria-hidden="true">{koreanSpeechEnabled ? '🔊' : '🔇'}</span>
              <span className="hidden md:inline">음성</span>
            </button>

            <BgmCompactButton
              enabled={bgmEnabled}
              volumeLevel={bgmVolumeLevel}
              onToggleEnabled={toggleBgm}
              onSelectVolume={setBgmVolumeLevel}
            />

            {/* Unboxed Tabular Telemetry Readout */}
            <div className="font-mono-num tabular-nums flex items-center gap-1.5 pl-1 text-xs sm:text-sm font-bold text-slate-600 whitespace-nowrap">
              <span className="text-[#DC2626]">{shortsAspect ? '9:16' : '16:9'}</span>
              <span aria-hidden="true">·</span>
              <span>{playbackSpeed.toFixed(2)}x</span>
              <span aria-hidden="true">·</span>
              <span>{selectedItems.length}개</span>
              <span aria-hidden="true">·</span>
              <span>{timeline.totalDurationSec.toFixed(0)}s</span>
              {activeMeta.itemKey && (
                <>
                  <span aria-hidden="true" className="hidden sm:inline">·</span>
                  <span className="hidden sm:inline text-[#0F172A]">
                    {activeMeta.itemKey} ({activeMeta.partIndex}/{activeMeta.partTotal})
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Right-Anchored Creator Format, Record & One-Click Package Export */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="inline-flex items-stretch border-2 border-[#0F172A] divide-x divide-[#0F172A] shrink-0"
              role="group"
              aria-label="영상 비율 선택"
            >
              <button
                type="button"
                onClick={() => handleSelectAspectFormat(true)}
                className={`h-9 px-2.5 sm:px-3 text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                  shortsAspect
                    ? 'bg-[#DC2626] text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                9:16 쇼츠
              </button>
              <button
                type="button"
                onClick={() => handleSelectAspectFormat(false)}
                className={`h-9 px-2.5 sm:px-3 text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                  !shortsAspect
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                16:9 본편
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setCleanRecordMode(true);
              }}
              className="h-10 px-3 sm:px-3.5 rounded-none border-2 border-[#DC2626] bg-white hover:bg-rose-50 text-[#DC2626] text-xs sm:text-sm font-black cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              title={`현재 화면 비율(${shortsAspect ? '9:16 쇼츠' : '16:9 본편'}) 그대로 무버튼 녹화 시작`}
            >
              🎥 무버튼 녹화
            </button>

            <button
              type="button"
              onClick={() => void handleDownloadFormatPackage(shortsAspect ? 'shorts' : 'main')}
              disabled={formatBusy !== null}
              className="h-10 px-3 sm:px-3.5 rounded-none border-2 border-[#0F172A] bg-[#0F172A] hover:bg-slate-800 disabled:opacity-60 text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              title={`현재 선택(${shortsAspect ? '9:16 쇼츠' : '16:9 본편'}) 썸네일 PNG + 8개국어 자막 ZIP 저장`}
            >
              {formatBusy ? '저장 중...' : `⬇ ${shortsAspect ? '쇼츠' : '본편'} 패키지`}
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setOpenTab((cur) => (cur === 'thumbnail' ? null : 'thumbnail'));
              }}
              className={`h-10 px-2.5 sm:px-3 rounded-none border-2 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                openTab === 'thumbnail'
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-[#0F172A]'
              }`}
              title="실시간 무대 스냅샷 썸네일 제작"
            >
              🖼 썸네일
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setOpenTab((cur) => (cur === 'export' ? null : 'export'));
              }}
              className={`h-10 px-2.5 sm:px-3 rounded-none border-2 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                openTab === 'export'
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-[#0F172A]'
              }`}
              title="유튜브 제목·챕터·고정댓글·태그 및 8개국어 자막 열기"
            >
              📋 업로드 문구
            </button>
          </div>
        </div>

        {/* Row 2: Unit & Range Dropdowns + 5-Shorts Cut + Pulled-Out Framing & Audience Toggles */}
        <div className="pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
            {unitControls && (
              <label className="flex items-center gap-1.5 min-w-0">
                <span className="font-bold text-slate-600 whitespace-nowrap shrink-0">단원</span>
                <select
                  value={unitControls.activeSeries}
                  onChange={(e) => {
                    const target = unitControls.orderedSeries.find((s) => s.id === e.target.value);
                    if (target) {
                      unitControls.onSelectUnit(target.id, target.category);
                    }
                  }}
                  aria-label="단원 선택"
                  className="h-9 px-2.5 border border-[#0F172A] bg-white text-xs font-bold text-[#0F172A] rounded-none cursor-pointer focus:outline-none max-w-[200px] sm:max-w-[240px] truncate"
                >
                  {UNIT_CATEGORY_ORDER.map((cat) => {
                    const groupItems = unitControls.orderedSeries.filter((s) => s.category === cat);
                    if (groupItems.length === 0) return null;
                    return (
                      <optgroup key={cat} label={unitControls.categoryLabels[cat]}>
                        {groupItems.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.label}
                          </option>
                        ))}
                      </optgroup>
                    );
                  })}
                </select>
              </label>
            )}

            <label className="flex items-center gap-1.5 min-w-0">
              <span className="font-bold text-slate-600 whitespace-nowrap shrink-0 hidden sm:inline">
                범위
              </span>
              <select
                value={rangeMode}
                onChange={(e) => {
                  playCutePop();
                  setRangeMode(e.target.value as ShortsRangeMode);
                }}
                aria-label="촬영 범위 선택"
                className="h-9 px-2.5 border border-slate-300 hover:border-[#0F172A] bg-white text-xs font-bold text-[#0F172A] rounded-none cursor-pointer focus:outline-none"
              >
                {RANGE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setOpenTab((cur) => (cur === 'range' ? null : 'range'));
              }}
              aria-expanded={openTab === 'range'}
              className={`h-9 px-3 rounded-none border text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                openTab === 'range'
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-[#0F172A] bg-white text-[#0F172A] hover:bg-slate-50'
              }`}
            >
              세부 선택 ({selectedItems.length}/{allCatalogKeys.length}){' '}
              {openTab === 'range' ? '▲' : '▼'}
            </button>

            {allCatalogKeys.length > 5 && (
              <button
                type="button"
                onClick={handleCycleFiveBatch}
                className="h-9 px-2.5 rounded-none border border-[#DC2626] bg-rose-50 hover:bg-[#DC2626] hover:text-white text-[#DC2626] text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                title="쇼츠 촬영용으로 5개씩 구간을 넘기며 선택합니다"
              >
                ✂ 5개 쇼츠 컷
              </button>
            )}
          </div>

          {/* Pulled-Out Framing, Shorts Pacing & Audience Controls */}
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <div
              className="inline-flex items-stretch border border-slate-300 divide-x divide-slate-300 shrink-0"
              role="group"
              aria-label="무대 비율"
            >
              {SHORTS_STAGE_ASPECT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    playCutePop();
                    if (!shortsAspect) setShortsAspect(true);
                    setStageAspectPreset(opt.id);
                  }}
                  className={`h-9 font-mono-num px-2.5 text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                    stageAspectPreset === opt.id && shortsAspect
                      ? 'bg-[#DC2626] text-white'
                      : stageAspectPreset === opt.id
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                  title={`무대 비율 ${opt.label}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                if (!shortsAspect) {
                  setShortsAspect(true);
                  setCameraZoom(0.8);
                  setSimpleWhiteShorts(true);
                } else {
                  setSimpleWhiteShorts(!simpleWhiteShorts);
                }
              }}
              className={`h-9 px-2.5 rounded-none border text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                shortsAspect && simpleWhiteShorts
                  ? 'border-[#DC2626] bg-rose-50 text-[#DC2626]'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-[#0F172A]'
              }`}
              title="화이트 심플 쇼츠 배경 ON/OFF"
            >
              심플
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                const next = !shortsSafeZoneGuide;
                if (next && !shortsAspect) {
                  setShortsAspect(true);
                  setCameraZoom(0.8);
                }
                setShortsSafeZoneGuide(next);
              }}
              className={`h-9 px-2.5 rounded-none border text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                shortsSafeZoneGuide
                  ? 'border-[#DC2626] bg-rose-50 text-[#DC2626]'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-[#0F172A]'
              }`}
              title="유튜브 쇼츠 UI 가림 안전영역 미리보기"
            >
              안전영역
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                const next = !globalSynced;
                setGlobalAudienceMode(next);
                setGlobalRomanization(next);
              }}
              className={`h-9 px-2.5 rounded-none border text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                globalSynced
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-[#0F172A]'
              }`}
              title="글로벌 시청자용 로마자 및 영문 가이드 동시 표시"
            >
              글로벌 EN
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setQuickCutMode(!quickCutMode);
              }}
              className={`h-9 px-2.5 rounded-none border text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                quickCutMode
                  ? 'border-[#DC2626] bg-rose-50 text-[#DC2626]'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-[#0F172A]'
              }`}
              title="짧고 빠른 템포로 전환하는 숏컷 모드"
            >
              숏컷
            </button>

            <button
              type="button"
              disabled={isVisualSyncedUnit}
              onClick={() => {
                if (isVisualSyncedUnit) return;
                playCutePop();
                setComicBubbleEnabled(!comicBubbleEnabled);
              }}
              className={`h-9 px-2.5 rounded-none border text-xs font-bold whitespace-nowrap shrink-0 ${
                isVisualSyncedUnit
                  ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                  : comicBubbleEnabled
                  ? 'border-[#0F172A] bg-white text-[#0F172A] cursor-pointer'
                  : 'border-slate-300 bg-slate-50 text-slate-400 cursor-pointer'
              }`}
              title={
                isVisualSyncedUnit
                  ? '이 단원은 최종 본편 화면과 동기화되어 말풍선이 표시되지 않습니다'
                  : '장면 코믹 말풍선 ON/OFF'
              }
            >
              말풍선
            </button>

            <div className="inline-flex items-stretch shrink-0">
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setIntroHookEnabled(!introHookEnabled);
                }}
                className={`h-9 px-2.5 rounded-none border text-xs font-bold cursor-pointer whitespace-nowrap ${
                  introHookEnabled
                    ? 'border-[#0F172A] bg-white text-[#0F172A]'
                    : 'border-slate-300 bg-slate-50 text-slate-400'
                }`}
                title="초반 1.5초 후킹 인트로 ON/OFF"
              >
                {introHookEnabled ? '☑ 후킹' : '☐ 후킹'}
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setShowHookEditor((v) => !v);
                }}
                className={`h-9 w-8 flex items-center justify-center rounded-none border border-l-0 text-xs cursor-pointer transition-colors ${
                  showHookEditor
                    ? 'bg-[#0F172A] border-[#0F172A] text-white'
                    : 'bg-white border-slate-300 text-slate-700 hover:border-[#0F172A]'
                }`}
                title="1.5초 후킹 문구 편집"
                aria-label="후킹 편집 열기/닫기"
              >
                ✎
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                applyViralPreset();
              }}
              className="h-9 px-2.5 rounded-none border border-[#DC2626] bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              title="9:16 + 1:1 + 훅 + 말풍선 바이럴 추천 세팅 일괄 적용"
            >
              추천 세팅
            </button>
          </div>
        </div>

        {/* Row 3: Pulled-Out Speed Presets & Slider + Camera Zoom Slider + Fine-Tuning Drawer */}
        <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[260px]">
            <div className="inline-flex items-stretch border border-slate-300 divide-x divide-slate-300 shrink-0">
              {[0.75, 1.0, 1.25, 1.5].map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => {
                    playCutePop();
                    setPlaybackSpeed(sp);
                  }}
                  className={`font-mono-num tabular-nums px-2 py-1 text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                    Math.abs(playbackSpeed - sp) < 0.03
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {sp}x
                </button>
              ))}
            </div>

            <label className="flex-1 min-w-[130px] max-w-[210px] flex items-center gap-2 bg-slate-50 border border-slate-300 px-2.5 py-1 font-bold text-slate-800">
              <span className="whitespace-nowrap shrink-0">배속</span>
              <input
                type="range"
                min={0.5}
                max={2.0}
                step={0.05}
                value={playbackSpeed}
                onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}
                className="flex-1 min-w-0 accent-[#DC2626] cursor-pointer"
              />
              <span className="font-mono-num tabular-nums font-bold text-[#DC2626] w-10 text-right shrink-0">
                {playbackSpeed.toFixed(2)}x
              </span>
            </label>

            <label className="flex-1 min-w-[130px] max-w-[210px] flex items-center gap-2 bg-slate-50 border border-slate-300 px-2.5 py-1 font-bold text-slate-800">
              <span className="whitespace-nowrap shrink-0">줌</span>
              <input
                type="range"
                min={0.7}
                max={1.8}
                step={0.05}
                value={cameraZoom}
                onChange={(e) => setCameraZoom(parseFloat(e.target.value))}
                className="flex-1 min-w-0 accent-[#DC2626] cursor-pointer"
              />
              <span className="font-mono-num tabular-nums font-bold text-[#0F172A] w-10 text-right shrink-0">
                {cameraZoom.toFixed(2)}x
              </span>
            </label>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                playCutePop();
                setCameraZoom(cameraZoom >= 0.95 ? 0.8 : 1.0);
              }}
              className="font-mono-num tabular-nums px-2.5 py-1 rounded-none border border-slate-300 bg-white hover:border-[#0F172A] text-xs font-bold text-slate-700 cursor-pointer whitespace-nowrap"
              title="0.8x 전체뷰 / 1.0x 기본뷰 빠르게 전환"
            >
              줌 전환
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setOpenTab((cur) => (cur === 'controls' ? null : 'controls'));
              }}
              aria-expanded={openTab === 'controls'}
              className={`px-2.5 py-1 rounded-none border text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                openTab === 'controls'
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-[#0F172A]'
              }`}
              title="장면 체류시간 및 부가 오버레이 설정"
            >
              ⚙ 연출·타이밍 {openTab === 'controls' ? '▲' : '▼'}
            </button>
          </div>
        </div>

        {batchHint && <p className="text-xs font-bold text-[#DC2626]">{batchHint}</p>}
      </div>

      {/* Collapsible 1.5s Intro Hook Editor */}
      {showHookEditor && (
        <div className="border-2 border-[#0F172A] bg-slate-50 p-2.5 flex flex-col gap-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => {
                playCutePop();
                setIntroHookSubtitleEnabled(!introHookSubtitleEnabled);
              }}
              disabled={!introHookEnabled}
              className="px-2.5 py-1 rounded-none border border-[#0F172A] bg-white font-bold text-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 flex items-center gap-1"
            >
              <span className={introHookEnabled && introHookSubtitleEnabled ? 'text-[#DC2626]' : 'text-slate-400'}>
                {introHookEnabled && introHookSubtitleEnabled ? '☑' : '☐'}
              </span>
              <span>후킹 자막</span>
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  previewIntroHook();
                }}
                className="px-2.5 py-1 rounded-none border border-[#0F172A] bg-white hover:bg-slate-100 text-[#0F172A] font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                ▶ 1.5초 미리보기
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  resetIntroHookDefaults();
                }}
                className="px-2.5 py-1 rounded-none border border-slate-300 bg-white hover:border-[#0F172A] text-slate-700 font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                자동생성
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setShowHookEditor(false);
                }}
                className="px-2.5 py-1 rounded-none border border-slate-300 bg-white text-slate-600 font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                닫기 ✕
              </button>
            </div>
          </div>

          {introHookEnabled && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label className="flex items-start gap-2 bg-white border border-slate-300 px-2.5 py-1.5 min-w-0">
                <span className="font-bold text-slate-600 whitespace-nowrap shrink-0 pt-0.5">
                  장면(EN)
                </span>
                <textarea
                  rows={2}
                  value={introHookTitle}
                  onChange={(e) => setIntroHookTitle(e.target.value)}
                  placeholder="English hook headline (Enter for line break)"
                  className="flex-1 min-w-0 bg-transparent font-bold text-slate-950 focus:outline-none resize-none leading-snug"
                />
              </label>
              <div className="flex flex-col gap-1.5 min-w-0">
                <label className="flex items-center gap-2 bg-white border border-slate-300 px-2.5 py-1 min-w-0">
                  <span className="font-bold text-slate-600 whitespace-nowrap shrink-0">
                    한글병기
                  </span>
                  <input
                    type="text"
                    value={introHookTitleKo}
                    onChange={(e) => setIntroHookTitleKo(e.target.value)}
                    placeholder="영문 아래 작게 표시할 한글 문구"
                    className="flex-1 min-w-0 bg-transparent font-bold text-slate-950 focus:outline-none"
                  />
                </label>
                <label
                  className={`flex items-center gap-2 bg-white border border-slate-300 px-2.5 py-1 min-w-0 ${
                    introHookSubtitleEnabled ? '' : 'opacity-50'
                  }`}
                >
                  <span className="font-bold text-slate-600 whitespace-nowrap shrink-0">자막</span>
                  <input
                    type="text"
                    value={introHookSubtitle}
                    disabled={!introHookSubtitleEnabled}
                    onChange={(e) => setIntroHookSubtitle(e.target.value)}
                    placeholder="초반 1.5초 후킹 자막"
                    className="flex-1 min-w-0 bg-transparent font-bold text-slate-950 focus:outline-none"
                  />
                </label>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Drawer 0: Fine-Tuning Hold Timing & Secondary Overlays */}
      {openTab === 'controls' && (
        <div className="bg-white border-2 border-[#0F172A] p-3 flex flex-col gap-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-black text-[#0F172A]">세부 연출 &amp; 체류 시간</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setCameraZoom(shortsAspect ? 0.8 : 1.0);
                  setPlaybackSpeed(1.0);
                  setAftermathHoldSec(1.3);
                  setRevealHoldSec(1.8);
                }}
                className="px-2.5 py-1 rounded-none border border-[#0F172A] bg-white hover:bg-slate-50 text-[#0F172A] font-bold cursor-pointer whitespace-nowrap"
              >
                속도·줌·체류 초기화
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setOpenTab(null);
                }}
                className="px-2.5 py-1 rounded-none border border-slate-300 bg-slate-100 text-slate-700 font-bold cursor-pointer whitespace-nowrap"
              >
                닫기 ✕
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <label className="flex items-center gap-2 bg-slate-50 border border-slate-300 px-2.5 py-1.5 min-w-0">
              <span className="font-bold whitespace-nowrap shrink-0">장면 체류</span>
              <input
                type="range"
                min={0.4}
                max={5.0}
                step={0.1}
                value={aftermathHoldSec}
                onChange={(e) => setAftermathHoldSec(parseFloat(e.target.value))}
                className="flex-1 min-w-0 accent-[#DC2626] cursor-pointer"
              />
              <span className="font-mono-num tabular-nums w-10 text-right text-[#DC2626] font-bold shrink-0">
                {aftermathHoldSec.toFixed(1)}s
              </span>
            </label>

            <label className="flex items-center gap-2 bg-slate-50 border border-slate-300 px-2.5 py-1.5 min-w-0">
              <span className="font-bold whitespace-nowrap shrink-0">카드 체류</span>
              <input
                type="range"
                min={0.6}
                max={5.0}
                step={0.1}
                value={revealHoldSec}
                onChange={(e) => setRevealHoldSec(parseFloat(e.target.value))}
                className="flex-1 min-w-0 accent-[#DC2626] cursor-pointer"
              />
              <span className="font-mono-num tabular-nums w-10 text-right font-bold shrink-0">
                {revealHoldSec.toFixed(1)}s
              </span>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { label: '하늘숨김', active: hideSkyTokens, toggle: () => setHideSkyTokens(!hideSkyTokens) },
              { label: '훅자막', active: viralHookEnabled, toggle: () => setViralHookEnabled(!viralHookEnabled) },
              { label: '로마자만', active: globalRomanization, toggle: () => setGlobalRomanization(!globalRomanization) },
              { label: '하단설명', active: showStepHud, toggle: () => setShowStepHud(!showStepHud) },
              { label: '@로고', active: channelWatermarkEnabled, toggle: () => setChannelWatermarkEnabled(!channelWatermarkEnabled) },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  playCutePop();
                  item.toggle();
                }}
                className={`px-2.5 py-1 rounded-none border text-xs font-bold cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                  item.active
                    ? 'border-[#0F172A] bg-white text-[#0F172A]'
                    : 'border-slate-300 bg-slate-50 text-slate-500'
                }`}
              >
                <span className={item.active ? 'text-[#DC2626]' : 'text-slate-400'}>
                  {item.active ? '☑' : '☐'}
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Drawer 1: Collapsible Item Picker */}
      {openTab === 'range' && (
        <div className="bg-white border-2 border-[#0F172A] p-3 flex flex-col gap-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="font-black text-sm text-[#0F172A]">세부 항목 선택</span>
              <span className="font-mono-num tabular-nums font-bold text-[#DC2626]">
                ({selectedItems.length}/{allCatalogKeys.length}개 · {timeline.totalDurationSec.toFixed(1)}s)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setRangeMode('custom');
                  setCustomSelectedKeys(allCatalogKeys);
                }}
                className="px-2.5 py-1 rounded-none border border-slate-300 bg-white hover:border-[#0F172A] text-[#0F172A] font-bold cursor-pointer whitespace-nowrap"
              >
                전체 선택
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setRangeMode('custom');
                  setCustomSelectedKeys(allCatalogKeys.slice(0, 1));
                }}
                className="px-2.5 py-1 rounded-none border border-slate-300 bg-white hover:border-[#0F172A] text-slate-700 font-bold cursor-pointer whitespace-nowrap"
              >
                1개만
              </button>
              {allCatalogKeys.length > 5 && (
                <button
                  type="button"
                  onClick={handleCycleFiveBatch}
                  className="px-2.5 py-1 rounded-none border border-[#DC2626] bg-rose-50 hover:bg-[#DC2626] hover:text-white text-[#DC2626] font-bold cursor-pointer whitespace-nowrap transition-colors"
                >
                  ✂ 5개씩 쇼츠 컷
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  if (autoplayActive) stopAutoplay();
                  else startAutoplay();
                }}
                className="px-3 py-1 rounded-none bg-[#0F172A] hover:bg-slate-800 text-white font-bold cursor-pointer whitespace-nowrap"
              >
                {autoplayActive ? '⏹ 정지' : '▶ 선택 범위 재생'}
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setOpenTab(null);
                }}
                className="px-2.5 py-1 rounded-none border border-slate-300 bg-slate-100 text-slate-700 font-bold cursor-pointer whitespace-nowrap"
              >
                닫기 ✕
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-1.5 max-h-[220px] overflow-y-auto pr-0.5">
            {activeCatalog.map((item) => {
              const checked = selectedKeys.includes(item.key);
              return (
                <label
                  key={item.key}
                  onClick={(e) => {
                    if (rangeMode !== 'single' && rangeMode !== 'custom') {
                      e.preventDefault();
                      playCutePop();
                      setRangeMode('custom');
                      setCustomSelectedKeys([item.key]);
                    }
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-none border text-xs font-bold cursor-pointer transition-colors ${
                    checked
                      ? 'bg-rose-50 border-[#DC2626] text-[#0F172A]'
                      : 'bg-white border-slate-300 text-slate-600 hover:border-[#0F172A]'
                  }`}
                >
                  <input
                    type={rangeMode === 'single' ? 'radio' : 'checkbox'}
                    name="jollaman-range-pick"
                    checked={checked}
                    onChange={() => {
                      playCutePop();
                      if (rangeMode === 'single') {
                        setCustomSelectedKeys([item.key]);
                      } else {
                        if (rangeMode !== 'custom') setRangeMode('custom');
                        setCustomSelectedKeys((prev) => {
                          if (prev.includes(item.key)) {
                            const next = prev.filter((k) => k !== item.key);
                            return next.length > 0 ? next : [item.key];
                          }
                          return [...prev, item.key];
                        });
                      }
                    }}
                    className="accent-[#DC2626] cursor-pointer shrink-0"
                  />
                  <span className="truncate">{item.label}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Drawer 2: Live SVG Snapshot Thumbnail Generator */}
      {openTab === 'thumbnail' && (
        <div className="bg-white border-2 border-[#0F172A] p-3 grid grid-cols-1 md:grid-cols-12 gap-3 items-start text-xs">
          {/* Left: Live Canvas Preview */}
          <div className="md:col-span-5 flex flex-col items-center gap-2 bg-slate-950 p-2.5">
            <div className="w-full flex items-center justify-between gap-2">
              <span className="font-bold text-white">썸네일 미리보기</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    playCutePop();
                    setThumbPreviewDim('1080x1920');
                  }}
                  className={`px-2 py-0.5 rounded-none text-[11px] font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                    thumbPreviewDim === '1080x1920'
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  9:16
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playCutePop();
                    setThumbPreviewDim('1280x720');
                  }}
                  className={`px-2 py-0.5 rounded-none text-[11px] font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                    thumbPreviewDim === '1280x720'
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  16:9
                </button>
              </div>
            </div>

            <canvas
              ref={thumbCanvasRef}
              className={`rounded-none border border-slate-700 bg-slate-950 ${
                thumbPreviewDim === '1080x1920'
                  ? 'w-full max-w-[170px] aspect-[9/16]'
                  : 'w-full max-w-[300px] aspect-[16/9]'
              }`}
            />
          </div>

          {/* Right: Controls + Export Buttons */}
          <div className="md:col-span-7 flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    playCutePop();
                    void handleCaptureStageSnapshot(false);
                  }}
                  disabled={thumbBusy}
                  className="px-2.5 py-1 rounded-none bg-slate-950 hover:bg-slate-800 disabled:opacity-50 text-white font-bold cursor-pointer whitespace-nowrap shrink-0"
                >
                  {thumbBusy ? '캡처...' : '현재 장면 캡처'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playCutePop();
                    void handleCaptureStageSnapshot(true);
                  }}
                  disabled={thumbBusy}
                  className="px-2.5 py-1 rounded-none border border-[#0F172A] bg-white hover:bg-slate-50 text-[#0F172A] font-bold cursor-pointer whitespace-nowrap shrink-0"
                >
                  장면+문구 불러오기
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setOpenTab(null);
                }}
                className="px-2.5 py-1 rounded-none border border-slate-300 bg-slate-100 text-slate-700 font-bold cursor-pointer whitespace-nowrap"
              >
                닫기 ✕
              </button>
            </div>

            {thumbError && <span className="text-[#DC2626] font-bold">{thumbError}</span>}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label className="flex flex-col gap-1">
                <span className="font-bold text-slate-700">포인트 배지</span>
                <input
                  type="text"
                  value={thumbDraft.badgeText}
                  onChange={(e) => setThumbDraft((p) => ({ ...p, badgeText: e.target.value }))}
                  className="px-2 py-1 rounded-none border border-slate-300 bg-white font-bold text-slate-950 focus:border-[#0F172A] focus:outline-none"
                  placeholder="예: 외국인 99% 헷갈리는!"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-bold text-slate-700">하단 리본 문구</span>
                <input
                  type="text"
                  value={thumbDraft.footerSub}
                  onChange={(e) => setThumbDraft((p) => ({ ...p, footerSub: e.target.value }))}
                  className="px-2 py-1 rounded-none border border-slate-300 bg-white font-bold text-slate-950 focus:border-[#0F172A] focus:outline-none"
                  placeholder="예: J-man한글 · 1초 만에 이해하기!"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-bold text-slate-700">헤드라인 1줄</span>
                <input
                  type="text"
                  value={thumbDraft.headline1}
                  onChange={(e) => setThumbDraft((p) => ({ ...p, headline1: e.target.value }))}
                  className="px-2 py-1 rounded-none border border-slate-300 bg-white font-bold text-slate-950 focus:border-[#0F172A] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-bold text-slate-700">헤드라인 2줄 (강조)</span>
                <input
                  type="text"
                  value={thumbDraft.headline2}
                  onChange={(e) => setThumbDraft((p) => ({ ...p, headline2: e.target.value }))}
                  className="px-2 py-1 rounded-none border border-slate-300 bg-white font-bold text-slate-950 focus:border-[#0F172A] focus:outline-none"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => void handleExportThumbPng('1080x1920')}
                disabled={thumbBusy}
                className="px-3 py-1.5 rounded-none bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-50 text-white font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                ⬇ 1080×1920 (쇼츠) PNG
              </button>

              <button
                type="button"
                onClick={() => void handleExportThumbPng('1280x720')}
                disabled={thumbBusy}
                className="px-3 py-1.5 rounded-none bg-[#0F172A] hover:bg-slate-800 disabled:opacity-50 text-white font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                ⬇ 1280×720 (가로) PNG
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Drawer 3: 8-Language .SRT Subtitles & YouTube Upload Package */}
      {openTab === 'export' && (
        <div className="bg-white border-2 border-[#0F172A] p-3 flex flex-col gap-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
            <h3 className="font-black text-sm text-[#0F172A]">
              유튜브 업로드 패키지 &amp; 8개국어 자막 ·{' '}
              <span className="font-mono-num tabular-nums text-[#DC2626]">
                {playbackSpeed.toFixed(2)}x · {timeline.totalDurationSec.toFixed(1)}초
              </span>
            </h3>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopyAllPackage}
                className="px-2.5 py-1 rounded-none bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedId === 'all-pkg' ? '✓ 복사됨' : '전체 복사'}
              </button>
              <button
                type="button"
                onClick={handleDownloadTxtPackage}
                className="px-2.5 py-1 rounded-none bg-[#0F172A] hover:bg-slate-800 text-white font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                .txt 저장
              </button>
              <button
                type="button"
                onClick={handleDownloadAllSrtZip}
                className="px-2.5 py-1 rounded-none border border-[#0F172A] bg-white hover:bg-slate-50 text-[#0F172A] font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                ⬇ 8개국어 자막 ZIP
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setOpenTab(null);
                }}
                className="px-2.5 py-1 rounded-none border border-slate-300 bg-slate-100 text-slate-700 font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                닫기 ✕
              </button>
            </div>
          </div>

          {/* 3 Title Variants + Pattern Switcher */}
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800">1. 추천 제목</span>
                <span className="text-[11px] font-bold text-[#DC2626]">
                  {TITLE_PATTERN_LABELS[titlePatternIndex % 5]}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  cycleTitlePattern();
                }}
                className="px-2 py-0.5 rounded-none border border-[#0F172A] bg-white hover:bg-slate-50 text-[#0F172A] font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                제목 패턴 변경
              </button>
            </div>
            {titles.map((t, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="px-2 py-1 bg-slate-100 border border-slate-300 text-slate-700 font-bold tabular-nums shrink-0">
                  {idx + 1}
                </span>
                <input
                  type="text"
                  value={t}
                  onChange={(e) => {
                    const next: [string, string, string] = [...titles] as [string, string, string];
                    next[idx] = e.target.value;
                    setTitles(next);
                  }}
                  className="flex-1 min-w-0 px-2 py-1 rounded-none border border-slate-300 bg-white font-bold text-slate-950 focus:border-[#0F172A] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleCopyText(`title-${idx}`, t)}
                  className="px-2.5 py-1 rounded-none border border-[#0F172A] bg-white hover:bg-slate-50 font-bold text-[#0F172A] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedId === `title-${idx}` ? '✓' : '복사'}
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-800">2. 챕터 설명란</span>
                <button
                  type="button"
                  onClick={() => handleCopyText('chapters', chaptersDesc)}
                  className="px-2 py-0.5 rounded-none border border-[#0F172A] bg-white hover:bg-slate-50 font-bold text-[#0F172A] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedId === 'chapters' ? '✓' : '복사'}
                </button>
              </div>
              <textarea
                rows={3}
                value={chaptersDesc}
                onChange={(e) => setChaptersDesc(e.target.value)}
                className="w-full p-2 rounded-none border border-slate-300 bg-white font-medium text-slate-950 leading-relaxed tabular-nums focus:border-[#0F172A] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-800">3. 고정댓글 (유입 링크)</span>
                <button
                  type="button"
                  onClick={() => handleCopyText('pinned', pinnedComment)}
                  className="px-2 py-0.5 rounded-none border border-[#0F172A] bg-white hover:bg-slate-50 font-bold text-[#0F172A] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedId === 'pinned' ? '✓' : '복사'}
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-600 whitespace-nowrap">링크:</span>
                <input
                  type="text"
                  value={funnelLink}
                  onChange={(e) => setFunnelLink(e.target.value)}
                  className="flex-1 min-w-0 px-2 py-0.5 rounded-none border border-slate-300 bg-white text-[11px] font-bold text-slate-900 focus:border-[#0F172A] focus:outline-none"
                  placeholder="https://..."
                />
              </div>
              <textarea
                rows={2}
                value={pinnedComment}
                onChange={(e) => setPinnedComment(e.target.value)}
                className="w-full p-2 rounded-none border border-slate-300 bg-white font-medium text-slate-950 leading-relaxed focus:border-[#0F172A] focus:outline-none"
              />
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800">4. 태그</span>
                <span
                  className={`font-mono-num font-bold tabular-nums ${
                    tagsOverLimit ? 'text-[#DC2626]' : 'text-slate-700'
                  }`}
                >
                  {tagsCharCount}/500 {tagsOverLimit ? '(초과)' : ''}
                </span>
              </div>
              <div className="flex items-center gap-1">
                {tagsOverLimit && (
                  <button
                    type="button"
                    onClick={handleTrimTags500}
                    className="px-2 py-0.5 rounded-none bg-[#DC2626] text-white font-bold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    500자 맞춤
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleCopyText('tags', tagsText)}
                  className="px-2 py-0.5 rounded-none border border-[#0F172A] bg-white hover:bg-slate-50 font-bold text-[#0F172A] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedId === 'tags' ? '✓' : '복사'}
                </button>
              </div>
            </div>
            <textarea
              rows={2}
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              className={`w-full p-1.5 rounded-none border font-bold text-slate-950 focus:outline-none ${
                tagsOverLimit ? 'border-[#DC2626] bg-red-50' : 'border-slate-300 bg-white focus:border-[#0F172A]'
              }`}
            />
          </div>

          {/* Individual 8-Lang SRT + Preview + Localized Metadata */}
          <div className="pt-2 border-t border-slate-200 flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="font-bold text-slate-800">5. 개별 자막(.srt) &amp; 8개국어 제목·설명</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    playCutePop();
                    setShowSrtPreview((v) => !v);
                  }}
                  className="px-2 py-0.5 rounded-none border border-[#0F172A] bg-white hover:bg-slate-50 text-[#0F172A] font-bold cursor-pointer whitespace-nowrap shrink-0"
                >
                  {showSrtPreview ? '자막 닫기 ▲' : '자막 미리보기 ▼'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playCutePop();
                    setShowLocalizedMeta((v) => !v);
                  }}
                  className="px-2 py-0.5 rounded-none border border-[#0F172A] bg-white hover:bg-slate-50 font-bold text-[#0F172A] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {showLocalizedMeta ? '8개국어 닫기 ▲' : '8개국어 문구 ▼'}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {EXPORT_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    setPreviewSrtLang(lang.code);
                    handleDownloadSingleSrt(lang.code);
                  }}
                  className="px-2 py-1 rounded-none border border-slate-300 bg-white hover:border-[#0F172A] text-slate-800 font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                  title={`${lang.label}(${lang.nativeName}) .srt 단독 다운로드`}
                >
                  {lang.label} .srt ⬇
                </button>
              ))}
            </div>

            {showSrtPreview && (
              <div className="pt-1 border-t border-slate-200 flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-1">
                  {EXPORT_LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => setPreviewSrtLang(lang.code)}
                      className={`px-2 py-0.5 rounded-none border text-[11px] font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                        previewSrtLang === lang.code
                          ? 'bg-[#DC2626] border-[#DC2626] text-white'
                          : 'bg-white border-slate-300 text-slate-700 hover:border-[#0F172A]'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
                <pre className="p-2 rounded-none bg-slate-950 text-slate-100 font-mono text-[11px] max-h-36 overflow-y-auto whitespace-pre-wrap leading-relaxed tabular-nums">
                  {generateSrtForLanguage(previewSrtLang, activeMeta.seriesNum, timeline, chantMeta)}
                </pre>
              </div>
            )}

            {showLocalizedMeta && localizedMeta.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {localizedMeta.map((loc) => (
                  <div
                    key={loc.lang.code}
                    className="p-2 rounded-none border border-slate-300 bg-slate-50 flex flex-col gap-1 min-w-0"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-slate-950 truncate">{loc.lang.label}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopyText(`loc-t-${loc.lang.code}`, loc.title)}
                          className="px-1.5 py-0.5 rounded-none border border-[#0F172A] bg-white hover:bg-slate-100 text-[11px] font-bold text-[#0F172A] cursor-pointer whitespace-nowrap"
                        >
                          {copiedId === `loc-t-${loc.lang.code}` ? '✓' : '제목복사'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyText(`loc-d-${loc.lang.code}`, loc.description)}
                          className="px-1.5 py-0.5 rounded-none border border-slate-300 bg-white hover:border-[#0F172A] text-[11px] font-bold text-slate-800 cursor-pointer whitespace-nowrap"
                        >
                          {copiedId === `loc-d-${loc.lang.code}` ? '✓' : '설명복사'}
                        </button>
                      </div>
                    </div>
                    <p className="text-[11px] font-bold text-slate-800 truncate">{loc.title}</p>
                    <p className="text-[11px] text-slate-500 truncate">{loc.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
