/**
 * Final CTA Section
 * Dark navy band — the one deliberately dark block on the light site,
 * giving the page a strong, confident closing beat before the contact form
 */

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';

export default function StatsCTASection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="band-ink max-w-6xl mx-auto py-16 sm:py-24 px-6 sm:px-14 text-center">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="brand-blob w-[26rem] h-[26rem] bg-brand-500/25 -top-40 -left-20" />
          <div className="brand-blob w-[22rem] h-[22rem] bg-sky-400/10 -bottom-40 -right-10" style={{ animationDelay: '-5s' }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-sm font-semibold text-brand-200">Let&apos;s work together</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white mt-6 mb-5 leading-tight">
            Ready to build something people love?
          </h2>
          <p className="text-white/70 text-lg mb-10">
            Tell us where you want to go. We&apos;ll map the fastest credible path to get there —
            no jargon, no vendor lock-in, just results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#contact">
              <motion.button
                whileHover={reduceMotion ? {} : { scale: 1.04 }}
                whileTap={reduceMotion ? {} : { scale: 0.96 }}
                className="btn-pill-brand w-full sm:w-auto"
              >
                Book a Free Consultation
              </motion.button>
            </Link>
            <Link href="/signup">
              <motion.button
                whileHover={reduceMotion ? {} : { scale: 1.03 }}
                whileTap={reduceMotion ? {} : { scale: 0.96 }}
                className="btn-pill-outline w-full sm:w-auto"
              >
                Create an Account
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
