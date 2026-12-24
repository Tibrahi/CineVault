const CONSENT_COOKIE = 'cv_consent_v1';
const VISITOR_COOKIE = 'cv_visitor_v1';
const VISITS_COOKIE = 'cv_visits_v1';

function setCookie(name, value, days = 365, opts = {}) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  let str = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
  if (window.location.protocol === 'https:') str += '; Secure';
  if (opts.domain) str += `; domain=${opts.domain}`;
  document.cookie = str;
}

function getCookie(name) {
  const cookies = document.cookie ? document.cookie.split('; ') : [];
  for (const c of cookies) {
    const idx = c.indexOf('=');
    const k = decodeURIComponent(c.slice(0, idx));
    if (k === name) return decodeURIComponent(c.slice(idx + 1));
  }
  return null;
}

function deleteCookie(name) {
  document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
}

function uid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getConsent() {
  try {
    const raw = getCookie(CONSENT_COOKIE) || localStorage.getItem(CONSENT_COOKIE);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveConsent(prefs) {
  const payload = JSON.stringify({
    ...prefs,
    updatedAt: new Date().toISOString(),
  });
  try {
    localStorage.setItem(CONSENT_COOKIE, payload);
  } catch { /* ignore */ }
  setCookie(CONSENT_COOKIE, payload, 365);
  // If analytics declined, drop visitor tracking cookies beyond the anonymous id
  if (prefs.analytics === false) {
    deleteCookie(VISITS_COOKIE);
  }
  window.dispatchEvent(new CustomEvent('cv:consent', { detail: prefs }));
  return prefs;
}

export function getVisitor() {
  let id = getCookie(VISITOR_COOKIE);
  let isNew = false;
  if (!id) {
    id = uid();
    isNew = true;
    setCookie(VISITOR_COOKIE, id, 365 * 2);
  }
  let visits = parseInt(getCookie(VISITS_COOKIE) || '0', 10);
  if (Number.isNaN(visits)) visits = 0;
  return { id, visits, isNew };
}

export function trackVisit() {
  const consent = getConsent();
  // Necessary-only mode: still count visits locally but do not persist analytics cookie
  const v = getVisitor();
  const next = v.visits + 1;
  if (!consent || consent.analytics !== false) {
    setCookie(VISITS_COOKIE, String(next), 365);
  }
  try {
    const key = 'cv_visit_log';
    const log = JSON.parse(localStorage.getItem(key) || '[]');
    log.push({ at: new Date().toISOString(), visits: next });
    localStorage.setItem(key, JSON.stringify(log.slice(-50)));
  } catch { /* ignore */ }
  return { ...v, visits: next };
}

export function clearNonEssentialCookies() {
  deleteCookie(VISITS_COOKIE);
  try {
    localStorage.removeItem('cv_visit_log');
  } catch { /* ignore */ }
}
