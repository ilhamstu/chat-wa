# WhatsApp Chat System

Sistem chat realtime dengan integrasi WhatsApp API, built dengan Node.js, React, dan MySQL.

**Versi:** 1.0.0  
**Last Updated:** January 2026

---

## 🚀 Quick Start

### Prerequisites
- Node.js v14+ dan npm
- MySQL v5.7+
- Git

### Installation

```bash
# Clone repository
git clone <repository-url>
cd whatsapp-chat-system

# Setup Backend
cd backend
cp .env.example .env
npm install
node migrate-db.js
npm run dev

# Di terminal baru, setup Frontend
cd frontend
npm install
npm run dev
```

Akses aplikasi di `http://localhost:5173`

---

## 📁 Project Structure

```
whatsapp-chat-system/
├── backend/                 # Express.js API Server
│   ├── src/
│   │   ├── config/         # Configuration
│   │   ├── controllers/    # Business logic
│   │   ├── models/         # Database models
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/     # Custom middlewares
│   │   ├── services/       # External service integration
│   │   ├── database/       # Database setup
│   │   ├── realtime/       # Socket.IO handlers
│   │   └── utils/          # Utility functions
│   ├── README.md           # Backend documentation
│   └── package.json
│
├── frontend/                # React.js UI
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── context/        # Context API
│   │   ├── hooks/          # Custom hooks
│   │   ├── services/       # API services
│   │   ├── styles/         # CSS styles
│   │   └── App.jsx
│   ├── README.md           # Frontend documentation
│   └── package.json
│
└── README.md              # This file
```

---

## 📚 Documentation

### Backend Documentation
Lihat [backend/README.md](./backend/README.md) untuk:
- Installation & Setup
- Configuration (Database, OAuth, Environment Variables)
- Running Development & Production Server
- API Endpoints Reference
- Socket.IO Realtime Features
- Database Schema & Structure
- Authentication & Authorization
- Error Handling
- Deployment Guide

### Frontend Documentation
Lihat [frontend/README.md](./frontend/README.md) untuk:
- Installation & Setup
- Development Server
- Build untuk Production
- Project Structure & Organization
- Components Overview
- State Management (Context API)
- API Integration & Services
- Socket.IO Integration
- Styling & CSS Strategy
- Performance Optimization
- Browser Support

---

## 🛠 Technology Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **Realtime:** Socket.IO
- **Auth:** Passport.js + Google OAuth
- **Token:** JWT (JSON Web Tokens)

### Frontend
- **UI Framework:** React.js
- **Build Tool:** Vite
- **HTTP Client:** Axios
- **Realtime:** Socket.IO Client
- **State Management:** Context API
- **Styling:** CSS3
- **Date Formatting:** date-fns

---

## 🔐 Key Features

### Authentication
- ✅ Email/Password Login & Registration
- ✅ Google OAuth 2.0 Integration
- ✅ JWT Token Management
- ✅ Session Management
- ✅ Role-Based Access Control (Admin/User)

### Chat Features
- ✅ Realtime Messaging dengan Socket.IO
- ✅ Create & Manage Chat Sessions
- ✅ Message History
- ✅ Typing Indicators
- ✅ Read Receipts
- ✅ Online/Offline Status

### Admin Features
- ✅ User Management
- ✅ Session Analytics
- ✅ System Logs
- ✅ User Role Management

### WhatsApp Integration
- ✅ Webhook Support
- ✅ Message Forwarding
- ✅ Status Updates

---

## 🚦 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server runs on `http://localhost:3001`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Application runs on `http://localhost:5173`

### Production Build

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Optimized output di `frontend/dist/`**

**Run Backend in Production:**
```bash
cd backend
npm install
npm start
```

---

## 📋 API Overview

### Authentication
```
POST   /auth/login                 - Login
POST   /auth/register              - Register
POST   /auth/logout                - Logout
GET    /auth/profile               - Get profile
POST   /auth/refresh-token         - Refresh JWT
GET    /auth/google                - Google OAuth
GET    /auth/google/callback       - OAuth callback
```

### Messages
```
GET    /api/messages               - Get all messages
GET    /api/messages/:sessionId    - Get session messages
POST   /api/messages               - Send message
PUT    /api/messages/:messageId    - Update message
DELETE /api/messages/:messageId    - Delete message
```

### Sessions
```
GET    /api/sessions               - Get all sessions
POST   /api/sessions               - Create session
GET    /api/sessions/:sessionId    - Get session detail
PUT    /api/sessions/:sessionId    - Update session
DELETE /api/sessions/:sessionId    - Delete session
```

### Admin
```
GET    /api/admin/users            - Get all users
DELETE /api/admin/users/:userId    - Delete user
PUT    /api/admin/users/:userId/role - Update role
GET    /api/admin/analytics        - Get analytics
GET    /api/admin/logs             - Get system logs
```

### Webhooks
```
POST   /webhook/whatsapp           - WhatsApp events
POST   /webhook/events             - System events
```

Untuk dokumentasi lengkap setiap endpoint, lihat [backend/README.md](./backend/README.md#api-endpoints)

---

## ⚙️ Environment Configuration

### Backend (.env)
```env
# Server
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=whatsapp_chat

# Google OAuth
GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_secret
GOOGLE_CALLBACK_URL=http://localhost:3001/auth/google/callback

# Security
JWT_SECRET=your_jwt_secret_key
SESSION_SECRET=your_session_secret

# WhatsApp (Optional)
WHATSAPP_API_URL=https://api.whatsapp.com
WHATSAPP_API_KEY=your_api_key
```

Lihat [backend/.env.example](./backend/.env.example) untuk lengkap

---

## 🔄 Socket.IO Events

### Client → Server (Emit)
```javascript
// Connection
socket.emit('user:connect', { userId, sessionId })
socket.emit('user:disconnect', { userId })

// Messages
socket.emit('message:send', { sessionId, message, timestamp })
socket.emit('message:typing', { sessionId, isTyping })

// Session
socket.emit('session:create', { participantIds })
socket.emit('session:join', { sessionId })
```

### Server → Client (On)
```javascript
// Messages
socket.on('message:new', (data) => {...})
socket.on('message:updated', (data) => {...})

// Status
socket.on('user:online', (userId) => {...})
socket.on('user:offline', (userId) => {...})
```

---

## 🐛 Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Kill process on port 3001
lsof -i :3001 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

**Database connection failed:**
- Verify MySQL running: `mysql -u root -p`
- Check DB credentials in `.env`
- Ensure database exists: `mysql -u root -p whatsapp_chat -e "SELECT 1;"`

**CORS errors:**
- Verify `FRONTEND_URL` in `.env`
- Check CORS configuration di `server.js`

### Frontend Issues

**Port 5173 already in use:**
```bash
lsof -i :5173 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

**API connection error:**
- Check backend running on `http://localhost:3001`
- Verify proxy config di `vite.config.js`

**Hot reload not working:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

Untuk troubleshooting lengkap, lihat dokumentasi masing-masing folder:
- [Backend Troubleshooting](./backend/README.md#troubleshooting)
- [Frontend Troubleshooting](./frontend/README.md#troubleshooting)

---

## 📦 Dependencies

### Backend
```json
{
  "express": "^4.18.2",
  "socket.io": "^4.6.1",
  "mysql2": "^3.6.5",
  "passport": "^0.6.0",
  "passport-google-oauth20": "^2.0.0",
  "jsonwebtoken": "^9.0.0",
  "axios": "^1.6.0"
}
```

### Frontend
```json
{
  "react": "^18.2.0",
  "socket.io-client": "^4.6.1",
  "axios": "^1.6.2",
  "date-fns": "^2.30.0"
}
```

---

## 🚀 Deployment

### Deploy to Heroku (Backend)

```bash
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set DB_HOST=your_db_host
heroku config:set DB_USER=your_db_user
heroku config:set DB_PASSWORD=your_db_password

# Deploy
git push heroku main
```

### Deploy Frontend to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel
```

---

## 👥 Project Team

- Backend Developer
- Frontend Developer
- Database Administrator

---

## 📄 License

ISC License - Lihat LICENSE file untuk details

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📞 Support

Untuk bantuan atau pertanyaan:
- Create an issue di repository
- Email: support@example.com

---

## 📖 Additional Resources

- [Express.js Docs](https://expressjs.com)
- [React Docs](https://react.dev)
- [Socket.IO Docs](https://socket.io/docs)
- [MySQL Docs](https://dev.mysql.com/doc)
- [Vite Docs](https://vitejs.dev)

---

**Happy Coding! 🎉**
