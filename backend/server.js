import express from 'express';
import cors from 'cors';
import { Server } from 'socket.io';
import http from 'http';
import dotenv from 'dotenv';
import passport from 'passport';
import session from 'express-session';
import { fileURLToPath } from 'url';
import path from 'path';

import { initializeDatabase } from './src/database/init.js';
import { configurePassport } from './src/config/auth.js';
import sessionRoutes from './src/routes/sessions.js';
import messageRoutes from './src/routes/messages.js';
import webhookRoutes from './src/routes/webhook.js';
import authRoutes from './src/routes/auth.js';
import adminRoutes from './src/routes/admin.js';
import { setupSocketIO } from './src/realtime/socket.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-session-secret-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Passport initialization
configurePassport();
app.use(passport.initialize());
app.use(passport.session());

// Initialize Database
initializeDatabase();

// Store io instance globally for use in routes
app.set('io', io);

// Routes
app.use('/auth', authRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/webhook', webhookRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Setup Socket.IO
setupSocketIO(io);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📡 Socket.IO ready for realtime events`);
  console.log(`🔐 Google OAuth configured`);
});

export { app, io, server };
