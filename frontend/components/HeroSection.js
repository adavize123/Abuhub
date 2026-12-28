/**
 * Hero Section — v5
 * Navy band with a faint leaf texture. Left: eyebrow, Fraunces headline with
 * a green italic "Grow", lead copy, CTAs and three promises. Right: a white
 * "project delivery" proof panel that shows how Abuhub runs a project,
 * instead of decorative icons.
 */

'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const milestones = [
  { n: '01', label: 'Discovery & exam-flow mapping', weeks: 'wk 1–2', status: 'done' },
  { n: '02', label: 'Design system & prototypes', weeks: 'wk 2–4', status: 'done' },
  { n: '03', label: 'Mock-exam engine & scoring', weeks: 'wk 4–8', status: 'wip' },
  { n: '04', label: 'Launch & growth analytics', weeks: 'wk 9', status: 'next' },
];

const vitals = [
  { value: '98', label: 'Performance' },
  { value: '100', label: 'Accessibility' },
  { value: '0.6s', label: 'First paint' },
];

const promises = ['Clear scope & quote', 'Weekly demos', 'Support after launch'];

function StatusChip({ status }) {
  if (status === 'done') return <span className="pill-mint">✓ Done</span>;
  if (status === 'wip')
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium bg-[#FFF4D6] text-[#7A5600]">
        <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
        Building
      </span>
    );
  return <span className="rounded-full px-2.5 py-1 text-xs font-medium bg-canvas-2 text-ink-500">Scheduled</span>;
}

export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const rise = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section aria-labelledby="hero-title" className="bg-navy-band tex-leaf text-white overflow-hidden pt-[8.5rem] pb-20 sm:pt-40 sm:pb-28">
      <div className="container-site grid lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-16 items-center">
        {/* Copy */}
        <div>
          <motion.p {...rise(0)} className="eyebrow-on-navy mb-5">
            Tech · Data · Innovation · Support
          </motion.p>

          <motion.h1
            id="hero-title"
            {...rise(0.06)}
            className="text-[3.1rem] sm:text-7xl lg:text-[4.75rem] leading-[1.02] tracking-[-0.035em] mb-6"
          >
            Build smarter.
            <br />
            <em className="text-leaf">Grow</em> together.
          </motion.h1>

          <motion.p {...rise(0.12)} className="text-lg sm:text-[1.19rem] text-white/75 leading-relaxed max-w-[34rem] mb-9">
            Abuhub designs and engineers web, mobile and AI products for growing businesses, then stays on
            as the team that helps them grow.
          </motion.p>

          <motion.div {...rise(0.18)} className="flex flex-wrap gap-3 mb-10">
            <Link href="#contact" className="btn-pill-white">
              Start a project
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link href="/projects" className="btn-pill-glass">
              See our work
            </Link>
          </motion.div>

          <motion.ul {...rise(0.24)} className="flex flex-wrap gap-x-6 gap-y-2 text-[0.85rem] text-white/70">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-leaf" strokeWidth={1.75} aria-hidden="true" />
                {p}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Proof panel */}
        <motion.figure
          {...(reduceMotion
            ? {}
            : {
                initial: { opacity: 0, y: 28 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
              })}
          className="panel-proof"
          aria-label="Example of how Abuhub reports progress on a project"
        >
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-line">
            <div>
              <p className="text-[0.69rem] font-semibold uppercase tracking-[0.16em] text-ink-500">Project delivery</p>
              <p className="font-serif-display text-xl sm:text-[1.35rem] mt-1.5">Zinchi Platform, v2 launch</p>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-canvas-2 px-3 py-2 flex-shrink-0">
              <span className="mono text-2xl leading-none">82%</span>
              <span className="text-[0.69rem] leading-tight text-ink-500">
                complete
                <br />
                week 7 of 9
              </span>
            </div>
          </div>

          <ol>
            {milestones.map((m, i) => (
              <motion.li
                key={m.n}
                {...(reduceMotion
                  ? {}
                  : {
                      initial: { opacity: 0, x: 12 },
                      animate: { opacity: 1, x: 0 },
                      transition: { duration: 0.45, delay: 0.45 + i * 0.08 },
                    })}
                className={`flex items-center gap-3 sm:gap-3.5 py-3 text-[0.94rem] ${i < milestones.length - 1 ? 'border-b border-line' : ''}`}
              >
                <span className="mono w-[30px] h-[30px] rounded-full bg-canvas-2 grid place-items-center text-xs flex-shrink-0">
                  {m.n}
                </span>
                <span className="flex-1 min-w-0">{m.label}</span>
                <span className="mono text-xs text-ink-500 hidden sm:inline">{m.weeks}</span>
                <StatusChip status={m.status} />
              </motion.li>
            ))}
          </ol>

          <dl className="mt-4 grid grid-cols-3 gap-3 rounded-2xl bg-canvas px-4 py-4">
            {vitals.map((v) => (
              <div key={v.label} className="flex flex-col-reverse">
                <dt className="text-[0.78rem] text-ink-500 mt-1.5">{v.label}</dt>
                <dd className="mono text-[1.75rem] leading-none text-brand-600">{v.value}</dd>
              </div>
            ))}
          </dl>
          <figcaption className="text-xs text-ink-500 mt-3.5">Example data shown for illustration.</figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
