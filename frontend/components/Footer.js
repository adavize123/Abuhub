/**
 * Footer — v5
 * Navy footer with the brand stripe on top, leaf texture, white brand mark,
 * three link columns and real contact details.
 */

import Link from 'next/link';
import BrandMark from './BrandMark';

const explore = [
  { name: 'Services', href: '/#services' },
  { name: 'Projects', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
];

const services = [
  { name: 'Web Development', href: '/#services' },
  { name: 'App Development', href: '/#services' },
  { name: 'UI/UX Design', href: '/#services' },
  { name: 'Data Analysis', href: '/#services' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-white/70 tex-leaf mt-24 sm:mt-28">
      <div className="stripe-brand" aria-hidden="true" />
      <div className="container-site">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.25fr] py-16 sm:py-[4.5rem]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 text-white">
              <BrandMark onDark />
              <span className="text-[1.3rem] font-bold tracking-[-0.02em]">Abuhub</span>
            </Link>
            <p className="mt-4 max-w-xs text-[0.94rem] leading-relaxed">
              An independent technology, data &amp; innovation hub. Build smarter. Grow together.
            </p>
          </div>

          <nav aria-label="Explore">
            <h2 className="font-inter text-xs font-semibold uppercase tracking-[0.16em] text-white/50 mb-5">Explore</h2>
            <ul className="space-y-3 text-[0.94rem]">
              {explore.map((l) => (
                <li key={l.name}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="font-inter text-xs font-semibold uppercase tracking-[0.16em] text-white/50 mb-5">Services</h2>
            <ul className="space-y-3 text-[0.94rem]">
              {services.map((l) => (
                <li key={l.name}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-inter text-xs font-semibold uppercase tracking-[0.16em] text-white/50 mb-5">Get in touch</h2>
            <a href="mailto:abuhubtech@outlook.com" className="font-serif-display block text-[1.2rem] text-white hover:text-leaf transition-colors break-all">
              abuhubtech@outlook.com
            </a>
            <ul className="mt-4 space-y-3 text-[0.94rem]">
              <li>
                <a href="tel:+2349016879145" className="mono hover:text-white transition-colors">
                  0901 687 9145
                </a>
              </li>
              <li>
                <a href="https://wa.me/2349016879145" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Chat on WhatsApp <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>Abuja, Nigeria</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-2 border-t border-white/10 py-6 text-[0.82rem]">
          <span>© {year} Abuhub. All rights reserved.</span>
          <span className="flex gap-4">
            <Link href="/login" className="hover:text-white transition-colors">
              Client login
            </Link>
            <Link href="/#contact" className="hover:text-white transition-colors">
              Start a project
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
