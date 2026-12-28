/**
 * Single Project Page — v5
 * Navy header (title, summary, actions), the live site screenshot in a
 * browser frame overlapping the header, then the case study as numbered
 * sections beside a sticky "project facts" card.
 */

'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { fetchProjectById } from '@/lib/api/client';
import { hostOf } from '@/components/WorkSection';
import StatsCTASection from '@/components/StatsCTASection';

const serviceNames = (p) =>
  (p?.services || []).map((ps) => ps?.service?.serviceName || ps?.serviceName).filter(Boolean);

function ProjectDetailPageContent() {
  // Static export: the item comes from the query string (?slug= / ?id=),
  // so new content works without rebuilding the site.
  const searchParams = useSearchParams();
  const id = searchParams.get('slug') || searchParams.get('id');
  const [project, setProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    if (!id) {
      setIsLoading(false);
      return;
    }
    fetchProjectById(id)
      .then((data) => mounted && setProject(data))
      .catch(() => mounted && setProject(null))
      .finally(() => mounted && setIsLoading(false));
    return () => {
      mounted = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="bg-navy-band min-h-[60vh] pt-40" aria-busy="true">
        <div className="container-site animate-pulse">
          <div className="h-4 w-32 bg-white/10 rounded mb-6" />
          <div className="h-14 w-2/3 bg-white/10 rounded mb-4" />
          <div className="h-5 w-1/2 bg-white/10 rounded" />
        </div>
      </div>
    );
  }

  if (!project || (project.publicationStatus && project.publicationStatus !== 'published')) {
    return (
      <div className="container-site pt-40 pb-20 text-center max-w-xl">
        <h1 className="heading-lg mb-4">Project not found</h1>
        <p className="lead mb-8">This project doesn&apos;t exist or isn&apos;t published yet.</p>
        <Link href="/projects" className="btn-pill-solid">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to projects
        </Link>
      </div>
    );
  }

  const host = hostOf(project.liveUrl);
  const tags = serviceNames(project);
  const sections = [
    { key: 'challenge', title: 'The challenge', body: project.challenge },
    { key: 'solution', title: 'What we built', body: project.solution },
    { key: 'deliverables', title: 'Deliverables', body: project.deliverables },
  ].filter((s) => s.body);

  return (
    <>
      <header className="bg-navy-band tex-leaf text-white pt-[8.5rem] sm:pt-40 pb-40 sm:pb-56">
        <div className="container-site">
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white mb-8">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All projects
          </Link>
          <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-8 items-end">
            <div>
              <p className="eyebrow-on-navy mb-5">Case study</p>
              <h1 className="text-[2.5rem] sm:text-6xl leading-[1.04] tracking-[-0.035em]">{project.title}</h1>
              {project.summary && <p className="text-lg text-white/75 leading-relaxed mt-5 max-w-2xl">{project.summary}</p>}
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-pill-white">
                  Visit live site <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
              <Link href="/#contact" className="btn-pill-glass">
                Start a similar project
              </Link>
            </div>
          </div>
        </div>
      </header>

      {project.coverImageUrl && (
        <div className="container-site -mt-28 sm:-mt-40 relative z-10">
          <div className="browser-frame bg-white border-line shadow-panel">
            <div className="browser-dots" aria-hidden="true">
              <i className="bg-line" />
              <i className="bg-line" />
              <i className="bg-line" />
              {host && <span className="mono ml-2.5 text-xs text-ink-400">{host}</span>}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.coverImageUrl} alt={`${project.title} homepage`} className="block w-full h-auto rounded-xl" />
          </div>
        </div>
      )}

      <section className="section" aria-label="Case study">
        <div className="container-site grid lg:grid-cols-[0.75fr_1.25fr] gap-10 lg:gap-16 items-start">
          <aside className="card-studio p-6 sm:p-7 lg:sticky lg:top-28">
            <p className="text-[0.69rem] font-semibold uppercase tracking-[0.16em] text-ink-500 mb-4">Project facts</p>
            <dl className="divide-y divide-line text-[0.94rem]">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-ink-500">Client</dt>
                <dd className="font-medium text-right">{project.clientName || project.title.split(' — ')[0]}</dd>
              </div>
              {tags.length > 0 && (
                <div className="py-3">
                  <dt className="text-ink-500 mb-2">Services</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {tags.map((t) => (
                      <span key={t} className="pill-mint">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
              {host && (
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-ink-500">Live at</dt>
                  <dd>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="mono text-[0.82rem] text-brand-700 hover:underline">
                      {host}
                    </a>
                  </dd>
                </div>
              )}
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-ink-500">Status</dt>
                <dd className="font-medium capitalize">{project.status || 'Live'}</dd>
              </div>
            </dl>
          </aside>

          <article>
            {sections.length === 0 && !project.verifiedOutcomes ? (
              <p className="lead">The full write-up for this project is coming soon. Visit the live site to see the work.</p>
            ) : (
              sections.map((s, i) => (
                <div key={s.key} className={i > 0 ? 'mt-12 pt-12 border-t border-line' : ''}>
                  <p className="mono text-sm text-brand-600 mb-3">{String(i + 1).padStart(2, '0')}</p>
                  <h2 className="text-[1.9rem] leading-tight text-ink-900 mb-4">{s.title}</h2>
                  <p className="text-ink-600 text-[1.05rem] leading-[1.75] whitespace-pre-line">{s.body}</p>
                </div>
              ))
            )}

            {project.verifiedOutcomes && (
              <div className="mt-12 rounded-[20px] bg-mint border border-brand-200 p-6 sm:p-7">
                <p className="text-[0.69rem] font-semibold uppercase tracking-[0.16em] text-brand-700 mb-3">Verified outcome</p>
                <p className="font-serif-display !font-medium text-[1.3rem] leading-snug text-ink-900">{project.verifiedOutcomes}</p>
              </div>
            )}

            <div className="mt-12 flex flex-wrap gap-3">
              <Link href="/projects" className="btn-pill-ghost">
                <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All projects
              </Link>
              <Link href="/#contact" className="btn-pill-solid">
                Start a similar project <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <StatsCTASection />
    </>
  );
}

// useSearchParams needs a Suspense boundary in a statically exported page
export default function ProjectDetailPage() {
  return (
    <Suspense fallback={null}>
      <ProjectDetailPageContent />
    </Suspense>
  );
}
