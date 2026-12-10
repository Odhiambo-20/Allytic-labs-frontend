'use client';

import Navbar from './Navbar';
import CookieConsent from './CookieConsent';

export default function NextShell({ children }: { children: React.ReactNode }) {
  return <><Navbar />{children}<CookieConsent /></>;
}
