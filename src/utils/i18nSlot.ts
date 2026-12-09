// Lightweight Translation Slot for External Multi-Language Integration (e.g., 7-language system)
// By default, returns Korean strings cleanly with zero bundle or token overhead.

import type { UiLang } from '../context/I18nContext';
import { getLocalizedWordMeaning } from '../constants/wordMeanings';

export interface JollamanTranslationProvider {
  getSummary?: (seriesNum: number, key: string, fallbackKo: string) => string;
  getSubtitle?: (seriesNum: number, key: string, fallbackKo: string) => string;
  getMeaning?: (seriesNum: number, key: string, fallbackKo: string) => string;
}

let activeProvider: JollamanTranslationProvider | null = null;
let activeUiLang: UiLang = 'ko';

/**
 * Syncs the current UI language from I18nProvider so flashcard meanings localize immediately.
 */
export function setJollamanUiLang(lang: UiLang): void {
  activeUiLang = lang;
}

/**
 * Registers an external translation provider at runtime (e.g. main-account 7-language module).
 */
export function registerJollamanTranslationProvider(
  provider: JollamanTranslationProvider | null
): void {
  activeProvider = provider;
}

/**
 * Resolves a short summary/caption for Shorts Studio & accessibility, defaulting to Korean.
 */
export function tStageSummary(seriesNum: number, key: string, fallbackKo: string): string {
  return activeProvider?.getSummary?.(seriesNum, key, fallbackKo) ?? fallbackKo;
}

/**
 * Resolves the reveal card secondary subtitle line, defaulting to Korean.
 */
export function tRevealSubtitle(seriesNum: number, key: string, fallbackKo: string): string {
  return activeProvider?.getSubtitle?.(seriesNum, key, fallbackKo) ?? fallbackKo;
}

/**
 * Resolves flashcard word meaning localized by the active UI language.
 */
export function tWordMeaning(seriesNum: number, key: string, fallbackKo: string): string {
  const fromProvider = activeProvider?.getMeaning?.(seriesNum, key, fallbackKo);
  if (fromProvider !== undefined) {
    return fromProvider;
  }
  return getLocalizedWordMeaning(activeUiLang, seriesNum, key, fallbackKo);
}
