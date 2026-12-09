import { Link } from 'react-router-dom';
import SiteFooter from '../components/SiteFooter';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-slate-50 pt-28">
      <main className="mx-auto max-w-4xl px-6 pb-20">
        <div className="rounded-3xl bg-slate-950 px-8 py-12 text-white md:px-14">
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-emerald-300">Legal</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Cookie Policy</h1>
          <p className="mt-5 max-w-2xl text-slate-300">What cookies and similar technologies Allytic Labs uses and how you can control them.</p>
          <p className="mt-8 text-sm text-slate-400">Last updated: 9 December 2026</p>
        </div>

        <article className="mt-8 rounded-3xl bg-white px-7 py-8 shadow-sm md:px-14 md:py-12">
          <p className="text-[15px] leading-7 text-slate-600">This Cookie Policy should be read together with our <Link className="font-semibold text-emerald-700 underline" to="/privacy">Privacy Policy</Link>. It describes cookies, local storage, and similar technologies used on the Allytic Labs website. A cookie is a small text file stored on your device. Similar technologies can store or read information without using a traditional cookie.</p>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold text-slate-900">1. Cookie categories</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead><tr className="border-b border-slate-200 text-slate-500"><th className="px-3 py-3 font-semibold">Category</th><th className="px-3 py-3 font-semibold">Purpose</th><th className="px-3 py-3 font-semibold">Consent</th></tr></thead>
                <tbody className="text-slate-600">
                  <tr className="border-b border-slate-100"><td className="px-3 py-4 font-semibold text-slate-800">Necessary</td><td className="px-3 py-4">Security, authentication, core functionality, and remembering cookie preferences.</td><td className="px-3 py-4">Not required where strictly necessary.</td></tr>
                  <tr className="border-b border-slate-100"><td className="px-3 py-4 font-semibold text-slate-800">Analytics</td><td className="px-3 py-4">Understanding visits and website performance.</td><td className="px-3 py-4">Required before activation.</td></tr>
                  <tr><td className="px-3 py-4 font-semibold text-slate-800">Marketing</td><td className="px-3 py-4">Measuring campaigns or showing more relevant communications.</td><td className="px-3 py-4">Required before activation.</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold text-slate-900">2. Cookies currently used by this site</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead><tr className="border-b border-slate-200 text-slate-500"><th className="px-3 py-3 font-semibold">Name</th><th className="px-3 py-3 font-semibold">Purpose</th><th className="px-3 py-3 font-semibold">Duration</th></tr></thead>
                <tbody className="text-slate-600"><tr><td className="px-3 py-4 font-mono text-xs text-slate-800">allytic-cookie-consent</td><td className="px-3 py-4">Stores your necessary, analytics, and marketing preference.</td><td className="px-3 py-4">Until cleared or replaced</td></tr></tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">At the time this policy was published, the application does not intentionally load a third-party analytics or advertising cookie. If we add one, we will update this table and request the relevant consent before loading it.</p>
          </section>

          <section className="mt-10 space-y-4 text-[15px] leading-7 text-slate-600">
            <h2 className="text-2xl font-semibold text-slate-900">3. Managing your choices</h2>
            <p>Use “Manage Settings” in the consent banner to accept or reject optional categories. You can also delete cookies through your browser settings. Deleting necessary storage may cause preferences, sign-in, or parts of the website to stop working correctly.</p>
            <p>To request help with your choices, email <a className="font-semibold text-emerald-700 underline" href="mailto:business@bellatechnologies.com">business@bellatechnologies.com</a>. If our use of technologies changes materially, we may ask for consent again.</p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
