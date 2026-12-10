/**
 * Create (or promote) an admin user in Firestore.
 * Usage: npm run create:admin   (reads ADMIN_EMAIL / ADMIN_PASSWORD from .env)
 */

import bcrypt from 'bcryptjs';
import { findOneWhere, createDoc, updateDoc } from '../src/utils/firestoreHelpers.js';

const USERS = 'users';

async function run() {
  const email = (process.env.ADMIN_EMAIL || 'admin@example.com').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'Admin@1234';

  const existing = await findOneWhere(USERS, 'email', email);
  if (existing) {
    if (existing.role !== 'admin') {
      await updateDoc(USERS, existing.id, { role: 'admin', isActive: true, isEmailVerified: true });
      console.log('Updated existing user to admin:', email);
    } else {
      console.log('Admin already exists:', email);
    }
    return;
  }

  const hashed = await bcrypt.hash(password, await bcrypt.genSalt(10));
  const user = await createDoc(USERS, {
    email,
    password: hashed,
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    isActive: true,
    isEmailVerified: true,
  });

  console.log('Created admin user:', user.email, '(change the default password in production)');
}

run()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Create admin failed:', err);
    process.exit(1);
  });
