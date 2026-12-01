const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const GalleryItem = require('../models/GalleryItem');
const authMiddleware = require('../middleware/authMiddleware');

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    // Sanitize filename and create unique timestamped name
    const ext = path.extname(file.originalname).toLowerCase();
    const baseName = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 40);
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `${baseName}-${uniqueSuffix}${ext}`);
  },
});

// File filter: accept images and videos only
const fileFilter = (req, file, cb) => {
  const allowedMimes = [
    // Images
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/svg+xml',
    'image/gif',
    // Videos
    'video/mp4',
    'video/webm',
    'video/quicktime', // .mov
    'video/x-matroska', // .mkv
    'video/avi',
  ];

  if (allowedMimes.includes(file.mimetype) || file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only image and video files are permitted.'), false);
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB limit for high-res images and videos
  },
  fileFilter: fileFilter,
});

// Helper: Safely delete file from uploads
function removeLocalFile(mediaUrl) {
  if (!mediaUrl || !mediaUrl.startsWith('/uploads/')) return;
  const fileName = mediaUrl.replace('/uploads/', '');
  const filePath = path.join(uploadsDir, fileName);
  if (fs.existsSync(filePath)) {
    try {
      fs.unlinkSync(filePath);
      console.log(`[File System] Deleted file: ${fileName}`);
    } catch (err) {
      console.error(`[File System] Error deleting file ${fileName}:`, err.message);
    }
  }
}

// 1. GET /api/gallery - Fetch all gallery items with optional filters
router.get('/', async (req, res) => {
  try {
    const { category, type, search } = req.query;
    const filter = {};

    if (category && category !== 'all') {
      filter.category = category.toLowerCase().trim();
    }

    if (type && type !== 'all') {
      filter.mediaType = type.toLowerCase().trim();
    }

    if (search && search.trim()) {
      filter.title = { $regex: search.trim(), $options: 'i' };
    }

    const items = await GalleryItem.find(filter).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    console.error('Error fetching gallery items:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch gallery items',
      error: error.message,
    });
  }
});

// 2. GET /api/gallery/:id - Fetch single gallery item
router.get('/:id', async (req, res) => {
  try {
    const item = await GalleryItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found',
      });
    }
    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch gallery item',
      error: error.message,
    });
  }
});

// 3. POST /api/gallery - Upload new photo/video & create record (Admin Protected)
router.post('/', authMiddleware, upload.single('media'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select a photo or video file from your file manager to upload.',
      });
    }

    const { title, category, description, location, featured } = req.body;

    if (!title || !title.trim()) {
      // Remove uploaded file if validation fails
      removeLocalFile(`/uploads/${req.file.filename}`);
      return res.status(400).json({
        success: false,
        message: 'Title is required.',
      });
    }

    // Determine media type from mimetype or manual field
    const isVideo = req.file.mimetype.startsWith('video/');
    const mediaType = isVideo ? 'video' : 'image';

    const newItem = new GalleryItem({
      title: title.trim(),
      category: category ? category.toLowerCase().trim() : 'general',
      mediaType: mediaType,
      mediaUrl: `/uploads/${req.file.filename}`,
      originalFilename: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      description: description ? description.trim() : '',
      location: location ? location.trim() : 'Coimbatore',
      featured: featured === 'true' || featured === true,
    });

    const savedItem = await newItem.save();

    res.status(201).json({
      success: true,
      message: `${mediaType === 'video' ? 'Video' : 'Photo'} uploaded successfully!`,
      data: savedItem,
    });
  } catch (error) {
    if (req.file) {
      removeLocalFile(`/uploads/${req.file.filename}`);
    }
    console.error('Error creating gallery item:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to save gallery item.',
      error: error.message,
    });
  }
});

// 4. PUT /api/gallery/:id - Update gallery item (Admin Protected)
router.put('/:id', authMiddleware, upload.single('media'), async (req, res) => {
  try {
    const item = await GalleryItem.findById(req.params.id);
    if (!item) {
      if (req.file) {
        removeLocalFile(`/uploads/${req.file.filename}`);
      }
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found.',
      });
    }

    const { title, category, description, location, featured } = req.body;

    if (title && title.trim()) {
      item.title = title.trim();
    }
    if (category) {
      item.category = category.toLowerCase().trim();
    }
    if (description !== undefined) {
      item.description = description.trim();
    }
    if (location !== undefined) {
      item.location = location.trim();
    }
    if (featured !== undefined) {
      item.featured = featured === 'true' || featured === true;
    }

    // If replacement media file was uploaded
    if (req.file) {
      // Remove old file from disk
      removeLocalFile(item.mediaUrl);

      // Set new file properties
      const isVideo = req.file.mimetype.startsWith('video/');
      item.mediaType = isVideo ? 'video' : 'image';
      item.mediaUrl = `/uploads/${req.file.filename}`;
      item.originalFilename = req.file.originalname;
      item.mimeType = req.file.mimetype;
      item.size = req.file.size;
    }

    const updatedItem = await item.save();

    res.json({
      success: true,
      message: 'Gallery item updated successfully!',
      data: updatedItem,
    });
  } catch (error) {
    if (req.file) {
      removeLocalFile(`/uploads/${req.file.filename}`);
    }
    console.error('Error updating gallery item:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update gallery item.',
      error: error.message,
    });
  }
});

// 5. DELETE /api/gallery/:id - Delete gallery item and remove file from disk (Admin Protected)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const item = await GalleryItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found.',
      });
    }

    // Remove file from disk
    removeLocalFile(item.mediaUrl);

    // Delete document from MongoDB
    await GalleryItem.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Gallery item deleted successfully!',
      deletedId: req.params.id,
    });
  } catch (error) {
    console.error('Error deleting gallery item:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete gallery item.',
      error: error.message,
    });
  }
});

module.exports = router;
