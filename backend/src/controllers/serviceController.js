/**
 * Service Controller
 * Handles service management
 */

import { db, getById, createDoc, updateDoc, deleteDoc } from '../utils/firestoreHelpers.js';
import { uploadImage, deleteImage } from '../config/cloudinary.js';
import fs from 'fs';

const SERVICES = 'services';

/**
 * Get all services
 */
export const getAllServices = async (req, res) => {
  try {
    const { isActive = 'true', sort = 'asc' } = req.query;

    let query = db.collection(SERVICES);
    if (isActive !== 'all') {
      query = query.where('isActive', '==', isActive === 'true');
    }
    query = query.orderBy('displayOrder', sort === 'asc' ? 'asc' : 'desc');

    const snap = await query.get();
    const services = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

    res.status(200).json({
      success: true,
      data: services,
    });
  } catch (error) {
    console.error('Error fetching services:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching services',
      error: error.message,
    });
  }
};

/**
 * Get single service
 */
export const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await getById(SERVICES, id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (error) {
    console.error('Error fetching service:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching service',
      error: error.message,
    });
  }
};

/**
 * Create new service
 */
export const createService = async (req, res) => {
  try {
    const { serviceName, description, shortDescription, icon, pricing } = req.body;

    if (!serviceName || !description) {
      return res.status(400).json({
        success: false,
        message: 'Service name and description are required',
      });
    }

    let imageUrl = null;
    let imagePublicId = null;

    if (req.file) {
      try {
        const uploadResult = await uploadImage(req.file.path, 'abuhub/services');
        imageUrl = uploadResult.secure_url;
        imagePublicId = uploadResult.public_id;
        fs.unlinkSync(req.file.path);
      } catch (uploadError) {
        console.error('Image upload error:', uploadError.message);
      }
    }

    const newService = await createDoc(SERVICES, {
      serviceName,
      description,
      shortDescription: shortDescription ?? null,
      icon: icon || '⚙️',
      pricing: pricing || 'Contact for pricing',
      imageUrl,
      imagePublicId,
      isActive: true,
      displayOrder: 0,
    });

    res.status(201).json({
      success: true,
      message: 'Service created successfully',
      data: newService,
    });
  } catch (error) {
    console.error('Error creating service:', error.message);

    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      success: false,
      message: 'Error creating service',
      error: error.message,
    });
  }
};

/**
 * Update service
 */
export const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { serviceName, description, shortDescription, icon, pricing, isActive, displayOrder } = req.body;

    const service = await getById(SERVICES, id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    const updateData = {};
    if (serviceName) updateData.serviceName = serviceName;
    if (description) updateData.description = description;
    if (shortDescription) updateData.shortDescription = shortDescription;
    if (icon) updateData.icon = icon;
    if (pricing) updateData.pricing = pricing;
    if (isActive !== undefined) updateData.isActive = isActive === 'true' || isActive === true;
    if (displayOrder !== undefined) updateData.displayOrder = parseInt(displayOrder);

    if (req.file) {
      try {
        if (service.imagePublicId) {
          await deleteImage(service.imagePublicId);
        }
        const uploadResult = await uploadImage(req.file.path, 'abuhub/services');
        updateData.imageUrl = uploadResult.secure_url;
        updateData.imagePublicId = uploadResult.public_id;
        fs.unlinkSync(req.file.path);
      } catch (uploadError) {
        console.error('Image upload error:', uploadError.message);
      }
    }

    const updated = await updateDoc(SERVICES, id, updateData);

    res.status(200).json({
      success: true,
      message: 'Service updated successfully',
      data: updated,
    });
  } catch (error) {
    console.error('Error updating service:', error.message);

    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      success: false,
      message: 'Error updating service',
      error: error.message,
    });
  }
};

/**
 * Delete service
 */
export const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await getById(SERVICES, id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    if (service.imagePublicId) {
      try {
        await deleteImage(service.imagePublicId);
      } catch (deleteError) {
        console.error('Image deletion error:', deleteError.message);
      }
    }

    await deleteDoc(SERVICES, id);

    res.status(200).json({
      success: true,
      message: 'Service deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting service:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error deleting service',
      error: error.message,
    });
  }
};

export default {
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
};
