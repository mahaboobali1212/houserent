require('dotenv').config();
const http = require('http');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { connectDB } = require('./config/db');
const rateLimiter = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');
const socketSetup = require('./sockets');

const authRoutes = require('./routes/auth');
const propertiesRoutes = require('./routes/properties');
const bookingsRoutes = require('./routes/bookings');
const adminRoutes = require('./routes/admin');
const messagesRoutes = require('./routes/messages');

const app = express();
const server = http.createServer(app);

// Middlewares
app.use(helmet());
// Allow common local dev origins (3000 for CRA, 8000 for static server)
const allowedOrigins = [process.env.CLIENT_URL || 'http://localhost:3000', 'http://localhost:8000'];
app.use(
  cors({
    origin: (origin, callback) => {
      // allow requests with no origin (e.g., curl, mobile apps)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) !== -1) return callback(null, true);
      return callback(new Error('CORS policy: This origin is not allowed'));
    },
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(rateLimiter);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: '🏠 HouseHunt API Server',
    version: '1.0.0',
    status: 'online',
    apiRoot: '/api',
    endpoints: {
      auth: '/api/auth (register, login)',
      properties: '/api/properties (CRUD, filtering, search)',
      bookings: '/api/bookings (create, approve, reject)',
      admin: '/api/admin (users, analytics)',
      messages: '/api/messages (chat history)',
    },
    docs: 'See README.md for full API documentation',
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertiesRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/messages', messagesRoutes);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

async function start() {
  await connectDB();
  // attach socket.io
  const io = socketSetup(server);
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start();
