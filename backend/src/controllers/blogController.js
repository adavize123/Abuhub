/**
 * Blog Post Controller
 * Handles all blog post CRUD operations
 */

import { db, findByIdOrField, createDoc, updateDoc, deleteDoc } from '../utils/firestoreHelpers.js';
import { uploadImage, deleteImage } from '../config/cloudinary.js';
import fs from 'fs';

const POSTS = 'blogPosts';

const slugify = (title) =>
  title
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]/g, '')
    .replace(/\-+/g, '-');

/**
 * Get all blog posts
 * Query parameters:
 * - status: filter by 'published' or 'draft'
 * - category: filter by category
 * - sort: 'asc' or 'desc' (default: 'desc' by createdAt)
 */
export const getAllPosts = async (req, res) => {
  try {
    const { status, category, sort = 'desc', page = 1, limit = 10 } = req.query;

    let query = db.collection(POSTS);
    // Default: only published posts
    query = query.where('status', '==', status || 'published');
    if (category) query = query.where('category', '==', category);
    query = query.orderBy('createdAt', sort === 'asc' ? 'asc' : 'desc');

    // Offset-style pagination over a cursor-based store — see the same
    // note in contactController.getAllContacts.
    const skip = (page - 1) * limit;
    const snap = await query.limit(parseInt(skip) + parseInt(limit)).get();
    const all = snap.docs.map((d) => ({ id: d.id, ...d.data(), tags: d.data().tags || [] }));
    const posts = all.slice(skip);

    let countQuery = db.collection(POSTS).where('status', '==', status || 'published');
    if (category) countQuery = countQuery.where('category', '==', category);
    const total = (await countQuery.count().get()).data().count;

    res.status(200).json({
      success: true,
      message: 'Posts fetched successfully',
      data: posts,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: parseInt(page),
        limit: parseInt(limit),
      },
    });
  } catch (error) {
    console.error('Error fetching posts:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching posts',
      error: error.message,
    });
  }
};

/**
 * Get single blog post by ID or slug
 */
export const getPostById = async (req, res) => {
  try {
    const { id } = req.params;

    let post = await findByIdOrField(POSTS, id, 'slug');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    post = await updateDoc(POSTS, post.id, { readCount: (post.readCount || 0) + 1 });
    post.tags = post.tags || [];

    res.status(200).json({
      success: true,
      message: 'Post fetched successfully',
      data: post,
    });
  } catch (error) {
    console.error('Error fetching post:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching post',
      error: error.message,
    });
  }
};

/**
 * Create new blog post
 * Expects multipart/form-data with:
 * - title (required)
 * - content (required)
 * - category (optional)
 * - tags (optional, comma-separated)
 * - image (optional file)
 */
export const createPost = async (req, res) => {
  try {
    const { title, content, category, tags, author, excerpt } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: 'Title and content are required',
      });
    }

    let imageUrl = null;
    let imagePublicId = null;

    if (req.file) {
      try {
        const uploadResult = await uploadImage(req.file.path, 'abuhub/blog');
        imageUrl = uploadResult.secure_url;
        imagePublicId = uploadResult.public_id;
        fs.unlinkSync(req.file.path);
      } catch (uploadError) {
        console.error('Image upload error:', uploadError.message);
      }
    }

    const tagsArray = tags ? tags.split(',').map((tag) => tag.trim()) : [];

    const newPost = await createDoc(POSTS, {
      title,
      slug: slugify(title),
      content,
      category: category || 'Others',
      tags: tagsArray,
      imageUrl,
      imagePublicId,
      author: author || 'Abuhub Team',
      excerpt: excerpt ?? null,
      status: 'published',
      readCount: 0,
    });

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: newPost,
    });
  } catch (error) {
    console.error('Error creating post:', error.message);

    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      success: false,
      message: 'Error creating post',
      error: error.message,
    });
  }
};

/**
 * Update blog post
 */
export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, category, tags, author, excerpt } = req.body;

    const post = await findByIdOrField(POSTS, id, 'slug');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    const updateData = {};
    if (title) updateData.title = title;
    if (content) updateData.content = content;
    if (category) updateData.category = category;
    if (author) updateData.author = author;
    if (excerpt) updateData.excerpt = excerpt;
    if (tags) updateData.tags = tags.split(',').map((t) => t.trim());

    if (req.file) {
      try {
        if (post.imagePublicId) {
          await deleteImage(post.imagePublicId);
        }
        const uploadResult = await uploadImage(req.file.path, 'abuhub/blog');
        updateData.imageUrl = uploadResult.secure_url;
        updateData.imagePublicId = uploadResult.public_id;
        fs.unlinkSync(req.file.path);
      } catch (uploadError) {
        console.error('Image upload error:', uploadError.message);
      }
    }

    const updated = await updateDoc(POSTS, post.id, updateData);

    res.status(200).json({
      success: true,
      message: 'Post updated successfully',
      data: updated,
    });
  } catch (error) {
    console.error('Error updating post:', error.message);

    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      success: false,
      message: 'Error updating post',
      error: error.message,
    });
  }
};

/**
 * Delete blog post
 */
export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const post = await findByIdOrField(POSTS, id, 'slug');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    if (post.imagePublicId) {
      try {
        await deleteImage(post.imagePublicId);
      } catch (deleteError) {
        console.error('Image deletion error:', deleteError.message);
      }
    }

    await deleteDoc(POSTS, post.id);

    res.status(200).json({
      success: true,
      message: 'Post deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting post:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error deleting post',
      error: error.message,
    });
  }
};

/**
 * Get blog statistics
 * No native GROUP BY in Firestore — published posts are small enough in
 * volume here to fetch once and aggregate in JS rather than needing a
 * maintained counters/aggregation document.
 */
export const getBlogStats = async (req, res) => {
  try {
    const snap = await db.collection(POSTS).where('status', '==', 'published').get();
    const posts = snap.docs.map((d) => d.data());

    const totalPosts = posts.length;
    const totalViews = posts.reduce((sum, p) => sum + (p.readCount || 0), 0);

    const categoryCounts = posts.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});
    const categories = Object.entries(categoryCounts).map(([category, count]) => ({ category, count }));

    res.status(200).json({
      success: true,
      data: { totalPosts, totalViews, categories },
    });
  } catch (error) {
    console.error('Error fetching stats:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message,
    });
  }
};

export default {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getBlogStats,
};
