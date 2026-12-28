/**
 * Projects Listing Page — v5
 * Public portfolio; only published records are shown. No sample projects
 * are invented — if nothing is published yet, an honest empty state invites
 * contact instead.
 */

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { fetchProjects } from '@/lib/api/client';
import { ArrowRight, ArrowUpRight, Hammer } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import StatsCTASection from '@/components/StatsCTASection';
import { hostOf } from '@/components/WorkSection';

const serviceNames = (p) =>
  (p.services || []).map((ps) => ps?.service?.serviceName || ps?.serviceName).filter(Boolean);

function Skeleton() {
  return (
    <div className="browser-frame bg-white border-line animate-pulse">
      <div className="aspect-[16/8.6] rounded-xl bg-canvas-2" />
      <div className="h-6 bg-canvas-2 rounded mt-5 w-1/2" />
      <div className="h-3 bg-canvas-2 rounded mt-3 w-5/6" />
    </div>
  );
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let mounted = true;
    fetchProjects({ publicationStatus: 'published' })
      .then((data) => mounted && setProjects(data || []))
      .catch(() => mounted && setProjects([]))
      .finally(() => mounted && setIsLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  const sorted = [...projects].sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));

  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="Products we've shipped."
        lead="Live platforms built for real businesses, shared with our clients' permission. Open any of them and try it yourself."
      />

      <section className="section !pt-16" aria-label="Projects">
        <div className="container-site">
          {isLoading ? (
            <div className="grid md:grid-cols-2 gap-[22px]">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <div className="card-studio max-w-xl mx-auto p-10 text-center">
              <span className="icon-tile w-14 h-14 mx-auto mb-5">
                <Hammer className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2 className="text-2xl text-ink-900 mb-3">Case studies are on the way</h2>
              <p className="text-ink-500 mb-8 leading-relaxed">
                Tell us about your project and we&apos;ll share examples relevant to it directly.
              </p>
              <Link href="/#contact" className="btn-pill-solid">
                Start a conversation
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-[22px]">
              {sorted.map((project, i) => {
                const detailHref = `/projects/view?slug=${encodeURIComponent(project.slug || project.id)}`;
                const host = hostOf(project.liveUrl);
                const tags = serviceNames(project);
                return (
                  <motion.article
                    key={project.id}
                    className="browser-frame bg-white border-line hover:border-brand-500/50 group flex flex-col"
                    {...(reduceMotion
                      ? {}
                      : {
                          initial: { opacity: 0, y: 20 },
                          whileInView: { opacity: 1, y: 0 },
                          viewport: { once: true, amount: 0.2 },
                          transition: { duration: 0.5, delay: (i % 2) * 0.08 },
                        })}
                  >
                    <div className="browser-dots" aria-hidden="true">
                      <i className="bg-line" />
                      <i className="bg-line" />
                      <i className="bg-line" />
                      {host && <span className="mono ml-2.5 text-[0.72rem] text-ink-400">{host}</span>}
                    </div>
                    <Link href={detailHref} className="block overflow-hidden rounded-xl bg-canvas-2">
                      {project.coverImageUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={project.coverImageUrl}
                          alt={`${project.title} homepage`}
                          loading={i < 2 ? 'eager' : 'lazy'}
                          className="block w-full aspect-[16/8.6] object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      )}
                    </Link>

                    <div className="px-2 pt-5 pb-2 flex flex-col flex-1">
                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {tags.map((t) => (
                            <span key={t} className="pill-mint">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                      <h2 className="text-[1.6rem] leading-tight text-ink-900">
                        <Link href={detailHref} className="hover:text-brand-700 transition-colors">
                          {project.title}
                        </Link>
                      </h2>
                      {project.summary && (
                        <p className="text-ink-500 text-[0.94rem] leading-relaxed mt-2.5 line-clamp-3">{project.summary}</p>
                      )}
                      <div className="mt-auto pt-6 flex flex-wrap gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-pill-solid !h-11"
                          >
                            Live preview
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            <span className="sr-only">of {project.title} (opens in a new tab)</span>
                          </a>
                        )}
                        <Link href={detailHref} className="btn-pill-ghost !h-11">
                          Case study
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <StatsCTASection
        eyebrow="Your project next"
        title="Have something similar in mind?"
        text="Tell us what you're building. We'll come back within one working day with questions and a plan."
        secondary={null}
      />
    </>
  );
}
