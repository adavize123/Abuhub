/**
 * Project Controller
 * Handles projects-portfolio CRUD operations
 * (see the architecture blueprint, docs/ARCHITECTURE.md)
 *
 * The Prisma schema's ProjectService many-to-many join table is replaced
 * here by a native `serviceIds: string[]` array field directly on the
 * Project document — the idiomatic Firestore way to model this relation,
 * and it supports `array-contains` filtering natively (see the serviceId
 * query param below). Responses still nest a `services` array shaped like
 * `{ serviceId, service }` so the frontend (which expects that shape from
 * the old join-table response) needed no changes.
 */

import { FieldPath } from 'firebase-admin/firestore';
import { db, findByIdOrField, createDoc, updateDoc, deleteDoc } from '../utils/firestoreHelpers.js';

const PROJECTS = 'projects';
const SERVICES = 'services';

const slugify = (title) =>
  title
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]/g, '')
    .replace(/\-+/g, '-');

/** Batch-fetch Service docs for a set of projects and nest them as `services: [{serviceId, service}]`. */
const populateServices = async (projects) => {
  const allIds = [...new Set(projects.flatMap((p) => p.serviceIds || []))];
  if (allIds.length === 0) {
    return projects.map((p) => ({ ...p, services: [] }));
  }

  // Firestore's `in`/documentId queries accept at most 30 values per call.
  const serviceMap = new Map();
  for (let i = 0; i < allIds.length; i += 30) {
    const chunk = allIds.slice(i, i + 30);
    const snap = await db.collection(SERVICES).where(FieldPath.documentId(), 'in', chunk).get();
    snap.docs.forEach((d) => serviceMap.set(d.id, { id: d.id, ...d.data() }));
  }

  return projects.map((p) => ({
    ...p,
    services: (p.serviceIds || [])
      .filter((id) => serviceMap.has(id))
      .map((id) => ({ serviceId: id, service: serviceMap.get(id) })),
  }));
};

/**
 * Get all projects
 * Query parameters: publicationStatus, projectStatus, serviceId, featured, sort, page, limit
 * Default: only published projects (public-facing use). Admin UI passes
 * publicationStatus=all explicitly (reads are open, same convention as
 * blog/services — only writes are auth-gated in this codebase).
 */
export const getAllProjects = async (req, res) => {
  try {
    const {
      publicationStatus,
      projectStatus,
      serviceId,
      featured,
      sort = 'desc',
      page = 1,
      limit = 12,
    } = req.query;

    let query = db.collection(PROJECTS);
    if (!publicationStatus) {
      query = query.where('publicationStatus', '==', 'published');
    } else if (publicationStatus !== 'all') {
      query = query.where('publicationStatus', '==', publicationStatus);
    }
    if (projectStatus) query = query.where('projectStatus', '==', projectStatus);
    if (featured !== undefined) query = query.where('isFeatured', '==', featured === 'true');
    if (serviceId) query = query.where('serviceIds', 'array-contains', serviceId);
    query = query.orderBy('createdAt', sort === 'asc' ? 'asc' : 'desc');

    const skip = (page - 1) * limit;
    const snap = await query.limit(parseInt(skip) + parseInt(limit)).get();
    const all = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    const pageOfProjects = all.slice(skip);
    const projects = await populateServices(pageOfProjects);

    // Count query mirrors the same filters (minus pagination).
    let countQuery = db.collection(PROJECTS);
    if (!publicationStatus) {
      countQuery = countQuery.where('publicationStatus', '==', 'published');
    } else if (publicationStatus !== 'all') {
      countQuery = countQuery.where('publicationStatus', '==', publicationStatus);
    }
    if (projectStatus) countQuery = countQuery.where('projectStatus', '==', projectStatus);
    if (featured !== undefined) countQuery = countQuery.where('isFeatured', '==', featured === 'true');
    if (serviceId) countQuery = countQuery.where('serviceIds', 'array-contains', serviceId);
    const total = (await countQuery.count().get()).data().count;

    res.status(200).json({
      success: true,
      message: 'Projects fetched successfully',
      data: projects,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: parseInt(page),
        limit: parseInt(limit),
      },
    });
  } catch (error) {
    console.error('Error fetching projects:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching projects',
      error: error.message,
    });
  }
};

/**
 * Get single project by ID or slug
 */
export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await findByIdOrField(PROJECTS, id, 'slug');

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    const [populated] = await populateServices([project]);

    res.status(200).json({
      success: true,
      message: 'Project fetched successfully',
      data: populated,
    });
  } catch (error) {
    console.error('Error fetching project:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching project',
      error: error.message,
    });
  }
};

/**
 * Create new project (admin only)
 * Body: title, summary (required), challenge, solution, deliverables, coverImageUrl,
 * projectStatus, publicationStatus, isFeatured, startDate, endDate, verifiedOutcomes,
 * seoTitle, seoDescription, serviceIds (array of existing Service ids)
 */
export const createProject = async (req, res) => {
  try {
    const {
      title,
      summary,
      challenge,
      solution,
      deliverables,
      coverImageUrl,
      liveUrl,
      projectStatus,
      publicationStatus,
      isFeatured,
      startDate,
      endDate,
      verifiedOutcomes,
      seoTitle,
      seoDescription,
      serviceIds,
    } = req.body;

    if (!title || !summary) {
      return res.status(400).json({
        success: false,
        message: 'Title and summary are required',
      });
    }

    const project = await createDoc(PROJECTS, {
      title,
      slug: slugify(title),
      summary,
      challenge: challenge ?? null,
      solution: solution ?? null,
      deliverables: deliverables ?? null,
      coverImageUrl: coverImageUrl ?? null,
      liveUrl: liveUrl || null,
      projectStatus: projectStatus || 'concept',
      publicationStatus: publicationStatus || 'draft',
      isFeatured: isFeatured === true || isFeatured === 'true',
      startDate: startDate ? new Date(startDate).toISOString() : null,
      endDate: endDate ? new Date(endDate).toISOString() : null,
      verifiedOutcomes: verifiedOutcomes ?? null,
      seoTitle: seoTitle ?? null,
      seoDescription: seoDescription ?? null,
      serviceIds: Array.isArray(serviceIds) ? serviceIds : [],
    });

    const [populated] = await populateServices([project]);

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: populated,
    });
  } catch (error) {
    console.error('Error creating project:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error creating project',
      error: error.message,
    });
  }
};

/**
 * Update project (admin only)
 */
export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      summary,
      challenge,
      solution,
      deliverables,
      coverImageUrl,
      liveUrl,
      projectStatus,
      publicationStatus,
      isFeatured,
      startDate,
      endDate,
      verifiedOutcomes,
      seoTitle,
      seoDescription,
      serviceIds,
    } = req.body;

    const existing = await findByIdOrField(PROJECTS, id, 'slug');
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    const updateData = {};
    if (title) {
      updateData.title = title;
      updateData.slug = slugify(title);
    }
    if (summary) updateData.summary = summary;
    if (challenge !== undefined) updateData.challenge = challenge;
    if (solution !== undefined) updateData.solution = solution;
    if (deliverables !== undefined) updateData.deliverables = deliverables;
    if (coverImageUrl !== undefined) updateData.coverImageUrl = coverImageUrl;
    if (liveUrl !== undefined) updateData.liveUrl = liveUrl || null;
    if (projectStatus) updateData.projectStatus = projectStatus;
    if (publicationStatus) updateData.publicationStatus = publicationStatus;
    if (isFeatured !== undefined) updateData.isFeatured = isFeatured === true || isFeatured === 'true';
    if (startDate !== undefined) updateData.startDate = startDate ? new Date(startDate).toISOString() : null;
    if (endDate !== undefined) updateData.endDate = endDate ? new Date(endDate).toISOString() : null;
    if (verifiedOutcomes !== undefined) updateData.verifiedOutcomes = verifiedOutcomes;
    if (seoTitle !== undefined) updateData.seoTitle = seoTitle;
    if (seoDescription !== undefined) updateData.seoDescription = seoDescription;
    if (Array.isArray(serviceIds)) updateData.serviceIds = serviceIds;

    const updated = await updateDoc(PROJECTS, existing.id, updateData);
    const [populated] = await populateServices([updated]);

    res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      data: populated,
    });
  } catch (error) {
    console.error('Error updating project:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error updating project',
      error: error.message,
    });
  }
};

/**
 * Delete project (admin only)
 */
export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const existing = await findByIdOrField(PROJECTS, id, 'slug');
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    await deleteDoc(PROJECTS, existing.id);

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting project:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error deleting project',
      error: error.message,
    });
  }
};

export default {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};
