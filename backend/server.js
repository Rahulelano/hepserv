const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const galleryRoutes = require('./routes/galleryRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 5874;
const MONGO_URI =
  process.env.MONGO_URI ||
  'mongodb+srv://hapserv_db_user:w3jwzsOamiM8Npcj@cluster0.hgat56y.mongodb.net/hapserv?retryWrites=true&w=majority';

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Middleware
app.use(
  cors({
    origin: '*', // Allow frontend development server & production origins
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded photos and videos statically with cross-origin headers
app.use(
  '/uploads',
  (req, res, next) => {
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.setHeader('Access-Control-Allow-Origin', '*');
    next();
  },
  express.static(uploadsDir)
);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/gallery', galleryRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'Hap Serv Backend API',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    port: PORT,
    timestamp: new Date().toISOString(),
  });
});

// Serve built frontend static files if available
const frontendDistDir = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(frontendDistDir)) {
  app.use(express.static(frontendDistDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(frontendDistDir, 'index.html'));
  });
} else {
  // Root welcome endpoint when frontend build is not present
  app.get('/', (req, res) => {
    res.json({
      message: 'Hap Serv Admin & Gallery API is running on port ' + PORT,
      endpoints: {
        health: '/api/health',
        gallery: '/api/gallery',
        uploads: '/uploads',
      },
    });
  });
}

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[Server Error]', err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

// Connect to MongoDB & Start Server
console.log('[MongoDB] Connecting to cluster...');
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('[MongoDB] Successfully connected to Hap Serv database.');
    app.listen(PORT, () => {
      console.log(`===============================================`);
      console.log(`🚀 Hap Serv Backend Server is running!`);
      console.log(`📡 URL: http://localhost:${PORT}`);
      console.log(`📁 Uploads Directory: ${uploadsDir}`);
      console.log(`🛠️ API Endpoint: http://localhost:${PORT}/api/gallery`);
      console.log(`===============================================`);
    });
  })
  .catch((err) => {
    console.error('[MongoDB] Connection error:', err.message);
    // Still start server so API endpoints can respond with informative messages if DB is initializing
    app.listen(PORT, () => {
      console.warn(`[Server] Running on port ${PORT} (MongoDB connection pending or failed).`);
    });
  });
