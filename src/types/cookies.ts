export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
}

export interface StoredCookiePreferences extends CookiePreferences {
  savedAt: string;
}
