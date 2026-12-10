import { Link } from '../lib/navigation';
import type { ReactNode } from 'react';
import SiteFooter from '../components/SiteFooter';

interface SectionProps {
  title: string;
  children: ReactNode;
}

const Section = ({ title, children }: SectionProps) => (
  <section className="mt-10">
    <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h2>
    <div className="mt-4 space-y-4 text-[15px] leading-7 text-slate-600">{children}</div>
  </section>
);

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50 pt-28">
      <main className="mx-auto max-w-4xl px-6 pb-20">
        <div className="rounded-3xl bg-slate-950 px-8 py-12 text-white md:px-14">
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-emerald-300">Legal</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Privacy Policy</h1>
          <p className="mt-5 max-w-2xl text-slate-300">How Allytic Labs collects, uses, shares, and protects personal information.</p>
          <p className="mt-8 text-sm text-slate-400">Last updated: 9 December 2026</p>
        </div>

        <article className="mt-8 rounded-3xl bg-white px-7 py-8 shadow-sm md:px-14 md:py-12">
          <p className="text-[15px] leading-7 text-slate-600">This Privacy Policy applies to the Allytic Labs website and related services. Allytic Labs is operated by QuestAfrika. In this policy, “we”, “us”, and “our” mean Allytic Labs and QuestAfrika. This policy explains how we handle personal information when you visit our website, contact us, create an account, request a demo, or purchase our products and services.</p>

          <Section title="1. Information we collect">
            <p><strong className="text-slate-800">Information you provide:</strong> name, email address, phone number, company, delivery or billing details, account credentials, payment-related details, support requests, and any information included in a message or form submission.</p>
            <p><strong className="text-slate-800">Information collected automatically:</strong> IP address, browser and device type, operating system, pages viewed, referring website, approximate location derived from IP, timestamps, and security or diagnostic logs.</p>
            <p><strong className="text-slate-800">Account and transaction information:</strong> when you register, sign in, place an order, or make a payment, we receive the information needed to authenticate you, process the transaction, prevent fraud, and provide the requested service. Payment details may be processed directly by our payment providers.</p>
          </Section>

          <Section title="2. How we use information">
            <p>We use personal information to provide and improve our website and services, create and secure accounts, respond to enquiries, process orders and payments, provide support, communicate about requested services, prevent fraud and abuse, maintain technical and security logs, comply with legal obligations, and send marketing communications where permitted and where you have made the appropriate choice.</p>
          </Section>

          <Section title="3. Legal bases and choices">
            <p>Depending on the circumstances and applicable law, we process information because it is necessary to perform a contract, comply with a legal obligation, pursue a legitimate business interest that does not override your rights, or because you have given consent. Where processing is based on consent, you may withdraw it at any time. Withdrawal does not affect processing that took place before withdrawal.</p>
          </Section>

          <Section title="4. Sharing information">
            <p>We may share information with service providers that host our application, operate our APIs, process payments, deliver communications, provide security and fraud prevention, or help us provide customer support. These providers may only use information to provide services to us and must protect it appropriately.</p>
            <p>We may also disclose information when required by law, to protect rights and safety, to investigate fraud or security incidents, or as part of a merger, acquisition, financing, or sale of business assets. We do not sell personal information.</p>
          </Section>

          <Section title="5. Cookies and similar technologies">
            <p>We use necessary storage to remember your cookie choice and, where applicable, to support authentication, security, and core functionality. Optional analytics or marketing technologies are only enabled according to your cookie preferences. See our <Link className="font-semibold text-emerald-700 underline" to="/cookies">Cookie Policy</Link> for details and controls.</p>
          </Section>

          <Section title="6. Retention and security">
            <p>We retain information only for as long as reasonably necessary for the purposes described in this policy, including legal, accounting, dispute-resolution, security, and reporting requirements. Retention periods vary by data type and purpose.</p>
            <p>We use reasonable technical and organisational safeguards, including access controls, encrypted connections, authentication protections, and monitoring. No online service can guarantee absolute security, so please use a unique password and contact us promptly if you suspect unauthorised access.</p>
          </Section>

          <Section title="7. International transfers">
            <p>Our service providers may process information in countries other than the country where you live. Where required, we use appropriate safeguards for cross-border transfers and require recipients to protect personal information consistently with applicable law.</p>
          </Section>

          <Section title="8. Your rights">
            <p>Subject to applicable law, you may request access to, correction of, deletion of, or a copy of your personal information. You may also object to or request restriction of certain processing, withdraw consent, or complain to the relevant data-protection authority. We may need to verify your identity before completing a request.</p>
            <p>To exercise a right, email <a className="font-semibold text-emerald-700 underline" href="mailto:business@questafrika.com">business@questafrika.com</a>. We will respond within the timeframe required by applicable law.</p>
          </Section>

          <Section title="9. Children’s privacy">
            <p>Our services are not directed to children who are below the minimum age permitted under applicable law. We do not knowingly collect children’s personal information without appropriate authorisation. If you believe a child has provided information to us, please contact us.</p>
          </Section>

          <Section title="10. Changes and contact">
            <p>We may update this policy when our services, technology, or legal obligations change. We will post the new version on this page and update the date above. For privacy questions, contact <a className="font-semibold text-emerald-700 underline" href="mailto:business@questafrika.com">business@questafrika.com</a>.</p>
          </Section>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
