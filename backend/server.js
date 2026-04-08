const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

// Debug (safe logs)
console.log('=== Environment Check ===');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✓ Loaded' : '✗ Missing');
console.log('MONGODB_URI:', process.env.MONGODB_URI ? '✓ Loaded' : '✗ Missing');
console.log('PORT:', process.env.PORT || '5000');
console.log('==========================');

// Import routes
const donorRoutes = require('./routes/donorRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

// ------------------- SECURITY -------------------
app.use(helmet());

// Rate limiting
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins
  max: 100,
  message: 'Too many requests from this IP, please try again later.'
}));

// ------------------- CORS -------------------
// Allow Firebase frontend + local dev
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));

// ------------------- BODY PARSER -------------------
app.use(express.json({ limit: '10mb' });
app.use(express.urlencoded({ extended: true }));

// ------------------- DATABASE -------------------
if (!process.env.MONGODB_URI) {
  console.error('❌ MONGODB_URI is missing in environment variables');
  process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// ------------------- ROUTES -------------------
app.use('/api/auth', authRoutes);
app.use('/api/donors', donorRoutes);

// Root route (for Render health check)
app.get('/', (req, res) => {
  res.send('🚀 BloodLink API is running');
});

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'BloodLink API is running',
    timestamp: new Date().toISOString()
  });
});

// ------------------- ERROR HANDLING -------------------
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// ------------------- SERVER -------------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 BloodLink server running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});