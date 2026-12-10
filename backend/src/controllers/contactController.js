/**
 * Contact Controller
 * Handles contact form submissions
 */

import { db, getById, createDoc, updateDoc, deleteDoc } from '../utils/firestoreHelpers.js';

const CONTACTS = 'contacts';

/**
 * Submit contact form
 */
export const submitContact = async (req, res) => {
  try {
    const { name, email, phone, serviceInterested, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required',
      });
    }

    const newContact = await createDoc(CONTACTS, {
      name,
      email,
      phone: phone ?? null,
      serviceInterested: serviceInterested || 'General Inquiry',
      message,
      isRead: false,
      isReplied: false,
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been received. We will get back to you soon.',
      data: newContact,
    });
  } catch (error) {
    console.error('Error submitting contact:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error submitting contact form',
      error: error.message,
    });
  }
};

/**
 * Get all contact messages (admin only)
 */
export const getAllContacts = async (req, res) => {
  try {
    const { isRead = 'all', sort = 'desc', page = 1, limit = 20 } = req.query;

    let query = db.collection(CONTACTS);
    if (isRead !== 'all') {
      query = query.where('isRead', '==', isRead === 'true');
    }
    query = query.orderBy('createdAt', sort === 'asc' ? 'asc' : 'desc');

    // Firestore pagination is cursor-based, not offset-based like SQL's
    // skip/take — for this admin list (expected to stay small), fetching
    // up to `skip + limit` and slicing in JS keeps the same page-number
    // based API shape the frontend already expects.
    const skip = (page - 1) * limit;
    const snap = await query.limit(parseInt(skip) + parseInt(limit)).get();
    const all = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    const contacts = all.slice(skip);

    const totalSnap = await (isRead !== 'all'
      ? db.collection(CONTACTS).where('isRead', '==', isRead === 'true').count().get()
      : db.collection(CONTACTS).count().get());
    const total = totalSnap.data().count;

    res.status(200).json({
      success: true,
      data: contacts,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: parseInt(page),
      },
    });
  } catch (error) {
    console.error('Error fetching contacts:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching contacts',
      error: error.message,
    });
  }
};

/**
 * Get single contact message
 */
export const getContactById = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await getById(CONTACTS, id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    const updated = await updateDoc(CONTACTS, id, { isRead: true });

    res.status(200).json({
      success: true,
      data: updated,
    });
  } catch (error) {
    console.error('Error fetching contact:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching contact',
      error: error.message,
    });
  }
};

/**
 * Mark contact as replied
 */
export const markAsReplied = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await getById(CONTACTS, id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    const updated = await updateDoc(CONTACTS, id, { isReplied: true });

    res.status(200).json({
      success: true,
      message: 'Contact marked as replied',
      data: updated,
    });
  } catch (error) {
    console.error('Error updating contact:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error updating contact',
      error: error.message,
    });
  }
};

/**
 * Delete contact message
 */
export const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await getById(CONTACTS, id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    await deleteDoc(CONTACTS, id);

    res.status(200).json({
      success: true,
      message: 'Contact deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting contact:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error deleting contact',
      error: error.message,
    });
  }
};

export default {
  submitContact,
  getAllContacts,
  getContactById,
  markAsReplied,
  deleteContact,
};
