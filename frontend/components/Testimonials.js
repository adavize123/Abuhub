/**
 * Testimonials — v5
 * "In their own words": white cards with a green serif quote mark, the
 * quote set in Fraunces, and a navy initials avatar.
 */

'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const fallback = [
  { id: 't1', name: 'Mariam Ali', role: 'Founder, StartupX', quote: 'ABUHUB built our MVP in record time, with excellent communication and quality.' },
  { id: 't2', name: 'Omar Hassan', role: 'CTO, FinServe', quote: 'Their team delivered a polished product that customers love.' },
  { id: 't3', name: 'Leila N.', role: 'Head of Product, RetailCo', quote: 'Professional, fast, and highly skilled. Recommended.' },
];

const initials = (name = '') =>
  name
    .replace(/\./g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || '•';

export default function Testimonials() {
  const [items, setItems] = useState(fallback);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let mounted = true;
    fetchTestimonialsSafe().then((data) => {
      if (mounted && data.length) setItems(data.slice(0, 3));
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="eyebrow-studio mb-4">Client stories</p>
            <h2 id="testimonials-title" className="heading-lg">
              In their own words.
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-[18px]">
          {items.map((t, i) => (
            <motion.figure
              key={t.id}
              className="card-studio p-7 flex flex-col"
              {...(reduceMotion
                ? {}
                : {
                    initial: { opacity: 0, y: 16 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.3 },
                    transition: { duration: 0.5, delay: i * 0.08 },
                  })}
            >
              <span aria-hidden="true" className="font-serif-display text-[3.4rem] leading-[0.6] h-7 text-brand-600">
                &ldquo;
              </span>
              <blockquote className="font-serif-display !font-medium text-[1.25rem] leading-[1.45] tracking-[-0.01em] text-ink-900 flex-1 mt-3.5 mb-6">
                {t.quote}
              </blockquote>
              <figcaption className="flex items-center gap-3 border-t border-line pt-4">
                <span className="w-[42px] h-[42px] rounded-full bg-navy text-white grid place-items-center text-sm font-semibold flex-shrink-0">
                  {initials(t.name)}
                </span>
                <span>
                  <span className="block text-[0.94rem] font-semibold text-ink-900">{t.name}</span>
                  {t.role && <span className="block text-[0.82rem] text-ink-500">{t.role}</span>}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

async function fetchTestimonialsSafe() {
  try {
    const { fetchTestimonials } = await import('../lib/api/client');
    const data = await fetchTestimonials();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
