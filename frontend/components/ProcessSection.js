/**
 * Process Section — v5
 * "How we work": white band with the light leaf texture, four steps with
 * navy icon tiles, green number badges and a hairline connecting them.
 */

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Search, PenLine, Code2, TrendingUp } from 'lucide-react';

const steps = [
  { n: 1, title: 'Discover', icon: Search, text: 'We map your goals, users and constraints, and agree a clear scope and quote.' },
  { n: 2, title: 'Design', icon: PenLine, text: 'Clickable prototypes you can test with real customers before we build.' },
  { n: 3, title: 'Build', icon: Code2, text: 'Production-grade engineering, shipped in weekly increments you can see.' },
  { n: 4, title: 'Grow', icon: TrendingUp, text: 'Launch, measure and improve. We stay on as your growth partner.' },
];

export default function ProcessSection() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="process" aria-labelledby="process-title" className="section bg-white tex-leaf-light border-y border-line">
      <div className="container-site">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow-studio mb-4">How we work</p>
          <h2 id="process-title" className="heading-lg">
            From first call to launch,
            <br className="hidden sm:block" /> and everything after.
          </h2>
          <p className="lead mt-4">Four steps, with a working demo at the end of every week.</p>
        </div>

        <ol className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mt-14">
          <span aria-hidden="true" className="hidden lg:block absolute left-11 right-[12%] top-[38px] h-px bg-line" />
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              className="relative"
              {...(reduceMotion
                ? {}
                : {
                    initial: { opacity: 0, y: 16 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.4 },
                    transition: { duration: 0.5, delay: i * 0.08 },
                  })}
            >
              <div className="relative w-[76px] h-[76px] rounded-[18px] bg-navy text-white grid place-items-center mb-6">
                <s.icon className="w-[26px] h-[26px]" strokeWidth={1.75} aria-hidden="true" />
                <span className="absolute -top-2.5 -right-2.5 w-[26px] h-[26px] rounded-full bg-leaf text-[#04150B] grid place-items-center text-xs font-semibold border-[3px] border-white">
                  {s.n}
                </span>
              </div>
              <h3 className="text-[1.4rem] text-ink-900 mb-2">{s.title}</h3>
              <p className="text-ink-500 text-[0.94rem] leading-relaxed">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
