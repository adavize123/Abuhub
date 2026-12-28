/**
 * About Page — v5
 * Navy header with a key-facts panel, "Why Abuhub", the process band and
 * the CTA panel. Figures are the ones already published on the site.
 */

import PageHeader from '@/components/PageHeader';
import AboutSection from '@/components/AboutSection';
import ProcessSection from '@/components/ProcessSection';
import StatsCTASection from '@/components/StatsCTASection';

export const metadata = {
  title: 'About Abuhub — Build Smarter. Grow Together.',
  description:
    'Abuhub is an independent technology, data and innovation hub helping growing businesses turn ambitious ideas into products people actually use.',
};

const facts = [
  { value: '50+', label: 'Projects shipped' },
  { value: '30+', label: 'Businesses served' },
  { value: '12+', label: 'Specialists' },
  { value: '4.9', label: 'Avg. client rating' },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Abuhub"
        title={
          <>
            Build smarter.
            <br />
            <em className="text-leaf">Grow</em> together.
          </>
        }
        lead="We're an independent technology, data & innovation hub. We design and engineer web, mobile and AI products, then stay on as a hands-on growth partner for the businesses and organisations we work with."
        aside={
          <dl className="panel-proof grid grid-cols-2 gap-px !p-0 overflow-hidden bg-line">
            {facts.map((f) => (
              <div key={f.label} className="bg-white p-6 flex flex-col-reverse">
                <dt className="text-sm text-ink-500 mt-2">{f.label}</dt>
                <dd className="mono text-[2.2rem] leading-none text-brand-600">{f.value}</dd>
              </div>
            ))}
          </dl>
        }
      />
      <AboutSection />
      <ProcessSection />
      <div className="pt-20 sm:pt-28">
        <StatsCTASection
          eyebrow="Work with us"
          title="Want to build something together?"
          text="Tell us about your project and we'll get back to you within one working day."
        />
      </div>
    </>
  );
}
