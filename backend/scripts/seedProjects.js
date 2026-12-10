/**
 * Seed Abuhub's portfolio projects into Firestore.
 * Idempotent: a project whose slug already exists is updated in place, not duplicated.
 * Usage: npm run seed:projects
 *
 * Cover images live in frontend/public/images/projects/ and are served by the
 * frontend at /images/projects/<file>.
 */

import { db, createDoc, updateDoc, findOneWhere } from '../src/utils/firestoreHelpers.js';

const PROJECTS = 'projects';

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const projects = [
  {
    title: '3N Electrosmart Solutions',
    summary:
      'A service-booking platform for a Nigerian electrical, solar and smart-home installation company, connecting customers with certified technicians across all 36 states and the FCT.',
    solution:
      'We built a bold, conversion-focused site with clear service listings and starting prices, a step-by-step "how it works" booking flow, a product catalog, and separate journeys for customers requesting a service and technicians applying to join the network.',
    deliverables: 'Website design and build, service catalog, customer and technician sign-up flows, responsive mobile experience.',
    coverImageUrl: '/images/projects/3n-electrosmart.png',
    liveUrl: 'https://3nsmart.com/',
    services: ['Web Development', 'UI/UX Design'],
  },
  {
    title: 'Zinchi Platform',
    summary:
      'An exam-preparation platform offering realistic, computer-delivered mock exams for IELTS, TOEFL, PTE, Duolingo, SAT, GRE and GMAT, with tutor follow-up.',
    solution:
      'We designed a focused learning product where students sit timed mock exams, get marked on the official band scale, and see a section-by-section score breakdown with a clear "next focus" recommendation, backed by course pages and a simple application flow.',
    deliverables: 'Product design, web platform build, score-report interface, course and application pages.',
    coverImageUrl: '/images/projects/zinchi.png',
    liveUrl: 'https://zinchiplatform.web.app/',
    services: ['Web Development', 'UI/UX Design'],
  },
  {
    title: 'Nightowl Woodworks',
    summary:
      'A brand website for a Nigerian wood-processing company offering industrial-grade cutting, edge banding and custom fabrication for construction and interiors.',
    solution:
      'We created an elegant, photography-led site that puts the craft front and centre, with service pages, a portfolio of work, a blog, an easy "get a quote" path, WhatsApp contact, and a light/dark mode toggle.',
    deliverables: 'Brand website design and build, portfolio and blog, quote request flow, WhatsApp integration.',
    coverImageUrl: '/images/projects/nightowl-woodworks.png',
    liveUrl: 'https://nightowl-woodworks.web.app/',
    services: ['Web Development', 'UI/UX Design'],
  },
  {
    title: 'NaijaAccess — Digital Accessibility Scorecard',
    summary:
      'A public scorecard measuring whether the banking, telecom and government services Nigerians depend on can actually be used with a screen reader.',
    solution:
      'We audited digital services against accessibility criteria and presented the findings as a clear, data-driven scorecard with sector averages, per-service scores and critical-failure counts, available in English, Hausa, Yorùbá, Igbo and Naijá.',
    deliverables: 'Accessibility audit methodology, data analysis, multilingual scorecard website.',
    coverImageUrl: '/images/projects/naijaaccess.png',
    liveUrl: 'https://naijaaccess.vercel.app/',
    services: ['Data Analysis', 'Web Development'],
  },
];

async function run() {
  // Map service names to their Firestore ids
  const serviceSnap = await db.collection('services').get();
  const serviceIdByName = Object.fromEntries(
    serviceSnap.docs.map((d) => [String(d.data().serviceName || '').toLowerCase(), d.id])
  );

  for (const [i, p] of projects.entries()) {
    const { services, ...fields } = p;
    const slug = slugify(p.title);
    const data = {
      ...fields,
      slug,
      challenge: null,
      projectStatus: 'completed',
      publicationStatus: 'published',
      isFeatured: true,
      displayOrder: i,
      serviceIds: services.map((n) => serviceIdByName[n.toLowerCase()]).filter(Boolean),
    };

    const existing = await findOneWhere(PROJECTS, 'slug', slug);
    if (existing) {
      await updateDoc(PROJECTS, existing.id, data);
      console.log('Updated:', p.title);
    } else {
      await createDoc(PROJECTS, {
        ...data,
        startDate: null,
        endDate: null,
        verifiedOutcomes: null,
        seoTitle: null,
        seoDescription: null,
      });
      console.log('Created:', p.title);
    }
  }
}

run()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Seeding projects failed:', err);
    process.exit(1);
  });
