/**
 * Seed default testimonials into Firestore (idempotent: skips any that already exist).
 * Usage: npm run seed:testimonials
 */

import { db, createDoc } from '../src/utils/firestoreHelpers.js';

const TESTIMONIALS = 'testimonials';

const defaults = [
  { name: 'Mariam Ali', role: 'Founder, StartupX', quote: 'ABUHUB built our MVP in record time — excellent communication and quality.' },
  { name: 'Omar Hassan', role: 'CTO, FinServe', quote: 'Their team delivered a polished product that customers love.' },
  { name: 'Leila N.', role: 'Head of Product, RetailCo', quote: 'Professional, fast, and highly skilled — recommended.' },
];

async function run() {
  for (const t of defaults) {
    const existing = await db.collection(TESTIMONIALS)
      .where('name', '==', t.name)
      .where('quote', '==', t.quote)
      .limit(1)
      .get();

    if (!existing.empty) {
      console.log('Already exists:', t.name);
      continue;
    }

    console.log('Creating:', t.name);
    await createDoc(TESTIMONIALS, { ...t, avatarUrl: null, isPublished: true });
  }

  const { data } = await db.collection(TESTIMONIALS).count().get().then((s) => ({ data: s.data() }));
  console.log('Total testimonials now:', data.count);
}

run()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Seeding failed:', err);
    process.exit(1);
  });
