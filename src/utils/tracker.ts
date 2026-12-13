import { TRACKER_ENDPOINT } from '../config/tracker';
import { LanguageMode } from '../types/i18n';

const SESSION_FLAG = 'donkden_visit_tracked';
const IGNORE_FLAG = 'donkden_ignore_tracking';

export function trackVisit(langMode: LanguageMode): void {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('notrack') === '1') {
      localStorage.setItem(IGNORE_FLAG, '1');
      return;
    }
    if (params.get('track') === '1') {
      localStorage.removeItem(IGNORE_FLAG);
    }

    if (localStorage.getItem(IGNORE_FLAG) === '1') return;
    if (!TRACKER_ENDPOINT) return;
    if (sessionStorage.getItem(SESSION_FLAG) === '1') return;

    sessionStorage.setItem(SESSION_FLAG, '1');

    const payload = JSON.stringify({
      path: window.location.pathname + window.location.hash,
      referrer: document.referrer || '',
      langMode,
    });

    fetch(`${TRACKER_ENDPOINT}/api/visit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {
      // Never block or interrupt app UX if tracker is unreachable
    });
  } catch {
    // Ignore storage/browser restrictions
  }
}
