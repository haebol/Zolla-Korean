import React, { useEffect, useMemo, useRef, useState } from 'react';
import { getBlogUnitProfile } from '../constants/blogUnitProfiles';
import {
  MainCategory,
  SERIES_CATALOG,
  SeriesId,
  SeriesMeta,
} from '../constants/seriesCatalog';
import { useShortsStudio } from '../context/ShortsStudioContext';
import { getStandaloneAppUrl } from '../utils/appUrl';
import { playCutePop } from '../utils/audio';
import { copyFormattedBlogToClipboard, parseBlogBlocks } from '../utils/blogFormatter';
import {
  buildMarkdownBlogDraft,
  extractYouTubeVideoId,
  syncYoutubeUrlInBody,
} from '../utils/blogDraftGenerator';
import { exportHangulHeroBannerPng } from '../utils/blogImageUtils';
import {
  getBlogUnitSceneCatalog,
  resolveBlogUnitStageScene,
} from '../utils/blogUnitScenes';
import { HangulHeroBanner1x1, ResponsiveSquarePreview } from './HangulHeroBanner1x1';

interface SavedUnitBlogState {
  youtubeUrl: string;
  blogTitle: string;
  blogBody: string;
  badge: string;
  bannerTitle: string;
  leftTag: string;
  rightTag: string;
  selectedSceneKey?: string;
  selectedConsonantChar?: string; // legacy migration key for consonants
  useDefaultMeadow?: boolean;
  photoUrl: string | null;
  enhancePhoto: boolean;
}

const STORAGE_KEY = 'jman_hangul_blog_studio_v2';

function loadBlogStorage(): Partial<Record<SeriesId, SavedUnitBlogState>> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<Record<SeriesId, SavedUnitBlogState>>;
  } catch {
    return {};
  }
}

function saveBlogStorage(data: Partial<Record<SeriesId, SavedUnitBlogState>>): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    try {
      const compact: Partial<Record<SeriesId, SavedUnitBlogState>> = {};
      for (const [k, v] of Object.entries(data) as [SeriesId, SavedUnitBlogState][]) {
        if (v) compact[k] = { ...v, photoUrl: null };
      }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }
}

function buildDefaultState(
  series: SeriesMeta,
  appUrl: string,
  catalogItems?: ReturnType<typeof useShortsStudio>['activeCatalog']
): SavedUnitBlogState {
  const profile = getBlogUnitProfile(series.id);
  const sceneCatalog = getBlogUnitSceneCatalog(series.id, false);
  const draft = buildMarkdownBlogDraft({
    series,
    youtubeUrl: '',
    appUrl,
    catalogItems,
  });
  return {
    youtubeUrl: '',
    blogTitle: draft.title,
    blogBody: draft.body,
    badge: profile.bannerBadge,
    bannerTitle: profile.bannerTitleDefault,
    leftTag: profile.leftTagDefault,
    rightTag: profile.rightTagDefault,
    selectedSceneKey: sceneCatalog.defaultKey,
    useDefaultMeadow: false,
    photoUrl: null,
    enhancePhoto: true,
  };
}

interface AdminBlogStudioProps {
  activeSeries: SeriesId;
  onSelectUnit: (seriesId: SeriesId, category: Exclude<MainCategory, 'all'>) => void;
  onOpenWorksheet?: () => void;
}

export const AdminBlogStudio: React.FC<AdminBlogStudioProps> = ({
  activeSeries,
  onSelectUnit,
  onOpenWorksheet,
}) => {
  const { activeCatalog, activeMeta } = useShortsStudio();
  const appUrl = getStandaloneAppUrl();
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const backdropSvgRef = useRef<SVGSVGElement | null>(null);
  const cornerIconSvgRef = useRef<SVGSVGElement | null>(null);

  const currentSeries = useMemo(
    () => SERIES_CATALOG.find((s) => s.id === activeSeries) ?? SERIES_CATALOG[0],
    [activeSeries]
  );

  const profile = useMemo(() => getBlogUnitProfile(currentSeries.id), [currentSeries.id]);

  const matchingCatalog = useMemo(() => {
    return activeMeta?.seriesTitle === currentSeries.theaterTitle ||
      activeMeta?.seriesTitle?.includes(currentSeries.label)
      ? activeCatalog
      : undefined;
  }, [activeCatalog, activeMeta, currentSeries]);

  const [store, setStore] = useState<Partial<Record<SeriesId, SavedUnitBlogState>>>(() =>
    loadBlogStorage()
  );
  const [copiedKey, setCopiedKey] = useState<'title' | 'body' | 'all' | null>(null);
  const [savingPng, setSavingPng] = useState(false);

  const state: SavedUnitBlogState = useMemo(() => {
    return store[activeSeries] ?? buildDefaultState(currentSeries, appUrl, matchingCatalog);
  }, [store, activeSeries, currentSeries, appUrl, matchingCatalog]);

  useEffect(() => {
    if (!store[activeSeries]) {
      setStore((prev) => {
        if (prev[activeSeries]) return prev;
        const next = {
          ...prev,
          [activeSeries]: buildDefaultState(currentSeries, appUrl, matchingCatalog),
        };
        saveBlogStorage(next);
        return next;
      });
    }
  }, [activeSeries, currentSeries, appUrl, matchingCatalog, store]);

  const updateState = (updater: (prev: SavedUnitBlogState) => SavedUnitBlogState) => {
    setStore((prev) => {
      const base = prev[activeSeries] ?? buildDefaultState(currentSeries, appUrl, matchingCatalog);
      const next = { ...prev, [activeSeries]: updater(base) };
      saveBlogStorage(next);
      return next;
    });
  };

  const requestedSceneKey =
    state.selectedSceneKey ??
    (currentSeries.id === 'consonants' ? state.selectedConsonantChar : undefined);

  const stageResolution = useMemo(
    () =>
      resolveBlogUnitStageScene(
        currentSeries.id,
        requestedSceneKey,
        Boolean(state.useDefaultMeadow)
      ),
    [currentSeries.id, requestedSceneKey, state.useDefaultMeadow]
  );

  const previewBlocks = useMemo(() => parseBlogBlocks(state.blogBody), [state.blogBody]);

  const handleResetBannerAuto = () => {
    playCutePop();
    const freshCatalog = getBlogUnitSceneCatalog(currentSeries.id, false);
    updateState((prev) => ({
      ...prev,
      badge: profile.bannerBadge,
      bannerTitle: profile.bannerTitleDefault,
      leftTag: profile.leftTagDefault,
      rightTag: profile.rightTagDefault,
      selectedSceneKey: freshCatalog.defaultKey,
      selectedConsonantChar: undefined,
      useDefaultMeadow: false,
      photoUrl: null,
      enhancePhoto: true,
    }));
  };

  const handleRefreshDraft = () => {
    playCutePop();
    updateState((prev) => {
      const fresh = buildMarkdownBlogDraft({
        series: currentSeries,
        youtubeUrl: prev.youtubeUrl,
        appUrl,
        catalogItems: matchingCatalog,
      });
      return {
        ...prev,
        blogTitle: fresh.title,
        blogBody: fresh.body,
      };
    });
  };

  const handleYoutubeChange = (rawUrl: string) => {
    updateState((prev) => ({
      ...prev,
      youtubeUrl: rawUrl,
      blogBody: syncYoutubeUrlInBody(prev.blogBody, rawUrl),
    }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        playCutePop();
        updateState((prev) => ({ ...prev, photoUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveHeroPng = async () => {
    if (savingPng) return;
    playCutePop();
    setSavingPng(true);
    try {
      await exportHangulHeroBannerPng(
        {
          badge: state.badge,
          title: state.bannerTitle,
          photoUrl: state.photoUrl,
          enhancePhoto: state.enhancePhoto,
          leftTag: state.leftTag,
          rightTag: state.rightTag,
          stageScene: stageResolution.scene,
          backdropSvgEl: backdropSvgRef.current,
          cornerIconSvgEl: cornerIconSvgRef.current,
        },
        `제이맨한글-${currentSeries.id}-대표이미지.png`,
        3
      );
    } finally {
      setSavingPng(false);
    }
  };

  const handleCopyTitle = async () => {
    playCutePop();
    const title = state.blogTitle.trim();
    try {
      await navigator.clipboard.writeText(title);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = title;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedKey('title');
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleCopyBody = async () => {
    playCutePop();
    await copyFormattedBlogToClipboard(state.blogBody);
    setCopiedKey('body');
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleCopyAll = async () => {
    playCutePop();
    await copyFormattedBlogToClipboard(`### ${state.blogTitle.trim()}\n\n${state.blogBody}`);
    setCopiedKey('all');
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const ytVideoId = extractYouTubeVideoId(state.youtubeUrl);

  return (
    <div className="flex-1 w-full bg-slate-50 pb-12">
      <div className="max-w-[960px] w-full mx-auto px-3 sm:px-5 pt-4 space-y-5">
        {/* Top Header Card: 네이버 블로그 홍보 스튜디오 */}
        <section className="bg-white border-2 border-slate-900 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
              네이버 블로그 홍보 스튜디오
            </h2>
            {onOpenWorksheet && (
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  onOpenWorksheet();
                }}
                className="px-3.5 py-2 text-xs font-bold bg-[#DC2626] hover:bg-[#B91C1C] text-white border-2 border-slate-900 cursor-pointer whitespace-nowrap shrink-0"
              >
                🎨 학습지 열기
              </button>
            )}
          </div>

          <select
            aria-label="단원 선택"
            value={currentSeries.id}
            onChange={(e) => {
              const found = SERIES_CATALOG.find((s) => s.id === e.target.value);
              if (found) {
                playCutePop();
                onSelectUnit(found.id, found.category);
              }
            }}
            className="w-full px-3.5 py-2.5 text-sm font-bold bg-[#0F172A] text-white border-2 border-slate-900 cursor-pointer focus:outline-none"
          >
            {SERIES_CATALOG.map((s) => (
              <option key={s.id} value={s.id} className="bg-white text-slate-900">
                {s.theaterTitle}
              </option>
            ))}
          </select>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="blog-youtube-url" className="font-bold text-slate-700">
                유튜브 영상 링크
              </label>
              <span className="text-[11px] font-bold text-slate-500">
                {ytVideoId ? `영상 ID 확인됨 (${ytVideoId})` : '입력 시 본문 링크 자동 반영'}
              </span>
            </div>
            <input
              id="blog-youtube-url"
              type="url"
              value={state.youtubeUrl}
              onChange={(e) => handleYoutubeChange(e.target.value)}
              placeholder="https://youtube.com/shorts/... 또는 https://youtu.be/..."
              className="w-full px-3 py-2 text-xs font-bold border-2 border-slate-900 bg-white text-slate-900 focus:outline-none focus:border-[#DC2626]"
            />
          </div>
        </section>

        {/* Section 1: 1. 1:1 대표이미지 */}
        <section className="bg-white border-2 border-slate-900 p-4 space-y-4">
          <h3 className="text-lg font-black text-slate-900">1. 1:1 대표이미지</h3>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={savingPng}
              onClick={handleSaveHeroPng}
              className="px-3.5 py-2 text-xs font-bold bg-[#0F172A] hover:bg-slate-800 disabled:opacity-60 text-white border-2 border-slate-900 cursor-pointer whitespace-nowrap"
            >
              {savingPng ? '저장 중...' : '🖼️ 1:1 PNG 저장'}
            </button>
            <button
              type="button"
              onClick={handleResetBannerAuto}
              className="px-3.5 py-2 text-xs font-bold bg-[#DC2626] hover:bg-[#B91C1C] text-white border-2 border-slate-900 cursor-pointer whitespace-nowrap"
            >
              ↺ 자동추천 복원
            </button>
          </div>

          {/* 1:1 Square Banner Preview */}
          <div className="bg-slate-100 border border-slate-300 p-3 sm:p-4 flex flex-col items-center">
            <ResponsiveSquarePreview>
              <HangulHeroBanner1x1
                badge={state.badge}
                title={state.bannerTitle}
                photoUrl={state.photoUrl}
                enhancePhoto={state.enhancePhoto}
                leftTag={state.leftTag}
                rightTag={state.rightTag}
                stageScene={stageResolution.scene}
                backdropSvgRef={backdropSvgRef}
                cornerIconSvgRef={cornerIconSvgRef}
              />
            </ResponsiveSquarePreview>
            <p className="mt-2.5 text-xs font-bold text-slate-500 tabular-nums">
              1:1 정사각형 미리보기 (저장 시 1920×1920px PNG)
            </p>
          </div>

          {/* Representative Image Customizer Box */}
          <div className="border-2 border-slate-900 bg-white p-3.5 sm:p-4 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-black text-slate-900">
                대표이미지 문구 · 장면 커스텀
              </span>
              <button
                type="button"
                onClick={handleResetBannerAuto}
                className="px-2.5 py-1 text-xs font-bold border-2 border-slate-900 bg-white hover:bg-slate-50 text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
              >
                ↺ 자동추천 복원
              </button>
            </div>

            <label className="block space-y-1">
              <span className="block text-xs font-bold text-slate-600">우측 상단 레드 배지</span>
              <input
                type="text"
                value={state.badge}
                onChange={(e) => updateState((p) => ({ ...p, badge: e.target.value }))}
                className="w-full px-3 py-2 text-sm font-bold border-2 border-slate-900 bg-white text-slate-900 focus:outline-none focus:border-[#DC2626]"
              />
            </label>

            <label className="block space-y-1">
              <span className="block text-xs font-bold text-slate-600">
                메인 타이틀 (엔터로 1~2줄 크게 · 왼쪽 정렬)
              </span>
              <textarea
                rows={2}
                value={state.bannerTitle}
                onChange={(e) => updateState((p) => ({ ...p, bannerTitle: e.target.value }))}
                className="w-full px-3 py-2 text-sm font-bold border-2 border-slate-900 bg-white text-slate-900 focus:outline-none focus:border-[#DC2626] resize-y"
              />
            </label>

            <div className="grid grid-cols-2 gap-2">
              <label className="block space-y-1">
                <span className="block text-xs font-bold text-slate-600">하단 좌측 문구</span>
                <input
                  type="text"
                  value={state.leftTag}
                  onChange={(e) => updateState((p) => ({ ...p, leftTag: e.target.value }))}
                  className="w-full px-2.5 py-1.5 text-xs font-bold border-2 border-slate-900 bg-white text-slate-900 focus:outline-none focus:border-[#DC2626]"
                />
              </label>
              <label className="block space-y-1">
                <span className="block text-xs font-bold text-slate-600">하단 우측 문구</span>
                <input
                  type="text"
                  value={state.rightTag}
                  onChange={(e) => updateState((p) => ({ ...p, rightTag: e.target.value }))}
                  className="w-full px-2.5 py-1.5 text-xs font-bold border-2 border-slate-900 bg-white text-slate-900 focus:outline-none focus:border-[#DC2626]"
                />
              </label>
            </div>

            {/* Center Photo Upload & Auto-Enhance */}
            <div className="border border-slate-300 bg-slate-50 p-3 space-y-2.5">
              <span className="block text-xs font-bold text-slate-700">
                중앙 실물 사진 넣기 (완결·실물 인증용)
              </span>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-900 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={state.enhancePhoto}
                  onChange={(e) => updateState((p) => ({ ...p, enhancePhoto: e.target.checked }))}
                  className="w-4 h-4 accent-[#DC2626] cursor-pointer"
                />
                <span>밝기·선명 자동보정</span>
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => photoInputRef.current?.click()}
                  className="px-3 py-1.5 text-xs font-bold border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 cursor-pointer whitespace-nowrap"
                >
                  📷 실물 사진 올리기
                </button>
                {state.photoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      playCutePop();
                      updateState((p) => ({ ...p, photoUrl: null }));
                    }}
                    className="px-3 py-1.5 text-xs font-bold border-2 border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer whitespace-nowrap"
                  >
                    ✕ 사진 빼기 (장면으로 돌아가기)
                  </button>
                )}
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </div>
            </div>

            {/* Unified Scene Picker across ALL 21 Units */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-800">
                  대표 장면 선택 (배경 · 하늘 글자 · 걷는 졸라맨 · 흰 카드 · 우측하단 일러스트)
                </span>
                {stageResolution.catalog.supportsMeadowToggle && (
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={Boolean(state.useDefaultMeadow)}
                      onChange={(e) =>
                        updateState((p) => ({ ...p, useDefaultMeadow: e.target.checked }))
                      }
                      className="w-3.5 h-3.5 accent-[#DC2626] cursor-pointer"
                    />
                    <span>기본 초원 배경으로 보기</span>
                  </label>
                )}
              </div>

              <div className="border border-slate-300 p-2 bg-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
                {stageResolution.catalog.options.map((opt) => {
                  const isSelected = opt.key === stageResolution.activeKey;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => {
                        playCutePop();
                        updateState((p) => ({
                          ...p,
                          selectedSceneKey: opt.key,
                          selectedConsonantChar: undefined,
                        }));
                      }}
                      className={`px-2.5 py-2 text-left text-xs font-bold border flex items-center justify-between gap-1.5 cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#DC2626] text-white border-slate-900'
                          : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span className="truncate">{opt.label}</span>
                      {opt.tagBadge && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 border shrink-0 ${
                            isSelected
                              ? 'bg-[#0F172A] text-white border-slate-900'
                              : 'bg-slate-100 text-slate-600 border-slate-300'
                          }`}
                        >
                          {opt.tagBadge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: 2. 복사용 블로그 글 (제목 + 본문) */}
        <section className="bg-white border-2 border-slate-900 p-4 space-y-3.5">
          <div className="space-y-1">
            <h3 className="text-lg font-black text-slate-900">
              2. 복사용 블로그 글 (제목 + 본문)
            </h3>
            <p className="text-xs text-slate-600">
              {currentSeries.label} 단원의 유튜브 영상과 관련 학습지를 소개하는 원고입니다. 수정 내용은 자동 저장됩니다.
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={handleRefreshDraft}
              className="px-3.5 py-2 text-xs font-bold border-2 border-slate-900 bg-white hover:bg-slate-50 text-slate-900 cursor-pointer whitespace-nowrap"
            >
              🔄 원고 새로고침
            </button>
          </div>

          {/* Blog Title */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="blog-title-input" className="text-xs font-bold text-slate-700">
                블로그 제목
              </label>
              <button
                type="button"
                onClick={handleCopyTitle}
                className="px-3 py-1.5 text-xs font-bold border-2 border-slate-900 bg-white hover:bg-slate-50 text-slate-900 cursor-pointer whitespace-nowrap"
              >
                {copiedKey === 'title' ? '✓ 복사 완료!' : '📋 제목 복사'}
              </button>
            </div>
            <textarea
              id="blog-title-input"
              rows={2}
              value={state.blogTitle}
              onChange={(e) => updateState((p) => ({ ...p, blogTitle: e.target.value }))}
              className="w-full px-3 py-2 text-sm font-bold border-2 border-slate-900 bg-white text-slate-900 focus:outline-none focus:border-[#DC2626] resize-y"
            />
          </div>

          {/* Blog Body Controls */}
          <div className="space-y-2 pt-1">
            <p className="text-xs font-bold text-slate-700">
              블로그 본문 (소제목 19px·굵게 / 소소제목 16px·굵게 / 본문 16px / 소제목↔본문 1줄 / 문단 2줄 / ###, ####, **, [ ] 자동 서식 변환)
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyBody}
                className="px-3.5 py-2 text-xs font-bold border-2 border-slate-900 bg-white hover:bg-slate-50 text-slate-900 cursor-pointer whitespace-nowrap"
              >
                {copiedKey === 'body' ? '✓ 복사 완료!' : '📋 본문복사'}
              </button>
              <button
                type="button"
                onClick={handleCopyAll}
                className="px-3.5 py-2 text-xs font-bold bg-[#0F172A] hover:bg-slate-800 text-white border-2 border-slate-900 cursor-pointer whitespace-nowrap"
              >
                {copiedKey === 'all' ? '✓ 복사 완료!' : '📋 제목+본문 한번에 복사'}
              </button>
            </div>
          </div>

          {/* Split Left Editor <-> Right Naver Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-1">
            <div className="space-y-1">
              <span className="block text-xs font-bold text-slate-700">
                원고 편집 (### 소제목, #### 소소제목, **강조**, [사진] 입력 가능)
              </span>
              <textarea
                aria-label="블로그 원고 편집"
                value={state.blogBody}
                onChange={(e) => updateState((p) => ({ ...p, blogBody: e.target.value }))}
                className="w-full h-[440px] p-3 border-2 border-slate-900 bg-white text-sm text-slate-900 leading-relaxed focus:outline-none focus:border-[#DC2626] resize-y"
              />
            </div>

            <div className="space-y-1">
              <span className="block text-xs font-bold text-[#DC2626]">
                네이버 블로그 붙여넣기 미리보기 (19px 소제목 · 16px 소소제목 · 16px 본문 · 1줄/2줄 간격)
              </span>
              <div className="w-full h-[440px] p-4 border-2 border-slate-900 bg-white overflow-y-auto text-slate-900">
                {previewBlocks.map((b, i) => (
                  <React.Fragment key={i}>
                    <p
                      className={
                        b.kind === 'subheading'
                          ? 'text-[19px] font-bold leading-relaxed text-slate-950 m-0'
                          : b.kind === 'subsubheading'
                          ? 'text-[16px] font-bold leading-relaxed text-slate-950 m-0'
                          : 'text-[16px] font-normal leading-relaxed text-slate-800 m-0'
                      }
                    >
                      {b.lines.map((l, li) => (
                        <React.Fragment key={li}>
                          {li > 0 && <br />}
                          {l.map((s, si) =>
                            s.bold ? (
                              <strong key={si} className="font-bold">
                                {s.text}
                              </strong>
                            ) : (
                              <React.Fragment key={si}>{s.text}</React.Fragment>
                            )
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                    {i < previewBlocks.length - 1 && (
                      <div
                        className={
                          b.kind === 'subheading' || b.kind === 'subsubheading' ? 'h-6' : 'h-12'
                        }
                        aria-hidden="true"
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
