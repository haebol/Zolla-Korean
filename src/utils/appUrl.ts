export const SHARED_STANDALONE_URL = 'https://jk.haebol.com';

/**
 * Returns the public standalone web URL for the app.
 * Inside AI Studio's preview iframe (`ais-dev-*`), temporary preview origins (`ais-pre-*`),
 * or localhost, returns `https://jk.haebol.com` so shared links and exports always point
 * to the canonical J-man한글 domain. Once running on the custom domain, returns that origin.
 */
export function getStandaloneAppUrl(): string {
  if (typeof window === 'undefined') return SHARED_STANDALONE_URL;
  const origin = window.location.origin || '';
  if (
    !origin ||
    origin.startsWith('http://localhost') ||
    origin.startsWith('http://127.0.0.1') ||
    origin.includes('ais-dev-') ||
    origin.includes('ais-pre-')
  ) {
    return SHARED_STANDALONE_URL;
  }
  return origin;
}
