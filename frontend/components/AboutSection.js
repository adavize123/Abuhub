/**
 * About / Why Abuhub — v5
 * Sticky framing copy on the left; four value cards (navy icon tiles,
 * Fraunces titles) on the right.
 */

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Layers, LineChart, Zap, Handshake } from 'lucide-react';
import BrandMark from './BrandMark';

const values = [
  {
    icon: Layers,
    title: 'Full-stack under one roof',
    description: 'Web, mobile, AI, data and design work together in one team. No hand-offs, no lost context.',
  },
  {
    icon: LineChart,
    title: 'Data-informed decisions',
    description: 'Every build is measured from day one, so you know what is working and can prove it.',
  },
  {
    icon: Zap,
    title: 'Speed without shortcuts',
    description: 'Weekly demos and transparent timelines. You always know exactly where your project stands.',
  },
  {
    icon: Handshake,
    title: 'Partnership beyond launch',
    description: 'Support, training and strategic guidance after go-live, to help you keep growing.',
  },
];

export default function AboutSection() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="why-us" aria-labelledby="why-title" className="section">
      <div className="container-site grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow-studio mb-4">Why Abuhub</p>
          <h2 id="why-title" className="heading-lg">
            We build like it&apos;s our own business on the line.
          </h2>
          <p className="lead mt-5">
            Abuhub started with a simple belief: growing businesses deserve technology partners who understand
            strategy, not just syntax. Today we help founders, operators and public-good organisations turn
            ambitious ideas into products people actually use.
          </p>
          <div className="flex items-center gap-4 mt-8">
            <span className="w-14 h-14 rounded-2xl bg-white border border-line grid place-items-center flex-shrink-0">
              <BrandMark className="w-8 h-8" />
            </span>
            <p className="font-serif-display text-lg text-ink-900">
              Build smarter. Grow together.
              <span className="block font-inter text-sm font-normal tracking-normal text-ink-500">The Abuhub team</span>
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-[18px]">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              className="card-studio p-6 sm:p-7"
              {...(reduceMotion
                ? {}
                : {
                    initial: { opacity: 0, y: 16 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.3 },
                    transition: { duration: 0.5, delay: (i % 2) * 0.08 },
                  })}
            >
              <span className="icon-tile mb-5">
                <v.icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="text-[1.35rem] leading-tight text-ink-900 mb-2">{v.title}</h3>
              <p className="text-ink-500 text-[0.94rem] leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
