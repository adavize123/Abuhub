/**
 * Testimonial Controller
 * CRUD + moderation-action endpoints for testimonials.
 */

import { db, getById, createDoc, updateDoc, deleteDoc } from '../utils/firestoreHelpers.js';
import jwt from 'jsonwebtoken';
import { verifyToken } from '../utils/jwtUtils.js';
import { sendNewTestimonialNotification } from '../utils/mailer.js';

const TESTIMONIALS = 'testimonials';

export const getAllTestimonials = async (req, res) => {
  try {
    const snap = await db.collection(TESTIMONIALS).where('isPublished', '==', true).orderBy('createdAt', 'desc').get();
    const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    res.status(200).json({ success: true, data: rows });
  } catch (error) {
    console.error('Get testimonials error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch testimonials', error: error.message });
  }
};

// Admin: get all testimonials (including unpublished)
export const getAllTestimonialsAdmin = async (req, res) => {
  try {
    const snap = await db.collection(TESTIMONIALS).orderBy('createdAt', 'desc').get();
    const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    res.status(200).json({ success: true, data: rows });
  } catch (error) {
    console.error('Get admin testimonials error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch testimonials', error: error.message });
  }
};

export const getTestimonialById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await getById(TESTIMONIALS, id);
    if (!item) return res.status(404).json({ success: false, message: 'Testimonial not found' });
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    console.error('Get testimonial by id error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch testimonial', error: error.message });
  }
};

export const createTestimonial = async (req, res) => {
  try {
    const { name, role, quote, avatarUrl, isPublished } = req.body;
    if (!name || !quote) {
      return res.status(400).json({ success: false, message: 'Name and quote are required' });
    }

    const published = isPublished === undefined ? false : !!isPublished;

    const testimonial = await createDoc(TESTIMONIALS, {
      name,
      role: role ?? null,
      quote,
      avatarUrl: avatarUrl ?? null,
      isPublished: published,
    });

    // Notify admins if the submission is unpublished (moderation required)
    try {
      if (!published) await sendNewTestimonialNotification(testimonial);
    } catch (err) {
      console.error('Notification error (ignored):', err.message || err);
    }

    res.status(201).json({ success: true, data: testimonial });
  } catch (error) {
    console.error('Create testimonial error:', error);
    res.status(500).json({ success: false, message: 'Failed to create testimonial', error: error.message });
  }
};

// Handle email action link: token contains { testimonialId, action }
export const handleAction = async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) return res.status(400).send('Missing token');

    const actionSecret = process.env.EMAIL_ACTION_SECRET || process.env.JWT_SECRET || 'dev-secret';
    let payload;
    try {
      payload = await new Promise((resolve, reject) => {
        jwt.verify(token, actionSecret, (err, decoded) => (err ? reject(err) : resolve(decoded)));
      });
    } catch (err) {
      return res.status(400).send('Invalid or expired token');
    }

    const { testimonialId, action } = payload;
    if (!testimonialId || !action) return res.status(400).send('Invalid token payload');

    // Optional: require admin auth in addition to the action token
    if (String(process.env.EMAIL_ACTION_REQUIRE_ADMIN || '').toLowerCase() === 'true') {
      const authHeader = req.headers.authorization || req.headers.Authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).send('Admin authorization required');
      const accessToken = authHeader.split(' ')[1];
      const { valid, decoded } = verifyToken(accessToken);
      if (!valid) return res.status(401).send('Invalid admin token');
      const adminUser = await getById('users', decoded.userId);
      if (!adminUser || !['admin', 'moderator'].includes(String(adminUser.role || '').toLowerCase())) {
        return res.status(403).send('Insufficient permissions');
      }
    }

    if (action === 'publish') {
      await updateDoc(TESTIMONIALS, testimonialId, { isPublished: true });
    } else if (action === 'unpublish') {
      await updateDoc(TESTIMONIALS, testimonialId, { isPublished: false });
    } else if (action === 'delete') {
      await deleteDoc(TESTIMONIALS, testimonialId);
    } else {
      return res.status(400).send('Unknown action');
    }

    const wantsJson = String(req.query?.format || '').toLowerCase() === 'json' || String(req.headers.accept || '').includes('application/json');
    if (wantsJson) {
      return res.status(200).json({ success: true, message: `Action '${action}' completed successfully` });
    }

    const frontend = process.env.FRONTEND_URL || 'http://localhost:3000';
    return res.redirect(`${frontend}/admin/testimonials?notif=action_success`);
  } catch (err) {
    console.error('Handle action error:', err);
    const wantsJson = String(req.query?.format || '').toLowerCase() === 'json' || String(req.headers.accept || '').includes('application/json');
    if (wantsJson) {
      return res.status(500).json({ success: false, message: 'Action failed' });
    }
    return res.status(500).send('Action failed');
  }
};

export const updateTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, role, quote, avatarUrl, isPublished } = req.body;

    const existing = await getById(TESTIMONIALS, id);
    if (!existing) return res.status(404).json({ success: false, message: 'Testimonial not found' });

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (role !== undefined) updateData.role = role;
    if (quote !== undefined) updateData.quote = quote;
    if (avatarUrl !== undefined) updateData.avatarUrl = avatarUrl;
    if (isPublished !== undefined) updateData.isPublished = !!isPublished;

    const updated = await updateDoc(TESTIMONIALS, id, updateData);
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    console.error('Update testimonial error:', error);
    res.status(500).json({ success: false, message: 'Failed to update testimonial', error: error.message });
  }
};

export const deleteTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteDoc(TESTIMONIALS, id);
    res.status(200).json({ success: true, message: 'Testimonial deleted' });
  } catch (error) {
    console.error('Delete testimonial error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete testimonial', error: error.message });
  }
};
