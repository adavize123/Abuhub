/**
 * Single Service Page — v5
 * Navy header with the service icon and description, a "how we deliver it"
 * strip, related projects in browser frames, and the CTA panel.
 */

'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { fetchServiceById, fetchProjects } from '@/lib/api/client';
import { getServiceIcon } from '@/lib/serviceIcons';
import { ProjectFrame } from '@/components/WorkSection';
import StatsCTASection from '@/components/StatsCTASection';

const STEPS = [
  { n: '01', title: 'Discover', text: 'Goals, users and constraints, turned into a clear scope and quote.' },
  { n: '02', title: 'Design', text: 'Prototypes you can click through and test before we build.' },
  { n: '03', title: 'Build', text: 'Weekly increments with a working demo at the end of each week.' },
  { n: '04', title: 'Grow', text: 'Launch, measure and improve, with us on hand after go-live.' },
];

function ServiceDetailPageContent() {
  // Static export: the item comes from the query string (?id=),
  // so new content works without rebuilding the site.
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const [service, setService] = useState(null);
  const [related, setRelated] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    if (!id) {
      setIsLoading(false);
      return;
    }
    (async () => {
      try {
        const data = await fetchServiceById(id);
        if (!mounted) return;
        setService(data);
        try {
          const projects = await fetchProjects({ publicationStatus: 'published', serviceId: data.id });
          if (mounted) setRelated((projects || []).slice(0, 4));
        } catch {
          /* no related work */
        }
      } catch {
        if (mounted) setService(null);
      } finally {
        if (mounted) setIsLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="bg-navy-band min-h-[50vh] pt-40" aria-busy="true">
        <div className="container-site animate-pulse">
          <div className="w-14 h-14 rounded-xl bg-white/10 mb-6" />
          <div className="h-14 w-1/2 bg-white/10 rounded mb-4" />
          <div className="h-5 w-2/3 bg-white/10 rounded" />
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="container-site pt-40 pb-20 text-center max-w-xl">
        <h1 className="heading-lg mb-4">Service not found</h1>
        <Link href="/#services" className="btn-pill-solid">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to services
        </Link>
      </div>
    );
  }

  const Icon = getServiceIcon(service.serviceName);

  return (
    <>
      <header className="bg-navy-band tex-leaf text-white pt-[8.5rem] pb-16 sm:pt-40 sm:pb-20">
        <div className="container-site">
          <Link href="/#services" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white mb-8">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All services
          </Link>
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-end">
            <div>
              <span className="w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 grid place-items-center mb-6">
                <Icon className="w-6 h-6 text-leaf" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h1 className="text-[2.6rem] sm:text-6xl leading-[1.04] tracking-[-0.035em]">{service.serviceName}</h1>
              <p className="text-lg text-white/75 leading-relaxed mt-5 max-w-2xl">{service.description || service.shortDescription}</p>
            </div>
            <div className="panel-proof !p-6">
              <p className="text-[0.69rem] font-semibold uppercase tracking-[0.16em] text-ink-500">Pricing</p>
              <p className="font-serif-display text-2xl mt-1.5">{service.pricing || 'Custom quote'}</p>
              <p className="text-sm text-ink-500 mt-2">Scoped to your goals after a free 30-minute call.</p>
              <Link href="/#contact" className="btn-pill-solid w-full mt-5">
                Enquire about {service.serviceName} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="section" aria-labelledby="deliver-title">
        <div className="container-site">
          <p className="eyebrow-studio mb-4">How we deliver it</p>
          <h2 id="deliver-title" className="heading-lg max-w-2xl">
            Four steps, a demo every week.
          </h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-[18px] mt-10">
            {STEPS.map((s) => (
              <li key={s.n} className="card-studio p-6">
                <span className="mono text-sm text-brand-600">{s.n}</span>
                <h3 className="text-[1.35rem] text-ink-900 mt-3 mb-2">{s.title}</h3>
                <p className="text-ink-500 text-[0.94rem] leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-navy text-white tex-leaf" aria-labelledby="related-title">
          <div className="container-site">
            <p className="eyebrow-on-navy mb-4">Related work</p>
            <h2 id="related-title" className="text-[2.15rem] sm:text-5xl leading-[1.06] mb-10">
              {service.serviceName} we&apos;ve shipped.
            </h2>
            <div className="grid md:grid-cols-2 gap-[22px]">
              {related.map((p) => (
                <ProjectFrame key={p.id} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className={related.length > 0 ? 'pt-20 sm:pt-28' : ''}>
        <StatsCTASection />
      </div>
    </>
  );
}

// useSearchParams needs a Suspense boundary in a statically exported page
export default function ServiceDetailPage() {
  return (
    <Suspense fallback={null}>
      <ServiceDetailPageContent />
    </Suspense>
  );
}
