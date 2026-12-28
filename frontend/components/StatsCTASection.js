/**
 * CTA Panel — v5
 * Rounded navy panel with the brand stripe on top: headline, one-line
 * promise and two buttons. (File name kept for existing imports.)
 */

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function StatsCTASection({
  eyebrow = 'Start a project',
  title = "Tell us what you're building. We'll reply within one working day.",
  text = 'A free 30-minute call to understand your goals, then a clear plan, timeline and quote.',
  primary = { label: 'Book a free call', href: '/#contact' },
  secondary = { label: 'See our work', href: '/projects' },
}) {
  return (
    <section aria-label={eyebrow} className="container-site pb-4">
      <div className="band-ink">
        <div className="stripe-brand" aria-hidden="true" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 p-8 sm:p-12 lg:p-16">
          <div className="max-w-[40rem]">
            <p className="eyebrow-on-navy mb-4">{eyebrow}</p>
            <h2 className="text-[2rem] sm:text-[2.75rem] leading-[1.08]">{title}</h2>
            <p className="text-white/70 text-lg mt-4 max-w-[35rem]">{text}</p>
          </div>
          <div className="flex flex-col gap-3 lg:min-w-[15rem]">
            <Link href={primary.href} className="btn-pill-white">
              {primary.label}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            {secondary && (
              <Link href={secondary.href} className="btn-pill-glass">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
