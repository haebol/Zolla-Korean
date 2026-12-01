import React, { useEffect, useRef, useState } from 'react';
import { BgmVolumeLevel, playCutePop } from '../utils/audio';
import { useI18n } from '../context/I18nContext';

interface BgmCompactButtonProps {
  enabled: boolean;
  volumeLevel: BgmVolumeLevel;
  onToggleEnabled: () => void;
  onSelectVolume: (lvl: BgmVolumeLevel) => void;
  onStartBgm?: () => void;
}

/**
 * Simplified 🎵 BGM button. Clicking 🎵 toggles BGM ON (if off) and pops
 * the 1 · 2 · 3 volume selector + OFF control upward above the button.
 */
export const BgmCompactButton: React.FC<BgmCompactButtonProps> = ({
  enabled,
  volumeLevel,
  onToggleEnabled,
  onSelectVolume,
  onStartBgm,
}) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const { t } = useI18n();

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  return (
    <div ref={wrapRef} className="relative inline-flex shrink-0">
      {open && (
        <div
          role="group"
          aria-label={t.stage.bgmVolumeGroupAria}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-40 flex items-stretch border border-slate-900 bg-white shadow-md divide-x divide-slate-900"
        >
          {([1, 2, 3] as BgmVolumeLevel[]).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                playCutePop();
                if (!enabled) {
                  onToggleEnabled();
                  onStartBgm?.();
                }
                onSelectVolume(lvl);
                setOpen(false);
              }}
              className={`font-mono-num w-7 h-7 text-xs font-bold leading-none transition-colors cursor-pointer ${
                enabled && volumeLevel === lvl
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-50'
              }`}
              title={t.stage.bgmVolumeLevelTitle(lvl)}
            >
              {lvl}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              playCutePop();
              if (enabled) onToggleEnabled();
              setOpen(false);
            }}
            className="px-2 h-7 text-xs font-bold bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap cursor-pointer"
            title={t.stage.bgmOffTitle}
          >
            {t.stage.bgmOffLabel}
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          playCutePop();
          if (!enabled) {
            onToggleEnabled();
            onStartBgm?.();
            setOpen(true);
          } else {
            setOpen((v) => !v);
          }
        }}
        title={enabled ? t.stage.bgmOpenVolumeTitle : t.stage.bgmOnTitle}
        aria-label={enabled ? t.stage.bgmOpenVolumeAria : t.stage.bgmOnTitle}
        aria-expanded={open}
        className={`w-7 h-7 flex items-center justify-center border border-slate-900 text-xs font-bold transition-colors shrink-0 cursor-pointer ${
          enabled
            ? 'bg-rose-50 text-[#DC2626] hover:bg-rose-100'
            : 'bg-white text-slate-400 hover:text-slate-900 hover:bg-slate-50'
        }`}
      >
        🎵
      </button>
    </div>
  );
};
