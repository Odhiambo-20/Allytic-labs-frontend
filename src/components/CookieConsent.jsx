import { useEffect, useState } from 'react';

const STORAGE_KEY = 'allytic-cookie-consent';

const defaultPreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
};

function readConsent() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveConsent(preferences) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...preferences, savedAt: new Date().toISOString() }),
    );
  } catch {
    // The banner still works when storage is blocked by the browser.
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [preferences, setPreferences] = useState(defaultPreferences);

  useEffect(() => {
    setVisible(!readConsent());
  }, []);

  const finish = (nextPreferences) => {
    saveConsent(nextPreferences);
    setVisible(false);
    setSettingsOpen(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-consent" role="dialog" aria-modal="true" aria-labelledby="cookie-title">
      <div className="cookie-consent__backdrop" />
      <section className="cookie-consent__panel">
        {!settingsOpen ? (
          <>
            <h2 id="cookie-title">We value your privacy</h2>
            <p>
              Allytic Labs and our partners use cookies and similar technologies to
              improve your experience, understand how our website is used, and support
              our marketing. You can accept all cookies, reject optional cookies, or
              manage your preferences.
            </p>
            <p className="cookie-consent__links">
              Read our <a href="/privacy">Privacy Policy</a> and <a href="/cookies">Cookie Policy</a>.
            </p>
            <div className="cookie-consent__actions">
              <button className="cookie-button cookie-button--outline" onClick={() => setSettingsOpen(true)}>
                Manage Settings
              </button>
              <button className="cookie-button cookie-button--outline" onClick={() => finish(defaultPreferences)}>
                Reject Optional
              </button>
              <button className="cookie-button cookie-button--primary" onClick={() => finish({ necessary: true, analytics: true, marketing: true })}>
                Accept All
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="cookie-settings__heading">
              <h2 id="cookie-title">Cookie settings</h2>
              <button className="cookie-settings__close" aria-label="Close cookie settings" onClick={() => setSettingsOpen(false)}>×</button>
            </div>
            <p>Select which optional cookies you would like to allow. Necessary cookies are always enabled.</p>
            <label className="cookie-toggle"><span><strong>Necessary</strong><small>Required for the website to work.</small></span><input type="checkbox" checked disabled /><i /></label>
            <label className="cookie-toggle"><span><strong>Analytics</strong><small>Helps us understand website usage.</small></span><input type="checkbox" checked={preferences.analytics} onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })} /><i /></label>
            <label className="cookie-toggle"><span><strong>Marketing</strong><small>Used to personalize relevant communications.</small></span><input type="checkbox" checked={preferences.marketing} onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })} /><i /></label>
            <div className="cookie-consent__actions cookie-consent__actions--settings">
              <button className="cookie-button cookie-button--outline" onClick={() => finish(defaultPreferences)}>Reject Optional</button>
              <button className="cookie-button cookie-button--primary" onClick={() => finish(preferences)}>Save Preferences</button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
