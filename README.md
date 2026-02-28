# HouseHunt - Rental Property Marketplace

A production-ready MERN stack application for discovering and booking rental properties.

## 🏗 Architecture

```
househunt/
├── server/          # Express.js backend
│   ├── src/
│   │   ├── models/          # Mongoose schemas
│   │   ├── controllers/      # Business logic
│   │   ├── routes/           # API endpoints
│   │   ├── middleware/       # Auth, validation, error handling
│   │   ├── sockets/          # Socket.io real-time chat
│   │   ├── config/           # Database config
│   │   └── utils/            # Helper functions
│   └── package.json
│
└── client/          # React.js frontend
    ├── src/
    │   ├── pages/       # Page components
    │   ├── components/   # Reusable UI components
    │   ├── services/     # API calls & Socket.io client
    │   ├── context/      # Auth context management
    │   ├── utils/        # Utilities
    │   └── assets/       # Images, icons
    └── package.json
```

## ✨ Features

### Authentication & Authorization
- Role-based access control (Renter, Owner, Admin)
- JWT token-based authentication
- bcrypt password hashing
- Protected routes middleware

### Property Management
- Owner can list, edit, delete properties
- Advanced filtering & search (location, price, bedrooms, type)
- Pagination & sorting
- MongoDB text indexes for fast search

### Booking System
- Renters submit booking requests
- Owners approve/reject bookings
- Real-time status updates
- Booking history tracking

### Real-Time Chat
- Socket.io one-to-one messaging
- Persistent message storage in MongoDB
- Timestamp support
- Active user detection

### Admin Dashboard
- User approval/blocking
- Property removal
- Real-time analytics (users, properties, bookings)
- All users viewing

### Security
- Helmet.js for HTTP header security
- Express rate limiting (200 req/15min)
- Input validation with express-validator
- Centralized error handling
- Environment variables for secrets

## 🚀 Quick Start

### Prerequisites
- Node.js 14+
- MongoDB (local or Atlas)

### Backend Setup

```bash
cd server
npm install
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

Server runs on `http://localhost:5000`

### Frontend Setup

```bash
cd client
npm install
npm start
```

App runs on `http://localhost:3000`

## 📡 API Routes

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Properties
- `GET /api/properties` - Get all properties (with filters)
- `GET /api/properties/:id` - Get property details
- `POST /api/properties` - Create property (owner only)
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property
- `GET /api/properties/owner/me` - Get owner's properties

### Bookings
- `POST /api/bookings` - Create booking request
- `GET /api/bookings` - Get user's bookings
- `PUT /api/bookings/:id/status` - Update booking status

### Admin
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/approve` - Approve owner
- `PUT /api/admin/users/:id/block` - Block user
- `DELETE /api/admin/properties/:id` - Remove property
- `GET /api/admin/analytics` - Get analytics

### Messages
- `GET /api/messages` - Fetch messages (user-to-user)

### Socket.io Events
- `connect` - User connects to chat
- `send_message` - Send message to user
- `message` - Receive message
- `disconnect` - User disconnects

## 🔐 Default Admin Credentials

Register with role "admin" for admin access. Owners must be approved by admin before listing properties.

## 📝 Environment Variables

### Server (.env)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/househunt
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```

### Client (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🛠 Tech Stack

**Backend:**
- Express.js - REST API framework
- MongoDB - NoSQL database
- Mongoose - ODM for MongoDB
- Socket.io - Real-time communication
- JWT - Token-based authentication
- bcryptjs - Password hashing
- Helmet - Security middleware
- express-rate-limit - Rate limiting
- express-validator - Input validation

**Frontend:**
- React.js - UI library
- React Router - SPA routing
- Axios - HTTP client
- Bootstrap - CSS framework
- Material-UI - Component library
- Socket.io Client - Real-time client
- Context API - State management

## 💡 Key Implementation Details

### Database Indexing
- User emails indexed for fast lookups
- Properties indexed on location, price, bedrooms for filtering
- Text index on properties for search

### Performance
- Pagination on property listings
- MongoDB aggregation for analytics
- Request rate limiting
- JWT token caching in localStorage

### Security Best Practices
- Password hashed with bcrypt (10 rounds)
- JWT tokens with expiration
- CORS enabled for specific origin
- Input validation on all endpoints
- HTTP headers secured with Helmet
- Role-based middleware protection

## 🎯 Sample Test Workflow

1. **Register** as a Renter or Owner
2. **Login** to get JWT token
3. **Browse** properties if Renter or **Add property** if Owner
4. **Search/Filter** properties by location, price, bedrooms
5. **Request booking** on a property
6. **Approve/Reject** bookings if Owner
7. **Chat** with other users via Socket.io
8. **Admin** approves owners and manages users

## 📦 Deployment

Ready for production deployment on:
- Heroku
- AWS (EC2, ECS)
- DigitalOcean
- Vercel (frontend)
- Railway, Render (backend)

## 📄 License

MIT
🎥 Demo Video

(Add your YouTube or Drive link here)

---

🔥 This version:

- Looks professional  
- Cleanly formatted  
- Perfect for GitHub  
- Good for college project  
- Good for hackathon evaluation  

---

If you want, I can now:

- Add professional badges (build, license, tech stack)
- Add demo video thumbnail format
- Add deployment link section
- Make it look like top 1% GitHub repo

Tell me what you want next 😎
