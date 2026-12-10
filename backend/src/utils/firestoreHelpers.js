/**
 * Firestore Helpers
 * Small, honest helpers for the handful of access patterns every
 * controller repeats (get by id, find by a unique field, create, update,
 * delete). Deliberately not a full Prisma-shaped ORM shim — listing with
 * filters/sorting/pagination varies too much per collection and is written
 * directly in each controller using Firestore's own query builder, so the
 * actual query semantics stay visible rather than hidden behind a leaky
 * abstraction.
 */

import { v4 as uuidv4 } from 'uuid';
import { db, nowISO } from '../config/firestoreClient.js';

export const newId = () => uuidv4();

export const snapshotToArray = (querySnapshot) =>
  querySnapshot.docs.map((d) => ({ id: d.id, ...d.data() }));

/** Fetch a single document by its Firestore document id. */
export const getById = async (collection, id) => {
  if (!id) return null;
  const snap = await db.collection(collection).doc(id).get();
  return snap.exists ? { id: snap.id, ...snap.data() } : null;
};

/** Fetch the first document where `field` equals `value` (for "unique" lookups like email/slug). */
export const findOneWhere = async (collection, field, value) => {
  if (value === undefined || value === null) return null;
  const snap = await db.collection(collection).where(field, '==', value).limit(1).get();
  return snap.empty ? null : { id: snap.docs[0].id, ...snap.docs[0].data() };
};

/**
 * Fetch by id OR by a secondary field (the id-or-slug lookup pattern used
 * throughout this app's detail routes). Two queries, not a Firestore OR
 * filter, since mixing "field == x" with "documentId == y" in one query
 * isn't supported the way SQL's `OR` across different columns is.
 */
export const findByIdOrField = async (collection, idOrValue, field) => {
  const byId = await getById(collection, idOrValue);
  if (byId) return byId;
  return findOneWhere(collection, field, idOrValue);
};

/** Create a document with a generated id (or a caller-supplied one) and createdAt/updatedAt stamps. */
export const createDoc = async (collection, data, id = newId()) => {
  const timestamp = nowISO();
  const payload = { ...data, createdAt: data.createdAt || timestamp, updatedAt: timestamp };
  await db.collection(collection).doc(id).set(payload);
  return { id, ...payload };
};

/** Merge-update a document and bump updatedAt; returns the updated document. */
export const updateDoc = async (collection, id, data) => {
  const payload = { ...data, updatedAt: nowISO() };
  await db.collection(collection).doc(id).update(payload);
  return getById(collection, id);
};

export const deleteDoc = async (collection, id) => {
  await db.collection(collection).doc(id).delete();
};

export { db, nowISO };
