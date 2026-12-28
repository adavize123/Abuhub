/**
 * AuthAside — v5
 * Navy brand panel shown beside the login and signup forms on large screens.
 */

import BrandMark from './BrandMark';

export default function AuthAside({ title, text }) {
  return (
    <aside className="hidden lg:flex flex-col justify-between bg-navy-band tex-leaf text-white px-14 pt-36 pb-14">
      <div>
        <p className="eyebrow-on-navy mb-6">Client area</p>
        <h2 className="text-5xl leading-[1.05] tracking-[-0.035em] max-w-md">{title}</h2>
        <p className="text-white/70 text-lg mt-5 max-w-md">{text}</p>
      </div>
      <div className="panel-proof max-w-md !p-6">
        <p className="font-serif-display !font-medium text-[1.2rem] leading-snug text-ink-900">
          &ldquo;ABUHUB built our MVP in record time, with excellent communication and quality.&rdquo;
        </p>
        <p className="text-sm text-ink-500 mt-4">Mariam Ali · Founder, StartupX</p>
      </div>
      <div className="flex items-center gap-2.5 text-white/60 text-sm">
        <BrandMark onDark className="w-6 h-6" /> Build smarter. Grow together.
      </div>
    </aside>
  );
}
