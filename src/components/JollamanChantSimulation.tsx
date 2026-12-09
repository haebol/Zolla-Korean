import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  buildPresetText,
  CHANT_PRESET_OPTIONS,
  ChantHangulGroup,
  ChantItem,
  ChantPresetId,
  parseChantLines,
} from '../utils/chantPresets';
import {
  BeatPresetId,
  cancelChantTts,
  getChantAudioContext,
  MelodyOverlayId,
  playCustomVoiceCallBuffer,
  playGuideMetronomeClick,
  scheduleChantStepAudio,
  setChantMasterVolume,
  speakChantBeatToken,
  speakConsonantChantPhrase,
  stopCustomVoicePlayback,
  trimRecordedAudioBuffer,
} from '../utils/chantAudioEngine';
import { playCutePop, BgmVolumeLevel } from '../utils/audio';
import { getStandaloneAppUrl } from '../utils/appUrl';
import { ChantStageScene } from './ChantStageScene';
import { CHANT_COMEDY_SET_NAMES, ChantComedySetId } from './ChantComedySets';
import { JollamanStageFrame } from './JollamanStageFrame';
import { BgmCompactButton } from './BgmCompactButton';
import {
  ChantPhraseExportMeta,
  getShortsBaseRatio,
  getShortsStageAspectRatio,
  resolveSelectedKeys,
  useShortsStudio,
} from '../context/ShortsStudioContext';
import { useChantStudio } from '../context/ChantStudioContext';
import { useAdminCatalog } from '../context/AdminCatalogContext';
import { getSeriesById, SeriesId } from '../constants/seriesCatalog';
import { romanizeKorean } from '../utils/koreanRomanizer';
import {
  buildSpeedSyncedTimeline,
  buildYouTubeUploadPackage,
  EXPORT_LANGUAGES,
  formatFullUploadPackageTxt,
  generateSrtForLanguage,
} from '../utils/shortsExportPackage';
import { createZipBlob, triggerBlobDownload } from '../utils/zipBuilder';
import { captureLiveStageSnapshot, exportThumbnailPng } from '../utils/thumbnailExporter';

interface JollamanChantSimulationProps {
  audioEnabled: boolean;
  mode?: 'viewer' | 'studio';
  selectedSeriesId?: SeriesId;
}

interface PlaybackCursor {
  itemPos: number;
  repeatIdx: number;
  phraseIdx: number;
  role: 'call' | 'response';
  beatInBar: number; // 0..3
}

const BEAT_PRESETS: { id: BeatPresetId; label: string; mLabel: string }[] = [
  { id: 'boombap', label: '🥁 기본 붐뱁', mLabel: '🥁붐뱁' },
  { id: 'clap', label: '👏 신나는 박수', mLabel: '👏박수' },
  { id: 'march', label: '🎺 경쾌한 행진', mLabel: '🎺행진' },
];

const MELODY_PRESETS: { id: MelodyOverlayId; label: string; mLabel: string }[] = [
  { id: 'none', label: '순수 비트만', mLabel: '비트만' },
  { id: 'retro2d', label: '🎮 레트로 8비트', mLabel: '🎮8비트' },
  { id: 'memeShorts', label: '🔥 밈 쇼츠 비트', mLabel: '🔥밈비트' },
  { id: 'chillLounge', label: '🎹 로파이 피아노', mLabel: '🎹로파이' },
  { id: 'latin', label: '💃 라틴풍', mLabel: '💃라틴' },
  { id: 'carol', label: '🎄 캐롤풍', mLabel: '🎄캐롤' },
];

export const JollamanChantSimulation: React.FC<JollamanChantSimulationProps> = ({
  audioEnabled,
  mode = 'studio',
  selectedSeriesId = 'consonants',
}) => {
  const studio = useShortsStudio();
  const {
    studioOpen,
    shortsAspect,
    setShortsAspect,
    stageAspectPreset,
    autoplayActive,
    setAutoplayActive,
    startAutoplay,
    stopAutoplay,
    isPaused,
    togglePause,
    infiniteLoop,
    setInfiniteLoop,
    introHookEnabled,
    introHookActive,
    rangeMode,
    setRangeMode,
    customSelectedKeys,
    setCustomSelectedKeys,
    activeCatalog,
    setActiveCatalog,
    stageBgClass,
    stageContainerRef,
    replayHandlerRef,
    cameraMode,
    cameraZoom,
    setCameraZoom,
    cameraPanOffset,
    setCameraPanOffset,
    cleanRecordMode,
    setCleanRecordMode,
    playbackSpeed,
    aftermathHoldSec,
    revealHoldSec,
    globalRomanization,
    setGlobalRomanization,
    globalAudienceMode,
    setGlobalAudienceMode,
    titlePatternIndex,
    shortsSafeZoneGuide,
    setShortsSafeZoneGuide,
    setActiveMeta,
    activeMeta,
    chantMeta,
    setChantMeta,
  } = studio;

  const chantCtx = useChantStudio();
  const {
    presetId,
    setPresetId,
    rawText,
    setRawText,
    items,
    setItems,
    checkedIds,
    setCheckedIds,
    bpm,
    setBpm,
    beatPreset,
    setBeatPreset,
    melodyOverlay,
    setMelodyOverlay,
    rhythmVolume,
    setRhythmVolume,
    rhythmMuted,
    setRhythmMuted,
    repeats,
    activeEditKey,
    setActiveEditKey,
    customVoices,
    setCustomVoices,
    loadChantSeries,
  } = chantCtx;

  const { getOrderedItems } = useAdminCatalog();
  const seriesMeta = useMemo(() => getSeriesById(selectedSeriesId), [selectedSeriesId]);

  // Ensure Chant mode always starts unclipped (0.8x in Shorts, 1.0x in 16:9, centered)
  useEffect(() => {
    setCameraZoom(shortsAspect ? 0.8 : 1.0);
    setCameraPanOffset(0);
  }, [setCameraZoom, setCameraPanOffset, shortsAspect]);

  const [showEditor, setShowEditor] = useState(false);
  const [activeGroupFilter, setActiveGroupFilter] = useState<ChantHangulGroup | 'all'>('all');

  const activePresetOption = useMemo(
    () => CHANT_PRESET_OPTIONS.find((p) => p.id === presetId) ?? CHANT_PRESET_OPTIONS[0],
    [presetId]
  );

  // 3. Transport & UI Visual State
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [cursor, setCursor] = useState<PlaybackCursor>({
    itemPos: 0,
    repeatIdx: 0,
    phraseIdx: 0,
    role: 'call',
    beatInBar: 0,
  });
  const [beatProgress, setBeatProgress] = useState<number>(0);
  const [animClock, setAnimClock] = useState<number>(0);

  // 4. Custom Mic Overdub Recording State
  const [recordingStatus, setRecordingStatus] = useState<'idle' | 'counting' | 'recording'>('idle');
  const [recGuideBeat, setRecGuideBeat] = useState<number>(-1);
  const [micError, setMicError] = useState<string | null>(null);
  const [formatBusy, setFormatBusy] = useState<'shorts' | 'main' | null>(null);
  const [formatSavedHint, setFormatSavedHint] = useState<string | null>(null);
  const [showUploadPanel, setShowUploadPanel] = useState<boolean>(false);
  const [showTrackDrawer, setShowTrackDrawer] = useState<boolean>(false);
  const [showMobileTools, setShowMobileTools] = useState<boolean>(false);
  const [copiedUploadKey, setCopiedUploadKey] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recChunksRef = useRef<Blob[]>([]);
  const recTimersRef = useRef<number[]>([]);

  // Items filtered to the selected top-nav series when in minimal viewer mode
  const viewerItems = useMemo(() => {
    if (mode !== 'viewer') return items;
    const baseList =
      seriesMeta.chantGroup === 'all'
        ? items
        : (() => {
            const filtered = items.filter((it) => it.group === seriesMeta.chantGroup);
            return filtered.length > 0 ? filtered : items;
          })();
    return getOrderedItems(seriesMeta.id, baseList, (it) => it.id);
  }, [mode, items, seriesMeta.chantGroup, seriesMeta.id, getOrderedItems]);

  // Active item playlist filtered by checkedIds (or viewerItems in minimal viewer mode)
  const playlistItems = useMemo(() => {
    if (mode === 'viewer') return viewerItems;
    const picked = items.filter((it) => checkedIds.includes(it.id));
    return picked.length > 0 ? picked : items.slice(0, 1);
  }, [mode, viewerItems, items, checkedIds]);

  const currentItem = useMemo(() => {
    if (isPlaying) {
      return playlistItems[cursor.itemPos] ?? playlistItems[0] ?? items[0];
    }
    return (
      playlistItems.find((it) => it.id === activeEditKey) ??
      items.find((it) => it.id === activeEditKey) ??
      playlistItems[0] ??
      items[0]
    );
  }, [isPlaying, playlistItems, cursor.itemPos, items, activeEditKey]);

  const effectiveMuted = rhythmMuted || !audioEnabled;
  const effectiveBpm = Math.max(40, bpm * playbackSpeed);
  const barSec = (60 / effectiveBpm) * 4;

  // Keep master rhythm volume synced live
  useEffect(() => {
    setChantMasterVolume(rhythmVolume, effectiveMuted);
  }, [rhythmVolume, effectiveMuted]);

  // Live Refs for zero-drift Web Audio scheduler loop
  const bpmRef = useRef(bpm);
  bpmRef.current = bpm;
  const speedRef = useRef(playbackSpeed);
  speedRef.current = playbackSpeed;
  const presetRef = useRef(beatPreset);
  presetRef.current = beatPreset;
  const melodyRef = useRef(melodyOverlay);
  melodyRef.current = melodyOverlay;
  const volRef = useRef(rhythmVolume);
  volRef.current = rhythmVolume;
  const mutedRef = useRef(effectiveMuted);
  mutedRef.current = effectiveMuted;
  const repeatsRef = useRef(repeats);
  repeatsRef.current = repeats;
  const infiniteLoopRef = useRef(infiniteLoop);
  infiniteLoopRef.current = infiniteLoop;
  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;
  const playlistRef = useRef(playlistItems);
  playlistRef.current = playlistItems;
  const customVoicesRef = useRef(customVoices);
  customVoicesRef.current = customVoices;

  const stopTransport = useCallback(() => {
    setIsPlaying(false);
    stopAutoplay();
    cancelChantTts();
    stopCustomVoicePlayback();
    setBeatProgress(0);
  }, [stopAutoplay]);

  const startTransport = useCallback(
    (startItemId?: string, overrideList?: ChantItem[]) => {
      const ctx = getChantAudioContext();
      if (ctx && ctx.state === 'suspended') {
        void ctx.resume();
      }
      const list = overrideList ?? playlistRef.current;
      let startIdx = 0;
      if (startItemId) {
        const found = list.findIndex((it) => it.id === startItemId);
        if (found >= 0) startIdx = found;
      }
      studio.setIsPaused(false);
      setCursor({
        itemPos: startIdx,
        repeatIdx: 0,
        phraseIdx: 0,
        role: 'call',
        beatInBar: 0,
      });
      setBeatProgress(0);
      setIsPlaying(true);
      setAutoplayActive(true);
    },
    [setAutoplayActive, studio]
  );

  // When in minimal viewer mode, keep Chant preset & subgroup synced to the selected top-nav series
  useEffect(() => {
    if (mode !== 'viewer') return;
    stopTransport();
    loadChantSeries(seriesMeta.chantPresetId, seriesMeta.chantGroup);
  }, [mode, seriesMeta.chantPresetId, seriesMeta.chantGroup, loadChantSeries, stopTransport]);

  // Connect Shorts Studio Replay Hook (used by '🎥 무버튼 녹화' 3-2-1 countdown & '↻ 다시 재생')
  useEffect(() => {
    replayHandlerRef.current = () => {
      stopTransport();
      window.setTimeout(() => {
        startTransport();
      }, 40);
    };
    return () => {
      if (replayHandlerRef.current) replayHandlerRef.current = null;
    };
  }, [replayHandlerRef, startTransport, stopTransport]);

  // Sync external ShortsToolbar Play/Stop button -> Chant Engine
  useEffect(() => {
    if (autoplayActive && !isPlaying) {
      startTransport();
    } else if (!autoplayActive && isPlaying) {
      stopTransport();
    }
  }, [autoplayActive, isPlaying, startTransport, stopTransport]);

  // Unmount cleanup
  useEffect(() => {
    return () => {
      cancelChantTts();
      stopCustomVoicePlayback();
      recTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Push Chant items + BPM/Repeats metadata into ShortsStudioContext so Duration, Chapters & 8-Lang .SRT stay 100% synced!
  useEffect(() => {
    const phraseByKey: Record<string, ChantPhraseExportMeta> = {};
    const catalog = items.map((it) => {
      const pArr = it.phrases.map((p) => p.beats);
      phraseByKey[it.id] = {
        phrases: pArr,
        meaning: it.meaning,
      };
      const firstBeatStr = it.phrases.map((p) => p.beats.join(', ')).join(' / ');
      const rom = it.meaning || romanizeKorean(it.mainChar);
      return {
        key: it.id,
        label: `${it.mainChar} · ${it.phrases[0].beats[2]}`,
        badge: it.phrases[0].beats[2],
        caption: `${it.mainChar} | ${firstBeatStr}`,
        romanized: rom,
        actionSec: barSec * 2 * it.phrases.length * repeats,
      };
    });

    setActiveCatalog(catalog);
    setChantMeta({
      bpm,
      repeats,
      phraseByKey,
    });
  }, [items, barSec, repeats, bpm, setActiveCatalog, setChantMeta]);

  // Sync single-item selection in Admin live preview -> Chant viewer
  useEffect(() => {
    if (mode !== 'viewer') return;
    if (rangeMode === 'single' && customSelectedKeys[0]) {
      const target = viewerItems.find((it) => it.id === customSelectedKeys[0]);
      if (target) setActiveEditKey(target.id);
    }
  }, [mode, rangeMode, customSelectedKeys, viewerItems, setActiveEditKey]);

  // Sync local checkedIds <-> ShortsStudioContext rangeMode & customSelectedKeys (Studio mode only)
  useEffect(() => {
    if (mode !== 'studio') return;
    if (rangeMode === 'all') {
      setCheckedIds(items.map((it) => it.id));
    } else if (rangeMode === 'single') {
      const pick = customSelectedKeys.find((k) => items.some((it) => it.id === k)) ?? items[0]?.id;
      if (pick) setCheckedIds([pick]);
    } else if (rangeMode === 'custom') {
      const valid = items.filter((it) => customSelectedKeys.includes(it.id)).map((it) => it.id);
      if (valid.length > 0) setCheckedIds(valid);
    } else {
      const resolved = resolveSelectedKeys(
        items.map((i) => i.id),
        rangeMode,
        customSelectedKeys,
        items[0]?.id
      );
      setCheckedIds(resolved);
    }
  }, [mode, rangeMode, customSelectedKeys, items, setCheckedIds]);

  // Update activeMeta for JollamanStageFrame & Thumbnail Generator
  useEffect(() => {
    if (!currentItem) return;
    const phrase = currentItem.phrases[cursor.phraseIdx] ?? currentItem.phrases[0];
    const relIdx = Math.max(0, playlistItems.findIndex((it) => it.id === currentItem.id)) + 1;
    const beatLine = globalAudienceMode
      ? `[${phrase.beats.map((b) => romanizeKorean(b) || b).join(' · ')}] 👏${
          currentItem.meaning ? ` · ${currentItem.meaning}` : ''
        }`
      : `${phrase.beats[0]}! ${phrase.beats[1]}! ${phrase.beats[2]}! 👏`;
    setActiveMeta({
      seriesNum: 99,
      seriesTitle: activePresetOption.titleForExport,
      itemKey: currentItem.id,
      itemLabel: `${currentItem.mainChar} · ${phrase.beats[2]}`,
      itemBadge: cursor.role === 'call' ? '🔊 듣고 따라해요!' : '🎤 따라 해봐요!',
      caption: beatLine,
      accentColor: cursor.role === 'call' ? '#0284C7' : '#E11D48',
      partIndex: relIdx,
      partTotal: Math.max(1, playlistItems.length),
      itemKeys: playlistItems.map((it) => it.id),
      romanized: currentItem.meaning || romanizeKorean(phrase.beats[2]),
      englishBadge: currentItem.meaning || 'Chant Song',
      viralHookTag: globalAudienceMode
        ? cursor.role === 'call'
          ? '🔊 LISTEN · 듣고 따라해요!'
          : '🎤 YOUR TURN! · 따라 해봐요!'
        : cursor.role === 'call'
        ? '🔊 듣고 따라해요!'
        : '🎤 따라 해봐요!',
      viralHookQuestion: `${currentItem.mainChar} → ${phrase.beats.join(' · ')} 👏`,
      viralHookEn: `Repeat "${phrase.beats.join(' · ')}" 👏`,
      revealReady: true,
      celebrationActive: false,
      minimalShortsMode: true,
    });
  }, [
    currentItem,
    activePresetOption.titleForExport,
    cursor.phraseIdx,
    cursor.role,
    playlistItems,
    bpm,
    globalAudienceMode,
    setActiveMeta,
  ]);

  // Immediately silence TTS / custom voice when user pauses playback
  useEffect(() => {
    if (isPlaying && isPaused) {
      cancelChantTts();
      stopCustomVoicePlayback();
    }
  }, [isPlaying, isPaused]);

  // Precision Web Audio Lookahead Scheduler + Visual Groove Clock (pause-safe & zero-drift)
  useEffect(() => {
    let rafId = 0;
    let lastClock = performance.now();

    if (!isPlaying) {
      // Gentle idle groove preview clock
      const idleLoop = (now: number) => {
        const dt = (now - lastClock) / 1000;
        lastClock = now;
        setAnimClock((t) => t + dt);
        rafId = requestAnimationFrame(idleLoop);
      };
      rafId = requestAnimationFrame(idleLoop);
      return () => cancelAnimationFrame(rafId);
    }

    const ctx = getChantAudioContext();
    if (!ctx) return;

    let stepInBar = 0;
    let globalStep = 0;
    let nextStepTime = ctx.currentTime + 0.05;
    let itemPos = cursor.itemPos;
    let repeatIdx = 0;
    let phraseIdx = 0;
    let role: 'call' | 'response' = 'call';
    let lastBeatStartAudioTime = nextStepTime;
    let pausedAtAudioTime: number | null = isPausedRef.current ? ctx.currentTime : null;

    interface ScheduledBeatEvent {
      audioTime: number;
      cursor: PlaybackCursor;
      item: ChantItem;
      beatDur: number;
    }
    const visualQueue: ScheduledBeatEvent[] = [];

    let stoppedAtEnd = false;
    const advanceOneBeatCursor = () => {
      const list = playlistRef.current;
      const item = list[itemPos] ?? list[0];
      if (!item) return;
      const nextBeat = (cursorBeat + 1) % 4;
      cursorBeat = nextBeat;
      if (nextBeat !== 0) return;

      if (role === 'call') {
        role = 'response';
      } else {
        role = 'call';
        if (phraseIdx + 1 < item.phrases.length) {
          phraseIdx += 1;
        } else {
          phraseIdx = 0;
          if (repeatIdx + 1 < repeatsRef.current) {
            repeatIdx += 1;
          } else {
            repeatIdx = 0;
            if (itemPos + 1 >= list.length) {
              if (infiniteLoopRef.current) {
                itemPos = 0;
              } else {
                stoppedAtEnd = true;
              }
            } else {
              itemPos += 1;
            }
          }
        }
      }
    };
    let cursorBeat = 0;

    const schedulerTick = () => {
      const currentCtx = getChantAudioContext();
      if (!currentCtx) return;

      if (isPausedRef.current) {
        if (pausedAtAudioTime === null) {
          pausedAtAudioTime = currentCtx.currentTime;
        }
        return;
      }

      if (pausedAtAudioTime !== null) {
        const pauseDelta = Math.max(0, currentCtx.currentTime - pausedAtAudioTime);
        nextStepTime += pauseDelta;
        lastBeatStartAudioTime += pauseDelta;
        for (let i = 0; i < visualQueue.length; i++) {
          visualQueue[i].audioTime += pauseDelta;
        }
        pausedAtAudioTime = null;
      }

      if (stoppedAtEnd) return;

      const list = playlistRef.current;
      if (list.length === 0) return;
      const effBpm = Math.max(40, bpmRef.current * speedRef.current);
      const beatDur = 60 / effBpm;
      const stepDur = beatDur / 4;

      if (nextStepTime < currentCtx.currentTime - 0.25) {
        nextStepTime = currentCtx.currentTime + 0.04;
      }

      while (nextStepTime < currentCtx.currentTime + 0.14 && !stoppedAtEnd) {
        if (itemPos >= list.length) {
          itemPos = 0;
          repeatIdx = 0;
          phraseIdx = 0;
          role = 'call';
          cursorBeat = 0;
        }

        scheduleChantStepAudio({
          preset: presetRef.current,
          melody: melodyRef.current,
          stepInBar,
          globalStep,
          time: nextStepTime,
          stepDur,
          volume: volRef.current,
          muted: mutedRef.current,
        });

        // Beat boundary (0, 4, 8, 12)
        if (stepInBar % 4 === 0) {
          const item = list[itemPos];
          if (item) {
            visualQueue.push({
              audioTime: nextStepTime,
              cursor: {
                itemPos,
                repeatIdx,
                phraseIdx,
                role,
                beatInBar: cursorBeat,
              },
              item,
              beatDur,
            });
          }
          advanceOneBeatCursor();
        }

        nextStepTime += stepDur;
        stepInBar = (stepInBar + 1) % 16;
        globalStep += 1;
      }
    };

    const schedInterval = window.setInterval(schedulerTick, 25);
    schedulerTick();

    const firedEvents = new Set<ScheduledBeatEvent>();
    const preTriggeredSpeech = new Set<ScheduledBeatEvent>();

    const visualLoop = (nowMs: number) => {
      const dt = (nowMs - lastClock) / 1000;
      lastClock = nowMs;

      if (isPausedRef.current) {
        preTriggeredSpeech.clear();
        rafId = requestAnimationFrame(visualLoop);
        return;
      }

      setAnimClock((t) => t + dt);

      const audioNow = ctx.currentTime;

      // For basic consonants, warm-start the cohesive Call phrase ~110ms before Beat 0
      // so Web Speech startup latency never clips Beat 1 ("그") while music timing stays untouched.
      for (let i = 0; i < visualQueue.length; i++) {
        const upcoming = visualQueue[i];
        if (upcoming.audioTime > audioNow + 0.11) break;
        if (
          upcoming.cursor.role === 'call' &&
          upcoming.cursor.beatInBar === 0 &&
          upcoming.item.group === 'consonant' &&
          !customVoicesRef.current[upcoming.item.id] &&
          !preTriggeredSpeech.has(upcoming)
        ) {
          preTriggeredSpeech.add(upcoming);
          const ph = upcoming.item.phrases[upcoming.cursor.phraseIdx] ?? upcoming.item.phrases[0];
          if (ph) {
            speakConsonantChantPhrase(ph.beats, upcoming.beatDur);
          }
        }
      }

      // Consume visual/speech cues right as audioTime arrives
      while (visualQueue.length > 0 && visualQueue[0].audioTime <= audioNow + 0.015) {
        const ev = visualQueue.shift()!;
        if (firedEvents.has(ev)) continue;
        firedEvents.add(ev);

        lastBeatStartAudioTime = ev.audioTime;
        setCursor(ev.cursor);
        setActiveEditKey(ev.item.id);

        if (ev.cursor.role === 'call') {
          const customBuf = customVoicesRef.current[ev.item.id];
          if (customBuf) {
            if (ev.cursor.beatInBar === 0) {
              cancelChantTts();
              playCustomVoiceCallBuffer(customBuf, audioNow, ev.beatDur * 3);
            } else if (ev.cursor.beatInBar === 3) {
              stopCustomVoicePlayback();
            }
          } else if (ev.item.group === 'consonant') {
            if (ev.cursor.beatInBar === 0 && !preTriggeredSpeech.has(ev)) {
              preTriggeredSpeech.add(ev);
              const ph = ev.item.phrases[ev.cursor.phraseIdx] ?? ev.item.phrases[0];
              if (ph) {
                speakConsonantChantPhrase(ph.beats, ev.beatDur);
              }
            }
            // Do not cancel mid-phrase or at Beat 4 for basic consonants so the 3-beat phrase finishes crisply
          } else {
            if (ev.cursor.beatInBar < 3) {
              const ph = ev.item.phrases[ev.cursor.phraseIdx] ?? ev.item.phrases[0];
              speakChantBeatToken(ph.beats[ev.cursor.beatInBar], ev.beatDur, ev.cursor.beatInBar);
            } else {
              // Beat 4: Silence TTS cleanly so Clap "짝!" pops!
              cancelChantTts();
            }
          }
        } else if (ev.item.group === 'consonant') {
          if (ev.cursor.beatInBar === 0) {
            stopCustomVoicePlayback();
          } else if (ev.cursor.beatInBar === 2) {
            // Safety cleanup well before next Call bar without clipping trailing syllables
            cancelChantTts();
          }
        } else if (ev.cursor.beatInBar === 0) {
          cancelChantTts();
          stopCustomVoicePlayback();
        }
      }

      if (stoppedAtEnd && visualQueue.length === 0) {
        stopTransport();
        return;
      }

      const effBpm = Math.max(40, bpmRef.current * speedRef.current);
      const beatDur = 60 / effBpm;
      const prog = Math.max(0, Math.min(1, (audioNow - lastBeatStartAudioTime) / beatDur));
      setBeatProgress(prog);

      rafId = requestAnimationFrame(visualLoop);
    };

    rafId = requestAnimationFrame(visualLoop);

    return () => {
      window.clearInterval(schedInterval);
      cancelAnimationFrame(rafId);
      cancelChantTts();
      stopCustomVoicePlayback();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying]);

  // Preset Switcher
  const handleSelectPreset = (nextPreset: ChantPresetId) => {
    playCutePop();
    stopTransport();
    setPresetId(nextPreset);
    setActiveGroupFilter('all');
    const text = buildPresetText(nextPreset);
    setRawText(text);
    const parsed = parseChantLines(text, nextPreset);
    setItems(parsed);
    setCheckedIds(parsed.map((i) => i.id));
    setCustomSelectedKeys(parsed.map((i) => i.id));
    setRangeMode('all');
    if (parsed[0]) setActiveEditKey(parsed[0].id);
  };

  // Apply custom textarea lines
  const handleApplyCustomText = () => {
    playCutePop();
    stopTransport();
    const parsed = parseChantLines(rawText);
    if (parsed.length === 0) return;
    setActiveGroupFilter('all');
    setItems(parsed);
    setCheckedIds(parsed.map((i) => i.id));
    setCustomSelectedKeys(parsed.map((i) => i.id));
    setRangeMode('all');
    if (parsed[0]) setActiveEditKey(parsed[0].id);
  };

  // Quick Sub-Group Selector (adapts per Chant Series)
  const handleFilterHangulGroup = (group: ChantHangulGroup | 'all') => {
    playCutePop();
    stopTransport();
    const nextIds =
      group === 'all'
        ? items.map((i) => i.id)
        : items.filter((i) => i.group === group).map((i) => i.id);
    if (nextIds.length === 0) return;
    setActiveGroupFilter(group);
    setCheckedIds(nextIds);
    setCustomSelectedKeys(nextIds);
    setRangeMode(group === 'all' ? 'all' : 'custom');
    setActiveEditKey(nextIds[0]);
  };

  const handleToggleItemCheck = (item: ChantItem) => {
    playCutePop();
    setActiveEditKey(item.id);
    setActiveGroupFilter('all');
    setCheckedIds((prev) => {
      const next = prev.includes(item.id)
        ? prev.filter((k) => k !== item.id)
        : [...prev, item.id];
      const finalNext = next.length > 0 ? next : [item.id];
      setCustomSelectedKeys(finalNext);
      setRangeMode(finalNext.length === 1 ? 'single' : finalNext.length === items.length ? 'all' : 'custom');
      return finalNext;
    });
  };

  // Studio Creator Ergonomic Controls: Prev/Next Item, Quick Batch Slice, Copy & Voice Audition
  const curPlaylistIndex = Math.max(
    0,
    playlistItems.findIndex((it) => it.id === currentItem?.id)
  );

  const handleStepPlaylist = (delta: -1 | 1) => {
    if (playlistItems.length === 0) return;
    playCutePop();
    const nextIdx = (curPlaylistIndex + delta + playlistItems.length) % playlistItems.length;
    const target = playlistItems[nextIdx];
    if (!target) return;
    setActiveEditKey(target.id);
    if (isPlaying) {
      startTransport(target.id);
    } else {
      setCursor({
        itemPos: nextIdx,
        repeatIdx: 0,
        phraseIdx: 0,
        role: 'call',
        beatInBar: 0,
      });
    }
  };

  const batchPool = useMemo(() => {
    if (activeGroupFilter === 'all') return items;
    const grouped = items.filter((i) => i.group === activeGroupFilter);
    return grouped.length > 0 ? grouped : items;
  }, [items, activeGroupFilter]);

  const handleSelectAllInPool = () => {
    playCutePop();
    stopTransport();
    const nextIds = batchPool.map((i) => i.id);
    if (nextIds.length === 0) return;
    setCheckedIds(nextIds);
    setCustomSelectedKeys(nextIds);
    setRangeMode(nextIds.length === items.length ? 'all' : 'custom');
    setActiveEditKey(nextIds[0]);
  };

  const handleSelectCurrentOnly = () => {
    if (!currentItem) return;
    playCutePop();
    stopTransport();
    setCheckedIds([currentItem.id]);
    setCustomSelectedKeys([currentItem.id]);
    setRangeMode('single');
    setActiveEditKey(currentItem.id);
  };

  const handleCycleFiveBatch = () => {
    if (batchPool.length <= 5) {
      handleSelectAllInPool();
      return;
    }
    playCutePop();
    stopTransport();
    const firstCheckedIdx = batchPool.findIndex((i) => checkedIds.includes(i.id));
    const isAlreadySmallSlice = checkedIds.length <= 5 && checkedIds.length < batchPool.length;
    const startIdx =
      isAlreadySmallSlice && firstCheckedIdx >= 0
        ? firstCheckedIdx + 5 >= batchPool.length
          ? 0
          : firstCheckedIdx + 5
        : 0;
    const slice = batchPool.slice(startIdx, startIdx + 5).map((i) => i.id);
    if (slice.length === 0) return;
    setCheckedIds(slice);
    setCustomSelectedKeys(slice);
    setRangeMode('custom');
    setActiveEditKey(slice[0]);
    setCursor({
      itemPos: 0,
      repeatIdx: 0,
      phraseIdx: 0,
      role: 'call',
      beatInBar: 0,
    });
  };

  const handlePreviewCurrentVoice = () => {
    playCutePop();
    if (!currentItem) return;
    const buf = customVoices[currentItem.id];
    if (buf) {
      const ctx = getChantAudioContext();
      if (ctx) playCustomVoiceCallBuffer(buf, ctx.currentTime + 0.03, (60 / effectiveBpm) * 3);
      return;
    }
    const ph = currentItem.phrases[cursor.phraseIdx] ?? currentItem.phrases[0];
    if (!ph) return;
    if (currentItem.group === 'consonant') {
      speakConsonantChantPhrase(ph.beats, 60 / effectiveBpm);
    } else {
      speakChantBeatToken(ph.beats.join(', '), 0.65, 0);
    }
  };

  const uploadPreviewPkg = useMemo(() => {
    if (!showUploadPanel) return null;
    const selectedSet = new Set(playlistItems.map((it) => it.id));
    const selectedCatalog = activeCatalog.filter((c) => selectedSet.has(c.key));
    const timeline = buildSpeedSyncedTimeline(selectedCatalog, {
      seriesNum: 99,
      playbackSpeed,
      quickCutMode: false,
      aftermathHoldSec,
      revealHoldSec,
      chantMeta,
    });
    return buildYouTubeUploadPackage(
      99,
      activePresetOption.titleForExport,
      timeline,
      getStandaloneAppUrl(),
      titlePatternIndex
    );
  }, [
    showUploadPanel,
    playlistItems,
    activeCatalog,
    playbackSpeed,
    aftermathHoldSec,
    revealHoldSec,
    chantMeta,
    activePresetOption.titleForExport,
    titlePatternIndex,
  ]);

  const handleCopyUploadField = (fieldKey: string, text: string) => {
    playCutePop();
    const done = () => {
      setCopiedUploadKey(fieldKey);
      window.setTimeout(() => setCopiedUploadKey((cur) => (cur === fieldKey ? null : cur)), 1600);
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
        done();
      } finally {
        document.body.removeChild(ta);
      }
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  };

  // Record 1-Line Custom Voice Overdub synced to BPM guide!
  const handleRecordCustomVoice = async () => {
    if (recordingStatus !== 'idle') return;
    setMicError(null);
    stopTransport();

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setMicError('이 브라우저에서는 마이크 녹음을 지원하지 않습니다.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = getChantAudioContext();
      if (!ctx) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      const chunks: Blob[] = [];
      recChunksRef.current = chunks;
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };

      const targetKey = currentItem?.id ?? activeEditKey;
      const beatMs = (60 / effectiveBpm) * 1000;

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        try {
          const blob = new Blob(recChunksRef.current, { type: recorder.mimeType || 'audio/webm' });
          const arr = await blob.arrayBuffer();
          const decoded = await ctx.decodeAudioData(arr);
          const trimmed = trimRecordedAudioBuffer(ctx, decoded);
          setCustomVoices((prev) => ({ ...prev, [targetKey]: trimmed }));
        } catch {
          setMicError('녹음 오디오 변환에 실패했습니다. 다시 시도해 주세요.');
        } finally {
          setRecordingStatus('idle');
          setRecGuideBeat(-1);
        }
      };

      // Quick 2-beat prep count -> 4-beat recording bar ("1박 - 2박 - 3박 - (4박 쉼)")
      setRecordingStatus('counting');
      setRecGuideBeat(-1);
      playGuideMetronomeClick(0);

      const tPrep = window.setTimeout(() => playGuideMetronomeClick(1), beatMs);
      const tStart = window.setTimeout(() => {
        setRecordingStatus('recording');
        setRecGuideBeat(0);
        playGuideMetronomeClick(0);
        recorder.start();
      }, beatMs * 2);

      const tB2 = window.setTimeout(() => {
        setRecGuideBeat(1);
        playGuideMetronomeClick(1);
      }, beatMs * 3);

      const tB3 = window.setTimeout(() => {
        setRecGuideBeat(2);
        playGuideMetronomeClick(2);
      }, beatMs * 4);

      const tB4 = window.setTimeout(() => {
        setRecGuideBeat(3);
        playGuideMetronomeClick(3);
      }, beatMs * 5);

      const tStop = window.setTimeout(() => {
        if (recorder.state === 'recording') recorder.stop();
      }, beatMs * 5.75);

      recTimersRef.current = [tPrep, tStart, tB2, tB3, tB4, tStop];
    } catch {
      setMicError('마이크 권한이 필요합니다. 브라우저 상단에서 마이크를 허용해 주세요.');
      setRecordingStatus('idle');
      setRecGuideBeat(-1);
    }
  };

  // Dynamic Camera ViewBox honoring Shorts Studio zoom / pan / aspect ratio
  const cameraViewBox = useMemo(() => {
    const z = Math.max(0.7, Math.min(1.8, cameraZoom));
    const shortsBaseRatio = getShortsBaseRatio(stageAspectPreset);
    const shortsFrameAspect = getShortsStageAspectRatio(z, stageAspectPreset);
    const targetH = shortsAspect ? (z < 1.0 ? 460 : 460 / z) : 562.5 / Math.max(1.0, z);
    const targetW = shortsAspect
      ? z < 1.0
        ? Math.min(1000, (460 / z) * shortsBaseRatio)
        : Math.min(1000, targetH * shortsFrameAspect)
      : targetH * (16 / 9);
    let anchorX = 500;
    if (cameraMode === 'left') anchorX = 390;
    else if (cameraMode === 'right') anchorX = 610;
    anchorX += cameraPanOffset;
    const x = Math.max(0, Math.min(1000 - targetW, anchorX - targetW / 2));
    const y = shortsAspect
      ? Math.max(0, Math.min(460 - targetH, 230 - targetH / 2))
      : Math.max(-51.25, Math.min(511.25 - targetH, 230 - targetH / 2));
    return `${x.toFixed(1)} ${y.toFixed(1)} ${targetW.toFixed(1)} ${targetH.toFixed(1)}`;
  }, [cameraZoom, shortsAspect, stageAspectPreset, cameraMode, cameraPanOffset]);

  // Estimate duration of current checked playlist
  const totalEstimatedSec = useMemo(() => {
    return playlistItems.reduce(
      (sum, it) => sum + barSec * 2 * it.phrases.length * repeats,
      0
    );
  }, [playlistItems, barSec, repeats]);

  const activePhrase = currentItem?.phrases[cursor.phraseIdx] ?? currentItem?.phrases[0];
  const hasCustomVoice = Boolean(currentItem && customVoices[currentItem.id]);
  const activeSongIndex = Math.max(
    0,
    items.findIndex((it) => it.id === currentItem?.id)
  );
  const activeComedySetId = ((activeSongIndex % 4) as ChantComedySetId);

  // Direct 2-Choice Handlers: Shorts (9:16) vs Main (16:9), never clipped!
  const handleSelectAspectFormat = (targetShorts: boolean) => {
    playCutePop();
    setShortsAspect(targetShorts);
    setCameraZoom(targetShorts ? 0.8 : 1.0);
    setCameraPanOffset(0);
  };

  const handleLaunchFormatRecord = (targetShorts: boolean) => {
    playCutePop();
    setShortsAspect(targetShorts);
    setCameraZoom(targetShorts ? 0.8 : 1.0);
    setCameraPanOffset(0);
    setCleanRecordMode(true);
  };

  const handleSeparateFormatSave = async (format: 'shorts' | 'main') => {
    if (formatBusy) return;
    playCutePop();
    const targetShorts = format === 'shorts';
    setFormatBusy(format);
    setFormatSavedHint(null);

    try {
      setShortsAspect(targetShorts);
      setCameraZoom(targetShorts ? 0.8 : 1.0);
      setCameraPanOffset(0);

      // Let SVG viewBox & frame settle at exact unclipped 1.0x geometry before snapshot capture
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );

      const selectedSet = new Set(playlistItems.map((it) => it.id));
      const selectedCatalog = activeCatalog.filter((c) => selectedSet.has(c.key));
      const timeline = buildSpeedSyncedTimeline(selectedCatalog, {
        seriesNum: 99,
        playbackSpeed,
        quickCutMode: false,
        aftermathHoldSec,
        revealHoldSec,
        chantMeta,
      });

      const funnelLink = getStandaloneAppUrl();
      const pkg = buildYouTubeUploadPackage(
        99,
        activePresetOption.titleForExport,
        timeline,
        funnelLink,
        titlePatternIndex
      );

      const entries = [
        ...EXPORT_LANGUAGES.map((lang, i) => ({
          name: `${String(i + 1).padStart(2, '0')}_${lang.code}_${lang.label}.srt`,
          content: generateSrtForLanguage(lang.code, 99, timeline, chantMeta),
        })),
        {
          name: targetShorts ? '00_쇼츠용_9x16_업로드패키지.txt' : '00_본편용_16x9_업로드패키지.txt',
          content: formatFullUploadPackageTxt(pkg),
        },
      ];

      const zipBlob = createZipBlob(entries);
      triggerBlobDownload(
        zipBlob,
        `jollaman-chant-${targetShorts ? 'shorts-9x16' : 'main-16x9'}.zip`
      );

      // Capture live unclipped SVG snapshot & download matching PNG thumbnail (1080x1920 or 1280x720)
      try {
        const { dataUrl, bgHex } = await captureLiveStageSnapshot(
          stageContainerRef.current,
          stageBgClass
        );
        const curPhrase = currentItem?.phrases[cursor.phraseIdx] ?? currentItem?.phrases[0];
        await exportThumbnailPng(
          targetShorts ? '1080x1920' : '1280x720',
          {
            snapshotDataUrl: dataUrl,
            stageBgHex: bgHex,
            badgeText: activeMeta.viralHookTag || `🥁 ${bpm}BPM 리듬 챈트송`,
            headline1: currentItem?.mainChar || 'J-man 챈트송',
            headline2: curPhrase
              ? `${curPhrase.beats[0]} · ${curPhrase.beats[1]} · ${curPhrase.beats[2]} 👏`
              : activeMeta.itemLabel,
            footerSub: `${bpm}BPM · 3음보+박수 따라하기!`,
          },
          `jollaman-chant-${format}`
        );
      } catch {
        // ZIP is already saved cleanly
      }

      setFormatSavedHint(
        targetShorts
          ? '✓ 쇼츠용 저장 완료 (1080×1920 PNG + 8개국어 .srt ZIP)'
          : '✓ 본편용 저장 완료 (1280×720 PNG + 8개국어 .srt ZIP)'
      );
      window.setTimeout(() => setFormatSavedHint(null), 4000);
    } finally {
      setFormatBusy(null);
    }
  };

  const viewerBgmLevel: BgmVolumeLevel =
    rhythmVolume <= 0.45 ? 1 : rhythmVolume <= 0.8 ? 2 : 3;

  if (mode === 'viewer') {
    const renderChantTab = (it: ChantItem) => {
      const isCurrent = currentItem?.id === it.id;
      return (
        <button
          key={it.id}
          onClick={() => {
            playCutePop();
            setActiveEditKey(it.id);
            if (isPlaying) {
              startTransport(it.id);
            } else {
              const ph = it.phrases[0];
              if (ph) {
                if (it.group === 'consonant') {
                  speakConsonantChantPhrase(ph.beats, 0.6);
                } else {
                  speakChantBeatToken(ph.beats[2] || it.mainChar, 0.45, 0);
                }
              }
            }
          }}
          style={{
            color: isCurrent ? it.color : undefined,
            borderBottomColor: isCurrent ? it.color : 'transparent',
          }}
          className={`pb-0.5 px-0 border-b-2 bg-transparent text-[13px] sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors leading-snug ${
            isCurrent
              ? 'font-extrabold'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          {it.mainChar}
        </button>
      );
    };

    return (
      <div className="w-full max-w-[1200px] mx-auto flex flex-col select-none font-body text-[#0F172A]">
        {/* Row 4 Minimal Chant Stage Header (Twin-app compact header + segmented controls + underline tabs) */}
        <div className="pt-4 pb-3 border-b-2 border-slate-900 flex flex-wrap md:flex-nowrap items-center justify-between gap-2.5 md:gap-3 lg:gap-4">
          <div className="w-full flex items-center justify-between gap-2.5 sm:gap-3 md:contents">
            <div className="flex items-baseline gap-1.5 min-w-0 md:order-1 md:shrink-0">
              <h1 className="font-game text-xl sm:text-2xl tracking-tight text-slate-900 leading-none whitespace-nowrap font-normal truncate">
                {seriesMeta.chantTitle}
              </h1>
              <span className="font-game text-base sm:text-lg tabular-nums text-[#DC2626] leading-none whitespace-nowrap shrink-0 font-normal">
                ({viewerItems.length})
              </span>
            </div>

            <div className="flex items-center justify-end gap-1 shrink-0 md:order-3">
              <BgmCompactButton
                enabled={!effectiveMuted}
                volumeLevel={viewerBgmLevel}
                onToggleEnabled={() => setRhythmMuted((m) => !m)}
                onSelectVolume={(lvl) => {
                  if (rhythmMuted) setRhythmMuted(false);
                  setRhythmVolume(lvl === 1 ? 0.35 : lvl === 2 ? 0.7 : 1.0);
                }}
              />

              <div className="inline-flex items-stretch border border-[#0F172A] divide-x divide-[#0F172A] shrink-0">
                <button
                  onClick={() => {
                    playCutePop();
                    if (isPlaying || introHookActive) {
                      stopTransport();
                    } else {
                      const ctx = getChantAudioContext();
                      if (ctx && ctx.state === 'suspended') void ctx.resume();
                      studio.setIsPaused(false);
                      startTransport(viewerItems[0]?.id);
                    }
                  }}
                  title={isPlaying || introHookActive ? '전체감상 정지' : '전체감상'}
                  aria-label={isPlaying || introHookActive ? '전체감상 정지' : '전체감상'}
                  className={`h-6 w-6 sm:h-7 sm:w-auto px-0 sm:px-2.5 flex items-center justify-center rounded-none text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isPlaying || introHookActive
                      ? 'bg-[#DC2626] hover:bg-[#B91C1C]'
                      : 'bg-[#0F172A] hover:bg-[#1E293B]'
                  }`}
                >
                  <span className="sm:hidden flex items-center justify-center" aria-hidden="true">
                    {isPlaying || introHookActive ? (
                      <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current">
                        <rect x="3.5" y="3.5" width="9" height="9" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current">
                        <polygon points="4,2.5 13.5,8 4,13.5" />
                      </svg>
                    )}
                  </span>
                  <span className="hidden sm:inline">
                    {isPlaying || introHookActive ? '⏹ 정지' : '▶ 전체감상'}
                  </span>
                </button>

                <button
                  onClick={() => {
                    playCutePop();
                    studio.togglePause();
                  }}
                  title={isPaused ? '계속 감상' : '일시정지'}
                  aria-label={isPaused ? '계속 감상' : '일시정지'}
                  className={`h-6 w-6 sm:h-7 sm:w-7 px-0 flex items-center justify-center rounded-none text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isPaused
                      ? 'bg-[#DC2626] text-white hover:bg-[#B91C1C]'
                      : 'bg-[#FFFFFF] text-[#0F172A] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <span className="flex items-center justify-center" aria-hidden="true">
                    {isPaused ? (
                      <svg viewBox="0 0 16 16" className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current">
                        <polygon points="4,2.5 13.5,8 4,13.5" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 16 16" className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current">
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
            className="w-full md:w-auto md:flex-1 md:min-w-0 md:order-2 md:pl-4 lg:pl-6 md:pr-2 flex flex-wrap items-center justify-start gap-x-[11px] sm:gap-x-4 md:gap-x-3.5 lg:gap-x-5 xl:gap-x-6 gap-y-1 text-[13px] sm:text-sm font-bold"
            role="list"
            aria-label="챈트송 항목 선택"
          >
            {seriesMeta.id === 'batchim' && (
              <>
                <span className="pb-0.5 text-[13px] sm:text-sm font-bold text-[#0F172A] whitespace-nowrap shrink-0 select-none leading-snug">
                  대표받침
                </span>
                <span className="pb-0.5 text-[#CBD5E1] font-bold select-none shrink-0 text-[13px] sm:text-sm leading-snug" aria-hidden="true">
                  /
                </span>
              </>
            )}
            {seriesMeta.id === 'batchim2' ? (
              <>
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="대표음 [ㄱ] (클릭 불가)"
                  className="mb-0.5 px-1.5 py-0.5 bg-[#F1F5F9] text-[#0F172A] text-[13px] sm:text-sm font-black rounded-none whitespace-nowrap shrink-0 cursor-default select-none leading-none"
                >
                  ㄱ
                </button>
                {viewerItems.slice(0, 2).map(renderChantTab)}
                <span className="pb-0.5 text-[#CBD5E1] font-bold select-none shrink-0 text-[13px] sm:text-sm leading-snug" aria-hidden="true">
                  /
                </span>
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="대표음 [ㄷ] (클릭 불가)"
                  className="mb-0.5 px-1.5 py-0.5 bg-[#F1F5F9] text-[#0F172A] text-[13px] sm:text-sm font-black rounded-none whitespace-nowrap shrink-0 cursor-default select-none leading-none"
                >
                  ㄷ
                </button>
                {viewerItems.slice(2, 7).map(renderChantTab)}
                <span className="pb-0.5 text-[#CBD5E1] font-bold select-none shrink-0 text-[13px] sm:text-sm leading-snug" aria-hidden="true">
                  /
                </span>
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="대표음 [ㅂ] (클릭 불가)"
                  className="mb-0.5 px-1.5 py-0.5 bg-[#F1F5F9] text-[#0F172A] text-[13px] sm:text-sm font-black rounded-none whitespace-nowrap shrink-0 cursor-default select-none leading-none"
                >
                  ㅂ
                </button>
                {viewerItems.slice(7).map(renderChantTab)}
              </>
            ) : seriesMeta.id === 'doubleBatchim1' ? (
              <>
                <span className="pb-0.5 text-[13px] sm:text-sm font-bold text-[#0F172A] whitespace-nowrap shrink-0 select-none leading-snug">
                  앞소리 6
                </span>
                <span className="pb-0.5 text-[#CBD5E1] font-bold select-none shrink-0 text-[13px] sm:text-sm leading-snug" aria-hidden="true">
                  /
                </span>
                {viewerItems.slice(0, 6).map(renderChantTab)}
                <span className="pb-0.5 text-[#CBD5E1] font-bold select-none shrink-0 text-[13px] sm:text-sm leading-snug" aria-hidden="true">
                  /
                </span>
                <span className="pb-0.5 text-[13px] sm:text-sm font-bold text-[#0F172A] whitespace-nowrap shrink-0 select-none leading-snug">
                  뒷소리 3
                </span>
                <span className="pb-0.5 text-[#CBD5E1] font-bold select-none shrink-0 text-[13px] sm:text-sm leading-snug" aria-hidden="true">
                  /
                </span>
                {viewerItems.slice(6, 9).map(renderChantTab)}
                <span className="pb-0.5 text-[#CBD5E1] font-bold select-none shrink-0 text-[13px] sm:text-sm leading-snug" aria-hidden="true">
                  /
                </span>
                <span className="pb-0.5 text-[13px] sm:text-sm font-bold text-[#0F172A] whitespace-nowrap shrink-0 select-none leading-snug">
                  예외 2
                </span>
                <span className="pb-0.5 text-[#CBD5E1] font-bold select-none shrink-0 text-[13px] sm:text-sm leading-snug" aria-hidden="true">
                  /
                </span>
                {viewerItems.slice(9).map(renderChantTab)}
              </>
            ) : seriesMeta.id === 'doubleBatchim2' ? (
              <>
                <span className="pb-0.5 text-[13px] sm:text-sm font-bold text-[#0F172A] whitespace-nowrap shrink-0 select-none leading-snug">
                  단독 ㅎ
                </span>
                <span className="pb-0.5 text-[#CBD5E1] font-bold select-none shrink-0 text-[13px] sm:text-sm leading-snug" aria-hidden="true">
                  /
                </span>
                {viewerItems.slice(0, 2).map(renderChantTab)}
                <span className="pb-0.5 text-[#CBD5E1] font-bold select-none shrink-0 text-[13px] sm:text-sm leading-snug" aria-hidden="true">
                  /
                </span>
                <span className="pb-0.5 text-[13px] sm:text-sm font-bold text-[#0F172A] whitespace-nowrap shrink-0 select-none leading-snug">
                  겹받침 ㄶ
                </span>
                <span className="pb-0.5 text-[#CBD5E1] font-bold select-none shrink-0 text-[13px] sm:text-sm leading-snug" aria-hidden="true">
                  /
                </span>
                {viewerItems.slice(2, 5).map(renderChantTab)}
                <span className="pb-0.5 text-[#CBD5E1] font-bold select-none shrink-0 text-[13px] sm:text-sm leading-snug" aria-hidden="true">
                  /
                </span>
                <span className="pb-0.5 text-[13px] sm:text-sm font-bold text-[#0F172A] whitespace-nowrap shrink-0 select-none leading-snug">
                  겹받침 ㅀ
                </span>
                <span className="pb-0.5 text-[#CBD5E1] font-bold select-none shrink-0 text-[13px] sm:text-sm leading-snug" aria-hidden="true">
                  /
                </span>
                {viewerItems.slice(5).map(renderChantTab)}
              </>
            ) : (
              viewerItems.map(renderChantTab)
            )}
          </div>
        </div>

        {/* Compact Viewer Tempo & Beat Status Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-mono-num font-bold text-slate-600 tabular-nums">
              {Math.max(1, viewerItems.findIndex((it) => it.id === currentItem?.id) + 1)}/{viewerItems.length}
            </span>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <span className="font-bold text-slate-800">
              {isPlaying
                ? isPaused
                  ? '일시정지'
                  : cursor.role === 'call'
                  ? '🔊 듣고 따라해요'
                  : '🎤 따라 해봐요!'
                : '글자 탭을 눌러 미리 듣거나 ▶ 전체감상을 시작하세요'}
            </span>
          </div>

          <div className="inline-flex items-stretch border border-slate-300 divide-x divide-slate-300 bg-white">
            {[
              { label: '느리게', val: 86 },
              { label: '보통', val: 100 },
              { label: '빠르게', val: 115 },
            ].map((sp) => (
              <button
                key={sp.label}
                type="button"
                onClick={() => {
                  playCutePop();
                  setBpm(sp.val);
                }}
                className={`px-2 py-0.5 text-[11px] font-bold cursor-pointer transition-colors ${
                  Math.abs(bpm - sp.val) <= 4
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Minimal Chant Stage */}
        <div className="mt-2.5">
          <JollamanStageFrame stageBgClass="bg-slate-900">
            {currentItem && (
              <ChantStageScene
                item={currentItem}
                songIndex={activeSongIndex}
                phraseIdx={cursor.phraseIdx}
                role={cursor.role}
                beatInBar={cursor.beatInBar}
                beatProgress={beatProgress}
                animClock={animClock}
                repeatIdx={cursor.repeatIdx}
                totalRepeats={repeats}
                isPlaying={isPlaying}
                hasCustomVoice={hasCustomVoice}
                viewBox={cameraViewBox}
                globalRomanization={globalRomanization}
                globalAudienceMode={globalAudienceMode}
                shortsAspect={shortsAspect}
                shortsSafeZoneGuide={shortsSafeZoneGuide}
              />
            )}
          </JollamanStageFrame>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1200px] mx-auto flex flex-col gap-2 sm:gap-3 select-none font-body text-[#0F172A]">
      {/* Mobile Ultra-Compact Zero-Scroll Chant Strip (< 640px) */}
      <div className="sm:hidden bg-white border-2 border-[#0F172A] p-1.5 flex flex-col gap-1.5">
        {/* Mobile Row 1: Essential Transport + 9:16 + Clean Record + Tools Toggle */}
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                playCutePop();
                if (isPlaying || introHookActive) {
                  stopTransport();
                } else {
                  const ctx = getChantAudioContext();
                  if (ctx && ctx.state === 'suspended') void ctx.resume();
                  if (introHookEnabled && (shortsAspect || studioOpen)) {
                    startAutoplay();
                  } else {
                    startTransport();
                  }
                }
              }}
              className={`h-8 px-2.5 flex items-center justify-center gap-1 rounded-none border text-[11px] font-black cursor-pointer whitespace-nowrap shrink-0 ${
                isPlaying || introHookActive
                  ? 'bg-[#DC2626] border-[#DC2626] text-white'
                  : 'bg-[#0F172A] border-[#0F172A] text-white'
              }`}
            >
              <span aria-hidden="true">{isPlaying || introHookActive ? '⏹' : '▶'}</span>
              <span>{isPlaying || introHookActive ? '정지' : '재생'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                togglePause();
              }}
              disabled={!isPlaying}
              className={`h-8 w-8 flex items-center justify-center rounded-none border text-[11px] font-bold shrink-0 ${
                !isPlaying
                  ? 'border-slate-200 bg-slate-50 text-slate-300'
                  : isPaused
                  ? 'border-[#DC2626] bg-[#DC2626] text-white cursor-pointer'
                  : 'border-[#0F172A] bg-white text-[#0F172A] cursor-pointer'
              }`}
              aria-label={isPaused ? '계속' : '일시정지'}
            >
              {isPaused ? '▶' : '⏸'}
            </button>

            <div className="inline-flex items-stretch border border-[#0F172A] divide-x divide-[#0F172A] shrink-0">
              <button
                type="button"
                onClick={() => handleStepPlaylist(-1)}
                className="h-8 w-7 flex items-center justify-center bg-white text-[#0F172A] text-[11px] font-bold cursor-pointer"
                aria-label="이전 곡"
              >
                ⏮
              </button>
              <button
                type="button"
                onClick={() => handleStepPlaylist(1)}
                className="h-8 w-7 flex items-center justify-center bg-white text-[#0F172A] text-[11px] font-bold cursor-pointer"
                aria-label="다음 곡"
              >
                ⏭
              </button>
            </div>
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
              onClick={() => handleLaunchFormatRecord(shortsAspect)}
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
              title="템포·비트·내보내기 도구 열기"
            >
              ⚙{showMobileTools ? '▲' : '▼'}
            </button>
          </div>
        </div>

        {/* Mobile Row 2: Series + Group + Track Picker + 5-Cut */}
        <div className="flex items-center gap-1">
          <select
            value={presetId}
            onChange={(e) => handleSelectPreset(e.target.value as ChantPresetId)}
            aria-label="챈트 시리즈 선택"
            className="h-8 px-1.5 border border-[#0F172A] bg-white text-[11px] font-bold text-[#0F172A] rounded-none cursor-pointer focus:outline-none flex-1 min-w-0 truncate"
          >
            <optgroup label="기존 시뮬 1:1 매칭">
              {CHANT_PRESET_OPTIONS.filter((p) => p.tier === 'sim_match').map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="확장 커리큘럼">
              {CHANT_PRESET_OPTIONS.filter((p) => p.tier === 'next_series').map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </optgroup>
          </select>

          {activePresetOption.groups.length > 0 && items.some((i) => i.group !== 'custom') && (
            <select
              value={activeGroupFilter}
              onChange={(e) =>
                handleFilterHangulGroup(e.target.value as ChantHangulGroup | 'all')
              }
              aria-label="세부 묶음 선택"
              className="h-8 px-1 border border-slate-300 bg-white text-[11px] font-bold text-[#0F172A] rounded-none cursor-pointer focus:outline-none max-w-[78px] shrink-0"
            >
              {activePresetOption.groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label}
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={() => {
              playCutePop();
              setShowTrackDrawer((v) => !v);
            }}
            className={`h-8 px-2 rounded-none border text-[11px] font-bold cursor-pointer whitespace-nowrap shrink-0 ${
              showTrackDrawer
                ? 'border-[#0F172A] bg-[#0F172A] text-white'
                : 'border-[#0F172A] bg-white text-[#0F172A]'
            }`}
          >
            곡({playlistItems.length})
          </button>

          {batchPool.length > 5 && (
            <button
              type="button"
              onClick={handleCycleFiveBatch}
              className="h-8 px-2 rounded-none border border-[#DC2626] bg-rose-50 text-[#DC2626] text-[11px] font-bold cursor-pointer whitespace-nowrap shrink-0"
            >
              ✂5컷
            </button>
          )}
        </div>

        {/* Mobile Collapsible Tools Drawer */}
        {showMobileTools && (
          <div className="pt-1.5 border-t border-slate-200 flex flex-col gap-1.5 text-[11px]">
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => void handleSeparateFormatSave(shortsAspect ? 'shorts' : 'main')}
                disabled={formatBusy !== null}
                className="h-7 px-2 rounded-none border border-[#0F172A] bg-[#0F172A] text-white font-bold cursor-pointer disabled:opacity-60"
              >
                {formatBusy ? '저장...' : '⬇패키지'}
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setShowUploadPanel((v) => !v);
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer ${
                  showUploadPanel ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-300 text-[#0F172A]'
                }`}
              >
                📋문구·자막
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setInfiniteLoop(!infiniteLoop);
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer ${
                  infiniteLoop ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-300 text-slate-600'
                }`}
              >
                🔁루프
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setCameraZoom(cameraZoom >= 0.95 ? 0.8 : 1.0);
                }}
                className="h-7 px-2 rounded-none border border-slate-300 bg-white font-mono-num font-bold text-[#0F172A] cursor-pointer"
              >
                줌 {cameraZoom.toFixed(1)}x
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
                  const next = !globalAudienceMode;
                  setGlobalAudienceMode(next);
                  setGlobalRomanization(next);
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer ${
                  globalAudienceMode ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                글로벌EN
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {[90, 100, 115].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    playCutePop();
                    setBpm(val);
                  }}
                  className={`h-7 px-2 rounded-none border font-mono-num font-bold cursor-pointer ${
                    Math.abs(bpm - val) <= 3 ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-300 text-slate-700'
                  }`}
                >
                  {val}
                </button>
              ))}
              <label className="flex-1 min-w-[110px] flex items-center gap-1.5 bg-slate-50 border border-slate-300 px-2 py-0.5 font-bold">
                <span>BPM</span>
                <input
                  type="range"
                  min={85}
                  max={125}
                  step={1}
                  value={bpm}
                  onChange={(e) => setBpm(parseInt(e.target.value, 10))}
                  className="flex-1 min-w-0 accent-[#DC2626]"
                />
                <span className="font-mono-num text-[#DC2626]">{bpm}</span>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setRhythmMuted((m) => !m);
                }}
                className={`h-7 px-2 rounded-none border font-bold cursor-pointer ${
                  !effectiveMuted ? 'border-[#0F172A] bg-white text-[#0F172A]' : 'border-slate-300 bg-slate-100 text-slate-400'
                }`}
              >
                {!effectiveMuted ? '🔊비트' : '🔇끔'}
              </button>
              {BEAT_PRESETS.map((bp) => (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => {
                    playCutePop();
                    setBeatPreset(bp.id);
                  }}
                  className={`h-7 px-2 rounded-none border font-bold cursor-pointer ${
                    beatPreset === bp.id ? 'bg-[#DC2626] border-[#DC2626] text-white' : 'bg-white border-slate-300 text-slate-700'
                  }`}
                >
                  {bp.mLabel}
                </button>
              ))}
              <select
                value={melodyOverlay}
                onChange={(e) => {
                  playCutePop();
                  setMelodyOverlay(e.target.value as MelodyOverlayId);
                }}
                aria-label="배경 멜로디 선택"
                className="h-7 px-1.5 border border-[#0F172A] bg-white text-[11px] font-bold text-[#0F172A] rounded-none"
              >
                {MELODY_PRESETS.map((mp) => (
                  <option key={mp.id} value={mp.id}>
                    {mp.mLabel}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {formatSavedHint && <p className="text-[11px] font-bold text-[#DC2626]">{formatSavedHint}</p>}
      </div>

      {/* 1. Desktop Creator Studio Command Deck (>= 640px) */}
      <div className="hidden sm:flex bg-white border-2 border-[#0F172A] p-3.5 flex-col gap-2.5">
        {/* Row 1: Primary Transport on FAR LEFT + Clean Readout + Format/Record/Export on RIGHT */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Left-Anchored Primary Transport Controls */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                playCutePop();
                if (isPlaying || introHookActive) {
                  stopTransport();
                } else {
                  const ctx = getChantAudioContext();
                  if (ctx && ctx.state === 'suspended') void ctx.resume();
                  if (introHookEnabled && (shortsAspect || studioOpen)) {
                    startAutoplay();
                  } else {
                    startTransport();
                  }
                }
              }}
              className={`h-10 px-4 sm:px-5 flex items-center justify-center gap-1.5 rounded-none border-2 text-xs sm:text-sm font-black cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                isPlaying || introHookActive
                  ? 'bg-[#DC2626] border-[#DC2626] text-white hover:bg-[#B91C1C]'
                  : 'bg-[#0F172A] border-[#0F172A] text-white hover:bg-[#1E293B]'
              }`}
              title={isPlaying || introHookActive ? '챈트 정지' : '챈트송 재생'}
            >
              <span aria-hidden="true">{isPlaying || introHookActive ? '⏹' : '▶'}</span>
              <span>{isPlaying || introHookActive ? '정지' : '재생'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                togglePause();
              }}
              disabled={!isPlaying}
              className={`h-10 px-3 flex items-center justify-center gap-1 rounded-none border-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                !isPlaying
                  ? 'border-slate-200 bg-slate-50 text-slate-300 cursor-not-allowed'
                  : isPaused
                  ? 'border-[#DC2626] bg-[#DC2626] text-white cursor-pointer'
                  : 'border-[#0F172A] bg-white text-[#0F172A] hover:bg-slate-50 cursor-pointer'
              }`}
              title={isPaused ? '이어서 재생' : '일시정지'}
            >
              <span aria-hidden="true">{isPaused ? '▶' : '⏸'}</span>
              <span className="hidden sm:inline">{isPaused ? '계속' : '일시정지'}</span>
            </button>

            <div className="inline-flex items-stretch border-2 border-[#0F172A] divide-x divide-[#0F172A] shrink-0">
              <button
                type="button"
                onClick={() => handleStepPlaylist(-1)}
                className="h-9 w-9 sm:w-10 flex items-center justify-center bg-white hover:bg-slate-100 text-[#0F172A] text-xs sm:text-sm font-bold cursor-pointer"
                title="이전 곡으로 이동"
                aria-label="이전 곡"
              >
                ⏮
              </button>
              <button
                type="button"
                onClick={() => handleStepPlaylist(1)}
                className="h-9 w-9 sm:w-10 flex items-center justify-center bg-white hover:bg-slate-100 text-[#0F172A] text-xs sm:text-sm font-bold cursor-pointer"
                title="다음 곡으로 이동"
                aria-label="다음 곡"
              >
                ⏭
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setInfiniteLoop(!infiniteLoop);
              }}
              className={`h-10 px-2.5 sm:px-3 flex items-center justify-center gap-1 rounded-none border-2 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                infiniteLoop
                  ? 'border-[#0F172A] bg-slate-900 text-white'
                  : 'border-slate-300 bg-white text-slate-600 hover:border-[#0F172A]'
              }`}
              title="끝까지 가면 처음부터 무한 반복"
            >
              <span aria-hidden="true">🔁</span>
              <span>루프</span>
            </button>

            {/* Unboxed Tabular Readout */}
            <div className="font-mono-num tabular-nums flex items-center gap-1.5 pl-1 text-xs sm:text-sm font-bold text-slate-600 whitespace-nowrap">
              <span className="text-[#DC2626]">{bpm} BPM</span>
              <span aria-hidden="true">·</span>
              <span>{playlistItems.length}곡</span>
              <span aria-hidden="true">·</span>
              <span>{totalEstimatedSec.toFixed(0)}s</span>
              {currentItem && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0F172A]">
                    {currentItem.mainChar} ({curPlaylistIndex + 1}/{playlistItems.length})
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Right-Anchored Creator Format, Record & Export Actions */}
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
              onClick={() => handleLaunchFormatRecord(shortsAspect)}
              className="h-10 px-3 sm:px-3.5 rounded-none border-2 border-[#DC2626] bg-white hover:bg-rose-50 text-[#DC2626] text-xs sm:text-sm font-black cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              title={`현재 화면 비율(${shortsAspect ? '9:16 쇼츠' : '16:9 본편'}) 그대로 무버튼 녹화 시작`}
            >
              🎥 무버튼 녹화
            </button>

            <button
              type="button"
              onClick={() => void handleSeparateFormatSave(shortsAspect ? 'shorts' : 'main')}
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
                setShowUploadPanel((v) => !v);
              }}
              className={`h-10 px-2.5 sm:px-3 rounded-none border-2 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                showUploadPanel
                  ? 'border-[#0F172A] bg-slate-900 text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-[#0F172A]'
              }`}
              title="유튜브 제목·챕터·고정댓글·태그 1클릭 복사 열기"
            >
              📋 업로드 문구
            </button>
          </div>
        </div>

        {/* Row 2: Moved UP — Series / Group / Track Dropdowns + Stage Framing */}
        <div className="pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
            <label className="flex items-center gap-1.5 min-w-0">
              <span className="font-bold text-slate-600 whitespace-nowrap shrink-0">시리즈</span>
              <select
                value={presetId}
                onChange={(e) => handleSelectPreset(e.target.value as ChantPresetId)}
                aria-label="챈트 시리즈 선택"
                className="h-9 px-2.5 border border-[#0F172A] bg-white text-xs font-bold text-[#0F172A] rounded-none cursor-pointer focus:outline-none max-w-[210px] sm:max-w-[250px] truncate"
              >
                <optgroup label="기존 시뮬 1:1 매칭">
                  {CHANT_PRESET_OPTIONS.filter((p) => p.tier === 'sim_match').map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="확장 커리큘럼">
                  {CHANT_PRESET_OPTIONS.filter((p) => p.tier === 'next_series').map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </optgroup>
              </select>
            </label>

            {activePresetOption.groups.length > 0 && items.some((i) => i.group !== 'custom') && (
              <label className="flex items-center gap-1.5 min-w-0">
                <span className="font-bold text-slate-600 whitespace-nowrap shrink-0 hidden sm:inline">
                  묶음
                </span>
                <select
                  value={activeGroupFilter}
                  onChange={(e) =>
                    handleFilterHangulGroup(e.target.value as ChantHangulGroup | 'all')
                  }
                  aria-label="세부 묶음 선택"
                  className="h-9 px-2.5 border border-slate-300 hover:border-[#0F172A] bg-white text-xs font-bold text-[#0F172A] rounded-none cursor-pointer focus:outline-none"
                >
                  {activePresetOption.groups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <button
              type="button"
              onClick={() => {
                playCutePop();
                setShowTrackDrawer((v) => !v);
              }}
              aria-expanded={showTrackDrawer}
              className={`h-9 px-3 rounded-none border text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                showTrackDrawer
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-[#0F172A] bg-white text-[#0F172A] hover:bg-slate-50'
              }`}
            >
              곡 선택 ({playlistItems.length}/{items.length}) {showTrackDrawer ? '▲' : '▼'}
            </button>

            {batchPool.length > 5 && (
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

          {/* Framing Overlays */}
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                playCutePop();
                setCameraZoom(cameraZoom >= 0.95 ? 0.8 : 1.0);
              }}
              className="h-9 font-mono-num tabular-nums px-2.5 rounded-none border border-slate-300 bg-white hover:border-[#0F172A] text-xs font-bold text-slate-800 cursor-pointer whitespace-nowrap shrink-0"
              title="카메라 줌 전환 (0.8x 전체뷰 / 1.0x 확대)"
            >
              줌 {cameraZoom.toFixed(1)}x
            </button>

            <button
              type="button"
              onClick={() => {
                playCutePop();
                const next = !shortsSafeZoneGuide;
                if (next && !shortsAspect) {
                  setShortsAspect(true);
                  setCameraZoom(0.8);
                  setCameraPanOffset(0);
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
                const next = !globalAudienceMode;
                setGlobalAudienceMode(next);
                setGlobalRomanization(next);
              }}
              className={`h-9 px-2.5 rounded-none border text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                globalAudienceMode
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-[#0F172A]'
              }`}
              title="글로벌 시청자용 로마자 및 영문 가이드 표시"
            >
              글로벌 EN
            </button>
          </div>
        </div>

        {/* Row 3: Tempo, Sound Mix, Beat & Melody Dropdown */}
        <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Tempo Slider + Quick Presets + Repeats */}
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[260px]">
            <div className="inline-flex items-stretch border border-slate-300 divide-x divide-slate-300 shrink-0">
              {[
                { label: '90', val: 90 },
                { label: '100', val: 100 },
                { label: '115', val: 115 },
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() => {
                    playCutePop();
                    setBpm(preset.val);
                  }}
                  className={`font-mono-num tabular-nums px-2 py-1 text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                    Math.abs(bpm - preset.val) <= 3
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <label className="flex-1 min-w-[130px] max-w-[220px] flex items-center gap-2 bg-slate-50 border border-slate-300 px-2.5 py-1 font-bold text-slate-800">
              <span className="whitespace-nowrap shrink-0">템포</span>
              <input
                type="range"
                min={85}
                max={125}
                step={1}
                value={bpm}
                onChange={(e) => setBpm(parseInt(e.target.value, 10))}
                className="flex-1 min-w-0 accent-[#DC2626] cursor-pointer"
              />
              <span className="font-mono-num tabular-nums font-bold text-[#DC2626] w-8 text-right shrink-0">
                {bpm}
              </span>
            </label>

            </div>

          {/* Beat Mix + Beat Presets + Melody Dropdown */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                playCutePop();
                setRhythmMuted((m) => !m);
              }}
              className={`px-2.5 py-1 rounded-none border text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                !effectiveMuted
                  ? 'border-[#0F172A] bg-white text-[#0F172A]'
                  : 'border-slate-300 bg-slate-100 text-slate-400'
              }`}
              title="리듬 비트 음소거 토글"
            >
              {!effectiveMuted ? '🔊 비트' : '🔇 음소거'}
            </button>

            <label className="w-[115px] flex items-center gap-1.5 bg-slate-50 border border-slate-300 px-2 py-1 text-xs font-bold text-slate-800 shrink-0">
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={Math.round(rhythmVolume * 100)}
                onChange={(e) => setRhythmVolume(parseInt(e.target.value, 10) / 100)}
                aria-label="리듬 볼륨"
                className="flex-1 min-w-0 accent-[#DC2626] cursor-pointer"
              />
              <span className="font-mono-num tabular-nums w-8 text-right shrink-0">
                {Math.round(rhythmVolume * 100)}%
              </span>
            </label>

            <div className="inline-flex items-stretch border border-slate-300 divide-x divide-slate-300 shrink-0">
              {BEAT_PRESETS.map((bp) => (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => {
                    playCutePop();
                    setBeatPreset(bp.id);
                  }}
                  className={`px-2 py-1 text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                    beatPreset === bp.id
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="sm:hidden">{bp.mLabel}</span>
                  <span className="hidden sm:inline">{bp.label}</span>
                </button>
              ))}
            </div>

            <select
              value={melodyOverlay}
              onChange={(e) => {
                playCutePop();
                setMelodyOverlay(e.target.value as MelodyOverlayId);
              }}
              aria-label="배경 멜로디 선택"
              className="h-7 px-2 border border-[#0F172A] bg-white text-xs font-bold text-[#0F172A] rounded-none cursor-pointer focus:outline-none"
            >
              {MELODY_PRESETS.map((mp) => (
                <option key={mp.id} value={mp.id}>
                  {mp.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {formatSavedHint && (
          <p className="text-xs font-bold text-[#DC2626]">{formatSavedHint}</p>
        )}
      </div>

      {/* Collapsible Top Track Picker & Lyrics Drawer (Above Stage, closed by default) */}
      {showTrackDrawer && (
        <div className="bg-white border-2 border-[#0F172A] p-3 flex flex-col gap-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="font-black text-sm text-[#0F172A]">
                곡 선택 &amp; 구간 편집
              </span>
              <span className="font-mono-num tabular-nums text-xs font-bold text-[#DC2626]">
                ({playlistItems.length}/{items.length}곡 선택)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleSelectAllInPool}
                className="px-2.5 py-1 rounded-none border border-slate-300 bg-white hover:border-[#0F172A] text-slate-800 font-bold cursor-pointer whitespace-nowrap"
              >
                전체 선택
              </button>
              <button
                type="button"
                onClick={handleSelectCurrentOnly}
                className="px-2.5 py-1 rounded-none border border-slate-300 bg-white hover:border-[#0F172A] text-slate-800 font-bold cursor-pointer whitespace-nowrap"
              >
                현재 1곡만
              </button>
              {batchPool.length > 5 && (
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
                  setShowEditor((v) => !v);
                }}
                className={`px-2.5 py-1 rounded-none border font-bold cursor-pointer whitespace-nowrap ${
                  showEditor
                    ? 'border-[#0F172A] bg-[#0F172A] text-white'
                    : 'border-[#0F172A] bg-white hover:bg-slate-50 text-[#0F172A]'
                }`}
              >
                {showEditor ? '가사 닫기 ▲' : '가사 편집 ▼'}
              </button>
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setShowTrackDrawer(false);
                }}
                className="px-2.5 py-1 rounded-none border border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer whitespace-nowrap"
              >
                닫기 ✕
              </button>
            </div>
          </div>

          {showEditor && (
            <div className="bg-slate-50 border border-slate-300 p-2.5 flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold text-slate-700 text-xs">
                  형식: <code className="bg-white px-1.5 py-0.5 border border-slate-300">글자 | 1,2,3박 | 뜻</code>
                </p>
                <button
                  type="button"
                  onClick={handleApplyCustomText}
                  className="px-3 py-1 rounded-none bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold cursor-pointer whitespace-nowrap shrink-0"
                >
                  ✓ 가사 적용
                </button>
              </div>
              <textarea
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                rows={4}
                spellCheck={false}
                className="w-full rounded-none border border-slate-300 bg-white p-2 font-mono text-xs text-slate-950 leading-relaxed focus:border-[#0F172A] focus:outline-none"
                placeholder={'가다 | 가다, 가다, 가요 | go\n먹다 | 먹다, 먹다, 먹어요 | eat'}
              />
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-1.5 max-h-[240px] overflow-y-auto pr-0.5">
            {items.map((item) => {
              const checked = checkedIds.includes(item.id);
              const activeOnStage = currentItem?.id === item.id;
              const hasRec = Boolean(customVoices[item.id]);

              return (
                <div
                  key={item.id}
                  className={`flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-none border transition-colors ${
                    activeOnStage
                      ? 'bg-rose-50 border-[#DC2626] text-slate-950'
                      : checked
                      ? 'bg-white border-[#0F172A] text-slate-950'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <label className="flex items-center gap-1.5 cursor-pointer min-w-0 flex-1">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleToggleItemCheck(item)}
                      className="w-4 h-4 accent-[#DC2626] cursor-pointer shrink-0"
                    />
                    <span className="font-bold text-xs truncate">{item.mainChar}</span>
                    {hasRec && (
                      <span className="text-[10px] font-bold text-[#DC2626]" title="내 녹음 있음">
                        🎙
                      </span>
                    )}
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      playCutePop();
                      setActiveEditKey(item.id);
                      if (!checked) {
                        const nextIds = [...checkedIds, item.id];
                        const nextPlaylist = items.filter((it) => nextIds.includes(it.id));
                        setCheckedIds(nextIds);
                        setCustomSelectedKeys(nextIds);
                        setRangeMode(nextIds.length === items.length ? 'all' : 'custom');
                        startTransport(item.id, nextPlaylist);
                      } else {
                        startTransport(item.id);
                      }
                    }}
                    className="w-6 h-6 flex items-center justify-center border border-slate-200 hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white text-[11px] font-bold text-[#DC2626] cursor-pointer shrink-0 transition-colors"
                    title={`${item.mainChar}부터 바로 재생`}
                  >
                    ▶
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Optional Collapsible YouTube Upload Copy Panel */}
      {showUploadPanel && uploadPreviewPkg && (
        <div className="bg-slate-50 border-2 border-[#0F172A] p-3 flex flex-col gap-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-black text-sm text-[#0F172A]">
              유튜브 업로드 복사용 ({shortsAspect ? '9:16 쇼츠' : '16:9 본편'} · {playlistItems.length}곡 기준)
            </span>
            <button
              type="button"
              onClick={() =>
                handleCopyUploadField('all-txt', formatFullUploadPackageTxt(uploadPreviewPkg))
              }
              className="px-3 py-1 bg-[#0F172A] hover:bg-slate-800 text-white font-bold cursor-pointer whitespace-nowrap"
            >
              {copiedUploadKey === 'all-txt' ? '✓ 전체 복사됨' : '전체 문구 1클릭 복사'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div className="bg-white border border-slate-300 p-2 flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-600">추천 제목 (1순위)</span>
                <button
                  type="button"
                  onClick={() => handleCopyUploadField('title', uploadPreviewPkg.titles[0] || '')}
                  className="px-2 py-0.5 border border-slate-300 hover:border-[#0F172A] font-bold cursor-pointer"
                >
                  {copiedUploadKey === 'title' ? '✓ 복사됨' : '복사'}
                </button>
              </div>
              <p className="font-bold text-[#0F172A] select-all break-words">
                {uploadPreviewPkg.titles[0]}
              </p>
            </div>

            <div className="bg-white border border-slate-300 p-2 flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-600">고정 댓글</span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyUploadField('comment', uploadPreviewPkg.pinnedComment || '')
                  }
                  className="px-2 py-0.5 border border-slate-300 hover:border-[#0F172A] font-bold cursor-pointer"
                >
                  {copiedUploadKey === 'comment' ? '✓ 복사됨' : '복사'}
                </button>
              </div>
              <p className="text-slate-800 select-all line-clamp-2 break-words">
                {uploadPreviewPkg.pinnedComment}
              </p>
            </div>

            <div className="bg-white border border-slate-300 p-2 flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-600">설명란 + 챕터 타임스탬프</span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyUploadField('desc', uploadPreviewPkg.chaptersDescription || '')
                  }
                  className="px-2 py-0.5 border border-slate-300 hover:border-[#0F172A] font-bold cursor-pointer"
                >
                  {copiedUploadKey === 'desc' ? '✓ 복사됨' : '복사'}
                </button>
              </div>
              <pre className="text-[11px] font-sans text-slate-700 whitespace-pre-wrap max-h-24 overflow-y-auto">
                {uploadPreviewPkg.chaptersDescription}
              </pre>
            </div>

            <div className="bg-white border border-slate-300 p-2 flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-600">태그</span>
                <button
                  type="button"
                  onClick={() => handleCopyUploadField('tags', uploadPreviewPkg.tags || '')}
                  className="px-2 py-0.5 border border-slate-300 hover:border-[#0F172A] font-bold cursor-pointer"
                >
                  {copiedUploadKey === 'tags' ? '✓ 복사됨' : '복사'}
                </button>
              </div>
              <p className="text-[11px] text-slate-700 select-all line-clamp-3 break-words">
                {uploadPreviewPkg.tags}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 2. Interactive Stage (click stage while playing to pause/resume) */}
      <JollamanStageFrame stageBgClass="bg-slate-900">
        {currentItem && (
          <div
            onClick={() => {
              if (isPlaying && !cleanRecordMode) {
                togglePause();
              }
            }}
            title={
              isPlaying && !cleanRecordMode
                ? isPaused
                  ? '무대 클릭 시 계속 재생'
                  : '무대 클릭 시 일시정지'
                : undefined
            }
            className={`w-full h-full ${isPlaying && !cleanRecordMode ? 'cursor-pointer' : ''}`}
          >
            <ChantStageScene
              item={currentItem}
              songIndex={activeSongIndex}
              phraseIdx={cursor.phraseIdx}
              role={cursor.role}
              beatInBar={cursor.beatInBar}
              beatProgress={beatProgress}
              animClock={animClock}
              repeatIdx={cursor.repeatIdx}
              totalRepeats={repeats}
              isPlaying={isPlaying}
              hasCustomVoice={hasCustomVoice}
              viewBox={cameraViewBox}
              globalRomanization={globalRomanization}
              globalAudienceMode={globalAudienceMode}
              shortsAspect={shortsAspect}
              shortsSafeZoneGuide={shortsSafeZoneGuide}
            />
          </div>
        )}
      </JollamanStageFrame>

      {/* 3. Compact Active Item Voice Audition & Mic Overdub Bar */}
      {currentItem && activePhrase && (
        <div className="bg-white border-2 border-[#0F172A] px-2 sm:px-3 py-1.5 sm:py-2 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 text-[11px] sm:text-sm">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="font-game text-sm sm:text-lg text-[#0F172A]">{currentItem.mainChar}</span>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <span className="font-bold text-[#0F172A] truncate">
              {activePhrase.beats[0]} · {activePhrase.beats[1]} · {activePhrase.beats[2]} · 짝
            </span>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">·</span>
            <span className="hidden sm:inline font-bold text-[#DC2626]">
              {CHANT_COMEDY_SET_NAMES[activeComedySetId]}
            </span>
            {recordingStatus !== 'idle' && (
              <span className="font-mono-num font-black text-[#DC2626]">
                {recordingStatus === 'counting'
                  ? '● 준비...'
                  : `● 녹음 중 (${recGuideBeat < 3 ? `${recGuideBeat + 1}박` : '4박 쉼'})`}
              </span>
            )}
            {micError && <span className="text-xs font-bold text-[#DC2626]">{micError}</span>}
          </div>

          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handlePreviewCurrentVoice}
              className="px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-none border border-[#0F172A] bg-white hover:bg-slate-100 text-[#0F172A] text-[11px] sm:text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
              title="현재 글자 음성만 1회 미리듣기"
            >
              <span className="sm:hidden">🔊미리듣기</span>
              <span className="hidden sm:inline">🔊 음성 미리듣기</span>
            </button>

            <button
              type="button"
              onClick={() => void handleRecordCustomVoice()}
              disabled={recordingStatus !== 'idle'}
              className={`px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-none border text-[11px] sm:text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                recordingStatus !== 'idle'
                  ? 'bg-[#DC2626] border-[#DC2626] text-white'
                  : 'bg-white border-[#DC2626] text-[#DC2626] hover:bg-rose-50'
              }`}
            >
              {recordingStatus !== 'idle'
                ? '녹음 중...'
                : hasCustomVoice
                ? '🎙 재녹음'
                : (
                  <>
                    <span className="sm:hidden">🎙녹음</span>
                    <span className="hidden sm:inline">🎙 내 목소리 녹음</span>
                  </>
                )}
            </button>

            {hasCustomVoice && (
              <button
                type="button"
                onClick={() => {
                  playCutePop();
                  setCustomVoices((prev) => {
                    const copy = { ...prev };
                    delete copy[currentItem.id];
                    return copy;
                  });
                }}
                className="px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-none border border-slate-300 bg-white hover:border-[#0F172A] text-slate-700 text-[11px] sm:text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                TTS 복귀
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
