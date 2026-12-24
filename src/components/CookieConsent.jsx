import { useEffect, useState } from 'react';
import { getConsent, saveConsent, getVisitor, trackVisit, clearNonEssentialCookies } from '../lib/cookies';

const DEFAULTS = { necessary: true, analytics: false, marketing: false };

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [prefs, setPrefs] = useState(() => {
    const consent = getConsent();
    return consent
      ? { necessary: true, analytics: !!consent.analytics, marketing: !!consent.marketing }
      : DEFAULTS;
  });
  const [visitor, setVisitor] = useState(null);

  useEffect(() => {
    // Sync external cookie store into state on mount (one-time read, not derived state).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisitor(trackVisit());
    if (!getConsent()) {
      const t = setTimeout(() => setVisible(true), 900);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const openSettings = () => {
      const c = getConsent();
      if (c) setPrefs({ necessary: true, analytics: !!c.analytics, marketing: !!c.marketing });
      setCustomizing(true);
      setVisible(true);
    };
    window.addEventListener('cv:open-cookie-settings', openSettings);
    return () => window.removeEventListener('cv:open-cookie-settings', openSettings);
  }, []);

  const acceptAll = () => {
    saveConsent({ necessary: true, analytics: true, marketing: true });
    setVisitor(trackVisit());
    setVisible(false);
    setCustomizing(false);
  };

  const rejectAll = () => {
    saveConsent({ necessary: true, analytics: false, marketing: false });
    clearNonEssentialCookies();
    setVisitor(getVisitor());
    setVisible(false);
    setCustomizing(false);
  };

  const save = () => {
    saveConsent(prefs);
    if (prefs.analytics === false) clearNonEssentialCookies();
    setVisitor(trackVisit());
    setVisible(false);
    setCustomizing(false);
  };

  if (!visible) {
    return (
      <button
        onClick={() => window.dispatchEvent(new Event('cv:open-cookie-settings'))}
        className="fixed bottom-5 left-5 z-40 hidden"
        aria-hidden
        tabIndex={-1}
      />
    );
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6 sm:pb-6" role="dialog" aria-live="polite" aria-label="Cookie consent">
      <div className="cookie-pop pointer-events-auto mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-gray-900/95 shadow-2xl shadow-black/60 backdrop-blur">
        <div className="h-1 w-full bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-400" />
        <div className="p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yellow-500/15 text-2xl">🍪</div>
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-white">We value your privacy</h2>
              <p className="mt-1 text-sm leading-relaxed text-gray-300">
                CineVault uses <strong className="text-white">necessary cookies</strong> to keep the site working and — with your
                permission — <strong className="text-white">visitor cookies</strong> to count visits and remember preferences.
                {visitor && (
                  <span className="mt-1 block text-xs text-gray-400">
                    Visitor {visitor.id.slice(0, 8)}… · {visitor.visits} visit{visitor.visits === 1 ? '' : 's'} on this device
                  </span>
                )}
              </p>
            </div>
          </div>

          {customizing && (
            <div className="mt-4 grid gap-3 rounded-xl bg-white/5 p-4 text-sm sm:grid-cols-3">
              <label className="flex items-start gap-2 text-gray-200">
                <input type="checkbox" checked disabled className="mt-1 accent-yellow-500" />
                <span><strong>Necessary</strong><br /><span className="text-gray-400">Always on — security & consent.</span></span>
              </label>
              <label className="flex items-start gap-2 text-gray-200">
                <input
                  type="checkbox"
                  checked={prefs.analytics}
                  onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
                  className="mt-1 accent-yellow-500"
                />
                <span><strong>Visitor analytics</strong><br /><span className="text-gray-400">Visit counts on this device.</span></span>
              </label>
              <label className="flex items-start gap-2 text-gray-200">
                <input
                  type="checkbox"
                  checked={prefs.marketing}
                  onChange={(e) => setPrefs((p) => ({ ...p, marketing: e.target.checked }))}
                  className="mt-1 accent-yellow-500"
                />
                <span><strong>Marketing</strong><br /><span className="text-gray-400">Personalised recommendations.</span></span>
              </label>
            </div>
          )}

          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center">
            <button onClick={acceptAll} className="flex-1 rounded-lg bg-yellow-500 px-4 py-2.5 font-semibold text-black transition hover:bg-yellow-400">
              Accept all
            </button>
            <button onClick={rejectAll} className="flex-1 rounded-lg bg-white/10 px-4 py-2.5 font-semibold text-white transition hover:bg-white/20">
              Reject all
            </button>
            {customizing ? (
              <button onClick={save} className="flex-1 rounded-lg border border-yellow-500/60 px-4 py-2.5 font-semibold text-yellow-400 transition hover:bg-yellow-500/10">
                Save choices
              </button>
            ) : (
              <button onClick={() => setCustomizing(true)} className="flex-1 rounded-lg border border-white/15 px-4 py-2.5 font-semibold text-gray-200 transition hover:bg-white/10">
                Customize
              </button>
            )}
          </div>
          <p className="mt-3 text-center text-xs text-gray-500">
            Read our <a href="/cookies" className="underline hover:text-yellow-400">Cookie Policy</a> · <a href="/privacy" className="underline hover:text-yellow-400">Privacy</a>
          </p>
        </div>
      </div>
    </div>
  );
}
